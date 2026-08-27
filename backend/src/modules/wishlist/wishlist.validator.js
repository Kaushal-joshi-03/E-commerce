import Joi from 'joi';

export const productIdParamSchema = {
  params: Joi.object({
    productId: Joi.string().hex().length(24).required(),
  }),
};

export default {
  productIdParamSchema,
};
