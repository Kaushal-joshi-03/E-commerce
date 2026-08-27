import Joi from 'joi';
import { BANNER_PLACEMENT_LIST } from '../../constants/tags.js';

export const createBannerSchema = {
  body: Joi.object({
    title: Joi.string().trim().min(2).max(150).required(),
    subtitle: Joi.string().trim().optional().allow(''),
    linkUrl: Joi.string().trim().optional().allow(''),
    placement: Joi.string().valid(...BANNER_PLACEMENT_LIST).default('HERO'),
    priority: Joi.number().integer().default(0),
    isActive: Joi.boolean().default(true),
    startDate: Joi.date().optional().allow(null),
    endDate: Joi.date().optional().allow(null),
  }),
};

export const updateBannerSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
  body: Joi.object({
    title: Joi.string().trim().min(2).max(150).optional(),
    subtitle: Joi.string().trim().optional().allow(''),
    linkUrl: Joi.string().trim().optional().allow(''),
    placement: Joi.string().valid(...BANNER_PLACEMENT_LIST).optional(),
    priority: Joi.number().integer().optional(),
    isActive: Joi.boolean().optional(),
    startDate: Joi.date().optional().allow(null),
    endDate: Joi.date().optional().allow(null),
  }),
};

export const bannerIdParamSchema = {
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
};

export const getBannersQuerySchema = {
  query: Joi.object({
    placement: Joi.string().valid(...BANNER_PLACEMENT_LIST).optional(),
    isActive: Joi.boolean().optional(),
  }),
};

export default {
  createBannerSchema,
  updateBannerSchema,
  bannerIdParamSchema,
  getBannersQuerySchema,
};
