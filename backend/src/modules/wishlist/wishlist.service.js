import Wishlist from '../../models/wishlist.model.js';
import Product from '../../models/product.model.js';
import CartService from '../cart/cart.service.js';
import ApiError from '../../utils/ApiError.js';

export class WishlistService {
  static async getOrCreateWishlist(userId) {
    let wishlist = await Wishlist.findOne({ user: userId }).populate({
      path: 'products',
      select: 'title slug price discountPrice stock images brand category ratings',
      populate: [
        { path: 'brand', select: 'name' },
        { path: 'category', select: 'name' },
      ],
    });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: userId, products: [] });
    }

    return wishlist;
  }

  static async getWishlist(userId) {
    return this.getOrCreateWishlist(userId);
  }

  static async toggleWishlist(userId, productId) {
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      throw ApiError.notFound('Product not found or inactive.');
    }

    const wishlist = await this.getOrCreateWishlist(userId);
    const existingIndex = wishlist.products.findIndex(
      (p) => (p._id ? p._id.toString() : p.toString()) === productId.toString()
    );

    let isAdded = false;
    if (existingIndex > -1) {
      wishlist.products.splice(existingIndex, 1);
      isAdded = false;
    } else {
      wishlist.products.push(productId);
      isAdded = true;
    }

    await wishlist.save();
    const updated = await this.getWishlist(userId);
    return {
      isAdded,
      message: isAdded ? 'Product added to wishlist.' : 'Product removed from wishlist.',
      wishlist: updated,
    };
  }

  static async moveToCart(userId, productId) {
    const wishlist = await this.getOrCreateWishlist(userId);
    const existingIndex = wishlist.products.findIndex(
      (p) => (p._id ? p._id.toString() : p.toString()) === productId.toString()
    );

    if (existingIndex === -1) {
      throw ApiError.notFound('Product is not in your wishlist.');
    }

    // Add to cart
    await CartService.addToCart(userId, productId, 1);

    // Remove from wishlist
    wishlist.products.splice(existingIndex, 1);
    await wishlist.save();

    return {
      message: 'Product moved to cart successfully.',
    };
  }
}

export default WishlistService;
