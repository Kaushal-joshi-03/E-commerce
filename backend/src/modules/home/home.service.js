import Product from '../../models/product.model.js';
import Banner from '../../models/banner.model.js';
import Category from '../../models/category.model.js';

export class HomeService {
  static async getLandingData() {
    const now = new Date();

    // Fetch banners, root categories, and run faceted product pipeline in parallel
    const [banners, categories, productFacets] = await Promise.all([
      // Active Banners
      Banner.find({
        isActive: true,
        $or: [{ startDate: null }, { startDate: { $lte: now } }],
        $and: [{ $or: [{ endDate: null }, { endDate: { $gte: now } }] }],
      })
        .sort({ priority: -1, createdAt: -1 })
        .limit(10)
        .lean(),

      // Top-level Categories
      Category.find({ level: 0, isActive: true })
        .sort({ order: 1, name: 1 })
        .limit(12)
        .lean(),

      // Faceted product aggregation for featured, top selling, and new arrivals
      Product.aggregate([
        { $match: { isActive: true } },
        {
          $lookup: {
            from: 'brands',
            localField: 'brand',
            foreignField: '_id',
            as: 'brandInfo',
          },
        },
        {
          $lookup: {
            from: 'categories',
            localField: 'category',
            foreignField: '_id',
            as: 'categoryInfo',
          },
        },
        {
          $addFields: {
            brand: { $arrayElemAt: ['$brandInfo', 0] },
            category: { $arrayElemAt: ['$categoryInfo', 0] },
          },
        },
        {
          $project: {
            brandInfo: 0,
            categoryInfo: 0,
            reviews: 0,
          },
        },
        {
          $facet: {
            featuredProducts: [
              { $match: { isFeatured: true } },
              { $sort: { createdAt: -1 } },
              { $limit: 8 },
            ],
            topSellingProducts: [
              { $sort: { soldCount: -1 } },
              { $limit: 8 },
            ],
            newArrivals: [
              { $sort: { createdAt: -1 } },
              { $limit: 8 },
            ],
            bestRated: [
              { $match: { 'ratings.average': { $gte: 4 } } },
              { $sort: { 'ratings.average': -1, 'ratings.count': -1 } },
              { $limit: 8 },
            ],
          },
        },
      ]),
    ]);

    const facets = productFacets[0] || {
      featuredProducts: [],
      topSellingProducts: [],
      newArrivals: [],
      bestRated: [],
    };

    return {
      heroBanners: banners.filter((b) => b.placement === 'HERO'),
      sectionBanners: banners.filter((b) => b.placement === 'SECTION'),
      sidebarBanners: banners.filter((b) => b.placement === 'SIDEBAR'),
      categories,
      featuredProducts: facets.featuredProducts,
      topSellingProducts: facets.topSellingProducts,
      newArrivals: facets.newArrivals,
      bestRated: facets.bestRated,
    };
  }
}

export default HomeService;
