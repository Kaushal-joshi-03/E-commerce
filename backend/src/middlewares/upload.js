import multer from 'multer';
import ApiError from '../utils/ApiError.js';

// Memory storage to process files directly into Cloudinary streams / buffer
const storage = multer.memoryStorage();

// File filter: accept standard image formats only
const imageFileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new ApiError(
        400,
        `Invalid file type '${file.mimetype}'. Only JPEG, PNG, WEBP, and GIF images are allowed.`
      ),
      false
    );
  }
};

export const uploadSingleImage = (fieldName = 'image') => {
  return multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
    fileFilter: imageFileFilter,
  }).single(fieldName);
};

export const uploadMultipleImages = (fieldName = 'images', maxCount = 5) => {
  return multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB per file
    fileFilter: imageFileFilter,
  }).array(fieldName, maxCount);
};

export default {
  uploadSingleImage,
  uploadMultipleImages,
};
