
const fs = require('fs/promises');

const invoiceService = require('./invoice.service');

const uploadInvoice = async (req, res, next) => {
  try {
    const invoice = await invoiceService.createInvoice(req.file);

    return res.status(201).json({
      success: true,
      message: 'Invoice uploaded successfully',

      data: invoice,
    });

  } catch (error) {
    // Remove uploaded file if database operation fails
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    next(error);
  }
};

module.exports = {
  uploadInvoice,
};
