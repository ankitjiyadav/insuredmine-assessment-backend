
const { Schema, model } = require('mongoose');
const AgentSchema = new Schema({
  agentName: { type: String, required: true }
}, { timestamps: true });
module.exports = model('Agent', AgentSchema);
