import Joi from 'joi';

export const createBrandSchema = {
  body: Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),
    description: Joi.string().trim().max(500).optional().allow(''),
    website: Joi.string().uri().optional().allow(''),
    isActive: Joi.boolean().optional().default(true),
  }),
};

export const updateBrandSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    name: Joi.string().trim().min(2).max(100).optional(),
    description: Joi.string().trim().max(500).optional().allow(''),
    website: Joi.string().uri().optional().allow(''),
    isActive: Joi.boolean().optional(),
  }),
};

export const brandIdParamSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
};

export const brandSlugParamSchema = {
  params: Joi.object({
    slug: Joi.string().required(),
  }),
};

export default {
  createBrandSchema,
  updateBrandSchema,
  brandIdParamSchema,
  brandSlugParamSchema,
};
