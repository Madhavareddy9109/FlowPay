import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export type SessionUser = {
  id: number;
  email: string;
  role: "ADMIN" | "MANAGER" | "EMPLOYEE";
};

export interface AuthenticatedRequest extends Request {
  user?: SessionUser;
}

const secret = () => process.env.JWT_SECRET || "development-only-secret";

export function signToken(user: SessionUser) {
  return jwt.sign(user, secret(), { expiresIn: "12h" });
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "Authentication required" });
  try {
    req.user = jwt.verify(token, secret()) as SessionUser;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

export function requireApprover(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  if (!req.user || !["ADMIN", "MANAGER"].includes(req.user.role)) {
    return res.status(403).json({ error: "Manager or admin access required" });
  }
  next();
}
