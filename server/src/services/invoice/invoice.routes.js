
const express = require('express');

const invoiceController = require('./invoice.controller');

const { upload } = require('../../config/invoice.multer');

const { validateInvoiceFile, } = require('./validations/invoice.validation');

const router = express.Router();

// Public invoice upload API
router.post('/upload', upload.single('invoice'), validateInvoiceFile, invoiceController.uploadInvoice);

module.exports = router;
