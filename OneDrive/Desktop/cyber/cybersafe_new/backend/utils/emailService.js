const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = 'CyberSafe <onboarding@resend.dev>';

const send = async (to, subject, html) => {
  const recipient = process.env.NODE_ENV === 'development' ? process.env.ADMIN_EMAIL : to;
  const { error } = await resend.emails.send({ from: FROM, to: [recipient], subject, html });
  if (error) throw new Error(error.message);
};

const sendOTP = (email, otp, name) => send(email, '🔐 Your CyberSafe OTP', `
  <div style="font-family:Arial;max-width:500px;margin:auto;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;">
    <h2 style="color:#00d4ff;text-align:center;">🛡️ CyberSafe</h2>
    <p>Hello <b>${name}</b>, your OTP is:</p>
    <div style="background:#1a2035;padding:20px;border-radius:8px;text-align:center;margin:20px 0;">
      <span style="font-size:36px;font-weight:bold;color:#00d4ff;letter-spacing:8px;">${otp}</span>
    </div>
    <p>Valid for <b>10 minutes</b>. Do not share.</p>
  </div>`
);

const sendWelcomeEmail = (email, name, uniqueId, username, password) => send(email, '✅ CyberSafe — Your Login Details', `
  <div style="font-family:Arial;max-width:500px;margin:auto;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;">
    <h2 style="color:#00d4ff;text-align:center;">🛡️ CyberSafe</h2>
    <p>Dear <b>${name}</b>, your account is ready!</p>
    <div style="background:#1a2035;padding:20px;border-radius:8px;margin:20px 0;border:2px solid #00d4ff;">
      <p style="margin:0 0 8px;color:#888;">Unique ID:</p>
      <p style="font-size:22px;font-weight:bold;color:#00ff88;margin:0 0 16px;">${uniqueId}</p>
      <p style="margin:0 0 6px;color:#888;">Username: <b style="color:#fff;">${username}</b></p>
      <p style="margin:0;color:#888;">Password: <b style="color:#fff;">${password}</b></p>
    </div>
    <p style="color:#ff4757;font-size:13px;">⚠️ Keep these details safe!</p>
  </div>`
);

const sendReportToAdmin = (report, user) => send(
  process.env.ADMIN_EMAIL,
  `🚨 NEW REPORT - ${report.crimeId} | Risk: ${report.riskLevel?.toUpperCase()}`,
  `<div style="font-family:Arial;max-width:600px;margin:auto;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;">
    <h2 style="color:#ff6b6b;">⚠️ New Cyber Crime Report — Pending Approval</h2>
    <table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:8px;color:#888;">Victim:</td><td style="padding:8px;color:#00d4ff;">${user.fullName}</td></tr>
      <tr><td style="padding:8px;color:#888;">Unique ID:</td><td style="padding:8px;">${user.uniqueId}</td></tr>
      <tr><td style="padding:8px;color:#888;">Crime ID:</td><td style="padding:8px;">${report.crimeId}</td></tr>
      <tr><td style="padding:8px;color:#888;">Crime Type:</td><td style="padding:8px;">${report.crimeType}</td></tr>
      <tr><td style="padding:8px;color:#888;">Risk Level:</td><td style="padding:8px;color:#ff6b6b;">${report.riskLevel?.toUpperCase()}</td></tr>
    </table>
    <div style="text-align:center;margin-top:20px;">
      <a href="${process.env.FRONTEND_URL}/admin" style="background:#00d4ff;color:#000;padding:12px 30px;border-radius:8px;text-decoration:none;font-weight:bold;">Review in Admin Panel</a>
    </div>
  </div>`
);

const sendCaseStatusToVictim = (email, name, crimeId, status, message) => {
  const colors = { resolved:'#00ff88', submitted:'#00d4ff', under_review:'#ffa500', rejected:'#ff6b6b' };
  const c = colors[status] || '#00d4ff';
  return send(email, `📋 Case Update: ${crimeId} — ${status.toUpperCase()}`,
    `<div style="font-family:Arial;max-width:500px;margin:auto;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;">
      <h2 style="color:#00d4ff;">🛡️ CyberSafe — Case Update</h2>
      <p>Dear <b>${name}</b>, your case <b>${crimeId}</b> status updated:</p>
      <div style="background:#1a2035;padding:20px;border-radius:8px;margin:20px 0;border-left:4px solid ${c};">
        <p style="font-size:18px;font-weight:bold;color:${c};margin:0;">${status.toUpperCase()}</p>
        <p style="margin:10px 0 0;">${message}</p>
      </div>
    </div>`
  );
};

const sendAdminLoginOTP = (email, otp) => send(email, '🔐 Admin Login OTP — CyberSafe',
  `<div style="font-family:Arial;max-width:500px;margin:auto;background:#0a0f1e;color:#fff;padding:30px;border-radius:12px;">
    <h2 style="color:#ff6b6b;">🛡️ Admin Access</h2>
    <p>Your admin login OTP:</p>
    <div style="background:#1a2035;padding:20px;border-radius:8px;text-align:center;margin:20px 0;border:2px solid #ff6b6b;">
      <span style="font-size:36px;font-weight:bold;color:#ff6b6b;letter-spacing:8px;">${otp}</span>
    </div>
    <p>Valid for 10 minutes.</p>
  </div>`
);

module.exports = { sendOTP, sendWelcomeEmail, sendReportToAdmin, sendCaseStatusToVictim, sendAdminLoginOTP };