import { Router } from 'express';
import CartController from './cart.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import validate from '../../middlewares/validate.js';
import {
  addToCartSchema,
  updateQuantitySchema,
  itemIdParamSchema,
  applyCouponSchema,
} from './cart.validator.js';

const router = Router();

// All cart routes require authentication
router.use(authenticate);

router.get('/', CartController.getCart);
router.post('/items', validate(addToCartSchema), CartController.addToCart);
router.put('/items/:itemId', validate(updateQuantitySchema), CartController.updateQuantity);
router.delete('/items/:itemId', validate(itemIdParamSchema), CartController.removeFromCart);
router.delete('/', CartController.clearCart);
router.post('/apply-coupon', validate(applyCouponSchema), CartController.applyCoupon);

export default router;
