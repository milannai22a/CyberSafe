const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const CrimeReport = require('../models/CrimeReport');

router.get('/my', protect, async (req, res) => {
  try {
    const reports = await CrimeReport.find({ userId: req.user._id }).sort('-createdAt');
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const report = await CrimeReport.findOne({ _id: req.params.id, userId: req.user._id });
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
