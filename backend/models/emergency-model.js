// backend/models/Emergency.js
const mongoose = require('mongoose');

const EmergencySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  phone: { type: String }, // fallback
  type: { type: String, default: 'SOS' }, // 'SOS' or 'fall' etc.
  message: String,
  location: { lat: Number, lng: Number },
  contactsNotified: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Emergency', EmergencySchema);
