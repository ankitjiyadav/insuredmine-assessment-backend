
const { Schema, model } = require('mongoose');
const UserSchema = new Schema({
  firstName: String,
  dob: Date,
  address: String,
  phoneNumber: String,
  state: String,
  zipCode: String,
  email: { type: String, index: true },
  gender: String,
  userType: String
}, { timestamps: true });
module.exports = model('User', UserSchema);
