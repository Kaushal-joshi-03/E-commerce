import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import OrderService from './order.service.js';

export class OrderController {
  static createOrder = asyncHandler(async (req, res) => {
    const order = await OrderService.createOrder(req.user._id, req.body);
    return ApiResponse.created(res, order, 'Order placed successfully.');
  });

  static getMyOrders = asyncHandler(async (req, res) => {
    const orders = await OrderService.getCustomerOrders(req.user._id, req.query);
    return ApiResponse.success(res, orders, 'Orders fetched successfully.');
  });

  static getOrderById = asyncHandler(async (req, res) => {
    const order = await OrderService.getOrderById(req.params.id, req.user);
    return ApiResponse.success(res, order, 'Order fetched successfully.');
  });

  static cancelOrder = asyncHandler(async (req, res) => {
    const { reason } = req.body;
    const order = await OrderService.cancelOrder(req.params.id, reason, req.user);
    return ApiResponse.success(res, order, 'Order cancelled successfully.');
  });

  // Seller orders
  static getSellerOrders = asyncHandler(async (req, res) => {
    const orders = await OrderService.getSellerOrders(req.user._id, req.query);
    return ApiResponse.success(res, orders, 'Seller orders fetched successfully.');
  });

  // Admin / Seller: Update status
  static updateOrderStatus = asyncHandler(async (req, res) => {
    const order = await OrderService.updateOrderStatus(req.params.id, req.body, req.user);
    return ApiResponse.success(res, order, 'Order status updated successfully.');
  });

  // Admin: All orders
  static getAllOrders = asyncHandler(async (req, res) => {
    const orders = await OrderService.getAllOrders(req.query);
    return ApiResponse.success(res, orders, 'All orders fetched successfully.');
  });
}

export default OrderController;
