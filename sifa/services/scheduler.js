// const cron = require('node-cron');
// const moment = require('moment');
// const { sendNotification } = require('../firebase');

// const scheduleReminder = (reminder) => {
//     const { medicine, times, startDate, endDate, token } = reminder;

//     const start = moment(startDate, 'YYYY-MM-DD');
//     const end = moment(endDate, 'YYYY-MM-DD');


//     for (let date = moment(start); date.isSameOrBefore(end); date.add(1, 'days')) {
//         times.forEach(time => {
//             const [hour, minute] = time.split(':');
//             const cronTime = `${minute} ${hour} ${date.date()} ${date.month() + 1} *`;

//             cron.schedule(cronTime, () => {
//                 console.log(`🚨 Triggering reminder for ${medicine} at ${time} (${moment().format('YYYY-MM-DD HH:mm')})`);
//                 sendNotification(
//                     token,
//                     "💊 Medication Reminder",
//                     `Take your medicine: ${medicine} at ${time}`
//                 );
//             });
//         });
//     }
// };

// module.exports = { scheduleReminder };
const cron = require('node-cron');

const { sendNotification } = require('../firebase');



const moment = require('moment-timezone');


// Store scheduled jobs
const scheduledJobs = {};





const scheduleReminder = (reminder) => {
    const { medicine, times, startDate, endDate, token, timeZone } = reminder;

    const start = moment.tz(startDate, 'YYYY-MM-DD', timeZone);
    const end = moment.tz(endDate, 'YYYY-MM-DD', timeZone);

    const jobs = [];

    for (let date = moment(start); date.isSameOrBefore(end); date.add(1, 'day')) {
        times.forEach(time => {
            const [hour, minute] = time.split(':').map(Number);

            // Create time in user's time zone
            const userTime = moment.tz({
                year: date.year(),
                month: date.month(),
                day: date.date(),
                hour,
                minute
            }, timeZone);

            // Convert to server (local) time (or UTC)
            const serverTime = userTime.clone().tz(moment.tz.guess()); // Or use 'UTC'

            const cronTime = `${serverTime.minute()} ${serverTime.hour()} ${serverTime.date()} ${serverTime.month() + 1} *`;

            console.log(`🕓 Scheduling for user in [${timeZone}]: ${userTime.format()} → server time: ${serverTime.format()} → cron: ${cronTime}`);

            const job = cron.schedule(cronTime, () => {
                 sendNotification(
                    token,
                    "💊 Medication Reminder",
                    `Take your medicine: ${medicine} at ${time}`
                );

                console.log(`✅ Sent to [${token}] for [${medicine}] at ${serverTime.format()} (${timeZone} local: ${userTime.format()})`);
            });

            jobs.push(job);
        });
    }

    console.log(`✅ Scheduled total ${jobs.length} jobs for token: ${token}`);
};





const cancelReminder = (id) => {
    if (scheduledJobs[id]) {
        scheduledJobs[id].forEach(job => job.stop());
        delete scheduledJobs[id];
        console.log(`❌ Reminder with ID ${id} cancelled.`);
    } else {
        console.log(`⚠️ No scheduled jobs found for ID ${id}`);
    }
};

module.exports = { scheduleReminder, cancelReminder };
