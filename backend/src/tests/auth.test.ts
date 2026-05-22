import { describe, it, expect, vi, beforeAll } from "vitest";
import request from "supertest";

vi.mock("../repositories/user.repository.js", () => ({
  userRepository: {
    findByEmail: vi.fn().mockResolvedValue(null),
    findById: vi.fn(),
    create: vi.fn(),
    count: vi.fn(),
  },
}));

vi.mock("../repositories/refreshToken.repository.js", () => ({
  refreshTokenRepository: {
    create: vi.fn(),
    findByHash: vi.fn(),
    revoke: vi.fn(),
    revokeAllForUser: vi.fn(),
    deleteExpired: vi.fn(),
  },
}));

let app: ReturnType<typeof import("../app.js").createApp>;

beforeAll(async () => {
  const { createApp } = await import("../app.js");
  app = createApp();
});

describe("Auth API", () => {
  it("POST /api/auth/login rejects invalid credentials", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "invalid@test.com", password: "wrongpassword1!" });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("GET /api/auth/me requires authentication", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
  });

  it("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
