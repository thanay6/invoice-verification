
require('dotenv').config();

const env = require('./config/env');
const app = require('./app');
const AppDataSource = require('./config/database');

const startServer = async () => {
  try {
    // Initialize PostgreSQL connection
    await AppDataSource.initialize();

    console.log('PostgreSQL connected successfully');

    // Start Express server
    app.listen(env.PORT, () => {
      console.log('------------------------------------');
      console.log('AI Invoice Verification API');
      console.log(`Environment: ${env.NODE_ENV}`);
      console.log(`Port: ${env.PORT}`);
      console.log(
        `URL: http://localhost:${env.PORT}${env.API_PREFIX}`
      );
      console.log('------------------------------------');
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
