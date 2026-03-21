const mongoose = require('mongoose');

const crimeReportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userUniqueId: { type: String, required: true },
  userName: { type: String },
  userEmail: { type: String },

  // Crime Details
  crimeId: { type: String, unique: true },
  crimeType: { type: String, required: true },
  crimeDescription: { type: String, required: true },
  evidence: [{ type: String }],
  financialLoss: { type: Number, default: 0 },
  dateOfIncident: { type: Date },

  // Alex Analysis
  alexAnalysis: { type: String },
  riskLevel: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'medium' },
  nccReport: { type: String }, // Formatted report for NCC

  // Status tracking
  status: {
    type: String,
    enum: ['draft', 'pending_approval', 'approved', 'rejected', 'submitted', 'under_review', 'resolved', 'closed'],
    default: 'draft'
  },
  adminApproved: { type: Boolean, default: false },
  adminNotes: { type: String },
  approvedBy: { type: String },
  approvedAt: { type: Date },

  // NCC Submission
  nccComplaintNumber: { type: String },
  submittedAt: { type: Date },
  nccStatus: { type: String },

  // Reminders
  resubmitCount: { type: Number, default: 0 },
  lastReminderSent: { type: Date },

  // Steps for victim
  guidanceSteps: [{ type: String }],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  resolvedAt: { type: Date }
});

crimeReportSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

crimeReportSchema.statics.generateCrimeId = function() {
  return 'NCC' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 3).toUpperCase();
};

module.exports = mongoose.model('CrimeReport', crimeReportSchema);
