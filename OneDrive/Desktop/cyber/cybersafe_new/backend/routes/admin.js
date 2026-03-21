const express = require('express');
const router = express.Router();
const { adminProtect } = require('../middleware/auth');
const CrimeReport = require('../models/CrimeReport');
const User = require('../models/User');
const Feedback = require('../models/Feedback');
const { sendCaseStatusToVictim } = require('../utils/emailService');

// Get dashboard stats
router.get('/dashboard', adminProtect, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ isVerified: true });
    const totalReports = await CrimeReport.countDocuments();
    const pendingApproval = await CrimeReport.countDocuments({ status: 'pending_approval' });
    const resolved = await CrimeReport.countDocuments({ status: 'resolved' });
    const submitted = await CrimeReport.countDocuments({ status: 'submitted' });
    const highRisk = await CrimeReport.countDocuments({ riskLevel: { $in: ['high', 'critical'] } });

    const recentReports = await CrimeReport.find()
      .sort('-createdAt').limit(10)
      .populate('userId', 'fullName email uniqueId');

    const crimeTypeStats = await CrimeReport.aggregate([
      { $group: { _id: '$crimeType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 }
    ]);

    res.json({ totalUsers, totalReports, pendingApproval, resolved, submitted, highRisk, recentReports, crimeTypeStats });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all reports
router.get('/reports', adminProtect, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};
    const reports = await CrimeReport.find(query)
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('userId', 'fullName email phone uniqueId state city');
    const total = await CrimeReport.countDocuments(query);
    res.json({ reports, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single report
router.get('/reports/:id', adminProtect, async (req, res) => {
  try {
    const report = await CrimeReport.findById(req.params.id).populate('userId', 'fullName email phone uniqueId state city aadhaarNumber');
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Approve/Reject report
router.put('/reports/:id/review', adminProtect, async (req, res) => {
  try {
    const { action, adminNotes, adminId } = req.body; // action: 'approve' | 'reject'
    const report = await CrimeReport.findById(req.params.id).populate('userId');

    if (!report) return res.status(404).json({ message: 'Report not found' });

    if (action === 'approve') {
      report.status = 'submitted';
      report.adminApproved = true;
      report.adminNotes = adminNotes;
      report.approvedBy = adminId;
      report.approvedAt = new Date();
      report.submittedAt = new Date();
      // Simulate NCC submission
      report.nccComplaintNumber = 'NCC' + Date.now().toString().slice(-10);
      await report.save();

      await sendCaseStatusToVictim(
        report.userId?.email || report.userEmail,
        report.userId?.fullName || report.userName,
        report.crimeId,
        'submitted',
        `Your complaint has been approved and submitted to the National Cyber Crime Portal. NCC Reference: ${report.nccComplaintNumber}`
      );
    } else if (action === 'reject') {
      report.status = 'rejected';
      report.adminApproved = false;
      report.adminNotes = adminNotes;
      await report.save();
      // Alex will remake and resubmit - handled by re-review endpoint
    }
    res.json({ message: `Report ${action}d successfully`, report });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update case status
router.put('/reports/:id/status', adminProtect, async (req, res) => {
  try {
    const { status, message } = req.body;
    const report = await CrimeReport.findById(req.params.id).populate('userId');
    if (!report) return res.status(404).json({ message: 'Report not found' });
    
    report.status = status;
    if (status === 'resolved') {
      report.resolvedAt = new Date();
      // After notifying, the user data will be cleaned up
    }
    await report.save();

    await sendCaseStatusToVictim(
      report.userId?.email || report.userEmail,
      report.userId?.fullName || report.userName,
      report.crimeId,
      status,
      message || `Your case status has been updated to ${status}.`
    );

    res.json({ message: 'Status updated and victim notified', report });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all users
router.get('/users', adminProtect, async (req, res) => {
  try {
    const users = await User.find({ isVerified: true }).select('-password -otp -loginOtp').sort('-createdAt');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get feedbacks
router.get('/feedbacks', adminProtect, async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort('-createdAt').limit(50);
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete resolved case and user data
router.delete('/cases/:reportId/cleanup', adminProtect, async (req, res) => {
  try {
    const report = await CrimeReport.findById(req.params.reportId);
    if (!report || report.status !== 'resolved') {
      return res.status(400).json({ message: 'Case must be resolved before cleanup' });
    }
    if (report.userId) {
      await User.findByIdAndDelete(report.userId);
    }
    await CrimeReport.findByIdAndDelete(req.params.reportId);
    res.json({ message: 'Case and user data cleaned up successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
