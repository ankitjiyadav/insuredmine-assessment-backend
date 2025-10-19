
const { Schema, model } = require('mongoose');
const CarrierSchema = new Schema({
  company_name: String
}, { timestamps: true });
module.exports = model('Carrier', CarrierSchema);
