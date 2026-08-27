import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import BrandService from './brand.service.js';

export class BrandController {
  static createBrand = asyncHandler(async (req, res) => {
    const brand = await BrandService.createBrand(req.body, req.file);
    return ApiResponse.created(res, brand, 'Brand created successfully.');
  });

  static updateBrand = asyncHandler(async (req, res) => {
    const brand = await BrandService.updateBrand(req.params.id, req.body, req.file);
    return ApiResponse.success(res, brand, 'Brand updated successfully.');
  });

  static deleteBrand = asyncHandler(async (req, res) => {
    const result = await BrandService.deleteBrand(req.params.id);
    return ApiResponse.success(res, result, result.message);
  });

  static getAllBrands = asyncHandler(async (req, res) => {
    const brands = await BrandService.getAllBrands(req.query);
    return ApiResponse.success(res, brands, 'Brands fetched successfully.');
  });

  static getBrandById = asyncHandler(async (req, res) => {
    const brand = await BrandService.getBrandById(req.params.id);
    return ApiResponse.success(res, brand, 'Brand fetched successfully.');
  });

  static getBrandBySlug = asyncHandler(async (req, res) => {
    const brand = await BrandService.getBrandBySlug(req.params.slug);
    return ApiResponse.success(res, brand, 'Brand fetched successfully.');
  });
}

export default BrandController;
