const mongoose = require('mongoose');


const ContactSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
name: String,
phone: String,
relation: String
});


module.exports = mongoose.model('Contact', ContactSchema);