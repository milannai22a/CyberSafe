const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  fullName:   { type: String, required: true, trim: true },
  email:      { type: String, required: true, unique: true, lowercase: true },
  phone:      { type: String, required: true },
  username:   { type: String, required: true, unique: true, minlength: 4, maxlength: 20 },
  password:   { type: String, required: true, minlength: 8 },
  uniqueId:   { type: String, unique: true, sparse: true },
  isVerified: { type: Boolean, default: false },
  isActive:   { type: Boolean, default: true },
  otp:            { type: String },
  otpExpiry:      { type: Date },
  otpAttempts:    { type: Number, default: 0 },
  loginOtp:       { type: String },
  loginOtpExpiry: { type: Date },
  lastLogin:      { type: Date },
  createdAt:      { type: Date, default: Date.now }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.statics.generateUniqueId = async function() {
  const id = 'CS' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 4).toUpperCase();
  return id;
};

module.exports = mongoose.model('User', userSchema);
