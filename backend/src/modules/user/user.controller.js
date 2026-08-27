import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import UserService from './user.service.js';

export class UserController {
  static updateProfile = asyncHandler(async (req, res) => {
    const updatedUser = await UserService.updateProfile(req.user._id, req.body, req.file);
    return ApiResponse.success(res, updatedUser, 'Profile updated successfully.');
  });

  static changePassword = asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const result = await UserService.changePassword(req.user._id, currentPassword, newPassword);
    return ApiResponse.success(res, result, result.message);
  });

  static getAddresses = asyncHandler(async (req, res) => {
    const addresses = await UserService.getAddresses(req.user._id);
    return ApiResponse.success(res, addresses, 'Addresses fetched successfully.');
  });

  static addAddress = asyncHandler(async (req, res) => {
    const addresses = await UserService.addAddress(req.user._id, req.body);
    return ApiResponse.created(res, addresses, 'Address added successfully.');
  });

  static updateAddress = asyncHandler(async (req, res) => {
    const addresses = await UserService.updateAddress(req.user._id, req.params.addressId, req.body);
    return ApiResponse.success(res, addresses, 'Address updated successfully.');
  });

  static deleteAddress = asyncHandler(async (req, res) => {
    const addresses = await UserService.deleteAddress(req.user._id, req.params.addressId);
    return ApiResponse.success(res, addresses, 'Address deleted successfully.');
  });

  static setDefaultAddress = asyncHandler(async (req, res) => {
    const addresses = await UserService.setDefaultAddress(req.user._id, req.params.addressId);
    return ApiResponse.success(res, addresses, 'Default address set successfully.');
  });

  static applyForSeller = asyncHandler(async (req, res) => {
    const user = await UserService.applyForSeller(req.user._id, req.body);
    return ApiResponse.success(res, user, 'Seller profile submitted. Pending admin verification.');
  });

  // Admin Controllers
  static getAllUsers = asyncHandler(async (req, res) => {
    const result = await UserService.getAllUsers(req.query);
    return ApiResponse.success(res, result, 'Users fetched successfully.');
  });

  static updateUserRole = asyncHandler(async (req, res) => {
    const user = await UserService.updateUserRole(req.params.userId, req.body.role);
    return ApiResponse.success(res, user, 'User role updated successfully.');
  });

  static toggleUserStatus = asyncHandler(async (req, res) => {
    const user = await UserService.toggleUserStatus(req.params.userId);
    return ApiResponse.success(res, user, `User status updated to ${user.isActive ? 'Active' : 'Inactive'}.`);
  });

  static verifySeller = asyncHandler(async (req, res) => {
    const isVerified = req.body.isVerified !== undefined ? req.body.isVerified : true;
    const user = await UserService.verifySeller(req.params.userId, isVerified);
    return ApiResponse.success(res, user, `Seller verification set to ${isVerified}.`);
  });
}

export default UserController;
