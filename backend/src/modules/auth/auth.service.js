import crypto from 'crypto';
import User from '../../models/user.model.js';
import RefreshToken from '../../models/refreshToken.model.js';
import ApiError from '../../utils/ApiError.js';
import { generateTokenPair, hashToken, verifyRefreshToken } from '../../utils/tokens.js';
import { env } from '../../config/env.js';

export class AuthService {
  static async register(userData, meta = {}) {
    const { email, password, name, role, phone, sellerDetails } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw ApiError.conflict('An account with this email address already exists.');
    }

    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: role || 'CUSTOMER',
      phone,
      sellerDetails: role === 'SELLER' ? sellerDetails : {},
    });

    const tokens = generateTokenPair(newUser);

    // Save refresh token record
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await RefreshToken.create({
      user: newUser._id,
      tokenHash: tokens.refreshTokenHash,
      expiresAt,
      ipAddress: meta.ipAddress || '',
      userAgent: meta.userAgent || '',
    });

    return {
      user: newUser,
      tokens: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
    };
  }

  static async login(email, password, meta = {}) {
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password.');
    }

    const isMatch = await user.isPasswordMatch(password);
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid email or password.');
    }

    if (!user.isActive) {
      throw ApiError.forbidden('Your account has been deactivated. Please contact support.');
    }

    const tokens = generateTokenPair(user);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await RefreshToken.create({
      user: user._id,
      tokenHash: tokens.refreshTokenHash,
      expiresAt,
      ipAddress: meta.ipAddress || '',
      userAgent: meta.userAgent || '',
    });

    return {
      user,
      tokens: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
    };
  }

  static async refreshTokens(rawRefreshToken, meta = {}) {
    let decoded;
    try {
      decoded = verifyRefreshToken(rawRefreshToken);
    } catch (err) {
      throw ApiError.unauthorized('Invalid or expired refresh token.');
    }

    const tokenHash = hashToken(rawRefreshToken);
    const storedToken = await RefreshToken.findOne({ tokenHash });

    if (!storedToken) {
      // Possible token reuse attack or invalid token! Revoke all tokens for this user for security
      await RefreshToken.deleteMany({ user: decoded.userId });
      throw ApiError.unauthorized('Invalid refresh token. Token reuse detected. Please log in again.');
    }

    if (storedToken.revokedAt || storedToken.isExpired) {
      // Revoke all tokens if revoked token is used
      await RefreshToken.deleteMany({ user: storedToken.user });
      throw ApiError.unauthorized('Refresh token has expired or been revoked.');
    }

    const user = await User.findById(storedToken.user);
    if (!user || !user.isActive) {
      throw ApiError.unauthorized('User not found or deactivated.');
    }

    // Token rotation: Mark old token as revoked and generate new pair
    const newTokens = generateTokenPair(user);

    storedToken.revokedAt = new Date();
    storedToken.replacedByTokenHash = newTokens.refreshTokenHash;
    await storedToken.save();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await RefreshToken.create({
      user: user._id,
      tokenHash: newTokens.refreshTokenHash,
      expiresAt,
      ipAddress: meta.ipAddress || '',
      userAgent: meta.userAgent || '',
    });

    return {
      user,
      tokens: {
        accessToken: newTokens.accessToken,
        refreshToken: newTokens.refreshToken,
      },
    };
  }

  static async logout(rawRefreshToken) {
    if (!rawRefreshToken) return;
    const tokenHash = hashToken(rawRefreshToken);
    await RefreshToken.deleteOne({ tokenHash });
  }

  static async forgotPassword(email) {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      // Do not reveal email existence to prevent user enumeration attacks
      return { message: 'If that email address exists in our system, password reset instructions have been generated.' };
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');

    user.passwordResetToken = hashedResetToken;
    user.passwordResetExpires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
    await user.save();

    return {
      message: 'If that email address exists in our system, password reset instructions have been generated.',
      // In non-production or demo environment, return reset token for testing ease
      ...(env.nodeEnv !== 'production' && { resetToken }),
    };
  }

  static async resetPassword(token, newPassword) {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    }).select('+password +passwordResetToken +passwordResetExpires');

    if (!user) {
      throw ApiError.badRequest('Password reset token is invalid or has expired.');
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    // Revoke all existing sessions/refresh tokens for security
    await RefreshToken.deleteMany({ user: user._id });

    return { message: 'Password has been reset successfully. Please log in with your new password.' };
  }

  static async getCurrentUser(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found.');
    }
    return user;
  }
}

export default AuthService;
