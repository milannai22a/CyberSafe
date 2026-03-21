const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  // User reference
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  username: { type: String, required: true },
  userEmail: { type: String, required: true },
  cyberCrimeNumber: { type: String, required: true },
  userFullName: { type: String, required: true },
  userPhone: { type: String },
  userState: { type: String },
  userCity: { type: String },

  // Complaint details (from Alex conversation)
  complaintId: { type: String, unique: true }, // internal tracking ID
  crimeType: {
    type: String,
    enum: [
      'Financial Fraud', 'Identity Theft', 'Phishing', 'Cyberbullying',
      'Ransomware', 'Hacking', 'Online Scam', 'Social Media Fraud',
      'Data Breach', 'Email Fraud', 'UPI Fraud', 'Banking Fraud',
      'OTP Fraud', 'Investment Fraud', 'Romance Scam', 'Job Fraud',
      'Fake Shopping', 'Sextortion', 'Cyber Stalking', 'Other'
    ],
    required: true
  },
  crimeDescription: { type: String, required: true },
  incidentDate: { type: Date },
  amountLost: { type: Number, default: 0 },
  evidences: [{ type: String }], // base64 or URLs
  suspectInfo: { type: String },
  
  // Alex generated report
  alexReport: {
    reportText: { type: String },
    riskLevel: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
    recommendedActions: [{ type: String }],
    generatedAt: { type: Date }
  },

  // Alex conversation log
  conversationLog: [{
    role: { type: String, enum: ['user', 'alex'] },
    message: { type: String },
    timestamp: { type: Date, default: Date.now }
  }],

  // NCC Submission
  nccStatus: {
    type: String,
    enum: ['Pending Report', 'Report Generated', 'Awaiting Approval', 'Approved', 'Rejected', 'Submitted to NCC', 'Under Investigation', 'Resolved', 'Closed'],
    default: 'Pending Report'
  },
  nccSubmissionId: { type: String }, // ID from NCC portal
  nccSubmittedAt: { type: Date },
  nccResponseData: { type: mongoose.Schema.Types.Mixed },

  // Admin approval
  adminApproved: { type: Boolean, default: null }, // null = pending, true = approved, false = rejected
  adminApprovedAt: { type: Date },
  adminNotes: { type: String },
  adminId: { type: String },

  // Resolution tracking
  isResolved: { type: Boolean, default: false },
  resolvedAt: { type: Date },
  resolutionNotes: { type: String },
  
  // Reminder tracking (for 7-day follow-up)
  lastReminderSent: { type: Date },
  reminderCount: { type: Number, default: 0 },
  resubmitCount: { type: Number, default: 0 },

  // Status for victim to track
  statusHistory: [{
    status: String,
    message: String,
    updatedAt: { type: Date, default: Date.now },
    updatedBy: { type: String, default: 'System' }
  }],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

ComplaintSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Complaint', ComplaintSchema);
