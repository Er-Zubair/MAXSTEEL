import { describe, it, expect } from "vitest";
import { loginSchema } from "../validators/auth.validator.js";
import { createProductSchema } from "../validators/product.validator.js";

describe("Validators", () => {
  it("loginSchema accepts valid email", () => {
    const result = loginSchema.safeParse({
      email: "admin@maxsteel.com",
      password: "test",
    });
    expect(result.success).toBe(true);
  });

  it("createProductSchema rejects short description", () => {
    const result = createProductSchema.safeParse({
      name: "Test",
      category: "Healthcare",
      description: "short",
    });
    expect(result.success).toBe(false);
  });
});
