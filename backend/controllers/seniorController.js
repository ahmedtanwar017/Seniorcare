const IotData = require('../models/iot-model');
const Emergency = require('../models/emergency-model');
const User = require('../models/user-model');
const notify = require('../utils/notify');


// resolve user by x-user-id header or phone in body/query
const resolveUser = async (req) => {
const userId = req.headers['x-user-id'];
const phone = req.body.userPhone || req.body.phone || req.query.phone;
if (userId) return await User.findById(userId);
if (phone) return await User.findOne({ phone });
return null;
};


exports.addContact = async (req, res) => {
try {
const user = await resolveUser(req);
if (!user) return res.status(404).json({ message: 'User not found' });
const { name, phone, relation } = req.body;
user.contacts = user.contacts || [];
user.contacts.push({ name, phone, relation });
await user.save();
res.status(201).json(user.contacts);
} catch (err) {
res.status(500).json({ message: err.message });
}
};


exports.getContacts = async (req, res) => {
try {
const user = await resolveUser(req);
if (!user) return res.status(404).json({ message: 'User not found' });
res.json(user.contacts || []);
} catch (err) {
res.status(500).json({ message: err.message });
}
};


exports.triggerSos = async (req, res) => {
try {
const user = await resolveUser(req);
const { message, location } = req.body;
const phone = user ? user.phone : (req.body.userPhone || null);
const contactPhones = (user && user.contacts) ? user.contacts.map(c => c.phone) : (req.body.contacts || []);


const emergency = new Emergency({
user: user ? user._id : null,
phone,
type: 'SOS',
message,
location,
contactsNotified: contactPhones
});
await emergency.save();


if (contactPhones && contactPhones.length) {
const text = `SOS from ${user ? user.name : phone}: ${message || 'Help needed'} ${location ? `Location: ${location.lat},${location.lng}` : ''}`;
await notify.sendSmsToList(contactPhones, text);
}


res.status(201).json({ message: 'SOS triggered', emergency });
} catch (err) {
res.status(500).json({ message: err.message });
}
};


exports.ingestIot = async (req, res) => {
try {
const user = await resolveUser(req);
const phone = user ? user.phone : (req.body.userPhone || req.body.phone || null);
const { type, payload } = req.body;


const doc = new IotData({ user: user ? user._id : null, phone, type, payload });
await doc.save();


if (type === 'fall' || (payload && payload.sos)) {
const contacts = (user && user.contacts) ? user.contacts.map(c => c.phone) : (payload?.contacts || []);
const emergency = new Emergency({
user: user ? user._id : null,
phone,
type: type === 'fall' ? 'fall' : 'IoT-SOS',
message: payload?.message || 'Auto-detected emergency',
location: payload?.location || null,
contactsNotified: contacts
});
await emergency.save();
if (contacts && contacts.length) {
const txt = `Auto SOS (${type}) from ${user ? user.name : phone}. Location: ${payload?.location ? `${payload.location.lat},${payload.location.lng}` : 'unknown'}`;
await notify.sendSmsToList(contacts, txt);
}
}


res.status(201).json({ message: 'IoT data saved', data: doc });
} catch (err) {
res.status(500).json({ message: err.message });
}
};


exports.getIotData = async (req, res) => {
try {
const user = await resolveUser(req);
const phone = user ? user.phone : (req.query.phone || null);
if (!user && !phone) return res.status(400).json({ message: 'Provide x-user-id header or phone query' });


const q = user ? { user: user._id } : { phone };
const items = await IotData.find(q).sort({ timestamp: -1 }).limit(200);
res.json(items);
} catch (err) {
    res.status(500).json({ message: err.message });
}
}