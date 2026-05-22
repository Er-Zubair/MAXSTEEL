import type { Response } from "express";
import { config } from "../config/index.js";
import { userRepository } from "../repositories/user.repository.js";
import { refreshTokenRepository } from "../repositories/refreshToken.repository.js";
import { hashPassword, verifyPassword, hashToken, generateSecureToken } from "../utils/crypto.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import { AppError } from "../middleware/errorHandler.js";
import type { Role } from "@prisma/client";

const REFRESH_COOKIE = "refresh_token";

function parseExpiry(exp: string): Date {
  const match = exp.match(/^(\d+)([smhd])$/);
  if (!match) return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const n = parseInt(match[1], 10);
  const unit = match[2];
  const ms =
    unit === "s" ? n * 1000 : unit === "m" ? n * 60_000 : unit === "h" ? n * 3_600_000 : n * 86_400_000;
  return new Date(Date.now() + ms);
}

export const authService = {
  async register(email: string, password: string, role?: Role) {
    const existing = await userRepository.findByEmail(email);
    if (existing) throw new AppError(409, "Email already registered");

    const passwordHash = await hashPassword(password);
    const user = await userRepository.create({ email, passwordHash, role });
    return user;
  },

  async login(email: string, password: string, res: Response) {
    const user = await userRepository.findByEmail(email);
    if (!user) throw new AppError(401, "Invalid email or password");

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) throw new AppError(401, "Invalid email or password");

    const accessToken = signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    const refreshToken = signRefreshToken(user.id);
    const tokenHash = hashToken(refreshToken);
    const expiresAt = parseExpiry(config.JWT_REFRESH_EXPIRES);

    await refreshTokenRepository.create({
      tokenHash,
      userId: user.id,
      expiresAt,
    });

    res.cookie(REFRESH_COOKIE, refreshToken, {
      httpOnly: true,
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      path: "/api/auth",
      maxAge: expiresAt.getTime() - Date.now(),
    });

    return {
      accessToken,
      user: { id: user.id, email: user.email, role: user.role },
    };
  },

  async refresh(refreshToken: string | undefined, res: Response) {
    if (!refreshToken) throw new AppError(401, "Refresh token required");

    let payload: { sub: string };
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw new AppError(401, "Invalid refresh token");
    }

    const tokenHash = hashToken(refreshToken);
    const stored = await refreshTokenRepository.findByHash(tokenHash);

    if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
      throw new AppError(401, "Refresh token revoked or expired");
    }

    await refreshTokenRepository.revoke(stored.id);

    const newRefresh = signRefreshToken(payload.sub);
    const newHash = hashToken(newRefresh);
    const expiresAt = parseExpiry(config.JWT_REFRESH_EXPIRES);

    await refreshTokenRepository.create({
      tokenHash: newHash,
      userId: payload.sub,
      expiresAt,
    });

    res.cookie(REFRESH_COOKIE, newRefresh, {
      httpOnly: true,
      secure: config.COOKIE_SECURE,
      sameSite: config.COOKIE_SAME_SITE,
      path: "/api/auth",
      maxAge: expiresAt.getTime() - Date.now(),
    });

    const user = stored.user;
    const accessToken = signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return { accessToken, user: { id: user.id, email: user.email, role: user.role } };
  },

  async logout(refreshToken: string | undefined, res: Response) {
    if (refreshToken) {
      const tokenHash = hashToken(refreshToken);
      const stored = await refreshTokenRepository.findByHash(tokenHash);
      if (stored && !stored.revokedAt) {
        await refreshTokenRepository.revoke(stored.id);
      }
    }
    res.clearCookie(REFRESH_COOKIE, { path: "/api/auth" });
  },

  async me(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) throw new AppError(404, "User not found");
    return user;
  },
};
