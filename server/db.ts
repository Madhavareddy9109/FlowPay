import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";

const databasePath = path.resolve(process.env.DATABASE_PATH || "./data/flowpay.db");
fs.mkdirSync(path.dirname(databasePath), { recursive: true });

export const db = new Database(databasePath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

export function setupDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('ADMIN','MANAGER','EMPLOYEE')),
      department TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL CHECK(amount > 0),
      currency TEXT NOT NULL DEFAULT 'INR',
      category TEXT NOT NULL,
      description TEXT,
      receipt_url TEXT,
      status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK(status IN ('PENDING','APPROVED','REJECTED')),
      submitted_by_id INTEGER NOT NULL REFERENCES users(id),
      decided_by_id INTEGER REFERENCES users(id),
      decision_note TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

export function seedDemoUsers() {
  const count = db.prepare("SELECT COUNT(*) AS count FROM users").get() as { count: number };
  if (count.count > 0) return;
  const insert = db.prepare(`
    INSERT INTO users (name, email, password_hash, role, department)
    VALUES (?, ?, ?, ?, ?)
  `);
  const passwordHash = bcrypt.hashSync("demo123", 12);
  const seed = db.transaction(() => {
    insert.run("Admin User", "admin@flowpay.dev", passwordHash, "ADMIN", "Finance");
    insert.run("Manager User", "manager@flowpay.dev", passwordHash, "MANAGER", "Engineering");
    insert.run("Employee User", "employee@flowpay.dev", passwordHash, "EMPLOYEE", "Engineering");
  });
  seed();
}

export function normalizeExpense(row: Record<string, unknown>) {
  return {
    id: row.id,
    title: row.title,
    amount: row.amount,
    currency: row.currency,
    category: row.category,
    description: row.description,
    receiptUrl: row.receipt_url,
    status: row.status,
    decisionNote: row.decision_note,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    submittedBy: {
      id: row.submitter_id,
      name: row.submitter_name,
      email: row.submitter_email,
      department: row.submitter_department
    },
    decidedBy: row.decider_id ? { id: row.decider_id, name: row.decider_name } : null
  };
}
