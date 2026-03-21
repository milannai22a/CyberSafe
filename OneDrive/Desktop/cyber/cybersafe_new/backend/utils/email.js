// This file redirects to emailService.js (Resend API)
const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = 'CyberSafe <onboarding@resend.dev>';

const emailTemplates = {
  otpVerification: (otp, name) => ({ subject: '🔐 CyberSafe OTP', html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#00d4ff">🛡️ CyberSafe</h2><p>Hello <b>${name}</b>,</p><p>Your OTP:</p><div style="background:#1a2035;padding:20px;text-align:center;border-radius:8px;margin:20px 0"><span style="font-size:36px;font-weight:bold;color:#00d4ff;letter-spacing:8px">${otp}</span></div><p>Valid 10 minutes.</p></div>` }),
  welcomeEmail: (name, ccn, uid) => ({ subject: '✅ CyberSafe Account Created', html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#00d4ff">🛡️ CyberSafe</h2><p>Welcome <b>${name}</b>!</p><p>Unique ID: <b>${uid}</b></p></div>` }),
  loginOTP: (otp, name) => ({ subject: '🔑 CyberSafe Login OTP', html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#00d4ff">🛡️ CyberSafe</h2><p>Login OTP for <b>${name}</b>:</p><div style="background:#1a2035;padding:20px;text-align:center;border-radius:8px;margin:20px 0;border:2px solid #00ff88"><span style="font-size:36px;font-weight:bold;color:#00ff88;letter-spacing:8px">${otp}</span></div><p>Valid 5 minutes.</p></div>` }),
  reportApprovalRequest: (report, id, user) => ({ subject: `🚨 Report Approval Required | ${id}`, html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:600px;margin:auto"><h2 style="color:#ff6b6b">⚠️ New Report — Pending Approval</h2><p>Complaint: <b>${id}</b></p><p>Victim: <b>${user}</b></p><p>Risk: <b style="color:#ff6b6b">${report.riskLevel}</b></p><p>Login to admin panel to approve.</p></div>` }),
  reportApproved: (name, id) => ({ subject: `✅ Complaint Approved | ${id}`, html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#00ff88">✅ Complaint Approved</h2><p>Dear <b>${name}</b>, complaint <b>${id}</b> has been approved and submitted to NCC.</p></div>` }),
  complaintStatusUpdate: (name, id, status, msg) => ({ subject: `📋 Status Update | ${id}`, html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#00d4ff">📋 Case Update</h2><p>Dear <b>${name}</b>, complaint <b>${id}</b> status: <b style="color:#00d4ff">${status}</b></p><p>${msg}</p></div>` }),
  caseResolved: (name, id) => ({ subject: `🎉 Case Resolved | ${id}`, html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#00ff88">🎉 Case Resolved!</h2><p>Dear <b>${name}</b>, your case <b>${id}</b> has been resolved!</p></div>` }),
  adminReminderStale: (id, user, days) => ({ subject: `⚠️ Unresolved Case (${days} days) | ${id}`, html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#ff6b6b">⚠️ Case Unresolved ${days} Days</h2><p>ID: <b>${id}</b> | Victim: <b>${user}</b></p></div>` }),
  adminLoginOTP: (otp, adminId) => ({ subject: '🔐 Admin Login OTP', html: `<div style="font-family:Arial;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;max-width:500px;margin:auto"><h2 style="color:#ff6b6b">🛡️ Admin Login</h2><p>Session ID: <b style="color:#00d4ff">${adminId}</b></p><div style="background:#1a2035;padding:20px;text-align:center;border-radius:8px;margin:20px 0;border:2px solid #00ff88"><span style="font-size:36px;font-weight:bold;color:#00ff88;letter-spacing:8px">${otp}</span></div></div>` }),
};

const sendEmail = async (to, template) => {
  try {
    const { error } = await resend.emails.send({ from: FROM, to: [to], subject: template.subject, html: template.html });
    if (error) throw new Error(error.message);
    return true;
  } catch (err) {
    console.error('Email error:', err.message);
    return false;
  }
};

module.exports = { sendEmail, emailTemplates };
