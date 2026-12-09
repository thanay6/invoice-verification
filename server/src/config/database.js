require('dotenv').config();
const { DataSource } = require('typeorm');
const env = require('./env');
const Invoice = require('../entities/Invoice');

const AppDataSource = new DataSource({
  type: 'postgres',

  host: env.DB_HOST,
  port: env.DB_PORT,
  username: env.DB_USERNAME,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,

  synchronize: false,
  logging: env.NODE_ENV === 'development',

  entities: [
    Invoice
  ],

  migrations: [
    __dirname + '/../migrations/**/*.js',
  ],

  migrationsTableName: 'typeorm_migrations',
});

module.exports = AppDataSource;
