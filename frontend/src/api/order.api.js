import api from './axios';
import { mockOrders, mockReturns } from './mockData';

export const orderApi = {
  createOrder: async (orderPayload) => {
    try {
      return await api.post('/orders', orderPayload);
    } catch {
      await new Promise((r) => setTimeout(r, 400));
      const newOrder = {
        id: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
        createdAt: new Date().toISOString(),
        status: 'PROCESSING',
        trackingNumber: 'TRK-' + Math.floor(10000000 + Math.random() * 90000000) + 'US',
        carrier: 'FedEx Priority',
        estimatedDelivery: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
        paymentMethod: orderPayload.paymentMethod || 'Razorpay Online',
        paymentId: orderPayload.paymentId || 'pay_demo_' + Date.now(),
        shippingAddress: orderPayload.shippingAddress,
        subtotal: orderPayload.subtotal,
        tax: orderPayload.tax,
        shippingFee: orderPayload.shippingFee || 0,
        discount: orderPayload.discount || 0,
        totalAmount: orderPayload.totalAmount,
        items: orderPayload.items.map((it, idx) => ({
          id: 'item-' + idx + '-' + Date.now(),
          productId: it.productId,
          name: it.product?.name || it.name || 'Purchased Product',
          slug: it.product?.slug || 'product',
          image: it.product?.images?.[0] || it.image,
          variant: it.variant ? Object.values(it.variant).join(' / ') : undefined,
          unitPrice: it.unitPrice || it.product?.price || 0,
          quantity: it.quantity,
          status: 'PROCESSING',
        })),
        timeline: [
          { status: 'Order Placed', timestamp: 'Just now', description: 'Order created and payment authorized.' },
          { status: 'Confirmed', timestamp: 'Processing', description: 'Seller verifying inventory.' },
          { status: 'Shipped', timestamp: 'Pending', description: 'Handover to courier service.' },
          { status: 'Out for Delivery', timestamp: 'Pending', description: 'Out for local delivery.' },
          { status: 'Delivered', timestamp: 'Pending', description: 'Estimated in 3-4 business days.' },
        ],
      };

      const storedOrders = JSON.parse(localStorage.getItem('aurora_orders') || '[]');
      const updated = [newOrder, ...storedOrders];
      localStorage.setItem('aurora_orders', JSON.stringify(updated));
      return newOrder;
    }
  },

  getMyOrders: async () => {
    try {
      return await api.get('/orders/me');
    } catch {
      const storedOrders = JSON.parse(localStorage.getItem('aurora_orders') || 'null');
      if (!storedOrders) {
        localStorage.setItem('aurora_orders', JSON.stringify(mockOrders));
        return mockOrders;
      }
      return storedOrders;
    }
  },

  getOrderById: async (orderId) => {
    try {
      return await api.get(`/orders/${orderId}`);
    } catch {
      const storedOrders = JSON.parse(localStorage.getItem('aurora_orders') || 'null') || mockOrders;
      const order = storedOrders.find((o) => o.id === orderId);
      if (!order) throw new Error('Order not found');
      return order;
    }
  },

  cancelOrder: async (orderId, reason) => {
    try {
      return await api.post(`/orders/${orderId}/cancel`, { reason });
    } catch {
      const storedOrders = JSON.parse(localStorage.getItem('aurora_orders') || 'null') || mockOrders;
      const updated = storedOrders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'CANCELLED',
              timeline: [
                ...o.timeline,
                { status: 'Cancelled', timestamp: 'Just now', description: `Cancelled by user: ${reason}` },
              ],
            }
          : o
      );
      localStorage.setItem('aurora_orders', JSON.stringify(updated));
      return { success: true, message: 'Order cancelled successfully' };
    }
  },

  initiateReturn: async (returnData) => {
    try {
      return await api.post('/returns', returnData);
    } catch {
      const storedReturns = JSON.parse(localStorage.getItem('aurora_returns') || '[]');
      const newReturn = {
        id: 'RET-' + Math.floor(10000 + Math.random() * 90000),
        orderId: returnData.orderId,
        itemId: returnData.itemId,
        productName: returnData.productName,
        productImage: returnData.productImage,
        reason: returnData.reason,
        status: 'RETURN_REQUESTED',
        refundAmount: returnData.refundAmount,
        requestedAt: new Date().toISOString(),
        trackingNumber: 'RET-LBL-' + Math.floor(100000 + Math.random() * 900000),
      };
      const updated = [newReturn, ...storedReturns];
      localStorage.setItem('aurora_returns', JSON.stringify(updated));
      return newReturn;
    }
  },

  getReturns: async () => {
    try {
      return await api.get('/returns/me');
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_returns') || 'null');
      if (!stored) {
        localStorage.setItem('aurora_returns', JSON.stringify(mockReturns));
        return mockReturns;
      }
      return stored;
    }
  },
};

export default orderApi;
