import { Router } from 'express';
import PaymentController from './payment.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import validate from '../../middlewares/validate.js';
import {
  createRazorpayOrderSchema,
  verifyPaymentSchema,
  mockPaymentSchema,
} from './payment.validator.js';

const router = Router();

// Webhook endpoint (Raw body or JSON, public with HMAC signature check)
router.post('/webhook', PaymentController.handleWebhook);

// Protected endpoints
router.use(authenticate);

router.post('/create-order', validate(createRazorpayOrderSchema), PaymentController.createPaymentOrder);
router.post('/verify', validate(verifyPaymentSchema), PaymentController.verifyPayment);
router.post('/mock-confirm', validate(mockPaymentSchema), PaymentController.mockConfirmPayment);

export default router;
