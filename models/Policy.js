
const { Schema, model } = require('mongoose');
const PolicySchema = new Schema({
  policy_number: String,
  policy_start_date: Date,
  policy_end_date: Date,
  policy_category: { type: Schema.Types.ObjectId, ref: 'LOB' },
  company_collection_id: { type: Schema.Types.ObjectId, ref: 'Carrier' },
  user_id: { type: Schema.Types.ObjectId, ref: 'User' },
  account_id: { type: Schema.Types.ObjectId, ref: 'Account' },
  agent_id: { type: Schema.Types.ObjectId, ref: 'Agent' }
}, { timestamps: true });
module.exports = model('Policy', PolicySchema);
