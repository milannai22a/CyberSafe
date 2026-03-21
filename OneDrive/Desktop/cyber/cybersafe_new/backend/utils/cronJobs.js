const { sendEmail, emailTemplates } = require('./email');

const checkStaleComplaints = async () => {
  try {
    const Complaint = require('../models/Complaint');
    console.log('🔍 Running stale complaint check...');
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const staleComplaints = await Complaint.find({
      isResolved: false,
      nccStatus: { $in: ['Submitted to NCC', 'Under Investigation', 'Approved'] },
      createdAt: { $lt: sevenDaysAgo },
      $or: [{ lastReminderSent: null }, { lastReminderSent: { $lt: new Date(Date.now() - 7*24*60*60*1000) } }]
    });
    for (const complaint of staleComplaints) {
      const daysSince = Math.floor((Date.now() - complaint.createdAt) / (1000*60*60*24));
      await sendEmail(process.env.ADMIN_EMAIL, emailTemplates.adminReminderStale(complaint.complaintId, complaint.username, daysSince));
      complaint.lastReminderSent = new Date();
      complaint.reminderCount += 1;
      if (complaint.reminderCount >= 2) {
        complaint.nccStatus = 'Submitted to NCC';
        complaint.resubmitCount += 1;
      }
      await complaint.save();
    }
    console.log(`✅ Checked ${staleComplaints.length} stale complaints`);
  } catch (error) {
    console.error('Cron job error:', error.message);
  }
};

module.exports = { checkStaleComplaints };
