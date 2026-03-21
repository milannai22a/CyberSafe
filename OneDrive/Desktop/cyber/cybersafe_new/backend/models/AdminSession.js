const mongoose = require('mongoose');

const AdminSessionSchema = new mongoose.Schema({
  adminEmail: { type: String, required: true },
  adminId: { type: String, required: true }, // unique ID sent to email each login
  loginOTP: { type: String, select: false },
  loginOTPExpiry: { type: Date, select: false },
  isActive: { type: Boolean, default: true },
  loginAt: { type: Date, default: Date.now },
  lastActivity: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AdminSession', AdminSessionSchema);
