import Cart from '../../models/cart.model.js';
import Product from '../../models/product.model.js';
import ApiError from '../../utils/ApiError.js';

export class CartService {
  static async getOrCreateCart(userId) {
    let cart = await Cart.findOne({ user: userId }).populate({
      path: 'items.product',
      select: 'title price discountPrice stock images isActive brand category seller',
      populate: [
        { path: 'brand', select: 'name' },
        { path: 'category', select: 'name' },
      ],
    });

    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }

    return cart;
  }

  static async getCart(userId) {
    const cart = await this.getOrCreateCart(userId);

    // Validate cart against live database items (detect price changes & stock issues)
    let hasChanges = false;
    const validatedItems = [];
    const alerts = [];

    for (const item of cart.items) {
      const product = item.product;

      // If product no longer exists or inactive
      if (!product || !product.isActive) {
        alerts.push({
          type: 'UNAVAILABLE',
          message: `Product '${item.titleSnapshot}' is no longer available and was removed from your cart.`,
        });
        hasChanges = true;
        continue;
      }

      // Check variant or base pricing & stock
      let currentPrice = product.discountPrice || product.price;
      let availableStock = product.stock;

      if (item.variantSku) {
        const variant = product.variants?.find((v) => v.sku === item.variantSku);
        if (variant) {
          currentPrice = variant.price;
          availableStock = variant.stock;
        }
      }

      // Live price alert
      if (item.priceSnapshot !== currentPrice) {
        alerts.push({
          type: 'PRICE_CHANGE',
          message: `Price for '${product.title}' updated from ₹${item.priceSnapshot} to ₹${currentPrice}.`,
        });
        item.priceSnapshot = currentPrice;
        hasChanges = true;
      }

      // Stock check alert
      if (availableStock < item.quantity) {
        if (availableStock === 0) {
          alerts.push({
            type: 'OUT_OF_STOCK',
            message: `'${product.title}' is currently out of stock.`,
          });
        } else {
          alerts.push({
            type: 'STOCK_LIMITED',
            message: `Only ${availableStock} units remaining for '${product.title}'. Quantity adjusted.`,
          });
          item.quantity = availableStock;
          hasChanges = true;
        }
      }

      validatedItems.push(item);
    }

    if (hasChanges) {
      cart.items = validatedItems;
      await cart.save();
    }

    const subtotal = cart.items.reduce((sum, item) => sum + (item.priceSnapshot * item.quantity), 0);
    const discount = cart.coupon?.discountPercentage
      ? Math.min(
          cart.coupon.maxDiscount || Infinity,
          (subtotal * cart.coupon.discountPercentage) / 100
        )
      : 0;
    const grandTotal = Math.max(0, subtotal - discount);

    return {
      cart,
      subtotal,
      discount,
      grandTotal,
      alerts,
    };
  }

  static async addToCart(userId, productId, quantity = 1, variantSku = null) {
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      throw ApiError.notFound('Product is not available.');
    }

    let price = product.discountPrice || product.price;
    let availableStock = product.stock;
    let imageSnapshot = product.images?.[0]?.url || '';

    if (variantSku) {
      const variant = product.variants.find((v) => v.sku === variantSku);
      if (!variant) {
        throw ApiError.notFound(`Variant '${variantSku}' not found on product.`);
      }
      price = variant.price;
      availableStock = variant.stock;
      if (variant.image?.url) {
        imageSnapshot = variant.image.url;
      }
    }

    if (availableStock < quantity) {
      throw ApiError.badRequest(`Insufficient stock. Only ${availableStock} items available.`);
    }

    const cart = await this.getOrCreateCart(userId);

    // Check if item exists in cart
    const existingIndex = cart.items.findIndex(
      (item) =>
        item.product.toString() === productId.toString() &&
        (variantSku ? item.variantSku === variantSku : !item.variantSku)
    );

    if (existingIndex > -1) {
      const newQuantity = cart.items[existingIndex].quantity + quantity;
      if (newQuantity > availableStock) {
        throw ApiError.badRequest(
          `Cannot add ${quantity} more. Total requested (${newQuantity}) exceeds available stock (${availableStock}).`
        );
      }
      cart.items[existingIndex].quantity = newQuantity;
      cart.items[existingIndex].priceSnapshot = price;
    } else {
      cart.items.push({
        product: productId,
        variantSku: variantSku || null,
        quantity,
        priceSnapshot: price,
        titleSnapshot: product.title,
        imageSnapshot,
      });
    }

    await cart.save();
    return this.getCart(userId);
  }

  static async updateQuantity(userId, itemId, quantity) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw ApiError.notFound('Cart not found.');

    const item = cart.items.id(itemId);
    if (!item) throw ApiError.notFound('Cart item not found.');

    // Check stock
    const product = await Product.findById(item.product);
    if (!product || !product.isActive) {
      cart.items.pull(itemId);
      await cart.save();
      throw ApiError.badRequest('Product is no longer available.');
    }

    let availableStock = product.stock;
    if (item.variantSku) {
      const variant = product.variants.find((v) => v.sku === item.variantSku);
      if (variant) availableStock = variant.stock;
    }

    if (quantity > availableStock) {
      throw ApiError.badRequest(`Cannot set quantity to ${quantity}. Only ${availableStock} in stock.`);
    }

    item.quantity = quantity;
    await cart.save();
    return this.getCart(userId);
  }

  static async removeFromCart(userId, itemId) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw ApiError.notFound('Cart not found.');

    cart.items.pull(itemId);
    await cart.save();
    return this.getCart(userId);
  }

  static async clearCart(userId) {
    const cart = await Cart.findOne({ user: userId });
    if (cart) {
      cart.items = [];
      cart.coupon = null;
      await cart.save();
    }
    return { message: 'Cart cleared successfully.' };
  }

  static async applyCoupon(userId, couponCode) {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) throw ApiError.notFound('Cart not found.');

    // Sample promotion codes
    const COUPONS = {
      WELCOME10: { discountPercentage: 10, maxDiscount: 500 },
      SAVE20: { discountPercentage: 20, maxDiscount: 1000 },
      FESTIVE30: { discountPercentage: 30, maxDiscount: 2000 },
    };

    const coupon = COUPONS[couponCode.toUpperCase()];
    if (!coupon) {
      throw ApiError.badRequest(`Coupon code '${couponCode}' is invalid or expired.`);
    }

    cart.coupon = {
      code: couponCode.toUpperCase(),
      discountPercentage: coupon.discountPercentage,
      maxDiscount: coupon.maxDiscount,
    };

    await cart.save();
    return this.getCart(userId);
  }
}

export default CartService;
