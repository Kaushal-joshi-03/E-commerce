import { Router } from 'express';
import UserController from './user.controller.js';
import authenticate from '../../middlewares/authenticate.js';
import authorize from '../../middlewares/authorize.js';
import validate from '../../middlewares/validate.js';
import { uploadSingleImage } from '../../middlewares/upload.js';
import { ROLES } from '../../constants/roles.js';
import {
  updateProfileSchema,
  changePasswordSchema,
  addressSchema,
  updateAddressSchema,
  addressIdParamSchema,
  adminUserQuerySchema,
  adminUpdateUserRoleSchema,
  applySellerSchema,
} from './user.validator.js';

const router = Router();

// All user routes require authentication
router.use(authenticate);

// Profile
router.put('/profile', uploadSingleImage('avatar'), validate(updateProfileSchema), UserController.updateProfile);
router.post('/change-password', validate(changePasswordSchema), UserController.changePassword);
router.post('/apply-seller', validate(applySellerSchema), UserController.applyForSeller);

// Addresses
router.get('/addresses', UserController.getAddresses);
router.post('/addresses', validate(addressSchema), UserController.addAddress);
router.put('/addresses/:addressId', validate(updateAddressSchema), UserController.updateAddress);
router.delete('/addresses/:addressId', validate(addressIdParamSchema), UserController.deleteAddress);
router.patch('/addresses/:addressId/default', validate(addressIdParamSchema), UserController.setDefaultAddress);

// Admin Management
router.get('/admin/all', authorize(ROLES.ADMIN), validate(adminUserQuerySchema), UserController.getAllUsers);
router.patch('/admin/:userId/role', authorize(ROLES.ADMIN), validate(adminUpdateUserRoleSchema), UserController.updateUserRole);
router.patch('/admin/:userId/toggle-status', authorize(ROLES.ADMIN), UserController.toggleUserStatus);
router.patch('/admin/:userId/verify-seller', authorize(ROLES.ADMIN), UserController.verifySeller);

export default router;
