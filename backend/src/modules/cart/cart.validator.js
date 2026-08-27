import Joi from 'joi';

export const addToCartSchema = {
  body: Joi.object({
    productId: Joi.string().hex().length(24).required(),
    quantity: Joi.number().integer().min(1).default(1),
    variantSku: Joi.string().trim().optional().allow(null, ''),
  }),
};

export const updateQuantitySchema = {
  params: Joi.object({
    itemId: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    quantity: Joi.number().integer().min(1).required(),
  }),
};

export const itemIdParamSchema = {
  params: Joi.object({
    itemId: Joi.string().hex().length(24).required(),
  }),
};

export const applyCouponSchema = {
  body: Joi.object({
    couponCode: Joi.string().trim().uppercase().required(),
  }),
};

export default {
  addToCartSchema,
  updateQuantitySchema,
  itemIdParamSchema,
  applyCouponSchema,
};
