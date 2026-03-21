const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendOTP, sendWelcomeEmail, sendAdminLoginOTP } = require('../utils/emailService');

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();
const generateUsername = (name) => {
  const clean = name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '').slice(0, 10);
  const rand = Math.random().toString(36).substr(2, 6);
  return (clean + '_' + rand).slice(0, 20);
};
const generatePassword = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#';
  let pass = '';
  for (let i = 0; i < 10; i++) pass += chars[Math.floor(Math.random() * chars.length)];
  return pass;
};

// STEP 1: Register — collect details & send OTP
router.post('/register/verify', async (req, res) => {
  try {
    const { fullName, email, phone } = req.body;
    if (!fullName || !email || !phone) return res.status(400).json({ message: 'All fields are required' });
    if (!/^\d{10}$/.test(phone)) return res.status(400).json({ message: 'Phone must be 10 digits' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Invalid email address' });

    const existingEmail = await User.findOne({ email });
    if (existingEmail) return res.status(400).json({ message: 'Email already registered' });

    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    let user = await User.findOne({ email, isVerified: false });
    if (!user) {
      user = new User({ fullName, email, phone, username: 'temp_' + Date.now(), password: 'Temp@12345' });
    } else {
      user.fullName = fullName; user.phone = phone;
    }
    user.otp = otp; user.otpExpiry = otpExpiry; user.otpAttempts = 0;
    await user.save();
    await sendOTP(email, otp, fullName);
    res.json({ message: 'OTP sent to your email', tempId: user._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// STEP 2: Verify OTP
router.post('/register/verify-otp', async (req, res) => {
  try {
    const { tempId, otp } = req.body;
    const user = await User.findById(tempId);
    if (!user) return res.status(404).json({ message: 'Session expired, please restart' });
    if (user.otpAttempts >= 3) return res.status(400).json({ message: 'Max OTP attempts exceeded' });
    if (user.otpExpiry < new Date()) return res.status(400).json({ message: 'OTP expired. Request a new one.' });
    if (user.otp !== otp) {
      user.otpAttempts += 1;
      await user.save();
      return res.status(400).json({ message: 'Invalid OTP', attemptsLeft: 3 - user.otpAttempts });
    }
    user.otp = null; user.otpExpiry = null; user.otpAttempts = 0;
    await user.save();
    res.json({ message: 'OTP verified successfully', tempId: user._id });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// STEP 2b: Resend OTP
router.post('/register/resend-otp', async (req, res) => {
  try {
    const { tempId } = req.body;
    const user = await User.findById(tempId);
    if (!user) return res.status(404).json({ message: 'Session expired' });
    const otp = generateOTP();
    user.otp = otp; user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); user.otpAttempts = 0;
    await user.save();
    await sendOTP(user.email, otp, user.fullName);
    res.json({ message: 'New OTP sent to your email' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// STEP 3: Complete registration — auto-generate credentials
router.post('/register/complete', async (req, res) => {
  try {
    const { tempId } = req.body;
    const user = await User.findById(tempId);
    if (!user) return res.status(404).json({ message: 'Session expired' });

    const uniqueId = await User.generateUniqueId();
    const username = generateUsername(user.fullName);
    const plainPassword = generatePassword();

    user.uniqueId = uniqueId;
    user.username = username;
    user.password = plainPassword; // will be hashed by pre-save hook
    user.isVerified = true;
    await user.save();

    // Send welcome email with credentials
    await sendWelcomeEmail(user.email, user.fullName, uniqueId, username, plainPassword);
    res.json({ message: 'Registration complete! Your login details have been sent to your email.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// LOGIN — Step 1: Verify credentials & send OTP
router.post('/login', async (req, res) => {
  try {
    const { uniqueId, password } = req.body;
    if (!uniqueId || !password) return res.status(400).json({ message: 'Unique ID and password required' });
    const user = await User.findOne({ uniqueId, isVerified: true });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    const otp = generateOTP();
    user.loginOtp = otp; user.loginOtpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();
    await sendOTP(user.email, otp, user.fullName);
    res.json({ message: 'OTP sent to your registered email', userId: user._id });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// LOGIN — Step 2: Verify OTP & issue token
router.post('/login/verify-otp', async (req, res) => {
  try {
    const { userId, otp } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.loginOtpExpiry < new Date()) return res.status(400).json({ message: 'OTP expired' });
    if (user.loginOtp !== otp) return res.status(400).json({ message: 'Invalid OTP' });
    user.loginOtp = null; user.loginOtpExpiry = null; user.lastLogin = new Date();
    await user.save();
    const token = jwt.sign({ id: user._id, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({
      message: 'Login successful', token,
      user: { id: user._id, username: user.username, email: user.email, uniqueId: user.uniqueId, fullName: user.fullName }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// ADMIN LOGIN — Simple: email + password only
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const isAdmin = email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD;
    if (!isAdmin) return res.status(401).json({ message: 'Invalid admin credentials' });
    const otp = generateOTP();
    global.adminOtp = { otp, expiry: new Date(Date.now() + 10 * 60 * 1000) };
    await sendAdminLoginOTP(email, otp);
    res.json({ message: 'OTP sent to admin email' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// ADMIN LOGIN — Verify OTP
router.post('/admin/verify-otp', async (req, res) => {
  try {
    const { otp } = req.body;
    if (!global.adminOtp || global.adminOtp.expiry < new Date()) {
      return res.status(400).json({ message: 'OTP expired' });
    }
    if (global.adminOtp.otp !== otp) return res.status(400).json({ message: 'Invalid OTP' });
    global.adminOtp = null;
    const token = jwt.sign({ role: 'admin', email: process.env.ADMIN_EMAIL }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ message: 'Admin login successful', token });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
