const axios = require('axios');


const provider = process.env.NOTIFY_PROVIDER || 'console';


exports.sendSmsToList = async (phones = [], message = '') => {
try {
if (provider === 'twilio') {
// Twilio implementation
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const from = process.env.TWILIO_FROM;
if (!accountSid || !authToken || !from) {
console.warn('Twilio not configured - falling back to console');
} else {
const qs = (data) => Object.keys(data).map(k => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`).join('&');
for (const to of phones) {
const body = qs({ To: to, From: from, Body: message });
await axios.post(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, body, {
auth: { username: accountSid, password: authToken },
headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
});
}
return true;
}
}


// default fallback: console log
phones.forEach(p => console.log(`[SMS] ${p}: ${message}`));
return true;
} catch (err) {
console.error('Notify error', err.message);
return false;
}
};