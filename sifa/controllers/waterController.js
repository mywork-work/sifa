// waterController.js
const { startReminder, stopReminder } = require('../services/waterReminder')

exports.toggleWaterReminder = async (req, res) => {
  const { token, status } = req.body; // status: true or false

  try {
    if (!token) return res.status(400).json({ error: "FCM token is required" });

    if (status === true) {
      startReminder(token);
      res.json({ message: "Water reminder started." });
    } else {
      stopReminder(token);
      res.json({ message: "Water reminder stopped." });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
};
