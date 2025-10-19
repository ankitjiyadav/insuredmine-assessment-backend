// Load environment variables at the very top
require('dotenv').config();

const express = require('express');
const app = express();
const connectDB = require('./utils/db');        // MongoDB connection helper
const uploadRoute = require('./routes/upload'); // Upload routes
const policyRoute = require('./routes/policy'); // Policy routes
const schedulerRoute = require('./routes/scheduler'); // Scheduler routes
const startCpuMonitor = require('./utils/cpuMonitor'); // CPU monitor utility

// Middleware to parse JSON
app.use(express.json());

// API Routes
app.use('/api/upload', uploadRoute);
app.use('/api/policy', policyRoute);
app.use('/api/scheduler', schedulerRoute);

// PORT from .env or default 4000
const PORT = process.env.PORT || 4000;

// Function to start server
(async () => {
  try {
    // Debug: Check if MONGO_URI is loaded correctly
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env file!');
    }
    console.log('Connecting to MongoDB...');
    
    // Connect to MongoDB
    await connectDB(process.env.MONGO_URI);

    console.log('MongoDB connected ✅');

    // Start CPU monitor
    startCpuMonitor(0.7, 5000);

    // Start Express server
    app.listen(PORT, () => console.log(`Server running on port ${PORT} ✅`));
  } catch (err) {
    console.error('Server failed to start ❌', err);
    process.exit(1);
  }
})();
