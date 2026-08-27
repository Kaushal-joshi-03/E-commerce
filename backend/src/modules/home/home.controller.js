import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import HomeService from './home.service.js';

export class HomeController {
  static getLandingData = asyncHandler(async (req, res) => {
    const data = await HomeService.getLandingData();
    return ApiResponse.success(res, data, 'Home landing data aggregated successfully.');
  });
}

export default HomeController;
