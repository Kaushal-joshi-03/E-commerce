import crypto from 'crypto';
import Order from '../../models/order.model.js';
import razorpayInstance from '../../config/razorpay.js';
import { env } from '../../config/env.js';
import ApiError from '../../utils/ApiError.js';
import { PAYMENT_STATUS, ORDER_STATUS } from '../../constants/orderStatus.js';

export class PaymentService {
  static async createPaymentOrder(orderId, userId) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw ApiError.notFound('Order not found.');
    }

    if (order.user.toString() !== userId.toString()) {
      throw ApiError.forbidden('You do not have permission to pay for this order.');
    }

    if (order.payment.status === PAYMENT_STATUS.PAID) {
      throw ApiError.badRequest('Order is already paid.');
    }

    // Convert grandTotal to smallest currency unit (paise for INR)
    const amountInPaise = Math.round(order.pricing.grandTotal * 100);

    if (razorpayInstance && env.razorpay.keyId && env.razorpay.keySecret && !env.razorpay.keyId.includes('sample')) {
      try {
        const razorpayOrder = await razorpayInstance.orders.create({
          amount: amountInPaise,
          currency: 'INR',
          receipt: order.orderNumber,
          notes: {
            orderId: order._id.toString(),
            userId: userId.toString(),
          },
        });

        order.payment.razorpayOrderId = razorpayOrder.id;
        await order.save();

        return {
          orderId: order._id,
          orderNumber: order.orderNumber,
          amount: order.pricing.grandTotal,
          currency: 'INR',
          razorpayOrderId: razorpayOrder.id,
          keyId: env.razorpay.keyId,
        };
      } catch (err) {
        console.error('[Razorpay Error]:', err);
        throw ApiError.badRequest(`Failed to create Razorpay payment order: ${err.message}`);
      }
    }

    // Fallback/Mock mode for local dev without live credentials
    const mockRazorpayOrderId = `order_mock_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    order.payment.razorpayOrderId = mockRazorpayOrderId;
    await order.save();

    return {
      orderId: order._id,
      orderNumber: order.orderNumber,
      amount: order.pricing.grandTotal,
      currency: 'INR',
      razorpayOrderId: mockRazorpayOrderId,
      keyId: env.razorpay.keyId || 'mock_key',
      isMock: true,
      note: 'Running with mock payment provider in development mode.',
    };
  }

  static async verifyPayment(orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature) {
    const order = await Order.findById(orderId);
    if (!order) {
      throw ApiError.notFound('Order not found.');
    }

    // If using live Razorpay keys, verify HMAC SHA256
    if (env.razorpay.keySecret && !env.razorpay.keySecret.includes('sample')) {
      const generatedSignature = crypto
        .createHmac('sha256', env.razorpay.keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      if (generatedSignature !== razorpaySignature) {
        order.payment.status = PAYMENT_STATUS.FAILED;
        await order.save();
        throw ApiError.badRequest('Payment verification failed: Invalid signature.');
      }
    }

    // Update order status
    order.payment.status = PAYMENT_STATUS.PAID;
    order.payment.razorpayOrderId = razorpayOrderId;
    order.payment.razorpayPaymentId = razorpayPaymentId;
    order.payment.razorpaySignature = razorpaySignature;
    order.payment.paidAt = new Date();

    if (order.orderStatus === ORDER_STATUS.PENDING) {
      order.orderStatus = ORDER_STATUS.CONFIRMED;
      order.statusHistory.push({
        status: ORDER_STATUS.CONFIRMED,
        timestamp: new Date(),
        note: `Payment verified (${razorpayPaymentId}). Order confirmed.`,
      });
    }

    await order.save();
    return order;
  }

  static async handleWebhook(rawBody, signature) {
    const secret = env.razorpay.webhookSecret;
    if (secret && !secret.includes('sample')) {
      const expectedSignature = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
      if (expectedSignature !== signature) {
        throw ApiError.badRequest('Invalid Razorpay webhook signature');
      }
    }

    const event = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;
    const { event: eventType, payload } = event;

    if (eventType === 'payment.captured' || eventType === 'order.paid') {
      const paymentEntity = payload.payment?.entity;
      const razorpayOrderId = paymentEntity?.order_id || payload.order?.entity?.id;

      if (razorpayOrderId) {
        const order = await Order.findOne({ 'payment.razorpayOrderId': razorpayOrderId });
        if (order && order.payment.status !== PAYMENT_STATUS.PAID) {
          order.payment.status = PAYMENT_STATUS.PAID;
          order.payment.razorpayPaymentId = paymentEntity?.id || 'webhook_captured';
          order.payment.paidAt = new Date();
          order.orderStatus = ORDER_STATUS.CONFIRMED;
          order.statusHistory.push({
            status: ORDER_STATUS.CONFIRMED,
            timestamp: new Date(),
            note: 'Payment verified automatically via Razorpay webhook.',
          });
          await order.save();
        }
      }
    } else if (eventType === 'payment.failed') {
      const paymentEntity = payload.payment?.entity;
      const razorpayOrderId = paymentEntity?.order_id;

      if (razorpayOrderId) {
        const order = await Order.findOne({ 'payment.razorpayOrderId': razorpayOrderId });
        if (order) {
          order.payment.status = PAYMENT_STATUS.FAILED;
          order.statusHistory.push({
            status: order.orderStatus,
            timestamp: new Date(),
            note: `Payment attempt failed (${paymentEntity?.error_description || 'Unknown error'}).`,
          });
          await order.save();
        }
      }
    }

    return { received: true };
  }

  static async mockConfirmPayment(orderId) {
    const order = await Order.findById(orderId);
    if (!order) throw ApiError.notFound('Order not found.');

    const mockPaymentId = `pay_mock_${Date.now()}`;
    const mockOrderId = order.payment.razorpayOrderId || `order_mock_${Date.now()}`;

    order.payment.status = PAYMENT_STATUS.PAID;
    order.payment.razorpayOrderId = mockOrderId;
    order.payment.razorpayPaymentId = mockPaymentId;
    order.payment.razorpaySignature = 'mock_signature_success';
    order.payment.paidAt = new Date();
    order.orderStatus = ORDER_STATUS.CONFIRMED;

    order.statusHistory.push({
      status: ORDER_STATUS.CONFIRMED,
      timestamp: new Date(),
      note: `Mock payment confirmed (${mockPaymentId}). Order confirmed.`,
    });

    await order.save();
    return order;
  }
}

export default PaymentService;
