// reminderManager.js
const cron = require('node-cron');
const { sendNotification } = require('../firebase')

const reminderTasks = new Map();

function startReminder(token) {
  if (reminderTasks.has(token)) {
    console.log('Reminder already running for this token.');
    return;
  }

  // Every 2 hours (e.g., 1:00, 3:00, 5:00, ..., 23:00)
  const task = cron.schedule('0 */2 * * *', () => {
    sendNotification(token, "🚰 Water Reminder", "Time to drink water and stay hydrated!");
  });

  reminderTasks.set(token, task);
  console.log(`Started reminder for token: ${token}`);
}

function stopReminder(token) {
  const task = reminderTasks.get(token);
  if (task) {
    task.stop();
    reminderTasks.delete(token);
    console.log(`Stopped reminder for token: ${token}`);
  } else {
    console.log('No active reminder for this token.');
  }
}

module.exports = {
  startReminder,
  stopReminder,
};
