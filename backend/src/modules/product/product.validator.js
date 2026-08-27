import Joi from 'joi';

export const createProductSchema = {
  body: Joi.object({
    title: Joi.string().trim().min(3).max(200).required(),
    sku: Joi.string().trim().uppercase().required(),
    description: Joi.string().trim().min(10).required(),
    brand: Joi.string().hex().length(24).required(),
    category: Joi.string().hex().length(24).required(),
    price: Joi.number().min(0).required(),
    discountPrice: Joi.number().min(0).optional().allow(null),
    stock: Joi.number().integer().min(0).default(0),
    isFeatured: Joi.boolean().default(false),
    isActive: Joi.boolean().default(true),
    variants: Joi.alternatives().try(
      Joi.string(), // json string if multipart form-data
      Joi.array().items(
        Joi.object({
          sku: Joi.string().trim().uppercase().required(),
          name: Joi.string().trim().required(),
          price: Joi.number().min(0).required(),
          stock: Joi.number().integer().min(0).default(0),
          attributes: Joi.object().optional(),
        })
      )
    ).optional(),
    specifications: Joi.alternatives().try(
      Joi.string(), // json string if multipart
      Joi.array().items(
        Joi.object({
          key: Joi.string().trim().required(),
          value: Joi.string().trim().required(),
        })
      )
    ).optional(),
  }),
};

export const updateProductSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    title: Joi.string().trim().min(3).max(200).optional(),
    sku: Joi.string().trim().uppercase().optional(),
    description: Joi.string().trim().min(10).optional(),
    brand: Joi.string().hex().length(24).optional(),
    category: Joi.string().hex().length(24).optional(),
    price: Joi.number().min(0).optional(),
    discountPrice: Joi.number().min(0).optional().allow(null),
    stock: Joi.number().integer().min(0).optional(),
    isFeatured: Joi.boolean().optional(),
    isActive: Joi.boolean().optional(),
    variants: Joi.alternatives().try(
      Joi.string(),
      Joi.array().items(
        Joi.object({
          sku: Joi.string().trim().uppercase().required(),
          name: Joi.string().trim().required(),
          price: Joi.number().min(0).required(),
          stock: Joi.number().integer().min(0).default(0),
          attributes: Joi.object().optional(),
        })
      )
    ).optional(),
    specifications: Joi.alternatives().try(
      Joi.string(),
      Joi.array().items(
        Joi.object({
          key: Joi.string().trim().required(),
          value: Joi.string().trim().required(),
        })
      )
    ).optional(),
  }),
};

export const productIdParamSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
};

export const productSlugParamSchema = {
  params: Joi.object({
    slug: Joi.string().required(),
  }),
};

export const productQuerySchema = {
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(12),
    search: Joi.string().trim().optional().allow(''),
    category: Joi.string().optional().allow(''),
    brand: Joi.string().optional().allow(''),
    minPrice: Joi.number().min(0).optional(),
    maxPrice: Joi.number().min(0).optional(),
    minRating: Joi.number().min(0).max(5).optional(),
    inStock: Joi.alternatives().try(Joi.boolean(), Joi.string().valid('true', 'false')).optional(),
    seller: Joi.string().hex().length(24).optional(),
    isFeatured: Joi.alternatives().try(Joi.boolean(), Joi.string().valid('true', 'false')).optional(),
    isActive: Joi.alternatives().try(Joi.boolean(), Joi.string().valid('true', 'false')).optional(),
    sortBy: Joi.string().valid('newest', 'oldest', 'price_asc', 'price_desc', 'rating', 'popular').default('newest'),
  }),
};

export const addReviewSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    rating: Joi.number().integer().min(1).max(5).required(),
    reviewText: Joi.string().trim().max(1000).optional().allow(''),
  }),
};

export default {
  createProductSchema,
  updateProductSchema,
  productIdParamSchema,
  productSlugParamSchema,
  productQuerySchema,
  addReviewSchema,
};
