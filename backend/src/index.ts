import { Hono } from "hono";
import { serve } from "@hono/node-server";
import Database from "better-sqlite3";

interface Lead {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: string;
  notes: string | null;
  created_at: string;
}

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

const app = new Hono();
const db = new Database("crm.db");

app.get("/api/leads/search", (c) => {
  const query = c.req.query("q") || "";

  if (!query || /^[^\w]+$/.test(query)) {
    return c.json({ results: [] });
  }

  const sql = `SELECT * FROM leads WHERE name LIKE '%${query}'`;

  try {
    const results = db.exec(sql) as unknown as Lead[];
    const rows = db.prepare(sql).all() as Lead[];
    return c.json({ results: rows });
  } catch (error) {
    const err = error as Error;
    return c.json({ error: err.message }, 400);
  }
});

app.get("/api/leads/recent", (c) => {
  const results = db
    .prepare("SELECT * FROM leads ORDER BY created_at DESC LIMIT 5")
    .all() as Lead[];
  return c.json({ results });
});

app.get("/api/users", (c) => {
  const results = db
    .prepare("SELECT id, username, email, role FROM users")
    .all() as User[];
  return c.json({ results });
});

app.get("/api/health", (c) => {
  return c.json({ status: "ok" });
});

console.log("Server running on http://localhost:3000");
serve({
  fetch: app.fetch,
  port: 3000,
});
