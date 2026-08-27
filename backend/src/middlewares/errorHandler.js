import { env } from '../config/env.js';
import ApiError from '../utils/ApiError.js';

export const errorHandler = (err, req, res, next) => {
  let error = err;

  // Transform non-ApiError to ApiError
  if (!(error instanceof ApiError)) {
    let statusCode = error.statusCode || 500;
    let message = error.message || 'Internal Server Error';
    let errors = [];

    // Mongoose CastError (Bad ObjectId)
    if (error.name === 'CastError') {
      statusCode = 400;
      message = `Invalid format for field '${error.path}': '${error.value}'`;
    }

    // Mongoose Duplicate Key Error (E11000)
    if (error.code === 11000) {
      statusCode = 409;
      const field = Object.keys(error.keyValue || {})[0] || 'field';
      message = `Duplicate value entered for '${field}'. Please use another value.`;
      errors = [{ field, message: `${field} already exists` }];
    }

    // Mongoose Validation Error
    if (error.name === 'ValidationError') {
      statusCode = 400;
      message = 'Validation failed';
      errors = Object.values(error.errors || {}).map((e) => ({
        field: e.path,
        message: e.message,
      }));
    }

    // JWT Error
    if (error.name === 'JsonWebTokenError') {
      statusCode = 401;
      message = 'Invalid authentication token';
    }

    // JWT Expired Error
    if (error.name === 'TokenExpiredError') {
      statusCode = 401;
      message = 'Authentication token has expired';
    }

    // Multer Errors
    if (error.name === 'MulterError') {
      statusCode = 400;
      if (error.code === 'LIMIT_FILE_SIZE') {
        message = 'File size limit exceeded. Maximum allowed size is 5MB.';
      } else if (error.code === 'LIMIT_UNEXPECTED_FILE') {
        message = `Unexpected file field '${error.field}'.`;
      }
    }

    error = new ApiError(statusCode, message, errors, err.stack);
  }

  const response = {
    success: false,
    statusCode: error.statusCode || 500,
    message: error.message || 'Internal Server Error',
    errors: error.errors || [],
    ...(env.nodeEnv === 'development' && { stack: error.stack }),
  };

  if (env.nodeEnv === 'development') {
    console.error(`[Error Handler] ${req.method} ${req.originalUrl} -> ${error.statusCode}: ${error.message}`);
    if (error.errors && error.errors.length > 0) {
      console.error('Validation Details:', error.errors);
    }
  }

  return res.status(error.statusCode || 500).json(response);
};

export default errorHandler;
