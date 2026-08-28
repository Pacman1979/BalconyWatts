-- Run this once in the D1 database's Console tab in the Cloudflare dashboard
-- to create the table the subscribe function writes to.

CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);
