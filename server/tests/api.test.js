import "dotenv/config";
import request from "supertest";

import app from "../src/app.js";

process.env.JWT_SECRET = "test-secret-with-enough-length-for-jwt";

describe("TaskFlow API", () => {
  test("health endpoint returns a success response", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  test("task route rejects unauthenticated requests", async () => {
    const response = await request(app).get("/api/tasks");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test("dashboard route rejects unauthenticated requests", async () => {
    const response = await request(app).get("/api/dashboard/stats");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test("unknown routes use the centralized 404 response", async () => {
    const response = await request(app).get("/api/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  test("invalid bearer token is rejected", async () => {
    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/invalid|expired/i);
  });
});
