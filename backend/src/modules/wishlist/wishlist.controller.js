import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import WishlistService from './wishlist.service.js';

export class WishlistController {
  static getWishlist = asyncHandler(async (req, res) => {
    const wishlist = await WishlistService.getWishlist(req.user._id);
    return ApiResponse.success(res, wishlist, 'Wishlist fetched successfully.');
  });

  static toggleWishlist = asyncHandler(async (req, res) => {
    const result = await WishlistService.toggleWishlist(req.user._id, req.params.productId);
    return ApiResponse.success(res, result, result.message);
  });

  static moveToCart = asyncHandler(async (req, res) => {
    const result = await WishlistService.moveToCart(req.user._id, req.params.productId);
    return ApiResponse.success(res, result, result.message);
  });
}

export default WishlistController;
