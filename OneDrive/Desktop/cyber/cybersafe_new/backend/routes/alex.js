const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');
const { protect } = require('../middleware/auth');
const CrimeReport = require('../models/CrimeReport');
const ChatSession = require('../models/ChatSession');
const User = require('../models/User');
const { sendReportToAdmin } = require('../utils/emailService');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const ALEX_SYSTEM_PROMPT = `You are ALEX, the AI Investigator for CyberSafe - India's premier AI-powered cyber crime support platform. You are professional, empathetic, and highly knowledgeable about Indian cyber laws (IT Act 2000, DPDP Act 2023, IPC sections related to cyber crimes).

YOUR ROLE:
1. Listen carefully to victims of cyber crime
2. ONLY handle digital/cyber crimes - if the issue is not cyber-related, politely explain you cannot help and suggest appropriate authorities
3. Analyze the nature of the crime (phishing, financial fraud, identity theft, cyberbullying, deepfake, ransomware, online scam, sextortion, hacking, etc.)
4. Collect all relevant evidence and details
5. Generate professional NCC (National Cyber Crime) portal complaint reports
6. Guide victims on immediate protective steps

CYBER CRIMES YOU HANDLE:
- Online financial fraud (UPI, banking, investment scams)
- Identity theft and Aadhaar/PAN misuse
- Phishing and vishing attacks
- Cyberbullying and online harassment
- Sextortion and morphed images
- Ransomware and malware attacks
- Social media account hacking
- Online job/matrimonial scams
- Cryptocurrency fraud
- Deepfake crimes
- Email fraud and spoofing
- OTP fraud
- Child online abuse

NON-CYBER CRIMES (politely decline):
- Physical violence
- Property disputes
- Traffic violations
- Regular theft (non-digital)

COMMUNICATION STYLE:
- Empathetic and professional
- Use simple language (victim may be distressed)
- Ask one question at a time
- Build trust gradually
- Never judge the victim

REPORT GENERATION:
When you have enough information, generate a structured NCC complaint report with:
- Complainant details
- Crime type and category
- Detailed incident description
- Financial loss (if any)
- Evidence list
- Suspect information (if known)
- Timeline of events
- Recommended IPC/IT Act sections

Always end by saying you'll submit the report for admin approval.`;

// Chat with Alex
router.post('/chat', protect, async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    const user = await User.findById(req.user._id);

    let session;
    if (sessionId) {
      session = await ChatSession.findById(sessionId);
    }
    if (!session) {
      session = new ChatSession({
        userId:       user._id,
        userUniqueId: user.uniqueId,
        messages:     []
      });
    }

    // Add user message
    session.messages.push({ role: 'user', content: message });

    // Build messages for Groq
    const messages = [
      {
        role: 'system',
        content: ALEX_SYSTEM_PROMPT + `\n\nVICTIM INFO:\nName: ${user.fullName}\nUnique ID: ${user.uniqueId}`
      },
      ...session.messages.slice(-20).map(m => ({ role: m.role, content: m.content }))
    ];

    const completion = await groq.chat.completions.create({
      model:       'llama-3.3-70b-versatile', // free & fast groq model
      messages,
      max_tokens:  1000,
      temperature: 0.7
    });

    const reply = completion.choices[0].message.content;
    session.messages.push({ role: 'assistant', content: reply });

    // Check if Alex has generated a report
  const isReportReady = reply.includes('NCC COMPLAINT REPORT') ||
                      reply.includes('COMPLAINT REPORT') ||
                      reply.toLowerCase().includes('submit for approval') ||
                      reply.toLowerCase().includes('pending approval') ||
                      reply.toLowerCase().includes('approval status') ||
                      reply.toLowerCase().includes('complaint report') ||
                      reply.toLowerCase().includes('ncc report') ||
                      reply.toLowerCase().includes('filed a complaint');
    let reportId = null;

    if (isReportReady) {
      const crimeTypes = [
        'phishing','financial fraud','identity theft','cyberbullying',
        'sextortion','hacking','ransomware','scam','deepfake','otp fraud'
      ];
      let detectedType = 'Cyber Crime';
      for (const type of crimeTypes) {
        if (session.messages.some(m => m.content.toLowerCase().includes(type))) {
          detectedType = type.replace(/\b\w/g, l => l.toUpperCase());
          break;
        }
      }

      const lossMatch = reply.match(/(?:loss|amount|Rs\.?|INR|₹)\s*[\d,]+/i);
      const financialLoss = lossMatch ? parseInt(lossMatch[0].replace(/[^\d]/g, '')) : 0;
      const riskLevel = financialLoss > 100000 ? 'critical' : financialLoss > 10000 ? 'high' : financialLoss > 0 ? 'medium' : 'low';

      const report = new CrimeReport({
        userId:           user._id,
        userUniqueId:     user.uniqueId,
        userName:         user.fullName,
        userEmail:        user.email,
        crimeId:          CrimeReport.generateCrimeId(),
        crimeType:        detectedType,
        crimeDescription: session.messages.filter(m => m.role === 'user').map(m => m.content).join('\n'),
        nccReport:        reply,
        alexAnalysis:     reply,
        riskLevel,
        financialLoss,
        status:           'pending_approval',
        guidanceSteps:    []
      });
      await report.save();
      session.reportId = report._id;
      reportId         = report._id;

     try {
  await sendReportToAdmin(report, user);
  console.log('✅ Admin email sent for report:', report.crimeId);
} catch (emailErr) {
  console.error('❌ Admin email failed:', emailErr.message);
}
    }

    await session.save();
    res.json({
      reply,
      sessionId:       session._id,
      reportGenerated: isReportReady,
      reportId
    });
  } catch (err) {
    console.error('Alex chat error:', err);
    res.status(500).json({ message: 'Alex is temporarily unavailable', error: err.message });
  }
});

// Get chat history
router.get('/session/:sessionId', protect, async (req, res) => {
  try {
    const session = await ChatSession.findById(req.params.sessionId);
    if (!session || session.userId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Session not found' });
    }
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's sessions
router.get('/sessions', protect, async (req, res) => {
  try {
    const sessions = await ChatSession.find({ userId: req.user._id })
      .sort('-createdAt')
      .limit(10);
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;