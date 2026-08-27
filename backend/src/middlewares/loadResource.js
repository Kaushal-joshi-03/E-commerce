import mongoose from 'mongoose';
import ApiError from '../utils/ApiError.js';

export const loadResource = (Model, resourceName, idParam = 'id', populateFields = '') => {
  return async (req, res, next) => {
    try {
      const id = req.params[idParam];

      if (!id || !mongoose.Types.ObjectId.isValid(id)) {
        return next(ApiError.badRequest(`Invalid ${resourceName} ID format: '${id}'`));
      }

      let query = Model.findById(id);
      if (populateFields) {
        query = query.populate(populateFields);
      }

      const entity = await query;
      if (!entity) {
        return next(ApiError.notFound(`${resourceName} with ID '${id}' not found`));
      }

      req[resourceName.toLowerCase()] = entity;
      next();
    } catch (err) {
      next(err);
    }
  };
};

export default loadResource;
