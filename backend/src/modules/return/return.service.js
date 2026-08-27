import Return from '../../models/return.model.js';
import Order from '../../models/order.model.js';
import Product from '../../models/product.model.js';
import ApiError from '../../utils/ApiError.js';
import { ORDER_STATUS } from '../../constants/orderStatus.js';
import { RETURN_STATUS } from '../../constants/returnStatus.js';
import { getPaginationOptions, formatPaginationResponse } from '../../utils/paginate.js';
import { ROLES } from '../../constants/roles.js';

export class ReturnService {
  static async createReturnRequest(userId, { orderId, items, reason }) {
    const order = await Order.findById(orderId);
    if (!order) throw ApiError.notFound('Order not found.');

    if (order.user.toString() !== userId.toString()) {
      throw ApiError.forbidden('You do not own this order.');
    }

    if (order.orderStatus !== ORDER_STATUS.DELIVERED) {
      throw ApiError.badRequest('Returns can only be requested for delivered orders.');
    }

    // Check if return already exists for this order
    const existingReturn = await Return.findOne({
      order: orderId,
      status: { $in: [RETURN_STATUS.REQUESTED, RETURN_STATUS.APPROVED, RETURN_STATUS.REFUNDED] },
    });
    if (existingReturn) {
      throw ApiError.conflict('An active or processed return request already exists for this order.');
    }

    // Validate return items and calculate refund amount
    let totalRefund = 0;
    const validatedItems = [];

    for (const returnItem of items) {
      const orderItem = order.items.find(
        (oi) =>
          oi.product.toString() === returnItem.product.toString() &&
          (returnItem.variantSku ? oi.variantSku === returnItem.variantSku : true)
      );

      if (!orderItem) {
        throw ApiError.badRequest(`Item with product ID '${returnItem.product}' was not part of this order.`);
      }

      if (returnItem.quantity > orderItem.quantity) {
        throw ApiError.badRequest(
          `Return quantity (${returnItem.quantity}) exceeds ordered quantity (${orderItem.quantity}).`
        );
      }

      const itemRefund = orderItem.price * returnItem.quantity;
      totalRefund += itemRefund;

      validatedItems.push({
        product: returnItem.product,
        variantSku: returnItem.variantSku || null,
        quantity: returnItem.quantity,
        price: orderItem.price,
      });
    }

    const returnRequest = await Return.create({
      order: orderId,
      user: userId,
      items: validatedItems,
      reason,
      refundAmount: totalRefund,
      status: RETURN_STATUS.REQUESTED,
    });

    return returnRequest;
  }

  static async getReturnById(returnId, user) {
    const returnDoc = await Return.findById(returnId)
      .populate('order', 'orderNumber orderStatus pricing payment')
      .populate('user', 'name email phone')
      .populate('items.product', 'title slug images');

    if (!returnDoc) throw ApiError.notFound('Return request not found.');

    if (user.role !== ROLES.ADMIN && returnDoc.user._id.toString() !== user._id.toString()) {
      throw ApiError.forbidden('You do not have permission to view this return request.');
    }

    return returnDoc;
  }

  static async getUserReturns(userId, queryParams) {
    const { page, limit, skip } = getPaginationOptions(queryParams);
    const filter = { user: userId };
    if (queryParams.status) filter.status = queryParams.status;

    const [returns, totalCount] = await Promise.all([
      Return.find(filter)
        .populate('order', 'orderNumber orderStatus')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Return.countDocuments(filter),
    ]);

    return formatPaginationResponse(returns, totalCount, page, limit);
  }

  static async getAllReturns(queryParams) {
    const { page, limit, skip } = getPaginationOptions(queryParams);
    const filter = {};
    if (queryParams.status) filter.status = queryParams.status;

    const [returns, totalCount] = await Promise.all([
      Return.find(filter)
        .populate('order', 'orderNumber orderStatus grandTotal')
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Return.countDocuments(filter),
    ]);

    return formatPaginationResponse(returns, totalCount, page, limit);
  }

  static async processReturnStatus(returnId, { status, adminNotes }, adminUser) {
    const returnDoc = await Return.findById(returnId);
    if (!returnDoc) throw ApiError.notFound('Return request not found.');

    if (returnDoc.status === RETURN_STATUS.REFUNDED) {
      throw ApiError.badRequest('This return has already been refunded and finalized.');
    }

    const previousStatus = returnDoc.status;
    returnDoc.status = status;
    if (adminNotes) returnDoc.adminNotes = adminNotes;
    returnDoc.processedAt = new Date();
    returnDoc.processedBy = adminUser._id;

    // Restock items into inventory if refunded
    if (status === RETURN_STATUS.REFUNDED && previousStatus !== RETURN_STATUS.REFUNDED) {
      for (const item of returnDoc.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity, soldCount: -item.quantity },
        });
      }
    }

    await returnDoc.save();
    return returnDoc;
  }
}

export default ReturnService;
