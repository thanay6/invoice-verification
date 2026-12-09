
const AppDataSource = require('../config/database');

const getHealth = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'AI Invoice Verification API is running',
    data: {
      server: 'healthy',
      database: AppDataSource.isInitialized
        ? 'connected'
        : 'disconnected',
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
    },
  });
};

module.exports = {
  getHealth,
};
