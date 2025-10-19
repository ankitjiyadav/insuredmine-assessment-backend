
const mongoose = require('mongoose');
const connectDB = async (mongoURI) => {
  await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('MongoDB connected');
};
module.exports = connectDB;
