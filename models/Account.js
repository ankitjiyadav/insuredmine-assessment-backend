
const { Schema, model } = require('mongoose');
const AccountSchema = new Schema({
  accountName: String,
  userId: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
module.exports = model('Account', AccountSchema);
