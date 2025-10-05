const express = require('express');
const router = express.Router();
const senior = require('../controllers/seniorController');


router.post('/contacts', senior.addContact);
router.get('/contacts', senior.getContacts);
router.post('/sos', senior.triggerSos);
router.post('/iot/ingest', senior.ingestIot);
router.get('/iot', senior.getIotData);


module.exports = router;