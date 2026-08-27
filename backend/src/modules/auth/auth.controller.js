import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/ApiResponse.js';
import AuthService from './auth.service.js';

export class AuthController {
  static register = asyncHandler(async (req, res) => {
    const meta = {
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.headers['user-agent'],
    };

    const result = await AuthService.register(req.body, meta);

    // Set refresh token in HTTP-only secure cookie
    res.cookie('refreshToken', result.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return ApiResponse.created(res, result, 'User registered successfully.');
  });

  static login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const meta = {
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.headers['user-agent'],
    };

    const result = await AuthService.login(email, password, meta);

    res.cookie('refreshToken', result.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return ApiResponse.success(res, result, 'Logged in successfully.');
  });

  static refreshToken = asyncHandler(async (req, res) => {
    const rawRefreshToken = req.body.refreshToken || req.cookies.refreshToken;
    if (!rawRefreshToken) {
      return res.status(401).json({
        success: false,
        statusCode: 401,
        message: 'Refresh token is missing from request body and cookies.',
      });
    }

    const meta = {
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.headers['user-agent'],
    };

    const result = await AuthService.refreshTokens(rawRefreshToken, meta);

    res.cookie('refreshToken', result.tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return ApiResponse.success(res, result, 'Token refreshed successfully.');
  });

  static logout = asyncHandler(async (req, res) => {
    const rawRefreshToken = req.body.refreshToken || req.cookies.refreshToken;
    if (rawRefreshToken) {
      await AuthService.logout(rawRefreshToken);
    }

    res.clearCookie('refreshToken');
    return ApiResponse.success(res, null, 'Logged out successfully.');
  });

  static forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body;
    const result = await AuthService.forgotPassword(email);
    return ApiResponse.success(res, result, result.message);
  });

  static resetPassword = asyncHandler(async (req, res) => {
    const { token, newPassword } = req.body;
    const result = await AuthService.resetPassword(token, newPassword);
    return ApiResponse.success(res, result, result.message);
  });

  static getMe = asyncHandler(async (req, res) => {
    const user = await AuthService.getCurrentUser(req.user._id);
    return ApiResponse.success(res, { user }, 'User profile retrieved successfully.');
  });
}

export default AuthController;
