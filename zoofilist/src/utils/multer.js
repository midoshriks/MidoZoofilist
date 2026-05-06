// utils/multer.js
const multer = require('multer');
const path = require('path');

// Use memory storage for uploading to ImageKit, S3, etc.
const storage = multer.memoryStorage();

// Optional: validate file type
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp', 'image/svg+xml', 'application/json'];
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file type'), false);
  }
};

// Optional: set file size limit
const limits = {
  fileSize: 5 * 1024 * 1024, // 5MB
};

const upload = multer({
  storage,
  fileFilter,
  limits,
});

module.exports = upload;
