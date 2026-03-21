import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 'financial', icon: '💸', title: 'Financial Fraud', color: '#ff4757',
    tips: [
      { title: 'UPI Safety', steps: ['Never share your UPI PIN with anyone', 'Verify recipient UPI ID before sending money', 'Enable transaction limits on UPI apps', 'Beware of "collect requests" — never approve unknown requests', 'No bank will ever ask for your UPI PIN'] },
      { title: 'Banking Safety', steps: ['Enable SMS alerts for all transactions', 'Use virtual cards for online shopping', 'Never click links in SMS claiming to be from banks', 'Check your bank statement weekly', 'Set daily transaction limits'] },
      { title: 'Investment Scams', steps: ['Verify SEBI registration of any investment app', 'No scheme gives guaranteed high returns', 'Avoid "stock tip" groups on WhatsApp/Telegram', 'Never invest based on social media ads', 'Research thoroughly before any investment'] },
    ]
  },
  {
    id: 'identity', icon: '🎭', title: 'Identity Theft', color: '#ffa502',
    tips: [
      { title: 'Aadhaar Protection', steps: ['Mask your Aadhaar when sharing copies', 'Use Virtual Aadhaar ID (VID) for verification', 'Regularly check your Aadhaar usage on UIDAI', 'Lock your Aadhaar biometrics when not in use', 'Never share Aadhaar OTP with anyone'] },
      { title: 'PAN & Documents', steps: ['Watermark your documents when sharing', 'Never share documents on WhatsApp for unknown purposes', 'Shred physical documents before disposal', 'Monitor your CIBIL score regularly', 'Alert authorities if your SIM gets cloned'] },
    ]
  },
  {
    id: 'social', icon: '📱', title: 'Social Media Safety', color: '#7c4dff',
    tips: [
      { title: 'Account Security', steps: ['Enable two-factor authentication (2FA) on all accounts', 'Use strong, unique passwords for each platform', 'Review privacy settings — keep profile private', 'Don\'t accept friend requests from strangers', 'Never share OTPs received for social media'] },
      { title: 'Content Safety', steps: ['Think before you post — it\'s permanent', 'Never share your location in real-time', 'Beware of impersonation — verify identity before trusting', 'Report fake profiles using official channels', 'Screenshot and save evidence before reporting'] },
    ]
  },
  {
    id: 'phishing', icon: '🎣', title: 'Phishing & Scams', color: '#00d4ff',
    tips: [
      { title: 'Email Safety', steps: ['Check sender email carefully — scammers fake domains', 'Hover over links before clicking (check real URL)', 'Banks never ask for passwords via email', 'Enable spam filters on your email', 'Report phishing emails to CERT-In'] },
      { title: 'Phone Scams', steps: ['No government official calls asking for money', 'Don\'t install apps suggested by callers', 'Verify caller identity through official numbers', 'Hang up immediately on suspicious calls', '"KYC Update" calls from banks are almost always scams'] },
    ]
  },
  {
    id: 'harassment', icon: '😈', title: 'Online Harassment', color: '#00ff88',
    tips: [
      { title: 'Cyberbullying', steps: ['Document all incidents with screenshots', 'Block harassers immediately on all platforms', 'Report to platform administrators', 'File complaint at cybercrime.gov.in', 'Don\'t respond to bullies — it encourages them'] },
      { title: 'Sextortion', steps: ['Don\'t panic — you are not at fault', 'Do not pay the blackmailer (they will ask for more)', 'Block and report the person immediately', 'Contact CyberSafe or call 1930 immediately', 'Save all evidence for complaint filing'] },
    ]
  },
  {
    id: 'children', icon: '👶', title: 'Child Online Safety', color: '#ff6b9d',
    tips: [
      { title: 'Parental Controls', steps: ['Enable parental controls on all devices', 'Keep computers in common areas of the home', 'Educate children about online strangers', 'Monitor screen time and online activity', 'Teach children to report uncomfortable conversations'] },
      { title: 'School & Education', steps: ['Cyberbullying must be reported to school and police', 'Children should never share personal info online', 'Gaming friends are strangers until verified', 'Teach privacy — not everything needs to be shared', 'Create an open communication environment'] },
    ]
  },
];

const emergencySteps = [
  { step: 1, icon: '📞', action: 'Call 1930', desc: 'National Cyber Crime Helpline — available 24/7', color: '#ff4757' },
  { step: 2, icon: '🏦', action: 'Contact Your Bank', desc: 'For financial fraud — call bank helpline to freeze transactions', color: '#ffa502' },
  { step: 3, icon: '📸', action: 'Collect Evidence', desc: 'Screenshot all messages, transaction IDs, URLs, emails', color: '#00d4ff' },
  { step: 4, icon: '🔒', action: 'Secure Your Accounts', desc: 'Change passwords, enable 2FA, block suspicious access', color: '#7c4dff' },
  { step: 5, icon: '🛡️', action: 'File on CyberSafe', desc: 'Talk to Alex AI to create your official NCC complaint', color: '#00ff88' },
  { step: 6, icon: '🏛️', action: 'NCC Portal', desc: 'File at cybercrime.gov.in as a backup option', color: '#00d4ff' },
];

export default function AwarenessPage() {
  const [activeCategory, setActiveCategory] = useState('financial');
  const [openTip, setOpenTip] = useState(null);

  const active = categories.find(c => c.id === activeCategory);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <span className="badge badge-green" style={{ marginBottom: 16 }}>CYBER AWARENESS HUB</span>
          <h1>Stay <span className="text-cyan">Cyber Safe</span></h1>
          <p>Learn how to protect yourself from cyber crimes and know what to do when attacked</p>
        </div>

        {/* Emergency Banner */}
        <div style={{ background: 'linear-gradient(135deg,rgba(255,71,87,0.15),rgba(255,165,2,0.1))', border: '1px solid rgba(255,71,87,0.3)', borderRadius: 20, padding: '28px 32px', marginBottom: 60 }}>
          <h2 style={{ fontFamily: 'Syne', fontSize: 24, marginBottom: 8, color: '#ff4757' }}>🚨 Already a Victim? Act NOW!</h2>
          <p style={{ color: '#8899bb', marginBottom: 28, fontSize: 15 }}>Every minute matters in cyber crime cases. Follow these steps immediately:</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {emergencySteps.map((s) => (
              <div key={s.step} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: '14px 16px', border: `1px solid ${s.color}22` }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: `${s.color}22`, border: `2px solid ${s.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 16 }}>{s.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, color: s.color, fontSize: 14, marginBottom: 3 }}>{s.step}. {s.action}</div>
                  <div style={{ fontSize: 13, color: '#8899bb' }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40 }}>
          {categories.map(c => (
            <button key={c.id} onClick={() => { setActiveCategory(c.id); setOpenTip(null); }} style={{ padding: '10px 20px', borderRadius: 30, border: `1.5px solid ${activeCategory === c.id ? c.color : 'rgba(255,255,255,0.1)'}`, background: activeCategory === c.id ? `${c.color}22` : 'transparent', color: activeCategory === c.id ? c.color : '#8899bb', cursor: 'pointer', fontFamily: 'Syne', fontWeight: 600, fontSize: 14, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 8 }}>
              {c.icon} {c.title}
            </button>
          ))}
        </div>

        {/* Active category tips */}
        {active && (
          <div style={{ marginBottom: 80 }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 28, marginBottom: 8, color: active.color }}>
              {active.icon} {active.title}
            </h2>
            <div className="divider" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 24 }}>
              {active.tips.map((tip, i) => (
                <div key={i} className="card" style={{ borderTop: `3px solid ${active.color}`, cursor: 'pointer' }} onClick={() => setOpenTip(openTip === `${active.id}-${i}` ? null : `${active.id}-${i}`)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontFamily: 'Syne', fontSize: 18, color: active.color }}>{tip.title}</h3>
                    <span style={{ color: '#00d4ff', fontSize: 20, transition: 'transform 0.2s', display: 'inline-block', transform: openTip === `${active.id}-${i}` ? 'rotate(180deg)' : 'none' }}>▾</span>
                  </div>
                  {openTip === `${active.id}-${i}` && (
                    <div style={{ marginTop: 20 }}>
                      {tip.steps.map((step, j) => (
                        <div key={j} style={{ display: 'flex', gap: 12, marginBottom: 14, alignItems: 'flex-start' }}>
                          <div style={{ width: 24, height: 24, borderRadius: '50%', background: `${active.color}22`, border: `1.5px solid ${active.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 11, fontFamily: 'Syne', fontWeight: 700, color: active.color }}>{j + 1}</div>
                          <p style={{ color: '#8899bb', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{step}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {openTip !== `${active.id}-${i}` && <p style={{ color: '#8899bb', fontSize: 14, marginTop: 10 }}>{tip.steps.length} safety tips — click to expand</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Helpline Numbers */}
        <div style={{ marginBottom: 80 }}>
          <h2 style={{ fontFamily: 'Syne', fontSize: 28, marginBottom: 32, textAlign: 'center' }}>📞 Important <span className="text-cyan">Helplines</span></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 20 }}>
            {[
              { name: 'Cyber Crime Helpline', number: '1930', icon: '🚨', color: '#ff4757', note: '24/7 available' },
              { name: 'Women Helpline', number: '1091', icon: '👩', color: '#ff6b9d', note: 'Online harassment' },
              { name: 'Child Helpline', number: '1098', icon: '👶', color: '#ffa502', note: 'Child online safety' },
              { name: 'Police Emergency', number: '100', icon: '👮', color: '#00d4ff', note: 'Physical threats' },
              { name: 'CERT-In', number: '1800-11-4949', icon: '💻', color: '#7c4dff', note: 'Critical cyber incidents' },
              { name: 'RBI Ombudsman', number: '14448', icon: '🏦', color: '#00ff88', note: 'Banking fraud' },
            ].map((h, i) => (
              <a key={i} href={`tel:${h.number}`} style={{ textDecoration: 'none', display: 'block', background: 'var(--bg-card)', border: `1px solid ${h.color}33`, borderRadius: 16, padding: '20px 24px', textAlign: 'center', transition: 'all 0.3s', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=`${h.color}88`; e.currentTarget.style.transform='translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor=`${h.color}33`; e.currentTarget.style.transform='none'; }}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{h.icon}</div>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 24, color: h.color, marginBottom: 4 }}>{h.number}</div>
                <div style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: 13, color: '#e8f0fe', marginBottom: 4 }}>{h.name}</div>
                <div style={{ fontSize: 12, color: '#8899bb' }}>{h.note}</div>
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 24, padding: '48px 32px', marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'Syne', fontSize: 30, marginBottom: 16 }}>Victim of Cyber Crime?</h2>
          <p style={{ color: '#8899bb', marginBottom: 32 }}>Don't suffer alone. Alex AI will guide you through filing a proper complaint</p>
          <Link to="/alex" className="btn btn-primary btn-lg">🤖 Talk to Alex — Free & Confidential</Link>
        </div>
      </div>
    </div>
  );
}
