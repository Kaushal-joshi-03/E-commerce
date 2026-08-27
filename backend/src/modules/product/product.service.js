import Product from '../../models/product.model.js';
import Brand from '../../models/brand.model.js';
import Category from '../../models/category.model.js';
import ApiError from '../../utils/ApiError.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../../utils/uploadToCloudinary.js';
import buildProductFilter from '../../utils/buildProductFilter.js';
import { getPaginationOptions, formatPaginationResponse } from '../../utils/paginate.js';
import { ROLES } from '../../constants/roles.js';

export class ProductService {
  static async createProduct(productData, imageFiles = [], sellerId) {
    // Validate brand & category existence
    const [brandExists, categoryExists] = await Promise.all([
      Brand.findById(productData.brand),
      Category.findById(productData.category),
    ]);

    if (!brandExists) throw ApiError.notFound('Selected Brand does not exist.');
    if (!categoryExists) throw ApiError.notFound('Selected Category does not exist.');

    // Parse JSON fields if received from multipart form-data
    let variants = productData.variants;
    if (typeof variants === 'string') {
      try {
        variants = JSON.parse(variants);
      } catch {
        variants = [];
      }
    }

    let specifications = productData.specifications;
    if (typeof specifications === 'string') {
      try {
        specifications = JSON.parse(specifications);
      } catch {
        specifications = [];
      }
    }

    // Process image uploads
    const images = [];
    if (imageFiles && imageFiles.length > 0) {
      for (let i = 0; i < imageFiles.length; i++) {
        const file = imageFiles[i];
        const uploadRes = await uploadToCloudinary(file.buffer, 'products', {
          mimeType: file.mimetype,
        });
        images.push({
          url: uploadRes.url,
          publicId: uploadRes.publicId,
          isPrimary: i === 0,
        });
      }
    }

    const product = await Product.create({
      ...productData,
      variants: variants || [],
      specifications: specifications || [],
      images,
      seller: sellerId,
    });

    return product;
  }

  static async updateProduct(id, updateData, newImageFiles = [], user) {
    const product = await Product.findById(id);
    if (!product) throw ApiError.notFound('Product not found.');

    // Authorization check: Seller can only edit own product, Admin can edit any
    if (user.role !== ROLES.ADMIN && product.seller.toString() !== user._id.toString()) {
      throw ApiError.forbidden('You are not authorized to update this product.');
    }

    // Validate brand/category if updated
    if (updateData.brand) {
      const brand = await Brand.findById(updateData.brand);
      if (!brand) throw ApiError.notFound('Brand not found.');
    }
    if (updateData.category) {
      const cat = await Category.findById(updateData.category);
      if (!cat) throw ApiError.notFound('Category not found.');
    }

    // Parse stringified JSON fields
    if (typeof updateData.variants === 'string') {
      try {
        updateData.variants = JSON.parse(updateData.variants);
      } catch {
        // keep existing
      }
    }
    if (typeof updateData.specifications === 'string') {
      try {
        updateData.specifications = JSON.parse(updateData.specifications);
      } catch {
        // keep existing
      }
    }

    // Upload and append any new images
    if (newImageFiles && newImageFiles.length > 0) {
      for (const file of newImageFiles) {
        const uploadRes = await uploadToCloudinary(file.buffer, 'products', {
          mimeType: file.mimetype,
        });
        product.images.push({
          url: uploadRes.url,
          publicId: uploadRes.publicId,
          isPrimary: product.images.length === 0,
        });
      }
    }

    Object.assign(product, updateData);
    await product.save();
    return product;
  }

  static async deleteProduct(id, user) {
    const product = await Product.findById(id);
    if (!product) throw ApiError.notFound('Product not found.');

    if (user.role !== ROLES.ADMIN && product.seller.toString() !== user._id.toString()) {
      throw ApiError.forbidden('You are not authorized to delete this product.');
    }

    // Delete images from Cloudinary
    for (const img of product.images) {
      if (img.publicId) {
        await deleteFromCloudinary(img.publicId);
      }
    }

    await Product.findByIdAndDelete(id);
    return { message: 'Product deleted successfully.' };
  }

  static async getProductById(id) {
    const product = await Product.findById(id)
      .populate('brand', 'name slug logo')
      .populate('category', 'name slug parentCategory')
      .populate('seller', 'name email sellerDetails')
      .populate('reviews.user', 'name avatar');

    if (!product) throw ApiError.notFound('Product not found.');
    return product;
  }

  static async getProductBySlug(slug) {
    const product = await Product.findOne({ slug })
      .populate('brand', 'name slug logo')
      .populate('category', 'name slug parentCategory')
      .populate('seller', 'name email sellerDetails')
      .populate('reviews.user', 'name avatar');

    if (!product) throw ApiError.notFound('Product not found.');
    return product;
  }

  static async getProducts(queryParams) {
    const { page, limit, skip } = getPaginationOptions(queryParams);
    const { filter, sort } = buildProductFilter(queryParams);

    const [products, totalCount] = await Promise.all([
      Product.find(filter)
        .populate('brand', 'name slug')
        .populate('category', 'name slug')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    return formatPaginationResponse(products, totalCount, page, limit);
  }

  static async addReview(productId, userId, rating, reviewText) {
    const product = await Product.findById(productId);
    if (!product) throw ApiError.notFound('Product not found.');

    // Check if user already reviewed
    const existingReviewIndex = product.reviews.findIndex((r) => r.user.toString() === userId.toString());
    if (existingReviewIndex !== -1) {
      product.reviews[existingReviewIndex].rating = rating;
      product.reviews[existingReviewIndex].reviewText = reviewText;
      product.reviews[existingReviewIndex].createdAt = new Date();
    } else {
      product.reviews.push({ user: userId, rating, reviewText });
    }

    // Recalculate average rating
    const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.ratings.count = product.reviews.length;
    product.ratings.average = Number((totalRating / product.reviews.length).toFixed(1));

    await product.save();
    return product;
  }

  static async deleteProductImage(productId, publicId, user) {
    const product = await Product.findById(productId);
    if (!product) throw ApiError.notFound('Product not found.');

    if (user.role !== ROLES.ADMIN && product.seller.toString() !== user._id.toString()) {
      throw ApiError.forbidden('You are not authorized to modify this product.');
    }

    await deleteFromCloudinary(publicId);
    product.images = product.images.filter((img) => img.publicId !== publicId);

    // If deleted image was primary, make the first image primary
    if (product.images.length > 0 && !product.images.some((img) => img.isPrimary)) {
      product.images[0].isPrimary = true;
    }

    await product.save();
    return product;
  }
}

export default ProductService;
