
const Joi = require('joi');

const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  PORT: Joi.number()
    .port()
    .default(5000),

  API_PREFIX: Joi.string()
    .default('/api/v1'),

  DB_HOST: Joi.string().required(),

  DB_PORT: Joi.number()
    .port()
    .default(5432),

  DB_NAME: Joi.string().required(),

  DB_USERNAME: Joi.string().required(),

  DB_PASSWORD: Joi.string().allow('').required(),
  
  INVOICE_UPLOAD_DIR: Joi.string()
    .default('uploads/invoice'),

  MAX_INVOICE_FILE_SIZE: Joi.number()
    .integer()
    .min(1)
    .default(10485760),

  CLIENT_URL: Joi.string()
    .required()
    .custom((value, helpers) => {
      const urls = value.split(',').map(url => url.trim());

      const { error } = Joi.array()
        .items(Joi.string().uri())
        .min(1)
        .validate(urls);

      if (error) {
        return helpers.error('any.invalid');
      }

      return urls;
    }),
}).unknown();

const { error, value } = envSchema.validate(process.env, {
  abortEarly: false,
  convert: true,
});

if (error) {
  throw new Error(
    `Environment validation failed:\n${error.message}`
  );
}

module.exports = value;
