import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import CartService from './cart.service.js';

export class CartController {
  static getCart = asyncHandler(async (req, res) => {
    const result = await CartService.getCart(req.user._id);
    return ApiResponse.success(res, result, 'Cart fetched successfully.');
  });

  static addToCart = asyncHandler(async (req, res) => {
    const { productId, quantity, variantSku } = req.body;
    const result = await CartService.addToCart(req.user._id, productId, quantity, variantSku);
    return ApiResponse.success(res, result, 'Item added to cart.');
  });

  static updateQuantity = asyncHandler(async (req, res) => {
    const { quantity } = req.body;
    const result = await CartService.updateQuantity(req.user._id, req.params.itemId, quantity);
    return ApiResponse.success(res, result, 'Cart item quantity updated.');
  });

  static removeFromCart = asyncHandler(async (req, res) => {
    const result = await CartService.removeFromCart(req.user._id, req.params.itemId);
    return ApiResponse.success(res, result, 'Item removed from cart.');
  });

  static clearCart = asyncHandler(async (req, res) => {
    const result = await CartService.clearCart(req.user._id);
    return ApiResponse.success(res, result, result.message);
  });

  static applyCoupon = asyncHandler(async (req, res) => {
    const { couponCode } = req.body;
    const result = await CartService.applyCoupon(req.user._id, couponCode);
    return ApiResponse.success(res, result, 'Coupon applied successfully.');
  });
}

export default CartController;
