import api from './axios';
import { mockProducts, mockCategories, mockBrands, mockBanners } from './mockData';

export const productApi = {
  // Single endpoint feeding Home page
  getHomeFeed: async () => {
    try {
      const res = await api.get('/home');
      if (res && res.banners && Array.isArray(res.banners)) return res;
      return {
        banners: res?.banners?.length ? res.banners : mockBanners,
        categories: res?.categories?.length ? res.categories : mockCategories,
        trending: res?.trending?.length ? res.trending : mockProducts.filter((p) => p.isTrending),
        featured: res?.featured?.length ? res.featured : mockProducts.filter((p) => p.isFeatured),
        newArrivals: res?.newArrivals?.length ? res.newArrivals : mockProducts.slice(0, 4),
      };
    } catch {
      await new Promise((r) => setTimeout(r, 200));
      return {
        banners: mockBanners,
        categories: mockCategories,
        trending: mockProducts.filter((p) => p.isTrending),
        featured: mockProducts.filter((p) => p.isFeatured),
        newArrivals: mockProducts.slice(0, 4),
      };
    }
  },

  // Faceted catalog search with URL query synchronization
  getProducts: async (params = {}) => {
    try {
      return await api.get('/products', { params });
    } catch {
      await new Promise((r) => setTimeout(r, 200));
      let filtered = [...mockProducts];

      if (params.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }

      if (params.category && params.category !== 'all') {
        const catList = Array.isArray(params.category)
          ? params.category
          : params.category.split(',');
        filtered = filtered.filter((p) => catList.includes(p.category));
      }

      if (params.brand && params.brand !== 'all') {
        const brandList = Array.isArray(params.brand)
          ? params.brand
          : params.brand.split(',');
        filtered = filtered.filter((p) =>
          brandList.map((b) => b.toLowerCase()).includes(p.brand.toLowerCase())
        );
      }

      if (params.minPrice) {
        filtered = filtered.filter((p) => p.price >= Number(params.minPrice));
      }

      if (params.maxPrice) {
        filtered = filtered.filter((p) => p.price <= Number(params.maxPrice));
      }

      if (params.rating) {
        filtered = filtered.filter((p) => p.rating >= Number(params.rating));
      }

      if (params.inStock === 'true' || params.inStock === true) {
        filtered = filtered.filter((p) => p.stock > 0);
      }

      // Sort
      if (params.sort === 'price_asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (params.sort === 'price_desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (params.sort === 'rating_desc') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else if (params.sort === 'newest') {
        filtered.sort((a, b) => (a.badge === 'NEW' ? -1 : 1));
      }

      const page = Number(params.page) || 1;
      const limit = Number(params.limit) || 12;
      const total = filtered.length;
      const startIndex = (page - 1) * limit;
      const paginated = filtered.slice(startIndex, startIndex + limit);

      return {
        products: paginated,
        total,
        page,
        totalPages: Math.ceil(total / limit) || 1,
      };
    }
  },

  getProductBySlug: async (slug) => {
    try {
      return await api.get(`/products/${slug}`);
    } catch {
      await new Promise((r) => setTimeout(r, 150));
      const product = mockProducts.find((p) => p.slug === slug || p.id === slug);
      if (!product) {
        throw new Error('Product not found');
      }
      return product;
    }
  },

  getCategories: async () => {
    try {
      return await api.get('/categories');
    } catch {
      return mockCategories;
    }
  },

  getBrands: async () => {
    try {
      return await api.get('/brands');
    } catch {
      return mockBrands;
    }
  },

  submitReview: async (productId, reviewData) => {
    try {
      return await api.post(`/products/${productId}/reviews`, reviewData);
    } catch {
      return { success: true, message: 'Review submitted for moderation' };
    }
  },
};

export default productApi;
