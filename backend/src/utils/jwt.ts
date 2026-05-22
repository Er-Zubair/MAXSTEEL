import jwt, { type SignOptions } from "jsonwebtoken";
import { config } from "../config/index.js";

const accessExpires = config.JWT_ACCESS_EXPIRES as SignOptions["expiresIn"];
const refreshExpires = config.JWT_REFRESH_EXPIRES as SignOptions["expiresIn"];

export interface AccessTokenPayload {
  sub: string;
  email: string;
  role: string;
}

export function signAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign(payload, config.JWT_ACCESS_SECRET, {
    expiresIn: accessExpires,
    issuer: "maxsteel-api",
    audience: "maxsteel-cms",
  });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, config.JWT_ACCESS_SECRET, {
    issuer: "maxsteel-api",
    audience: "maxsteel-cms",
  }) as AccessTokenPayload;
}

export function signRefreshToken(userId: string): string {
  return jwt.sign({ sub: userId, type: "refresh" }, config.JWT_REFRESH_SECRET, {
    expiresIn: refreshExpires,
    issuer: "maxsteel-api",
  });
}

export function verifyRefreshToken(token: string): { sub: string } {
  const payload = jwt.verify(token, config.JWT_REFRESH_SECRET, {
    issuer: "maxsteel-api",
  }) as { sub: string; type?: string };
  if (payload.type !== "refresh") throw new Error("Invalid refresh token");
  return payload;
}
