import { Router } from 'express';
import CategoryController from './category.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import validate from '../../middlewares/validate.js';
import { uploadSingleImage } from '../../middlewares/upload.js';
import { ROLES } from '../../constants/roles.js';
import {
  createCategorySchema,
  updateCategorySchema,
  categoryIdParamSchema,
  categorySlugParamSchema,
} from './category.validator.js';

const router = Router();

// Public routes
router.get('/', CategoryController.getAllCategories);
router.get('/tree', CategoryController.getCategoryTree);
router.get('/slug/:slug', validate(categorySlugParamSchema), CategoryController.getCategoryBySlug);
router.get('/:id', validate(categoryIdParamSchema), CategoryController.getCategoryById);

// Admin routes
router.post(
  '/',
  authenticate,
  authorize(ROLES.ADMIN),
  uploadSingleImage('image'),
  validate(createCategorySchema),
  CategoryController.createCategory
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  uploadSingleImage('image'),
  validate(updateCategorySchema),
  CategoryController.updateCategory
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(categoryIdParamSchema),
  CategoryController.deleteCategory
);

export default router;
