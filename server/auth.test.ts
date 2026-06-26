import { describe, expect, it } from "vitest";
import jwt from "jsonwebtoken";
import { signToken } from "./auth";

describe("authentication", () => {
  it("creates a signed token containing the user role", () => {
    process.env.JWT_SECRET = "test-secret";
    const token = signToken({ id: 1, email: "employee@flowpay.dev", role: "EMPLOYEE" });
    const decoded = jwt.verify(token, "test-secret") as { role: string };
    expect(decoded.role).toBe("EMPLOYEE");
  });
});
