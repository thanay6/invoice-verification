
const express = require('express');

// const healthRoutes = require('./health.routes');

const invoiceRoutes = require('../services/invoice/invoice.routes');

const router = express.Router();

const { getHealth } = require('../controllers/health.controller');

router.get('/', getHealth);
router.use('/invoices', invoiceRoutes);

module.exports = router;
