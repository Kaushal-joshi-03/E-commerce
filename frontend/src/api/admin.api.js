import api from './axios';
import { mockAdminStats, mockCategories, mockBrands, mockBanners, mockProducts, mockUser, mockSellerUser } from './mockData';

export const adminApi = {
  getAdminStats: async () => {
    try {
      return await api.get('/admin/stats');
    } catch {
      return mockAdminStats;
    }
  },

  getAllUsers: async () => {
    try {
      return await api.get('/admin/users');
    } catch {
      const stored = localStorage.getItem('aurora_admin_users');
      if (stored) return JSON.parse(stored);
      const initial = [
        mockUser,
        { id: 'usr-2', name: 'Elena Rostova', email: 'elena@example.com', role: 'CUSTOMER', phone: '+1 555-443-2211', status: 'ACTIVE', joined: '2026-06-12' },
        { id: 'usr-3', name: 'Liam Sterling', email: 'liam@example.com', role: 'CUSTOMER', phone: '+1 555-882-9900', status: 'ACTIVE', joined: '2026-07-01' },
        { id: 'usr-4', name: 'Zack Chen', email: 'zack.chen@spammer.net', role: 'CUSTOMER', phone: '+1 555-001-9988', status: 'SUSPENDED', joined: '2026-08-01' },
      ];
      localStorage.setItem('aurora_admin_users', JSON.stringify(initial));
      return initial;
    }
  },

  updateUserStatus: async (userId, newStatus) => {
    try {
      return await api.patch(`/admin/users/${userId}/status`, { status: newStatus });
    } catch {
      const users = JSON.parse(localStorage.getItem('aurora_admin_users') || '[]');
      const updated = users.map((u) => (u.id === userId ? { ...u, status: newStatus } : u));
      localStorage.setItem('aurora_admin_users', JSON.stringify(updated));
      return { success: true };
    }
  },

  getAllSellers: async () => {
    try {
      return await api.get('/admin/sellers');
    } catch {
      const stored = localStorage.getItem('aurora_admin_sellers');
      if (stored) return JSON.parse(stored);
      const initial = [
        { id: 'sel-1', name: 'Marcus Vance', storeName: 'Apex Sound Labs', email: 'marcus@apexsoundlabs.com', status: 'VERIFIED', rating: 4.9, productsCount: 48, revenue: 42890.50, appliedDate: '2026-02-14' },
        { id: 'sel-2', name: 'Tech Core LLC', storeName: 'Silicon Core Direct', email: 'sales@siliconcore.io', status: 'VERIFIED', rating: 5.0, productsCount: 82, revenue: 98400.00, appliedDate: '2026-01-10' },
        { id: 'sel-3', name: 'Urban Trendz Inc', storeName: 'Urban Athletics', email: 'contact@urbanathletics.com', status: 'PENDING', rating: 4.8, productsCount: 15, revenue: 8900.00, appliedDate: '2026-08-20' },
        { id: 'sel-4', name: 'Nordic Gear Ltd', storeName: 'Nordic Audio Pro', email: 'support@nordicaudio.se', status: 'PENDING', rating: 0, productsCount: 0, revenue: 0, appliedDate: '2026-08-23' },
      ];
      localStorage.setItem('aurora_admin_sellers', JSON.stringify(initial));
      return initial;
    }
  },

  verifySeller: async (sellerId, decision) => {
    try {
      return await api.patch(`/admin/sellers/${sellerId}/verify`, { decision });
    } catch {
      const sellers = JSON.parse(localStorage.getItem('aurora_admin_sellers') || '[]');
      const updated = sellers.map((s) => (s.id === sellerId ? { ...s, status: decision } : s));
      localStorage.setItem('aurora_admin_sellers', JSON.stringify(updated));
      return { success: true };
    }
  },

  manageCategories: async () => {
    try {
      return await api.get('/admin/categories');
    } catch {
      const stored = localStorage.getItem('aurora_admin_categories');
      if (stored) return JSON.parse(stored);
      localStorage.setItem('aurora_admin_categories', JSON.stringify(mockCategories));
      return mockCategories;
    }
  },

  createCategory: async (categoryData) => {
    try {
      return await api.post('/admin/categories', categoryData);
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_admin_categories') || JSON.stringify(mockCategories));
      const newCat = {
        id: 'cat-' + Date.now(),
        name: categoryData.name,
        slug: categoryData.slug || categoryData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        icon: categoryData.icon || 'Folder',
        productCount: 0,
        image: categoryData.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
      };
      const updated = [newCat, ...stored];
      localStorage.setItem('aurora_admin_categories', JSON.stringify(updated));
      return newCat;
    }
  },

  deleteCategory: async (categoryId) => {
    try {
      return await api.delete(`/admin/categories/${categoryId}`);
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_admin_categories') || JSON.stringify(mockCategories));
      const updated = stored.filter((c) => c.id !== categoryId);
      localStorage.setItem('aurora_admin_categories', JSON.stringify(updated));
      return { success: true };
    }
  },

  manageBrands: async () => {
    try {
      return await api.get('/admin/brands');
    } catch {
      return mockBrands;
    }
  },

  manageBanners: async () => {
    try {
      return await api.get('/admin/banners');
    } catch {
      const stored = localStorage.getItem('aurora_admin_banners');
      if (stored) return JSON.parse(stored);
      localStorage.setItem('aurora_admin_banners', JSON.stringify(mockBanners));
      return mockBanners;
    }
  },

  createBanner: async (bannerData) => {
    try {
      return await api.post('/admin/banners', bannerData);
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_admin_banners') || JSON.stringify(mockBanners));
      const newBanner = {
        id: 'ban-' + Date.now(),
        ...bannerData,
        image: bannerData.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=80',
      };
      const updated = [newBanner, ...stored];
      localStorage.setItem('aurora_admin_banners', JSON.stringify(updated));
      return newBanner;
    }
  },

  deleteBanner: async (bannerId) => {
    try {
      return await api.delete(`/admin/banners/${bannerId}`);
    } catch {
      const stored = JSON.parse(localStorage.getItem('aurora_admin_banners') || JSON.stringify(mockBanners));
      const updated = stored.filter((b) => b.id !== bannerId);
      localStorage.setItem('aurora_admin_banners', JSON.stringify(updated));
      return { success: true };
    }
  },

  getPlatformProducts: async () => {
    try {
      return await api.get('/admin/products');
    } catch {
      return mockProducts;
    }
  },
};

export default adminApi;
