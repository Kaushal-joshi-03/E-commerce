import api from './axios';
import { mockSellerStats, mockProducts, mockOrders, mockReturns } from './mockData';

export const sellerApi = {
  getSellerStats: async () => {
    try {
      return await api.get('/seller/stats');
    } catch {
      return mockSellerStats;
    }
  },

  getSellerProducts: async () => {
    try {
      return await api.get('/seller/products');
    } catch {
      const stored = localStorage.getItem('aurora_seller_products');
      if (stored) return JSON.parse(stored);
      // Filter mock products for seller
      const initial = mockProducts.slice(0, 5);
      localStorage.setItem('aurora_seller_products', JSON.stringify(initial));
      return initial;
    }
  },

  createProduct: async (productData) => {
    try {
      return await api.post('/seller/products', productData);
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_seller_products') || '[]');
      const newProduct = {
        id: 'prod-s-' + Date.now(),
        name: productData.name,
        slug: (productData.name || 'product').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        brand: productData.brand || 'Custom Brand',
        category: productData.category || 'electronics',
        categoryName: productData.categoryName || 'Electronics',
        price: Number(productData.price) || 0,
        originalPrice: Number(productData.originalPrice) || Number(productData.price) || 0,
        rating: 5.0,
        reviewCount: 0,
        stock: Number(productData.stock) || 0,
        isFeatured: false,
        isTrending: false,
        badge: 'NEW',
        seller: { id: 'seller-1', name: 'My Seller Store', verified: true, rating: 5.0 },
        description: productData.description || '',
        features: productData.features || [],
        variants: productData.variants || {},
        images: productData.images?.length
          ? productData.images
          : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'],
      };
      const updated = [newProduct, ...stored];
      localStorage.setItem('aurora_seller_products', JSON.stringify(updated));
      return newProduct;
    }
  },

  updateProduct: async (productId, updateData) => {
    try {
      return await api.patch(`/seller/products/${productId}`, updateData);
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_seller_products') || '[]');
      const updated = stored.map((p) => (p.id === productId ? { ...p, ...updateData } : p));
      localStorage.setItem('aurora_seller_products', JSON.stringify(updated));
      return updated.find((p) => p.id === productId);
    }
  },

  deleteProduct: async (productId) => {
    try {
      return await api.delete(`/seller/products/${productId}`);
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_seller_products') || '[]');
      const updated = stored.filter((p) => p.id !== productId);
      localStorage.setItem('aurora_seller_products', JSON.stringify(updated));
      return { success: true };
    }
  },

  getSellerOrders: async () => {
    try {
      return await api.get('/seller/orders');
    } catch {
      const storedOrders = JSON.parse(localStorage.getItem('aurora_orders') || 'null');
      return storedOrders || mockOrders;
    }
  },

  updateOrderStatus: async (orderId, newStatus, note = '') => {
    try {
      return await api.patch(`/seller/orders/${orderId}/status`, { status: newStatus, note });
    } catch {
      const storedOrders = JSON.parse(localStorage.getItem('aurora_orders') || 'null') || mockOrders;
      const updated = storedOrders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: newStatus,
              timeline: [
                ...o.timeline,
                {
                  status: newStatus,
                  timestamp: 'Just now',
                  description: note || `Order status updated to ${newStatus} by seller.`,
                },
              ],
            }
          : o
      );
      localStorage.setItem('aurora_orders', JSON.stringify(updated));
      return { success: true, order: updated.find((o) => o.id === orderId) };
    }
  },

  getSellerReturns: async () => {
    try {
      return await api.get('/seller/returns');
    } catch {
      return mockReturns;
    }
  },

  handleReturnRequest: async (returnId, action) => {
    try {
      return await api.post(`/seller/returns/${returnId}/${action}`);
    } catch {
      return { success: true, message: `Return request ${action}ed.` };
    }
  },
};

export default sellerApi;
