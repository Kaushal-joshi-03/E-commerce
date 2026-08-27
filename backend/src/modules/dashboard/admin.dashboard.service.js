import Order from '../../models/order.model.js';
import User from '../../models/user.model.js';
import Product from '../../models/product.model.js';
import { PAYMENT_STATUS } from '../../constants/orderStatus.js';
import { ROLES } from '../../constants/roles.js';

export class AdminDashboardService {
  static async getPlatformMetrics() {
    const [
      gmvStats,
      userStats,
      productCount,
      orderStatusCounts,
      topProducts,
      monthlySales,
    ] = await Promise.all([
      // Total GMV (Gross Merchandise Value) & Total Paid Orders
      Order.aggregate([
        { $match: { 'payment.status': PAYMENT_STATUS.PAID } },
        {
          $group: {
            _id: null,
            totalGMV: { $sum: '$pricing.grandTotal' },
            totalPaidOrders: { $sum: 1 },
          },
        },
      ]),

      // User Counts by Role
      User.aggregate([
        {
          $group: {
            _id: '$role',
            count: { $sum: 1 },
          },
        },
      ]),

      // Total Products in Catalog
      Product.countDocuments(),

      // Orders by Status
      Order.aggregate([
        {
          $group: {
            _id: '$orderStatus',
            count: { $sum: 1 },
          },
        },
      ]),

      // Top 5 Selling Products Platform-wide
      Product.find({ isActive: true })
        .sort({ soldCount: -1 })
        .limit(5)
        .populate('brand', 'name')
        .populate('category', 'name')
        .select('title sku soldCount price stock images')
        .lean(),

      // Monthly sales for the last 6 months
      Order.aggregate([
        {
          $match: {
            'payment.status': PAYMENT_STATUS.PAID,
            createdAt: { $gte: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000) },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            revenue: { $sum: '$pricing.grandTotal' },
            ordersCount: { $sum: 1 },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
      ]),
    ]);

    const totalGMV = gmvStats[0]?.totalGMV || 0;
    const totalPaidOrders = gmvStats[0]?.totalPaidOrders || 0;

    const userCountByRole = {
      [ROLES.CUSTOMER]: 0,
      [ROLES.SELLER]: 0,
      [ROLES.ADMIN]: 0,
    };
    userStats.forEach((u) => {
      userCountByRole[u._id] = u.count;
    });

    const orderStatusBreakdown = {};
    orderStatusCounts.forEach((s) => {
      orderStatusBreakdown[s._id] = s.count;
    });

    return {
      platformGMV: totalGMV,
      totalPaidOrders,
      totalProducts: productCount,
      userMetrics: {
        totalUsers: Object.values(userCountByRole).reduce((a, b) => a + b, 0),
        customers: userCountByRole[ROLES.CUSTOMER],
        sellers: userCountByRole[ROLES.SELLER],
        admins: userCountByRole[ROLES.ADMIN],
      },
      orderStatusBreakdown,
      topSellingProducts: topProducts,
      monthlySalesTrends: monthlySales.map((item) => ({
        year: item._id.year,
        month: item._id.month,
        revenue: item.revenue,
        ordersCount: item.ordersCount,
      })),
    };
  }
}

export default AdminDashboardService;
