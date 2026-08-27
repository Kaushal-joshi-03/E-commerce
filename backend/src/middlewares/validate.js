import Joi from 'joi';
import ApiError from '../utils/ApiError.js';

export const validate = (schema) => {
  return (req, res, next) => {
    const validSchema = {};
    ['params', 'query', 'body'].forEach((key) => {
      if (schema[key]) {
        validSchema[key] = schema[key];
      }
    });

    const object = {};
    ['params', 'query', 'body'].forEach((key) => {
      if (schema[key]) {
        object[key] = req[key];
      }
    });

    const { value, error } = Joi.compile(validSchema)
      .prefs({ errors: { label: 'key' }, abortEarly: false, stripUnknown: true })
      .validate(object);

    if (error) {
      const errorMessages = error.details.map((details) => ({
        field: details.path.join('.').replace(/^(body|query|params)\./, ''),
        location: details.path[0],
        message: details.message.replace(/"/g, ''),
      }));
      return next(new ApiError(400, 'Validation Error', errorMessages));
    }

    // Assign validated and stripped fields back to req
    Object.assign(req, value);
    return next();
  };
};

export default validate;
