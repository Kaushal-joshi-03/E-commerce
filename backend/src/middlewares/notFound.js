import ApiError from '../utils/ApiError.js';

export const notFound = (req, res, next) => {
  next(ApiError.notFound(`Endpoint '${req.originalUrl}' on method ${req.method} does not exist on this server.`));
};

export default notFound;
