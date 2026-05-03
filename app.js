const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// สร้างโฟลเดอร์ uploads
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// ตั้งค่า multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }
});

// Serve static files
app.use(express.static('public'));

// Upload route
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  res.json({
    success: true,
    filename: req.file.filename,
    size: req.file.size,
    path: `/uploads/${req.file.filename}`
  });
});

// List files
app.get('/api/files', (req, res) => {
  fs.readdir('uploads', (err, files) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ files });
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});