import Order from '../../models/order.model.js';
import Product from '../../models/product.model.js';
import mongoose from 'mongoose';
import { PAYMENT_STATUS } from '../../constants/orderStatus.js';

export class SellerDashboardService {
  static async getSellerMetrics(sellerId) {
    const sellerObjectId = new mongoose.Types.ObjectId(sellerId);

    // Run parallel metrics calculations
    const [
      revenueStats,
      orderStatusCounts,
      lowStockProducts,
      totalProductCount,
      recentOrders,
    ] = await Promise.all([
      // Total Revenue for items sold by this seller
      Order.aggregate([
        { $match: { 'items.seller': sellerObjectId, 'payment.status': PAYMENT_STATUS.PAID } },
        { $unwind: '$items' },
        { $match: { 'items.seller': sellerObjectId } },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$items.subtotal' },
            totalUnitsSold: { $sum: '$items.quantity' },
          },
        },
      ]),

      // Orders by Status
      Order.aggregate([
        { $match: { 'items.seller': sellerObjectId } },
        {
          $group: {
            _id: '$orderStatus',
            count: { $sum: 1 },
          },
        },
      ]),

      // Low Inventory Alert (stock <= 5)
      Product.find({ seller: sellerObjectId, stock: { $lte: 5 }, isActive: true })
        .select('title sku stock price images')
        .limit(10)
        .lean(),

      // Total Products Listed
      Product.countDocuments({ seller: sellerObjectId }),

      // Recent 5 Orders
      Order.find({ 'items.seller': sellerObjectId })
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    const revenue = revenueStats[0]?.totalRevenue || 0;
    const unitsSold = revenueStats[0]?.totalUnitsSold || 0;

    const orderStatusMap = {};
    orderStatusCounts.forEach((status) => {
      orderStatusMap[status._id] = status.count;
    });

    return {
      totalRevenue: revenue,
      totalUnitsSold: unitsSold,
      totalProducts: totalProductCount,
      orderStatusBreakdown: orderStatusMap,
      lowStockAlerts: lowStockProducts,
      recentOrders,
    };
  }
}

export default SellerDashboardService;
