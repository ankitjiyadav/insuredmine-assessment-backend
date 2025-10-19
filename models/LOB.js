
const { Schema, model } = require('mongoose');
const LOBSchema = new Schema({
  category_name: String
}, { timestamps: true });
module.exports = model('LOB', LOBSchema);
