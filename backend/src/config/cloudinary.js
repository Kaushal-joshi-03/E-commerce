import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.js';

if (env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
  console.log('[Cloudinary] Cloudinary SDK initialized successfully');
} else {
  console.warn('[Cloudinary] Cloudinary credentials not provided. Media upload will fallback to mock/local handling.');
}

export default cloudinary;
