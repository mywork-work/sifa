// routes/reminderRoutes.js
const express = require('express');
const router = express.Router();
const { setReminder,deleteReminder,updateReminder } = require('../controllers/reminderController');
const { toggleWaterReminder } = require('../controllers/waterController');

router.post('/reminder', setReminder);
router.post('/toggle-water-reminder', toggleWaterReminder);
router.delete('/reminder/:id', deleteReminder);
router.put('/reminder/:id', updateReminder);

module.exports = router;
