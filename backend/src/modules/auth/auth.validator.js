import Joi from 'joi';
import { ROLE_LIST } from '../../constants/roles.js';

export const registerSchema = {
  body: Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(128).required(),
    role: Joi.string().valid(...ROLE_LIST).default('CUSTOMER'),
    phone: Joi.string().trim().optional().allow(''),
    sellerDetails: Joi.object({
      storeName: Joi.string().trim().optional(),
      storeDescription: Joi.string().trim().optional(),
      businessTaxId: Joi.string().trim().optional(),
    }).optional(),
  }),
};

export const loginSchema = {
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};

export const refreshTokenSchema = {
  body: Joi.object({
    refreshToken: Joi.string().required(),
  }),
};

export const forgotPasswordSchema = {
  body: Joi.object({
    email: Joi.string().email().required(),
  }),
};

export const resetPasswordSchema = {
  body: Joi.object({
    token: Joi.string().required(),
    newPassword: Joi.string().min(6).max(128).required(),
  }),
};

export default {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};
