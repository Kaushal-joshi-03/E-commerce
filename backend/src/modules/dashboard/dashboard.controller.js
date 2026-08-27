import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import SellerDashboardService from './seller.dashboard.service.js';
import AdminDashboardService from './admin.dashboard.service.js';

export class DashboardController {
  static getSellerDashboard = asyncHandler(async (req, res) => {
    const metrics = await SellerDashboardService.getSellerMetrics(req.user._id);
    return ApiResponse.success(res, metrics, 'Seller dashboard metrics fetched successfully.');
  });

  static getAdminDashboard = asyncHandler(async (req, res) => {
    const metrics = await AdminDashboardService.getPlatformMetrics();
    return ApiResponse.success(res, metrics, 'Admin platform analytics fetched successfully.');
  });
}

export default DashboardController;
