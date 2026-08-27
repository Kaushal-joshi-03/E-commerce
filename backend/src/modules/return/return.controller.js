import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import ReturnService from './return.service.js';

export class ReturnController {
  static createReturnRequest = asyncHandler(async (req, res) => {
    const returnRequest = await ReturnService.createReturnRequest(req.user._id, req.body);
    return ApiResponse.created(res, returnRequest, 'Return request submitted successfully.');
  });

  static getUserReturns = asyncHandler(async (req, res) => {
    const returns = await ReturnService.getUserReturns(req.user._id, req.query);
    return ApiResponse.success(res, returns, 'Return requests fetched successfully.');
  });

  static getReturnById = asyncHandler(async (req, res) => {
    const returnDoc = await ReturnService.getReturnById(req.params.id, req.user);
    return ApiResponse.success(res, returnDoc, 'Return request details fetched.');
  });

  static getAllReturns = asyncHandler(async (req, res) => {
    const returns = await ReturnService.getAllReturns(req.query);
    return ApiResponse.success(res, returns, 'All returns fetched successfully.');
  });

  static processReturnStatus = asyncHandler(async (req, res) => {
    const returnDoc = await ReturnService.processReturnStatus(req.params.id, req.body, req.user);
    return ApiResponse.success(res, returnDoc, `Return status updated to ${returnDoc.status}.`);
  });
}

export default ReturnController;
