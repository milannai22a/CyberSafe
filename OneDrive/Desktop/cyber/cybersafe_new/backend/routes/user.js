const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const Feedback = require('../models/Feedback');
const { sendOTP } = require('../utils/emailService');
const bcrypt = require('bcryptjs');

// Get profile
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password -otp -loginOtp -aadhaarNumber');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Request update OTP
router.post('/request-update-otp', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();
    await sendOTP(user.email, otp, user.fullName);
    res.json({ message: 'Verification OTP sent to your email' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { username, newPassword, email, phone, alternatePhone, otp } = req.body;
    const user = await User.findById(req.user._id);

    if (user.otp !== otp || user.otpExpiry < new Date()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }
    if (username) {
      if (!/^[a-zA-Z0-9_]{4,20}$/.test(username)) {
        return res.status(400).json({ message: 'Invalid username format' });
      }
      const existing = await User.findOne({ username, _id: { $ne: user._id } });
      if (existing) return res.status(400).json({ message: 'Username taken' });
      user.username = username;
    }
    if (newPassword) {
      if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}/.test(newPassword)) {
        return res.status(400).json({ message: 'Password too weak' });
      }
      user.password = newPassword;
    }
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (alternatePhone !== undefined) user.alternatePhone = alternatePhone;
    user.otp = null; user.otpExpiry = null;
    await user.save();
    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get case status by unique ID
router.get('/case-status/:uniqueId', async (req, res) => {
  try {
    const CrimeReport = require('../models/CrimeReport');
    const reports = await CrimeReport.find({ userUniqueId: req.params.uniqueId })
      .select('crimeId crimeType status riskLevel submittedAt nccComplaintNumber resolvedAt');
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Submit feedback
router.post('/feedback', protect, async (req, res) => {
  try {
    const { rating, message, category } = req.body;
    const feedback = new Feedback({
      userId: req.user._id,
      userUniqueId: req.user.uniqueId,
      userName: req.user.fullName,
      rating, message, category
    });
    await feedback.save();
    res.json({ message: 'Feedback submitted. Thank you!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
