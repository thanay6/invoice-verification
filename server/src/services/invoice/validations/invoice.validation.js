
const fs = require('fs/promises');

const validateInvoiceFile = async (req, res, next) => {
  try {
    if (!req.file) {
      const error = new Error('Invoice PDF file is required');
      error.statusCode = 400;
      throw error;
    }

    // Read the actual uploaded file signature
    const fileHandle = await fs.open(req.file.path, 'r');

    try {
      const buffer = Buffer.alloc(5);

      const { bytesRead } = await fileHandle.read(
        buffer,
        0,
        5,
        0
      );

      const signature = buffer
        .subarray(0, bytesRead)
        .toString('ascii');

      if (signature !== '%PDF-') {
        const error = new Error(
          'Invalid PDF file. Please upload a valid PDF document.'
        );

        error.statusCode = 400;
        throw error;
      }
    } finally {
      await fileHandle.close();
    }

    next();

  } catch (error) {
    // Delete invalid uploaded files
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    next(error);
  }
};

module.exports = {
  validateInvoiceFile,
};
