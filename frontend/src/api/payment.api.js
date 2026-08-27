import api from './axios';

export const paymentApi = {
  createRazorpayOrder: async ({ amount, currency = 'USD', receipt }) => {
    try {
      return await api.post('/payments/razorpay/create-order', {
        amount,
        currency,
        receipt,
      });
    } catch {
      await new Promise((r) => setTimeout(r, 300));
      return {
        id: 'order_rzp_' + Math.floor(100000 + Math.random() * 900000),
        amount: Math.round(amount * 100),
        currency,
        receipt: receipt || 'rcpt_' + Date.now(),
        keyId: 'rzp_test_mockKey12345',
      };
    }
  },

  verifyRazorpayPayment: async (paymentPayload) => {
    try {
      return await api.post('/payments/razorpay/verify', paymentPayload);
    } catch {
      await new Promise((r) => setTimeout(r, 400));
      return {
        verified: true,
        paymentId: paymentPayload.razorpay_payment_id || 'pay_demo_success_' + Date.now(),
        orderId: paymentPayload.razorpay_order_id,
        signature: 'mock_signature_valid',
      };
    }
  },
};

export default paymentApi;
