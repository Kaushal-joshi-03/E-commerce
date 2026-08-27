import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import CategoryService from './category.service.js';

export class CategoryController {
  static createCategory = asyncHandler(async (req, res) => {
    const category = await CategoryService.createCategory(req.body, req.file);
    return ApiResponse.created(res, category, 'Category created successfully.');
  });

  static updateCategory = asyncHandler(async (req, res) => {
    const category = await CategoryService.updateCategory(req.params.id, req.body, req.file);
    return ApiResponse.success(res, category, 'Category updated successfully.');
  });

  static deleteCategory = asyncHandler(async (req, res) => {
    const result = await CategoryService.deleteCategory(req.params.id);
    return ApiResponse.success(res, result, result.message);
  });

  static getAllCategories = asyncHandler(async (req, res) => {
    const categories = await CategoryService.getAllCategories(req.query);
    return ApiResponse.success(res, categories, 'Categories fetched successfully.');
  });

  static getCategoryTree = asyncHandler(async (req, res) => {
    const tree = await CategoryService.getCategoryTree();
    return ApiResponse.success(res, tree, 'Category tree fetched successfully.');
  });

  static getCategoryById = asyncHandler(async (req, res) => {
    const category = await CategoryService.getCategoryById(req.params.id);
    return ApiResponse.success(res, category, 'Category fetched successfully.');
  });

  static getCategoryBySlug = asyncHandler(async (req, res) => {
    const category = await CategoryService.getCategoryBySlug(req.params.slug);
    return ApiResponse.success(res, category, 'Category fetched successfully.');
  });
}

export default CategoryController;
