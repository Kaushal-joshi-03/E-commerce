import Joi from 'joi';
import { RETURN_STATUS_LIST } from '../../constants/returnStatus.js';

export const createReturnSchema = {
  body: Joi.object({
    orderId: Joi.string().hex().length(24).required(),
    items: Joi.array()
      .items(
        Joi.object({
          product: Joi.string().hex().length(24).required(),
          variantSku: Joi.string().trim().optional().allow(null, ''),
          quantity: Joi.number().integer().min(1).required(),
        })
      )
      .min(1)
      .required(),
    reason: Joi.string().trim().min(5).max(500).required(),
  }),
};

export const updateReturnStatusSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    status: Joi.string().valid(...RETURN_STATUS_LIST).required(),
    adminNotes: Joi.string().trim().optional().allow(''),
  }),
};

export const returnIdParamSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
};

export const returnQuerySchema = {
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    status: Joi.string().valid(...RETURN_STATUS_LIST).optional(),
  }),
};

export default {
  createReturnSchema,
  updateReturnStatusSchema,
  returnIdParamSchema,
  returnQuerySchema,
};
