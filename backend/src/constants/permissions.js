import { ROLES } from './roles.js';

export const PERMISSIONS = {
  // Product permissions
  PRODUCT_CREATE: 'product:create',
  PRODUCT_UPDATE: 'product:update',
  PRODUCT_DELETE: 'product:delete',
  PRODUCT_READ: 'product:read',

  // Order permissions
  ORDER_CREATE: 'order:create',
  ORDER_READ_OWN: 'order:read_own',
  ORDER_READ_ALL: 'order:read_all',
  ORDER_UPDATE_STATUS: 'order:update_status',
  ORDER_CANCEL: 'order:cancel',

  // Return permissions
  RETURN_CREATE: 'return:create',
  RETURN_PROCESS: 'return:process',
  RETURN_READ_ALL: 'return:read_all',

  // Category & Brand permissions
  CATEGORY_MANAGE: 'category:manage',
  BRAND_MANAGE: 'brand:manage',
  BANNER_MANAGE: 'banner:manage',

  // User & Seller permissions
  USER_READ_ALL: 'user:read_all',
  USER_MANAGE: 'user:manage',
  SELLER_VERIFY: 'seller:verify',

  // Dashboard permissions
  ADMIN_DASHBOARD_READ: 'dashboard:admin_read',
  SELLER_DASHBOARD_READ: 'dashboard:seller_read',
};

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: Object.values(PERMISSIONS),
  [ROLES.SELLER]: [
    PERMISSIONS.PRODUCT_CREATE,
    PERMISSIONS.PRODUCT_UPDATE,
    PERMISSIONS.PRODUCT_DELETE,
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.ORDER_READ_OWN,
    PERMISSIONS.ORDER_UPDATE_STATUS,
    PERMISSIONS.RETURN_READ_ALL,
    PERMISSIONS.SELLER_DASHBOARD_READ,
  ],
  [ROLES.CUSTOMER]: [
    PERMISSIONS.PRODUCT_READ,
    PERMISSIONS.ORDER_CREATE,
    PERMISSIONS.ORDER_READ_OWN,
    PERMISSIONS.ORDER_CANCEL,
    PERMISSIONS.RETURN_CREATE,
  ],
};

export default PERMISSIONS;
