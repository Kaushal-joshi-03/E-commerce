import { Router } from 'express';
import BrandController from './brand.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import validate from '../../middlewares/validate.js';
import { uploadSingleImage } from '../../middlewares/upload.js';
import { ROLES } from '../../constants/roles.js';
import {
  createBrandSchema,
  updateBrandSchema,
  brandIdParamSchema,
  brandSlugParamSchema,
} from './brand.validator.js';

const router = Router();

// Public routes
router.get('/', BrandController.getAllBrands);
router.get('/slug/:slug', validate(brandSlugParamSchema), BrandController.getBrandBySlug);
router.get('/:id', validate(brandIdParamSchema), BrandController.getBrandById);

// Admin routes
router.post(
  '/',
  authenticate,
  authorize(ROLES.ADMIN),
  uploadSingleImage('logo'),
  validate(createBrandSchema),
  BrandController.createBrand
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  uploadSingleImage('logo'),
  validate(updateBrandSchema),
  BrandController.updateBrand
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(brandIdParamSchema),
  BrandController.deleteBrand
);

export default router;
