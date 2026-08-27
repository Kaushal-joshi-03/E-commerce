import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import BannerService from './banner.service.js';

export class BannerController {
  static createBanner = asyncHandler(async (req, res) => {
    const banner = await BannerService.createBanner(req.body, req.file);
    return ApiResponse.created(res, banner, 'Banner created successfully.');
  });

  static updateBanner = asyncHandler(async (req, res) => {
    const banner = await BannerService.updateBanner(req.params.id, req.body, req.file);
    return ApiResponse.success(res, banner, 'Banner updated successfully.');
  });

  static deleteBanner = asyncHandler(async (req, res) => {
    const result = await BannerService.deleteBanner(req.params.id);
    return ApiResponse.success(res, result, result.message);
  });

  static getActiveBanners = asyncHandler(async (req, res) => {
    const banners = await BannerService.getActiveBanners(req.query.placement);
    return ApiResponse.success(res, banners, 'Active banners fetched successfully.');
  });

  static getAllBanners = asyncHandler(async (req, res) => {
    const banners = await BannerService.getAllBanners(req.query);
    return ApiResponse.success(res, banners, 'All banners fetched successfully.');
  });
}

export default BannerController;
