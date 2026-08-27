import Joi from 'joi';
import { ORDER_STATUS_LIST, PAYMENT_PROVIDERS } from '../../constants/orderStatus.js';

export const createOrderSchema = {
  body: Joi.object({
    shippingAddress: Joi.object({
      recipientName: Joi.string().trim().required(),
      street: Joi.string().trim().required(),
      city: Joi.string().trim().required(),
      state: Joi.string().trim().required(),
      postalCode: Joi.string().trim().required(),
      country: Joi.string().trim().default('India'),
      phone: Joi.string().trim().required(),
    }).required(),
    paymentProvider: Joi.string()
      .valid(...Object.values(PAYMENT_PROVIDERS))
      .default('RAZORPAY'),
  }),
};

export const updateOrderStatusSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    status: Joi.string().valid(...ORDER_STATUS_LIST).required(),
    note: Joi.string().trim().optional().allow(''),
    trackingNumber: Joi.string().trim().optional().allow(''),
  }),
};

export const cancelOrderSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    reason: Joi.string().trim().min(5).max(500).required(),
  }),
};

export const orderIdParamSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
};

export const orderQuerySchema = {
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    status: Joi.string().valid(...ORDER_STATUS_LIST).optional(),
    search: Joi.string().trim().optional(),
    startDate: Joi.date().optional(),
    endDate: Joi.date().optional(),
  }),
};

export default {
  createOrderSchema,
  updateOrderStatusSchema,
  cancelOrderSchema,
  orderIdParamSchema,
  orderQuerySchema,
};
