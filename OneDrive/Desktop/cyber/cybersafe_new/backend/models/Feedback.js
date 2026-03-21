const mongoose = require('mongoose');
const feedbackSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userUniqueId: { type: String },
  userName: { type: String },
  rating: { type: Number, min: 1, max: 5 },
  message: { type: String, required: true },
  category: { type: String, enum: ['general', 'alex', 'service', 'website', 'complaint'], default: 'general' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Feedback', feedbackSchema);
