import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["src/**/*.test.ts"],
    env: {
      NODE_ENV: "test",
      PORT: "4001",
      APP_URL: "http://localhost:3000",
      DATABASE_URL: "postgresql://maxsteel:maxsteel_secret@localhost:5432/maxsteel_test?schema=public",
      JWT_ACCESS_SECRET: "test_access_secret_minimum_32_characters_long",
      JWT_REFRESH_SECRET: "test_refresh_secret_minimum_32_characters_long",
      JWT_ACCESS_EXPIRES: "15m",
      JWT_REFRESH_EXPIRES: "7d",
      COOKIE_SECURE: "false",
      COOKIE_SAME_SITE: "lax",
    },
  },
});
