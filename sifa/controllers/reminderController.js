const Reminder = require('../model/reminder');
const { scheduleReminder , cancelReminder} = require('../services/scheduler');

exports.setReminder = async (req, res) => {
    try {
        const { medicine, times, startDate, endDate, token,timeZone } = req.body;

        console.log('📥 Received reminder request:');
        console.log(`📌 Medicine: ${medicine}`);
        console.log(`🕒 Times: ${times}`);
        console.log(`📆 Start: ${startDate} - End: ${endDate}`);
        console.log(`📲 Token: ${token}`);
        console.log(`timezone ${timeZone}`)

        const reminder = await Reminder.create({ medicine, times, startDate, endDate, token,timeZone  });

        scheduleReminder(reminder);

        res.status(200).json({ message: '✅ Reminder scheduled successfully.',reminder });
    } catch (err) {
        console.error('❌ Error setting reminder:', err);
        res.status(500).json({ error: err.message });
    }
};
exports.deleteReminder = async (req, res) => {
    try {
        const { id } = req.params;

        const reminder = await Reminder.findByIdAndDelete(id);
        if (!reminder) return res.status(404).json({ error: 'Reminder not found' });

        cancelReminder(id);

        res.status(200).json({ message: 'Reminder deleted and job cancelled successfully.' });
    } catch (err) {
        console.error('❌ Error deleting reminder:', err);
        res.status(500).json({ error: err.message });
    }
};




exports.updateReminder = async (req, res) => {
    try {
        const reminderId = req.params.id;
        console.log('🔄 Updating reminder:', reminderId);

        const { medicine, times, startDate, endDate, token,timeZone } = req.body;
        console.log(req.body)

        const reminder = await Reminder.findById(reminderId);
        if (!reminder) {
            return res.status(404).json({ message: 'Reminder not found' });
        }

        // Cancel old cron jobs
        cancelReminder(reminderId); // Only pass ID

        // Update reminder data
        reminder.medicine = medicine;
        reminder.times = times;
        reminder.startDate = startDate;
        reminder.endDate = endDate;
        reminder.token = token;
        reminder.timeZone=timeZone

        await reminder.save();

        // Schedule new cron jobs with updated data
        scheduleReminder({
            _id: reminder._id.toString(), // needed for job tracking
            medicine,
            times,
            startDate,
            endDate,
            token,
            timeZone
        });

        res.json({
            message: '✅ Reminder updated and rescheduled successfully.',
            reminder
        });

    } catch (err) {
        console.error('❌ Error updating reminder:', err);
        res.status(500).json({ message: 'Server error' });
    }
};


