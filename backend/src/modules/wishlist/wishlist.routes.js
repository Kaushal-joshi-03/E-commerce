import { Router } from 'express';
import WishlistController from './wishlist.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import validate from '../../middlewares/validate.js';
import { productIdParamSchema } from './wishlist.validator.js';

const router = Router();

router.use(authenticate);

router.get('/', WishlistController.getWishlist);
router.post('/toggle/:productId', validate(productIdParamSchema), WishlistController.toggleWishlist);
router.post('/move-to-cart/:productId', validate(productIdParamSchema), WishlistController.moveToCart);

export default router;
