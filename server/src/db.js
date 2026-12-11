import Database from 'better-sqlite3';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.DATA_DIR || path.resolve(__dirname, '../data');
fs.mkdirSync(dataDir, { recursive: true });

export const dbPath = process.env.DB_FILE || path.join(dataDir, 'proptrack.db');
export const db = new Database(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS tenants (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  unit          TEXT NOT NULL,
  phone         TEXT NOT NULL,
  email         TEXT NOT NULL DEFAULT 'N/A',
  monthly_rent  REAL NOT NULL CHECK (monthly_rent >= 0),
  deposit       REAL NOT NULL DEFAULT 0 CHECK (deposit >= 0),
  lease_start   TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active','Pending')),
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS payments (
  id            TEXT PRIMARY KEY,
  tenant_id     TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  month         TEXT NOT NULL,
  amount_due    REAL NOT NULL,
  amount_paid   REAL NOT NULL DEFAULT 0,
  status        TEXT NOT NULL CHECK (status IN ('Paid','Partial','Unpaid','Overdue')),
  method        TEXT NOT NULL DEFAULT '-',
  payment_date  TEXT NOT NULL DEFAULT '',
  reference     TEXT NOT NULL DEFAULT '',
  UNIQUE (tenant_id, month)
);
CREATE INDEX IF NOT EXISTS idx_payments_month ON payments(month);

CREATE TABLE IF NOT EXISTS maintenance (
  id            TEXT PRIMARY KEY,
  tenant_id     TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL DEFAULT 'General',
  description   TEXT NOT NULL,
  priority      TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low','Medium','High')),
  status        TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open','In Progress','Resolved')),
  created_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS activities (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  text          TEXT NOT NULL,
  type          TEXT NOT NULL DEFAULT 'info',
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
`);

export const uid = (prefix) =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
