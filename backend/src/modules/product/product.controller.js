import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import ProductService from './product.service.js';

export class ProductController {
  static createProduct = asyncHandler(async (req, res) => {
    const product = await ProductService.createProduct(req.body, req.files, req.user._id);
    return ApiResponse.created(res, product, 'Product created successfully.');
  });

  static updateProduct = asyncHandler(async (req, res) => {
    const product = await ProductService.updateProduct(req.params.id, req.body, req.files, req.user);
    return ApiResponse.success(res, product, 'Product updated successfully.');
  });

  static deleteProduct = asyncHandler(async (req, res) => {
    const result = await ProductService.deleteProduct(req.params.id, req.user);
    return ApiResponse.success(res, result, result.message);
  });

  static getProducts = asyncHandler(async (req, res) => {
    const products = await ProductService.getProducts(req.query);
    return ApiResponse.success(res, products, 'Products fetched successfully.');
  });

  static getProductById = asyncHandler(async (req, res) => {
    const product = await ProductService.getProductById(req.params.id);
    return ApiResponse.success(res, product, 'Product fetched successfully.');
  });

  static getProductBySlug = asyncHandler(async (req, res) => {
    const product = await ProductService.getProductBySlug(req.params.slug);
    return ApiResponse.success(res, product, 'Product fetched successfully.');
  });

  static addReview = asyncHandler(async (req, res) => {
    const { rating, reviewText } = req.body;
    const product = await ProductService.addReview(req.params.id, req.user._id, rating, reviewText);
    return ApiResponse.success(res, product, 'Review added successfully.');
  });

  static deleteProductImage = asyncHandler(async (req, res) => {
    const product = await ProductService.deleteProductImage(req.params.id, req.params.publicId, req.user);
    return ApiResponse.success(res, product, 'Product image deleted successfully.');
  });
}

export default ProductController;
