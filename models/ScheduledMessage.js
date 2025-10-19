
const { Schema, model } = require('mongoose');
const ScheduledMessageSchema = new Schema({
  message: String,
  scheduledAt: Date,
  inserted: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = model('ScheduledMessage', ScheduledMessageSchema);
