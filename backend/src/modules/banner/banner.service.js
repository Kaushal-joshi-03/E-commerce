import Banner from '../../models/banner.model.js';
import ApiError from '../../utils/ApiError.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../../utils/uploadToCloudinary.js';

export class BannerService {
  static async createBanner(bannerData, imageFile) {
    if (!imageFile) {
      throw ApiError.badRequest('Banner image file is required.');
    }

    const uploadRes = await uploadToCloudinary(imageFile.buffer, 'banners', {
      mimeType: imageFile.mimetype,
    });

    const banner = await Banner.create({
      ...bannerData,
      image: {
        url: uploadRes.url,
        publicId: uploadRes.publicId,
      },
    });

    return banner;
  }

  static async updateBanner(id, updateData, imageFile = null) {
    const banner = await Banner.findById(id);
    if (!banner) {
      throw ApiError.notFound('Banner not found.');
    }

    if (imageFile) {
      if (banner.image && banner.image.publicId) {
        await deleteFromCloudinary(banner.image.publicId);
      }
      const uploadRes = await uploadToCloudinary(imageFile.buffer, 'banners', {
        mimeType: imageFile.mimetype,
      });
      banner.image = { url: uploadRes.url, publicId: uploadRes.publicId };
    }

    Object.assign(banner, updateData);
    await banner.save();
    return banner;
  }

  static async deleteBanner(id) {
    const banner = await Banner.findById(id);
    if (!banner) {
      throw ApiError.notFound('Banner not found.');
    }

    if (banner.image && banner.image.publicId) {
      await deleteFromCloudinary(banner.image.publicId);
    }

    await Banner.findByIdAndDelete(id);
    return { message: 'Banner deleted successfully.' };
  }

  static async getActiveBanners(placement = null) {
    const now = new Date();
    const filter = {
      isActive: true,
      $or: [{ startDate: null }, { startDate: { $lte: now } }],
      $and: [{ $or: [{ endDate: null }, { endDate: { $gte: now } }] }],
    };

    if (placement) {
      filter.placement = placement;
    }

    return await Banner.find(filter).sort({ priority: -1, createdAt: -1 });
  }

  static async getAllBanners(queryParams = {}) {
    const filter = {};
    if (queryParams.placement) filter.placement = queryParams.placement;
    if (queryParams.isActive !== undefined) {
      filter.isActive = queryParams.isActive === 'true' || queryParams.isActive === true;
    }

    return await Banner.find(filter).sort({ priority: -1, createdAt: -1 });
  }
}

export default BannerService;
