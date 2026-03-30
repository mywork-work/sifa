// models/reminder.js
const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  medicine: String,
  times: [String],
  startDate: String,
  endDate: String,
  token: String,
   timeZone:String
});

module.exports = mongoose.model('Reminder', reminderSchema);
