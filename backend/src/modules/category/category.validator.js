import Joi from 'joi';

export const createCategorySchema = {
  body: Joi.object({
    name: Joi.string().trim().min(2).max(100).required(),
    description: Joi.string().trim().max(500).optional().allow(''),
    parentCategory: Joi.string().hex().length(24).optional().allow(null, ''),
    order: Joi.number().integer().optional().default(0),
    isActive: Joi.boolean().optional().default(true),
  }),
};

export const updateCategorySchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    name: Joi.string().trim().min(2).max(100).optional(),
    description: Joi.string().trim().max(500).optional().allow(''),
    parentCategory: Joi.string().hex().length(24).optional().allow(null, ''),
    order: Joi.number().integer().optional(),
    isActive: Joi.boolean().optional(),
  }),
};

export const categoryIdParamSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
};

export const categorySlugParamSchema = {
  params: Joi.object({
    slug: Joi.string().required(),
  }),
};

export default {
  createCategorySchema,
  updateCategorySchema,
  categoryIdParamSchema,
  categorySlugParamSchema,
};
