const mongoose = require('mongoose');


const contactSchema = new mongoose.Schema({
name: String,
phone: String,
relation: String
});


const userSchema = new mongoose.Schema({
name: { type: String, required: true },
phone: { type: String, required: true, unique: true },
role: { type: String, enum: ['senior','family','admin'], default: 'senior' },
contacts: [contactSchema],
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('User', userSchema);