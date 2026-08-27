import User from '../../models/user.model.js';
import ApiError from '../../utils/ApiError.js';
import { uploadToCloudinary } from '../../utils/uploadToCloudinary.js';
import { getPaginationOptions, formatPaginationResponse } from '../../utils/paginate.js';
import { ROLES } from '../../constants/roles.js';

export class UserService {
  static async updateProfile(userId, updateData, avatarFile = null) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    if (updateData.name) user.name = updateData.name;
    if (updateData.phone !== undefined) user.phone = updateData.phone;

    if (user.role === ROLES.SELLER && updateData.sellerDetails) {
      user.sellerDetails = {
        ...user.sellerDetails.toObject(),
        ...updateData.sellerDetails,
      };
    }

    if (avatarFile) {
      const uploadRes = await uploadToCloudinary(avatarFile.buffer, 'avatars', {
        mimeType: avatarFile.mimetype,
      });
      user.avatar = {
        url: uploadRes.url,
        publicId: uploadRes.publicId,
      };
    }

    await user.save();
    return user;
  }

  static async changePassword(userId, currentPassword, newPassword) {
    const user = await User.findById(userId).select('+password');
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    const isMatch = await user.isPasswordMatch(currentPassword);
    if (!isMatch) {
      throw ApiError.badRequest('Current password does not match.');
    }

    user.password = newPassword;
    await user.save();
    return { message: 'Password changed successfully.' };
  }

  static async addAddress(userId, addressData) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    if (addressData.isDefault || user.addresses.length === 0) {
      user.addresses.forEach((addr) => (addr.isDefault = false));
      addressData.isDefault = true;
    }

    user.addresses.push(addressData);
    await user.save();
    return user.addresses;
  }

  static async updateAddress(userId, addressId, updateData) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    const address = user.addresses.id(addressId);
    if (!address) {
      throw ApiError.notFound('Address not found.');
    }

    if (updateData.isDefault) {
      user.addresses.forEach((addr) => (addr.isDefault = false));
    }

    address.set(updateData);
    await user.save();
    return user.addresses;
  }

  static async deleteAddress(userId, addressId) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    const addressIndex = user.addresses.findIndex((addr) => addr._id.toString() === addressId);
    if (addressIndex === -1) {
      throw ApiError.notFound('Address not found.');
    }

    const wasDefault = user.addresses[addressIndex].isDefault;
    user.addresses.splice(addressIndex, 1);

    // If removed address was default, set the first address as default if any remain
    if (wasDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    await user.save();
    return user.addresses;
  }

  static async setDefaultAddress(userId, addressId) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    const address = user.addresses.id(addressId);
    if (!address) {
      throw ApiError.notFound('Address not found.');
    }

    user.addresses.forEach((addr) => (addr.isDefault = false));
    address.isDefault = true;
    await user.save();
    return user.addresses;
  }

  static async getAddresses(userId) {
    const user = await User.findById(userId).select('addresses');
    if (!user) {
      throw ApiError.notFound('User not found.');
    }
    return user.addresses;
  }

  static async applyForSeller(userId, sellerData) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    user.role = ROLES.SELLER;
    user.sellerDetails = {
      storeName: sellerData.storeName,
      storeDescription: sellerData.storeDescription,
      businessTaxId: sellerData.businessTaxId,
      isVerified: false, // Requires admin verification
    };

    await user.save();
    return user;
  }

  // Admin Operations
  static async getAllUsers(queryParams) {
    const { page, limit, skip } = getPaginationOptions(queryParams);
    const filter = {};

    if (queryParams.role) {
      filter.role = queryParams.role;
    }

    if (queryParams.isActive !== undefined) {
      filter.isActive = queryParams.isActive === 'true' || queryParams.isActive === true;
    }

    if (queryParams.search) {
      filter.$or = [
        { name: { $regex: queryParams.search.trim(), $options: 'i' } },
        { email: { $regex: queryParams.search.trim(), $options: 'i' } },
      ];
    }

    const [users, totalCount] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(filter),
    ]);

    return formatPaginationResponse(users, totalCount, page, limit);
  }

  static async updateUserRole(userId, role) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    user.role = role;
    await user.save();
    return user;
  }

  static async toggleUserStatus(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }

    user.isActive = !user.isActive;
    await user.save();
    return user;
  }

  static async verifySeller(userId, isVerified = true) {
    const user = await User.findById(userId);
    if (!user || user.role !== ROLES.SELLER) {
      throw ApiError.notFound('Seller user not found.');
    }

    user.sellerDetails.isVerified = isVerified;
    await user.save();
    return user;
  }
}

export default UserService;
