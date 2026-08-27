import mongoose from 'mongoose';
import Order from '../../models/order.model.js';
import Product from '../../models/product.model.js';
import Cart from '../../models/cart.model.js';
import ApiError from '../../utils/ApiError.js';
import { ORDER_STATUS, PAYMENT_STATUS, PAYMENT_PROVIDERS } from '../../constants/orderStatus.js';
import { getPaginationOptions, formatPaginationResponse } from '../../utils/paginate.js';
import { ROLES } from '../../constants/roles.js';

export class OrderService {
  static async createOrder(userId, { shippingAddress, paymentProvider = PAYMENT_PROVIDERS.RAZORPAY }) {
    const cart = await Cart.findOne({ user: userId }).populate('items.product');
    if (!cart || !cart.items || cart.items.length === 0) {
      throw ApiError.badRequest('Cannot create order with an empty cart.');
    }

    // Try transaction session; fallback gracefully if MongoDB is standalone without replica set
    let session = null;
    let useTransaction = false;

    try {
      session = await mongoose.startSession();
      session.startTransaction();
      useTransaction = true;
    } catch {
      session = null;
      useTransaction = false;
    }

    try {
      const orderItems = [];
      let itemsTotal = 0;

      // Validate each item and decrement stock atomically
      for (const item of cart.items) {
        const product = await Product.findById(item.product._id).session(session);

        if (!product || !product.isActive) {
          throw ApiError.badRequest(`Product '${item.titleSnapshot}' is no longer available.`);
        }

        let itemPrice = product.discountPrice || product.price;
        let variantSku = item.variantSku;

        if (variantSku) {
          const variant = product.variants?.find((v) => v.sku === variantSku);
          if (!variant) {
            throw ApiError.badRequest(`Variant '${variantSku}' of '${product.title}' not found.`);
          }
          if (variant.stock < item.quantity) {
            throw ApiError.badRequest(`Insufficient stock for '${product.title}' (${variant.name}). Available: ${variant.stock}`);
          }
          itemPrice = variant.price;
          // Decrement variant stock
          variant.stock -= item.quantity;
        }

        if (product.stock < item.quantity) {
          throw ApiError.badRequest(`Insufficient stock for '${product.title}'. Available: ${product.stock}`);
        }

        // Decrement overall product stock and increment soldCount
        product.stock -= item.quantity;
        product.soldCount += item.quantity;
        await product.save({ session });

        const subtotal = itemPrice * item.quantity;
        itemsTotal += subtotal;

        orderItems.push({
          product: product._id,
          variantSku: variantSku || null,
          title: product.title,
          image: item.imageSnapshot || product.images?.[0]?.url || '',
          price: itemPrice,
          quantity: item.quantity,
          seller: product.seller,
          subtotal,
        });
      }

      // Calculate pricing
      const shippingFee = itemsTotal > 1000 ? 0 : 50;
      const discount = cart.coupon?.discountPercentage
        ? Math.min(cart.coupon.maxDiscount || Infinity, (itemsTotal * cart.coupon.discountPercentage) / 100)
        : 0;
      const tax = Math.round(itemsTotal * 0.18); // 18% GST standard calculation
      const grandTotal = Math.max(0, itemsTotal + shippingFee + tax - discount);

      // Generate unique order number
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const orderNumber = `ORD-${dateStr}-${randomSuffix}`;

      const orderData = {
        orderNumber,
        user: userId,
        items: orderItems,
        shippingAddress,
        payment: {
          provider: paymentProvider,
          status: paymentProvider === PAYMENT_PROVIDERS.COD ? PAYMENT_STATUS.PENDING : PAYMENT_STATUS.PENDING,
          paidAt: null,
        },
        pricing: {
          itemsTotal,
          shippingFee,
          tax,
          discount,
          grandTotal,
        },
        orderStatus: ORDER_STATUS.PENDING,
        statusHistory: [
          {
            status: ORDER_STATUS.PENDING,
            timestamp: new Date(),
            note: 'Order placed successfully.',
            updatedBy: userId,
          },
        ],
      };

      const [order] = await Order.create([orderData], { session });

      // Clear user cart
      cart.items = [];
      cart.coupon = null;
      await cart.save({ session });

      if (useTransaction && session) {
        await session.commitTransaction();
      }

      return order;
    } catch (error) {
      if (useTransaction && session) {
        await session.abortTransaction();
      }
      throw error;
    } finally {
      if (session) {
        session.endSession();
      }
    }
  }

  static async getOrderById(orderId, user) {
    const order = await Order.findById(orderId)
      .populate('user', 'name email phone')
      .populate('items.product', 'title slug images')
      .populate('items.seller', 'name email sellerDetails.storeName');

    if (!order) {
      throw ApiError.notFound('Order not found.');
    }

    // Access check: Customer can view own order, Seller can view if contains their items, Admin can view all
    const isOwner = order.user._id.toString() === user._id.toString();
    const isSellerOfItem =
      user.role === ROLES.SELLER &&
      order.items.some((item) => item.seller._id.toString() === user._id.toString());

    if (user.role !== ROLES.ADMIN && !isOwner && !isSellerOfItem) {
      throw ApiError.forbidden('You do not have permission to view this order.');
    }

    return order;
  }

  static async getCustomerOrders(userId, queryParams) {
    const { page, limit, skip } = getPaginationOptions(queryParams);
    const filter = { user: userId };

    if (queryParams.status) {
      filter.orderStatus = queryParams.status;
    }

    const [orders, totalCount] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Order.countDocuments(filter),
    ]);

    return formatPaginationResponse(orders, totalCount, page, limit);
  }

  static async getSellerOrders(sellerId, queryParams) {
    const { page, limit, skip } = getPaginationOptions(queryParams);
    const filter = { 'items.seller': sellerId };

    if (queryParams.status) {
      filter.orderStatus = queryParams.status;
    }

    const [orders, totalCount] = await Promise.all([
      Order.find(filter)
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(filter),
    ]);

    return formatPaginationResponse(orders, totalCount, page, limit);
  }

  static async getAllOrders(queryParams) {
    const { page, limit, skip } = getPaginationOptions(queryParams);
    const filter = {};

    if (queryParams.status) filter.orderStatus = queryParams.status;
    if (queryParams.search) {
      filter.$or = [
        { orderNumber: { $regex: queryParams.search.trim(), $options: 'i' } },
        { 'shippingAddress.recipientName': { $regex: queryParams.search.trim(), $options: 'i' } },
      ];
    }
    if (queryParams.startDate || queryParams.endDate) {
      filter.createdAt = {};
      if (queryParams.startDate) filter.createdAt.$gte = new Date(queryParams.startDate);
      if (queryParams.endDate) filter.createdAt.$lte = new Date(queryParams.endDate);
    }

    const [orders, totalCount] = await Promise.all([
      Order.find(filter)
        .populate('user', 'name email phone')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(filter),
    ]);

    return formatPaginationResponse(orders, totalCount, page, limit);
  }

  static async updateOrderStatus(orderId, { status, note, trackingNumber }, updatedByUser) {
    const order = await Order.findById(orderId);
    if (!order) throw ApiError.notFound('Order not found.');

    if (order.orderStatus === ORDER_STATUS.CANCELLED) {
      throw ApiError.badRequest('Cannot update status of a cancelled order.');
    }

    if (order.orderStatus === ORDER_STATUS.DELIVERED && status !== ORDER_STATUS.DELIVERED) {
      throw ApiError.badRequest('Cannot change status of an already delivered order.');
    }

    order.orderStatus = status;
    if (trackingNumber) {
      order.trackingNumber = trackingNumber;
    }

    order.statusHistory.push({
      status,
      timestamp: new Date(),
      note: note || `Order status updated to ${status}`,
      updatedBy: updatedByUser._id,
    });

    await order.save();
    return order;
  }

  static async cancelOrder(orderId, reason, user) {
    const order = await Order.findById(orderId);
    if (!order) throw ApiError.notFound('Order not found.');

    const isOwner = order.user.toString() === user._id.toString();
    if (user.role !== ROLES.ADMIN && !isOwner) {
      throw ApiError.forbidden('You are not authorized to cancel this order.');
    }

    if ([ORDER_STATUS.SHIPPED, ORDER_STATUS.DELIVERED, ORDER_STATUS.CANCELLED].includes(order.orderStatus)) {
      throw ApiError.badRequest(`Order cannot be cancelled in its current state: ${order.orderStatus}`);
    }

    order.orderStatus = ORDER_STATUS.CANCELLED;
    order.cancelledAt = new Date();
    order.cancelReason = reason;
    order.statusHistory.push({
      status: ORDER_STATUS.CANCELLED,
      timestamp: new Date(),
      note: `Cancelled: ${reason}`,
      updatedBy: user._id,
    });

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity, soldCount: -item.quantity },
      });
    }

    await order.save();
    return order;
  }
}

export default OrderService;
