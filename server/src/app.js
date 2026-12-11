import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, uid } from './db.js';
import { seed } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---------- helpers ----------
const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const METHODS = ['GCash', 'Bank Transfer', 'Cash', 'Maya', 'Card'];
const CATEGORIES = ['Plumbing', 'Electrical', 'Appliance', 'General'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const MAINT_STATUSES = ['Open', 'In Progress', 'Resolved'];
const TENANT_STATUSES = ['Active', 'Pending'];

const pad = (n) => String(n).padStart(2, '0');
export const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
export const currentMonth = () => process.env.CURRENT_MONTH || todayStr().slice(0, 7);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const bad = (msg) => new HttpError(400, msg);
const notFound = (what) => new HttpError(404, `${what} not found`);

const str = (v, field, { required = true, max = 200 } = {}) => {
  const s = typeof v === 'string' ? v.trim() : v == null ? '' : String(v).trim();
  if (required && !s) throw bad(`${field} is required`);
  if (s.length > max) throw bad(`${field} is too long (max ${max} characters)`);
  return s;
};
const num = (v, field, { min = 0, required = true } = {}) => {
  if ((v === '' || v == null) && !required) return 0;
  const n = Number(v);
  if (!Number.isFinite(n)) throw bad(`${field} must be a number`);
  if (n < min) throw bad(`${field} must be at least ${min}`);
  return n;
};
const oneOf = (v, list, field) => {
  if (!list.includes(v)) throw bad(`${field} must be one of: ${list.join(', ')}`);
  return v;
};
const validMonth = (m) => {
  if (!MONTH_RE.test(m || '')) throw bad('month must look like YYYY-MM');
  return m;
};
const validDate = (d, field = 'date') => {
  if (!DATE_RE.test(d || '') || Number.isNaN(Date.parse(d))) throw bad(`${field} must look like YYYY-MM-DD`);
  return d;
};

const mapTenant = (r) => ({
  id: r.id,
  name: r.name,
  unit: r.unit,
  phone: r.phone,
  email: r.email,
  monthlyRent: r.monthly_rent,
  deposit: r.deposit,
  leaseStart: r.lease_start,
  status: r.status,
});
const mapPayment = (r) => ({
  id: r.id,
  tenantId: r.tenant_id,
  tenantName: r.tenant_name,
  tenantUnit: r.tenant_unit,
  month: r.month,
  amountDue: r.amount_due,
  amountPaid: r.amount_paid,
  balance: Math.max(0, r.amount_due - r.amount_paid),
  status: r.status,
  method: r.method,
  paymentDate: r.payment_date,
  reference: r.reference,
});
const mapMaint = (r) => ({
  id: r.id,
  tenantId: r.tenant_id,
  tenantName: r.tenant_name,
  tenantUnit: r.tenant_unit,
  title: r.title,
  category: r.category,
  description: r.description,
  priority: r.priority,
  status: r.status,
  createdAt: r.created_at,
});

const PAYMENT_SELECT = `
  SELECT p.*, t.name AS tenant_name, t.unit AS tenant_unit
  FROM payments p JOIN tenants t ON t.id = p.tenant_id`;
const MAINT_SELECT = `
  SELECT m.*, t.name AS tenant_name, t.unit AS tenant_unit
  FROM maintenance m JOIN tenants t ON t.id = m.tenant_id`;

const getPayment = (id) => {
  const row = db.prepare(`${PAYMENT_SELECT} WHERE p.id = ?`).get(id);
  return row ? mapPayment(row) : null;
};

const logActivity = (text, type = 'info') =>
  db.prepare('INSERT INTO activities (text, type, created_at) VALUES (?,?,?)').run(text, type, new Date().toISOString());

const peso = (n) => '₱' + Number(n || 0).toLocaleString('en-PH', { maximumFractionDigits: 0 });
const monthLabel = (ym) => {
  const [y, m] = ym.split('-');
  return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};
const shortMonth = (ym) => {
  const [y, m] = ym.split('-');
  return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString('en-US', { month: 'short' });
};

function paymentStatus(due, paid, month, prev = 'Unpaid') {
  if (paid >= due && due > 0) return 'Paid';
  if (paid > 0) return 'Partial';
  if (month < currentMonth()) return 'Overdue';
  return prev === 'Overdue' ? 'Overdue' : 'Unpaid';
}

/** Make sure every tenant with a started lease has a bill for the current month, and that stale unpaid bills read "Overdue". */
export function ensureBilling() {
  const month = currentMonth();
  const run = db.transaction(() => {
    const missing = db
      .prepare(
        `SELECT t.* FROM tenants t
         WHERE substr(t.lease_start, 1, 7) <= ?
           AND NOT EXISTS (SELECT 1 FROM payments p WHERE p.tenant_id = t.id AND p.month = ?)`
      )
      .all(month, month);
    const ins = db.prepare(
      `INSERT INTO payments (id, tenant_id, month, amount_due, amount_paid, status) VALUES (?,?,?,?,0,'Unpaid')`
    );
    missing.forEach((t) => ins.run(uid('p'), t.id, month, t.monthly_rent));
    db.prepare(`UPDATE payments SET status = 'Overdue' WHERE status = 'Unpaid' AND month < ?`).run(month);
  });
  run();
}

const availableMonths = () => {
  const set = new Set(db.prepare('SELECT DISTINCT month FROM payments').pluck().all());
  set.add(currentMonth());
  return [...set].sort().reverse();
};

const csvCell = (v) => {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // neutralise spreadsheet formulas
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// ---------- app ----------
export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '100kb' }));

  const api = express.Router();
  const wrap = (fn) => (req, res, next) => {
    try {
      fn(req, res, next);
    } catch (e) {
      next(e);
    }
  };

  api.get('/health', (_req, res) => res.json({ ok: true }));

  api.get(
    '/meta',
    wrap((_req, res) => {
      ensureBilling();
      res.json({ currentMonth: currentMonth(), today: todayStr(), months: availableMonths() });
    })
  );

  // ----- Dashboard -----
  api.get(
    '/dashboard',
    wrap((_req, res) => {
      ensureBilling();
      const month = currentMonth();
      const tenants = db.prepare('SELECT status FROM tenants').all();
      const payments = db.prepare(`${PAYMENT_SELECT} WHERE p.month = ? ORDER BY t.unit`).all(month).map(mapPayment);
      const expected = payments.reduce((s, p) => s + p.amountDue, 0);
      const collected = payments.reduce((s, p) => s + p.amountPaid, 0);
      const pending = payments.filter((p) => p.status !== 'Paid');
      const openRepairs = db.prepare("SELECT priority FROM maintenance WHERE status != 'Resolved'").all();
      res.json({
        month,
        totalTenants: tenants.length,
        activeTenants: tenants.filter((t) => t.status === 'Active').length,
        expectedRent: expected,
        collectedRent: collected,
        collectionPct: expected > 0 ? Math.round((collected / expected) * 100) : 0,
        pendingCount: pending.length,
        pendingPreview: pending.slice(0, 2),
        openRepairs: openRepairs.length,
        urgentRepairs: openRepairs.filter((m) => m.priority === 'High').length,
        activities: db
          .prepare('SELECT id, text, type, created_at AS createdAt FROM activities ORDER BY id DESC LIMIT 4')
          .all(),
      });
    })
  );

  // ----- Tenants -----
  const tenantPayload = (b) => ({
    name: str(b.name, 'Full name', { max: 120 }),
    unit: str(b.unit, 'Unit', { max: 80 }),
    phone: str(b.phone, 'Phone number', { max: 40 }),
    email: str(b.email, 'Email', { required: false, max: 120 }) || 'N/A',
    monthlyRent: num(b.monthlyRent, 'Monthly rent', { min: 1 }),
    deposit: num(b.deposit, 'Security deposit', { min: 0, required: false }),
    leaseStart: validDate(b.leaseStart, 'Lease start date'),
    status: oneOf(b.status || 'Active', TENANT_STATUSES, 'Status'),
  });

  api.get(
    '/tenants',
    wrap((_req, res) => {
      res.json(db.prepare('SELECT * FROM tenants ORDER BY created_at DESC, rowid DESC').all().map(mapTenant));
    })
  );

  api.get(
    '/tenants/:id',
    wrap((req, res) => {
      const t = db.prepare('SELECT * FROM tenants WHERE id = ?').get(req.params.id);
      if (!t) throw notFound('Tenant');
      const payments = db
        .prepare(`${PAYMENT_SELECT} WHERE p.tenant_id = ? ORDER BY p.month DESC`)
        .all(req.params.id)
        .map(mapPayment);
      res.json({ ...mapTenant(t), payments });
    })
  );

  api.post(
    '/tenants',
    wrap((req, res) => {
      const p = tenantPayload(req.body || {});
      const id = uid('t');
      db.transaction(() => {
        db.prepare(
          `INSERT INTO tenants (id,name,unit,phone,email,monthly_rent,deposit,lease_start,status) VALUES (?,?,?,?,?,?,?,?,?)`
        ).run(id, p.name, p.unit, p.phone, p.email, p.monthlyRent, p.deposit, p.leaseStart, p.status);
        logActivity(`Registered new tenant: ${p.name} (${p.unit})`, 'tenant');
      })();
      ensureBilling();
      // Always bill the new tenant for the current month (original behaviour), even if the lease starts later.
      const month = currentMonth();
      const has = db.prepare('SELECT 1 FROM payments WHERE tenant_id = ? AND month = ?').get(id, month);
      if (!has) {
        db.prepare(
          `INSERT INTO payments (id, tenant_id, month, amount_due, amount_paid, status) VALUES (?,?,?,?,0,'Unpaid')`
        ).run(uid('p'), id, month, p.monthlyRent);
      }
      res.status(201).json(mapTenant(db.prepare('SELECT * FROM tenants WHERE id = ?').get(id)));
    })
  );

  api.put(
    '/tenants/:id',
    wrap((req, res) => {
      const existing = db.prepare('SELECT * FROM tenants WHERE id = ?').get(req.params.id);
      if (!existing) throw notFound('Tenant');
      const p = tenantPayload(req.body || {});
      db.transaction(() => {
        db.prepare(
          `UPDATE tenants SET name=?, unit=?, phone=?, email=?, monthly_rent=?, deposit=?, lease_start=?, status=? WHERE id=?`
        ).run(p.name, p.unit, p.phone, p.email, p.monthlyRent, p.deposit, p.leaseStart, p.status, req.params.id);
        // keep unpaid current-month bill in sync with a changed rent
        db.prepare(`UPDATE payments SET amount_due = ? WHERE tenant_id = ? AND month = ? AND amount_paid = 0`).run(
          p.monthlyRent,
          req.params.id,
          currentMonth()
        );
        logActivity(`Updated tenant info for ${p.name}`, 'tenant');
      })();
      res.json(mapTenant(db.prepare('SELECT * FROM tenants WHERE id = ?').get(req.params.id)));
    })
  );

  api.delete(
    '/tenants/:id',
    wrap((req, res) => {
      const t = db.prepare('SELECT * FROM tenants WHERE id = ?').get(req.params.id);
      if (!t) throw notFound('Tenant');
      db.transaction(() => {
        db.prepare('DELETE FROM tenants WHERE id = ?').run(req.params.id); // payments & tickets cascade
        logActivity(`Removed tenant ${t.name}`, 'tenant');
      })();
      res.json({ ok: true });
    })
  );

  // ----- Payments -----
  api.get(
    '/payments',
    wrap((req, res) => {
      ensureBilling();
      const month = validMonth(req.query.month || currentMonth());
      const rows = db.prepare(`${PAYMENT_SELECT} WHERE p.month = ? ORDER BY t.unit`).all(month).map(mapPayment);
      res.json({
        month,
        payments: rows,
        totalCollected: rows.reduce((s, p) => s + p.amountPaid, 0),
        totalDue: rows.reduce((s, p) => s + p.amountDue, 0),
      });
    })
  );

  api.get(
    '/payments/:id',
    wrap((req, res) => {
      const p = getPayment(req.params.id);
      if (!p) throw notFound('Payment');
      res.json(p);
    })
  );

  api.post(
    '/payments',
    wrap((req, res) => {
      const b = req.body || {};
      const tenant = db.prepare('SELECT * FROM tenants WHERE id = ?').get(str(b.tenantId, 'Tenant'));
      if (!tenant) throw notFound('Tenant');
      const month = validMonth(b.month);
      const amount = num(b.amountPaid, 'Amount paid', { min: 1 });
      const method = oneOf(b.method || 'GCash', METHODS, 'Payment method');
      const paymentDate = validDate(b.paymentDate || todayStr(), 'Payment date');
      const reference = str(b.reference, 'Reference', { required: false, max: 60 }) || 'OR-' + Math.floor(1000 + Math.random() * 9000);

      let id;
      db.transaction(() => {
        const existing = db.prepare('SELECT * FROM payments WHERE tenant_id = ? AND month = ?').get(tenant.id, month);
        if (existing) {
          const paid = existing.amount_paid + amount;
          db.prepare(
            `UPDATE payments SET amount_paid=?, status=?, method=?, payment_date=?, reference=? WHERE id=?`
          ).run(paid, paymentStatus(existing.amount_due, paid, month), method, paymentDate, reference, existing.id);
          id = existing.id;
        } else {
          id = uid('p');
          const due = tenant.monthly_rent;
          db.prepare(
            `INSERT INTO payments (id,tenant_id,month,amount_due,amount_paid,status,method,payment_date,reference) VALUES (?,?,?,?,?,?,?,?,?)`
          ).run(id, tenant.id, month, due, amount, paymentStatus(due, amount, month), method, paymentDate, reference);
        }
        logActivity(`Logged ${peso(amount)} payment from ${tenant.name} (${method})`, 'payment');
      })();
      res.status(201).json(getPayment(id));
    })
  );

  api.post(
    '/payments/:id/mark-paid',
    wrap((req, res) => {
      const p = db.prepare('SELECT * FROM payments WHERE id = ?').get(req.params.id);
      if (!p) throw notFound('Payment');
      const t = db.prepare('SELECT name FROM tenants WHERE id = ?').get(p.tenant_id);
      const method = p.method !== '-' ? p.method : 'GCash / Transfer';
      const reference = p.reference || 'REF-' + Math.floor(100000 + Math.random() * 900000);
      db.transaction(() => {
        db.prepare(
          `UPDATE payments SET amount_paid = amount_due, status = 'Paid', method = ?, payment_date = ?, reference = ? WHERE id = ?`
        ).run(method, todayStr(), reference, p.id);
        logActivity(`Marked ${t.name}'s ${shortMonth(p.month)} rent as Paid (${peso(p.amount_due)})`, 'payment');
      })();
      res.json(getPayment(p.id));
    })
  );

  // ----- Maintenance -----
  api.get(
    '/maintenance',
    wrap((_req, res) => {
      res.json(db.prepare(`${MAINT_SELECT} ORDER BY m.created_at DESC, m.rowid DESC`).all().map(mapMaint));
    })
  );

  api.post(
    '/maintenance',
    wrap((req, res) => {
      const b = req.body || {};
      const tenant = db.prepare('SELECT * FROM tenants WHERE id = ?').get(str(b.tenantId, 'Unit / Tenant'));
      if (!tenant) throw notFound('Tenant');
      const title = str(b.title, 'Issue title', { max: 120 });
      const description = str(b.description, 'Issue description', { max: 1000 });
      const category = oneOf(b.category || 'General', CATEGORIES, 'Category');
      const priority = oneOf(b.priority || 'Medium', PRIORITIES, 'Priority');
      const id = uid('m');
      db.transaction(() => {
        db.prepare(
          `INSERT INTO maintenance (id,tenant_id,title,category,description,priority,status,created_at) VALUES (?,?,?,?,?,?, 'Open', ?)`
        ).run(id, tenant.id, title, category, description, priority, todayStr());
        logActivity(`New repair ticket: ${title} (${tenant.unit})`, 'maintenance');
      })();
      res.status(201).json(mapMaint(db.prepare(`${MAINT_SELECT} WHERE m.id = ?`).get(id)));
    })
  );

  api.patch(
    '/maintenance/:id/status',
    wrap((req, res) => {
      const m = db.prepare('SELECT * FROM maintenance WHERE id = ?').get(req.params.id);
      if (!m) throw notFound('Ticket');
      const status = oneOf((req.body || {}).status, MAINT_STATUSES, 'Status');
      db.transaction(() => {
        db.prepare('UPDATE maintenance SET status = ? WHERE id = ?').run(status, m.id);
        logActivity(`Repair "${m.title}" marked as ${status}`, 'maintenance');
      })();
      res.json(mapMaint(db.prepare(`${MAINT_SELECT} WHERE m.id = ?`).get(m.id)));
    })
  );

  // ----- Reports -----
  const reportFor = (month) => {
    const records = db.prepare(`${PAYMENT_SELECT} WHERE p.month = ? ORDER BY t.unit`).all(month).map(mapPayment);
    const billed = records.reduce((s, p) => s + p.amountDue, 0);
    const collected = records.reduce((s, p) => s + p.amountPaid, 0);
    return {
      month,
      records,
      totalBilled: billed,
      totalCollected: collected,
      outstanding: Math.max(0, billed - collected),
      collectionRate: billed > 0 ? Math.round((collected / billed) * 100) : 0,
    };
  };

  api.get(
    '/reports/trend',
    wrap((_req, res) => {
      ensureBilling();
      const months = availableMonths().reverse();
      res.json(
        months.map((m) => {
          const r = db
            .prepare('SELECT COALESCE(SUM(amount_due),0) AS billed, COALESCE(SUM(amount_paid),0) AS collected FROM payments WHERE month = ?')
            .get(m);
          return { month: m, billed: r.billed, collected: r.collected };
        })
      );
    })
  );

  api.get(
    '/reports/:month',
    wrap((req, res) => {
      ensureBilling();
      res.json(reportFor(validMonth(req.params.month)));
    })
  );

  api.get(
    '/reports/:month/export.csv',
    wrap((req, res) => {
      const month = validMonth(req.params.month);
      const { records } = reportFor(month);
      const rows = [
        ['Month', 'Unit', 'Tenant Name', 'Amount Due', 'Amount Paid', 'Balance', 'Status', 'Method', 'Date', 'Reference'],
        ...records.map((p) => [
          p.month, p.tenantUnit, p.tenantName, p.amountDue, p.amountPaid, p.balance,
          p.status, p.method, p.paymentDate || 'N/A', p.reference || 'N/A',
        ]),
      ];
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="PropTrack_Income_Report_${month}.csv"`);
      res.send('﻿' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n'));
    })
  );

  // ----- Demo reset -----
  api.post(
    '/reset',
    wrap((_req, res) => {
      seed({ reset: true });
      ensureBilling();
      res.json({ ok: true });
    })
  );

  api.use((_req, _res, next) => next(notFound('Endpoint')));
  app.use('/api', api);

  // ----- Serve the built React app (production) -----
  const dist = process.env.CLIENT_DIST || path.resolve(__dirname, '../../client/dist');
  if (fs.existsSync(path.join(dist, 'index.html'))) {
    app.use(express.static(dist));
    app.get(/^(?!\/api\/).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
  }

  // ----- Errors -----
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(409).json({ error: 'That record already exists' });
    console.error(err);
    res.status(500).json({ error: 'Something went wrong on the server' });
  });

  return app;
}
