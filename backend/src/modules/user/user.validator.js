import Joi from 'joi';
import { ROLE_LIST } from '../../constants/roles.js';

export const updateProfileSchema = {
  body: Joi.object({
    name: Joi.string().trim().min(2).max(100).optional(),
    phone: Joi.string().trim().allow('').optional(),
    sellerDetails: Joi.object({
      storeName: Joi.string().trim().optional(),
      storeDescription: Joi.string().trim().optional(),
      businessTaxId: Joi.string().trim().optional(),
    }).optional(),
  }),
};

export const changePasswordSchema = {
  body: Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().min(6).max(128).required(),
  }),
};

export const addressSchema = {
  body: Joi.object({
    recipientName: Joi.string().trim().required(),
    street: Joi.string().trim().required(),
    city: Joi.string().trim().required(),
    state: Joi.string().trim().required(),
    postalCode: Joi.string().trim().required(),
    country: Joi.string().trim().default('India'),
    phone: Joi.string().trim().required(),
    isDefault: Joi.boolean().default(false),
  }),
};

export const updateAddressSchema = {
  params: Joi.object({
    addressId: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    recipientName: Joi.string().trim().optional(),
    street: Joi.string().trim().optional(),
    city: Joi.string().trim().optional(),
    state: Joi.string().trim().optional(),
    postalCode: Joi.string().trim().optional(),
    country: Joi.string().trim().optional(),
    phone: Joi.string().trim().optional(),
    isDefault: Joi.boolean().optional(),
  }),
};

export const addressIdParamSchema = {
  params: Joi.object({
    addressId: Joi.string().hex().length(24).required(),
  }),
};

export const adminUserQuerySchema = {
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    role: Joi.string().valid(...ROLE_LIST).optional(),
    search: Joi.string().trim().optional(),
    isActive: Joi.boolean().optional(),
  }),
};

export const adminUpdateUserRoleSchema = {
  params: Joi.object({
    userId: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    role: Joi.string().valid(...ROLE_LIST).required(),
  }),
};

export const applySellerSchema = {
  body: Joi.object({
    storeName: Joi.string().trim().min(2).max(100).required(),
    storeDescription: Joi.string().trim().max(500).required(),
    businessTaxId: Joi.string().trim().required(),
  }),
};

export default {
  updateProfileSchema,
  changePasswordSchema,
  addressSchema,
  updateAddressSchema,
  addressIdParamSchema,
  adminUserQuerySchema,
  adminUpdateUserRoleSchema,
  applySellerSchema,
};
