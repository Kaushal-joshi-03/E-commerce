import ApiError from '../utils/ApiError.js';
import { ROLES } from '../constants/roles.js';

export const isProductOwner = (req, res, next) => {
  const user = req.user;
  const product = req.product;

  if (!user) {
    return next(ApiError.unauthorized('Authentication required'));
  }

  if (user.role === ROLES.ADMIN) {
    return next();
  }

  if (!product) {
    return next(ApiError.notFound('Product resource not loaded for policy check'));
  }

  const sellerId = product.seller._id ? product.seller._id.toString() : product.seller.toString();
  if (sellerId !== user._id.toString()) {
    return next(ApiError.forbidden('You do not have permission to modify this product'));
  }

  next();
};

export const isOrderOwnerOrAdmin = (req, res, next) => {
  const user = req.user;
  const order = req.order;

  if (!user) {
    return next(ApiError.unauthorized('Authentication required'));
  }

  if (user.role === ROLES.ADMIN) {
    return next();
  }

  if (!order) {
    return next(ApiError.notFound('Order resource not loaded for policy check'));
  }

  const orderUserId = order.user._id ? order.user._id.toString() : order.user.toString();
  const isCustomerOwner = orderUserId === user._id.toString();

  // If user is a seller, check if the order contains any product from this seller
  const isSellerOfItem =
    user.role === ROLES.SELLER &&
    order.items.some((item) => {
      const itemSellerId = item.seller._id ? item.seller._id.toString() : item.seller.toString();
      return itemSellerId === user._id.toString();
    });

  if (!isCustomerOwner && !isSellerOfItem) {
    return next(ApiError.forbidden('You do not have permission to view or manage this order'));
  }

  next();
};

export const isAccountOwnerOrAdmin = (paramKey = 'userId') => {
  return (req, res, next) => {
    const user = req.user;
    const targetUserId = req.params[paramKey] || req.body[paramKey];

    if (!user) {
      return next(ApiError.unauthorized('Authentication required'));
    }

    if (user.role === ROLES.ADMIN) {
      return next();
    }

    if (targetUserId && targetUserId.toString() !== user._id.toString()) {
      return next(ApiError.forbidden('You do not have permission to perform actions on this user account'));
    }

    next();
  };
};

export default {
  isProductOwner,
  isOrderOwnerOrAdmin,
  isAccountOwnerOrAdmin,
};
