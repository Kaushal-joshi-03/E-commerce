import Joi from 'joi';

export const createRazorpayOrderSchema = {
  body: Joi.object({
    orderId: Joi.string().hex().length(24).required(),
  }),
};

export const verifyPaymentSchema = {
  body: Joi.object({
    orderId: Joi.string().hex().length(24).required(),
    razorpayOrderId: Joi.string().required(),
    razorpayPaymentId: Joi.string().required(),
    razorpaySignature: Joi.string().required(),
  }),
};

export const mockPaymentSchema = {
  body: Joi.object({
    orderId: Joi.string().hex().length(24).required(),
  }),
};

export default {
  createRazorpayOrderSchema,
  verifyPaymentSchema,
  mockPaymentSchema,
};
