import "dotenv/config";
import bcrypt from "bcryptjs";
import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import {
  type AuthenticatedRequest,
  requireApprover,
  requireAuth,
  signToken
} from "./auth.js";
import { db, normalizeExpense, seedDemoUsers, setupDatabase } from "./db.js";

const app = express();
setupDatabase();
seedDemoUsers();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.post("/api/auth/login", async (req, res) => {
  const parsed = z.object({
    email: z.string().email(),
    password: z.string().min(6)
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid credentials format" });

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(
    parsed.data.email.toLowerCase()
  ) as Record<string, any> | undefined;
  if (!user || !(await bcrypt.compare(parsed.data.password, user.password_hash))) {
    return res.status(401).json({ error: "Incorrect email or password" });
  }
  const session = { id: user.id, email: user.email, role: user.role };
  res.json({
    token: signToken(session),
    user: { ...session, name: user.name, department: user.department }
  });
});

app.get("/api/expenses", requireAuth, async (req: AuthenticatedRequest, res) => {
  const employeeFilter = req.user?.role === "EMPLOYEE" ? "WHERE e.submitted_by_id = ?" : "";
  const params = req.user?.role === "EMPLOYEE" ? [req.user.id] : [];
  const rows = db.prepare(`
    SELECT e.*, s.id AS submitter_id, s.name AS submitter_name,
      s.email AS submitter_email, s.department AS submitter_department,
      d.id AS decider_id, d.name AS decider_name
    FROM expenses e
    JOIN users s ON s.id = e.submitted_by_id
    LEFT JOIN users d ON d.id = e.decided_by_id
    ${employeeFilter}
    ORDER BY e.created_at DESC
  `).all(...params) as Record<string, unknown>[];
  res.json(rows.map(normalizeExpense));
});

app.post("/api/expenses", requireAuth, async (req: AuthenticatedRequest, res) => {
  const parsed = z.object({
    title: z.string().trim().min(3).max(100),
    amount: z.coerce.number().positive().max(1_000_000),
    currency: z.string().trim().length(3).default("INR"),
    category: z.string().trim().min(2).max(50),
    description: z.string().trim().max(500).optional(),
    receiptUrl: z.string().url().optional().or(z.literal(""))
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const result = db.prepare(`
    INSERT INTO expenses
      (title, amount, currency, category, description, receipt_url, submitted_by_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    parsed.data.title,
    parsed.data.amount,
    parsed.data.currency.toUpperCase(),
    parsed.data.category,
    parsed.data.description || null,
    parsed.data.receiptUrl || null,
    req.user!.id
  );
  res.status(201).json({ id: Number(result.lastInsertRowid), ...parsed.data, status: "PENDING" });
});

app.patch(
  "/api/expenses/:id/decision",
  requireAuth,
  requireApprover,
  async (req: AuthenticatedRequest, res) => {
    const parsed = z.object({
      status: z.enum(["APPROVED", "REJECTED"]),
      note: z.string().trim().max(300).optional()
    }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const result = db.prepare(`
      UPDATE expenses
      SET status = ?, decision_note = ?, decided_by_id = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(parsed.data.status, parsed.data.note || null, req.user!.id, Number(req.params.id));
    if (result.changes === 0) return res.status(404).json({ error: "Expense not found" });
    res.json({ id: Number(req.params.id), status: parsed.data.status });
  }
);

app.get("/api/dashboard", requireAuth, async (req: AuthenticatedRequest, res) => {
  const filter = req.user?.role === "EMPLOYEE" ? "WHERE submitted_by_id = ?" : "";
  const params = req.user?.role === "EMPLOYEE" ? [req.user.id] : [];
  const statusRows = db.prepare(`
    SELECT status, COUNT(*) AS count, COALESCE(SUM(amount), 0) AS total
    FROM expenses ${filter} GROUP BY status
  `).all(...params) as Array<{ status: string; count: number; total: number }>;
  const categoryRows = db.prepare(`
    SELECT category, COUNT(*) AS count, COALESCE(SUM(amount), 0) AS total
    FROM expenses ${filter} GROUP BY category ORDER BY total DESC
  `).all(...params) as Array<{ category: string; count: number; total: number }>;
  res.json({
    status: statusRows.map(row => ({
      status: row.status, _count: row.count, _sum: { amount: row.total }
    })),
    categories: categoryRows.map(row => ({
      category: row.category, _count: row.count, _sum: { amount: row.total }
    }))
  });
});

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const webBuild = path.resolve(currentDirectory, "../dist");
if (fs.existsSync(webBuild)) {
  app.use(express.static(webBuild));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(webBuild, "index.html")));
}

app.use((_req, res) => res.status(404).json({ error: "Route not found" }));

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`FlowPay API listening on http://localhost:${port}`));
