
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const env = require('../config/env');

// Resolve upload directory relative to server root
const serverRoot = path.resolve(__dirname, '../../');

const uploadDirectory = path.resolve(
  serverRoot,
  env.INVOICE_UPLOAD_DIR
);

// Create upload directory if it doesn't exist
fs.mkdirSync(uploadDirectory, { recursive: true });

// Generate a safe filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const originalName = path.parse(file.originalname).name;

    const safeName = originalName
      .normalize('NFKD')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 80) || 'invoice';

    const timestamp = new Date()
      .toISOString()
      .replace(/[-:.TZ]/g, '');

    const uniqueId = require('crypto').randomUUID();

    const fileName = `${safeName}_${timestamp}_${uniqueId}.pdf`;

    cb(null, fileName);
  },
});

// Validate uploaded file
const fileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase();

  if (
    extension !== '.pdf' ||
    file.mimetype !== 'application/pdf'
  ) {
    const error = new Error('Only PDF files are allowed');
    error.statusCode = 400;

    return cb(error);
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,

  limits: {
    fileSize: env.MAX_INVOICE_FILE_SIZE,
    files: 1,
  },
});

module.exports = {
  upload,
  uploadDirectory,
};
