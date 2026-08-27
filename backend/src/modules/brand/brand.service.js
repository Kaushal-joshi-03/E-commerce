import Brand from '../../models/brand.model.js';
import Product from '../../models/product.model.js';
import ApiError from '../../utils/ApiError.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../../utils/uploadToCloudinary.js';
import slugify from 'slugify';

export class BrandService {
  static async createBrand(brandData, logoFile = null) {
    const { name, description, website, isActive } = brandData;

    const existing = await Brand.findOne({ name: { $regex: `^${name.trim()}$`, $options: 'i' } });
    if (existing) {
      throw ApiError.conflict(`Brand with name '${name}' already exists.`);
    }

    let logo = { url: '', publicId: '' };
    if (logoFile) {
      const uploadRes = await uploadToCloudinary(logoFile.buffer, 'brands', {
        mimeType: logoFile.mimetype,
      });
      logo = { url: uploadRes.url, publicId: uploadRes.publicId };
    }

    const brand = await Brand.create({
      name,
      description,
      website,
      isActive: isActive !== undefined ? isActive : true,
      logo,
    });

    return brand;
  }

  static async updateBrand(id, updateData, logoFile = null) {
    const brand = await Brand.findById(id);
    if (!brand) {
      throw ApiError.notFound('Brand not found.');
    }

    if (updateData.name) {
      brand.name = updateData.name;
      brand.slug = slugify(updateData.name, { lower: true, strict: true });
    }
    if (updateData.description !== undefined) brand.description = updateData.description;
    if (updateData.website !== undefined) brand.website = updateData.website;
    if (updateData.isActive !== undefined) brand.isActive = updateData.isActive;

    if (logoFile) {
      if (brand.logo && brand.logo.publicId) {
        await deleteFromCloudinary(brand.logo.publicId);
      }
      const uploadRes = await uploadToCloudinary(logoFile.buffer, 'brands', {
        mimeType: logoFile.mimetype,
      });
      brand.logo = { url: uploadRes.url, publicId: uploadRes.publicId };
    }

    await brand.save();
    return brand;
  }

  static async deleteBrand(id) {
    const brand = await Brand.findById(id);
    if (!brand) {
      throw ApiError.notFound('Brand not found.');
    }

    const productCount = await Product.countDocuments({ brand: id });
    if (productCount > 0) {
      throw ApiError.badRequest(`Cannot delete brand. It is linked to ${productCount} products.`);
    }

    if (brand.logo && brand.logo.publicId) {
      await deleteFromCloudinary(brand.logo.publicId);
    }

    await Brand.findByIdAndDelete(id);
    return { message: 'Brand deleted successfully.' };
  }

  static async getBrandById(id) {
    const brand = await Brand.findById(id);
    if (!brand) {
      throw ApiError.notFound('Brand not found.');
    }
    return brand;
  }

  static async getBrandBySlug(slug) {
    const brand = await Brand.findOne({ slug });
    if (!brand) {
      throw ApiError.notFound('Brand not found.');
    }
    return brand;
  }

  static async getAllBrands(queryParams = {}) {
    const filter = {};
    if (queryParams.isActive !== undefined) {
      filter.isActive = queryParams.isActive === 'true' || queryParams.isActive === true;
    }

    const brands = await Brand.find(filter).sort({ name: 1 }).lean();

    // Aggregate product counts per brand
    const brandIds = brands.map((b) => b._id);
    const productCounts = await Product.aggregate([
      { $match: { brand: { $in: brandIds }, isActive: true } },
      { $group: { _id: '$brand', count: { $sum: 1 } } },
    ]);

    const countMap = {};
    productCounts.forEach((item) => {
      countMap[item._id.toString()] = item.count;
    });

    return brands.map((b) => ({
      ...b,
      productCount: countMap[b._id.toString()] || 0,
    }));
  }
}

export default BrandService;
