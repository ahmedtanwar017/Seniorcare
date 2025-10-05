// backend/models/IotData.js
const mongoose = require('mongoose');

const IotDataSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  phone: { type: String }, // optional phone if user id not used
  timestamp: { type: Date, default: Date.now },
  type: { type: String }, // 'heart','fall','location','steps', etc.
  payload: mongoose.Schema.Types.Mixed
});

module.exports = mongoose.model('IotData', IotDataSchema);
