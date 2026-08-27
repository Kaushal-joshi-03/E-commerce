import cloudinary from '../config/cloudinary.js';
import { env } from '../config/env.js';

export const uploadToCloudinary = async (fileBuffer, folder = 'ecom', options = {}) => {
  // If Cloudinary is configured
  if (env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'auto',
          ...options,
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            format: result.format,
            bytes: result.bytes,
          });
        }
      );

      uploadStream.end(fileBuffer);
    });
  }

  // Fallback for development without Cloudinary credentials:
  // Convert buffer to data URI so functionality doesn't break
  const base64Data = fileBuffer.toString('base64');
  const mimeType = options.mimeType || 'image/jpeg';
  const dataUri = `data:${mimeType};base64,${base64Data}`;
  const mockPublicId = `mock_${folder}_${Date.now()}`;

  return {
    url: dataUri,
    publicId: mockPublicId,
    format: mimeType.split('/')[1] || 'jpeg',
    bytes: fileBuffer.length,
  };
};

export const deleteFromCloudinary = async (publicId) => {
  if (env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret && publicId && !publicId.startsWith('mock_')) {
    try {
      return await cloudinary.uploader.destroy(publicId);
    } catch (err) {
      console.error(`[Cloudinary] Delete failed for ${publicId}:`, err.message);
      return null;
    }
  }
  return null;
};

export default {
  uploadToCloudinary,
  deleteFromCloudinary,
};
