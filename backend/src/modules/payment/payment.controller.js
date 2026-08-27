import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import PaymentService from './payment.service.js';

export class PaymentController {
  static createPaymentOrder = asyncHandler(async (req, res) => {
    const { orderId } = req.body;
    const result = await PaymentService.createPaymentOrder(orderId, req.user._id);
    return ApiResponse.success(res, result, 'Razorpay order generated successfully.');
  });

  static verifyPayment = asyncHandler(async (req, res) => {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;
    const order = await PaymentService.verifyPayment(orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature);
    return ApiResponse.success(res, order, 'Payment verified successfully.');
  });

  static handleWebhook = asyncHandler(async (req, res) => {
    const signature = req.headers['x-razorpay-signature'];
    const result = await PaymentService.handleWebhook(req.body, signature);
    return res.status(200).json(result);
  });

  static mockConfirmPayment = asyncHandler(async (req, res) => {
    const { orderId } = req.body;
    const order = await PaymentService.mockConfirmPayment(orderId);
    return ApiResponse.success(res, order, 'Mock payment confirmed and order updated to CONFIRMED.');
  });
}

export default PaymentController;
