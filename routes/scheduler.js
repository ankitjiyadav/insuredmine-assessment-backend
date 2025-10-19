
const express = require('express');
const router = express.Router();
const schedule = require('node-schedule');
const ScheduledMessage = require('../models/ScheduledMessage');

router.post('/schedule-message', async (req, res) => {
  try {
    const { message, day, time } = req.body; // day: 'YYYY-MM-DD', time: 'HH:mm' (24hr)
    const dateTime = new Date(`${day}T${time}`);
    if (isNaN(dateTime.getTime())) return res.status(400).json({ error: 'Invalid date/time' });

    const scheduled = await ScheduledMessage.create({ message, scheduledAt: dateTime });

    schedule.scheduleJob(dateTime, async () => {
      await ScheduledMessage.findByIdAndUpdate(scheduled._id, { inserted: true });
      console.log('Inserted scheduled message:', scheduled._id);
    });

    res.json({ status: 'scheduled', scheduledAt: dateTime });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
