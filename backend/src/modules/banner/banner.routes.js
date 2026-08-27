import { Router } from 'express';
import BannerController from './banner.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import validate from '../../middlewares/validate.js';
import { uploadSingleImage } from '../../middlewares/upload.js';
import { ROLES } from '../../constants/roles.js';
import {
  createBannerSchema,
  updateBannerSchema,
  bannerIdParamSchema,
  getBannersQuerySchema,
} from './banner.validator.js';

const router = Router();

// Public routes
router.get('/', validate(getBannersQuerySchema), BannerController.getActiveBanners);

// Admin routes
router.get('/all', authenticate, authorize(ROLES.ADMIN), validate(getBannersQuerySchema), BannerController.getAllBanners);

router.post(
  '/',
  authenticate,
  authorize(ROLES.ADMIN),
  uploadSingleImage('image'),
  validate(createBannerSchema),
  BannerController.createBanner
);

router.put(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  uploadSingleImage('image'),
  validate(updateBannerSchema),
  BannerController.updateBanner
);

router.delete(
  '/:id',
  authenticate,
  authorize(ROLES.ADMIN),
  validate(bannerIdParamSchema),
  BannerController.deleteBanner
);

export default router;
