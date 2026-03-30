// index.js
const express = require('express');
const mongoose = require('mongoose');
const reminderRoutes = require('./routes/reminderRoutes');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use('/api', reminderRoutes);

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(5005, () => console.log("🚀 Server running on port 5005"));
  })
  .catch(err => {
    console.error("❌ MongoDB connection error:", err);
  });
