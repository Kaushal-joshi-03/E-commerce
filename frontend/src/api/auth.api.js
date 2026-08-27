import api from './axios';
import { mockUser, mockSellerUser, mockAdminUser } from './mockData';

export const authApi = {
  login: async ({ email, password, role }) => {
    try {
      return await api.post('/auth/login', { email, password });
    } catch {
      // Mock Fallback for offline demo
      await new Promise((r) => setTimeout(r, 400));
      let user = mockUser;
      if (email.includes('seller') || role === 'SELLER') user = mockSellerUser;
      if (email.includes('admin') || role === 'ADMIN') user = mockAdminUser;
      
      const mockToken = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('aurora_access_token', mockToken);
      localStorage.setItem('aurora_user', JSON.stringify(user));
      return { user, accessToken: mockToken };
    }
  },

  register: async (userData) => {
    try {
      return await api.post('/auth/register', userData);
    } catch {
      await new Promise((r) => setTimeout(r, 400));
      const newUser = {
        id: 'usr-' + Date.now(),
        name: userData.name || 'New Member',
        email: userData.email,
        role: userData.role || 'CUSTOMER',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        phone: userData.phone || '+1 (555) 000-0000',
        addresses: [],
        sellerProfile: userData.role === 'SELLER' ? {
          id: 'seller-' + Date.now(),
          storeName: userData.storeName || 'My Store',
          status: 'PENDING',
          balance: 0,
          rating: 5.0,
          totalSales: 0,
        } : undefined,
      };
      const mockToken = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('aurora_access_token', mockToken);
      localStorage.setItem('aurora_user', JSON.stringify(newUser));
      return { user: newUser, accessToken: mockToken };
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore offline errors
    } finally {
      localStorage.removeItem('aurora_access_token');
      localStorage.removeItem('aurora_user');
    }
  },

  refreshToken: async () => {
    try {
      return await api.post('/auth/refresh-token');
    } catch {
      return { accessToken: 'mock_refreshed_token_' + Date.now() };
    }
  },

  getMe: async () => {
    try {
      return await api.get('/auth/me');
    } catch {
      const stored = localStorage.getItem('aurora_user');
      return stored ? JSON.parse(stored) : null;
    }
  },

  updateProfile: async (updateData) => {
    try {
      return await api.patch('/auth/profile', updateData);
    } catch {
      const stored = localStorage.getItem('aurora_user');
      const current = stored ? JSON.parse(stored) : mockUser;
      const updated = { ...current, ...updateData };
      localStorage.setItem('aurora_user', JSON.stringify(updated));
      return updated;
    }
  }
};

export default authApi;
