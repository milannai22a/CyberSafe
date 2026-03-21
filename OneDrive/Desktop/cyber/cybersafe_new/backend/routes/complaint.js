const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const Complaint = require('../models/Complaint');

// Get single complaint by complaintId (for user)
router.get('/:complaintId', protect, async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      complaintId: req.params.complaintId,
      userId: req.user._id
    });
    
    if (!complaint) return res.status(404).json({ success: false, error: 'Complaint not found.' });
    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch complaint.' });
  }
});

// Get all user complaints
router.get('/', protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select('-conversationLog');
    res.json({ success: true, complaints });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch complaints.' });
  }
});

module.exports = router;
