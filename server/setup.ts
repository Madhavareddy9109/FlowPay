import { seedDemoUsers, setupDatabase } from "./db.js";

setupDatabase();
seedDemoUsers();
console.log("FlowPay SQLite database is ready. Demo password: demo123");
