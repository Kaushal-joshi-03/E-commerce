import { Router } from 'express';
import OrderController from './order.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import validate from '../../middlewares/validate.js';
import { ROLES } from '../../constants/roles.js';
import {
  createOrderSchema,
  updateOrderStatusSchema,
  cancelOrderSchema,
  orderIdParamSchema,
  orderQuerySchema,
} from './order.validator.js';

const router = Router();

// All order routes require authentication
router.use(authenticate);

// Customer endpoints
router.post('/', validate(createOrderSchema), OrderController.createOrder);
router.get('/my-orders', validate(orderQuerySchema), OrderController.getMyOrders);
router.get('/:id', validate(orderIdParamSchema), OrderController.getOrderById);
router.post('/:id/cancel', validate(cancelOrderSchema), OrderController.cancelOrder);

// Seller endpoints
router.get('/seller/orders', authorize(ROLES.SELLER), validate(orderQuerySchema), OrderController.getSellerOrders);

// Admin / Seller endpoints
router.patch(
  '/:id/status',
  authorize(ROLES.ADMIN, ROLES.SELLER),
  validate(updateOrderStatusSchema),
  OrderController.updateOrderStatus
);

// Admin endpoints
router.get('/admin/all', authorize(ROLES.ADMIN), validate(orderQuerySchema), OrderController.getAllOrders);

export default router;
