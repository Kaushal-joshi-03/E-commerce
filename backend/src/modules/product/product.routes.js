import { Router } from 'express';
import ProductController from './product.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import validate from '../../middlewares/validate.js';
import { uploadMultipleImages } from '../../middlewares/upload.js';
import { ROLES } from '../../constants/roles.js';
import {
  createProductSchema,
  updateProductSchema,
  productIdParamSchema,
  productSlugParamSchema,
  productQuerySchema,
  addReviewSchema,
} from './product.validator.js';

const router = Router();

// Public routes
router.get('/', validate(productQuerySchema), ProductController.getProducts);
router.get('/slug/:slug', validate(productSlugParamSchema), ProductController.getProductBySlug);
router.get('/:id', validate(productIdParamSchema), ProductController.getProductById);

// Protected routes (Seller / Admin)
router.post(
  '/',
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SELLER),
  uploadMultipleImages('images', 5),
  validate(createProductSchema),
  ProductController.createProduct
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SELLER),
  uploadMultipleImages('images', 5),
  validate(updateProductSchema),
  ProductController.updateProduct
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SELLER),
  validate(productIdParamSchema),
  ProductController.deleteProduct
);

router.delete(
  '/:id/images/:publicId',
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SELLER),
  ProductController.deleteProductImage
);

// Review submission (Customer / Authenticated users)
router.post('/:id/reviews', authenticate, validate(addReviewSchema), ProductController.addReview);

export default router;
