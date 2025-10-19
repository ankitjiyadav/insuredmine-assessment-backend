const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { Worker } = require('worker_threads');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // folder only
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique name
  }
});

const uploads = multer({ storage });

// Upload route
router.post('/upload', uploads.single('file'), (req, res) => {
  console.log('req.file:', req.file); // debug

  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const filePath = req.file.path;
  const mongoURI = process.env.MONGO_URI;

  const worker = new Worker(path.join(__dirname, '..', 'worker', 'worker_upload.js'), {
    workerData: { filePath, mongoURI }
  });

  worker.on('message', msg => console.log('worker msg', msg));
  worker.on('error', err => console.error('worker error', err));
  worker.on('exit', code => console.log('worker exit', code));

  res.json({ status: 'processing', file: req.file.originalname });
});

module.exports = router;
