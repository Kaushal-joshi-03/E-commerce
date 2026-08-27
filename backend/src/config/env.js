import dotenv from 'dotenv';
import Joi from 'joi';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const envVarsSchema = Joi.object({
  PORT: Joi.number().default(5000),
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  CORS_ORIGIN: Joi.string().default('*'),
  MONGO_URI: Joi.string().required().description('MongoDB connection URI'),
  JWT_ACCESS_SECRET: Joi.string().min(16).required().description('JWT Access Token Secret'),
  JWT_ACCESS_EXPIRY: Joi.string().default('15m').description('JWT Access Token Expiry (e.g. 15m)'),
  JWT_REFRESH_SECRET: Joi.string().min(16).required().description('JWT Refresh Token Secret'),
  JWT_REFRESH_EXPIRY: Joi.string().default('7d').description('JWT Refresh Token Expiry (e.g. 7d)'),
  CLOUDINARY_CLOUD_NAME: Joi.string().allow('').default(''),
  CLOUDINARY_API_KEY: Joi.string().allow('').default(''),
  CLOUDINARY_API_SECRET: Joi.string().allow('').default(''),
  RAZORPAY_KEY_ID: Joi.string().allow('').default(''),
  RAZORPAY_KEY_SECRET: Joi.string().allow('').default(''),
  RAZORPAY_WEBHOOK_SECRET: Joi.string().allow('').default(''),
  ADMIN_EMAIL: Joi.string().email().default('admin@ecom.com'),
  ADMIN_PASSWORD: Joi.string().default('Admin@123456'),
}).unknown();

const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
  throw new Error(`Environment config validation error: ${error.message}`);
}

export const env = {
  port: envVars.PORT,
  nodeEnv: envVars.NODE_ENV,
  corsOrigin: envVars.CORS_ORIGIN,
  mongoUri: envVars.MONGO_URI,
  jwt: {
    accessSecret: envVars.JWT_ACCESS_SECRET,
    accessExpiry: envVars.JWT_ACCESS_EXPIRY,
    refreshSecret: envVars.JWT_REFRESH_SECRET,
    refreshExpiry: envVars.JWT_REFRESH_EXPIRY,
  },
  cloudinary: {
    cloudName: envVars.CLOUDINARY_CLOUD_NAME,
    apiKey: envVars.CLOUDINARY_API_KEY,
    apiSecret: envVars.CLOUDINARY_API_SECRET,
  },
  razorpay: {
    keyId: envVars.RAZORPAY_KEY_ID,
    keySecret: envVars.RAZORPAY_KEY_SECRET,
    webhookSecret: envVars.RAZORPAY_WEBHOOK_SECRET,
  },
  admin: {
    email: envVars.ADMIN_EMAIL,
    password: envVars.ADMIN_PASSWORD,
  },
};

export default env;
