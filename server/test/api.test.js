import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'proptrack-'));
process.env.DB_FILE = path.join(tmp, 'test.db');
process.env.CURRENT_MONTH = '2026-12';

let server, base;

before(async () => {
  const { createApp, ensureBilling } = await import('../src/app.js');
  const { seedIfEmpty } = await import('../src/seed.js');
  seedIfEmpty();
  ensureBilling();
  await new Promise((r) => {
    server = createApp().listen(0, r);
  });
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(() => {
  server.close();
  fs.rmSync(tmp, { recursive: true, force: true });
});

const j = async (url, opts = {}) => {
  const res = await fetch(base + url, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const ct = res.headers.get('content-type') || '';
  return { status: res.status, body: ct.includes('json') ? await res.json() : await res.text() };
};

test('dashboard matches the original demo numbers', async () => {
  const { body } = await j('/dashboard');
  assert.equal(body.totalTenants, 5);
  assert.equal(body.activeTenants, 4);
  assert.equal(body.expectedRent, 73000);
  assert.equal(body.collectedRent, 34000);
  assert.equal(body.collectionPct, 47);
  assert.equal(body.pendingCount, 3);
  assert.equal(body.openRepairs, 3);
  assert.equal(body.urgentRepairs, 1);
  assert.equal(body.activities.length, 4);
});

test('tenant CRUD + auto billing + cascade delete', async () => {
  const bad = await j('/tenants', { method: 'POST', body: { name: '' } });
  assert.equal(bad.status, 400);

  const created = await j('/tenants', {
    method: 'POST',
    body: { name: 'Test Tenant', unit: 'Unit 999', phone: '123', monthlyRent: 10000, deposit: 20000, leaseStart: '2026-12-10', status: 'Active' },
  });
  assert.equal(created.status, 201);
  const id = created.body.id;

  const pays = await j('/payments?month=2026-12');
  const bill = pays.body.payments.find((p) => p.tenantId === id);
  assert.equal(bill.amountDue, 10000);
  assert.equal(bill.status, 'Unpaid');

  const upd = await j(`/tenants/${id}`, {
    method: 'PUT',
    body: { name: 'Test Tenant 2', unit: 'Unit 999', phone: '123', monthlyRent: 11000, deposit: 0, leaseStart: '2026-12-10', status: 'Active' },
  });
  assert.equal(upd.body.name, 'Test Tenant 2');
  const after = await j('/payments?month=2026-12');
  assert.equal(after.body.payments.find((p) => p.tenantId === id).amountDue, 11000);

  assert.equal((await j(`/tenants/${id}`, { method: 'DELETE' })).status, 200);
  assert.equal((await j(`/tenants/${id}`)).status, 404);
  const gone = await j('/payments?month=2026-12');
  assert.equal(gone.body.payments.some((p) => p.tenantId === id), false);
});

test('partial then full payment accumulates and flips status', async () => {
  const first = await j('/payments', {
    method: 'POST',
    body: { tenantId: 't5', month: '2026-12', amountPaid: 5000, method: 'Cash', paymentDate: '2026-12-11' },
  });
  assert.equal(first.status, 201);
  assert.equal(first.body.status, 'Partial');
  assert.equal(first.body.balance, 13000);

  const second = await j('/payments', {
    method: 'POST',
    body: { tenantId: 't5', month: '2026-12', amountPaid: 13000, method: 'GCash', paymentDate: '2026-12-11' },
  });
  assert.equal(second.body.status, 'Paid');
  assert.equal(second.body.amountPaid, 18000);
});

test('mark-paid settles the balance', async () => {
  const r = await j('/payments/p104/mark-paid', { method: 'POST' });
  assert.equal(r.body.status, 'Paid');
  assert.equal(r.body.amountPaid, 15000);
  assert.ok(r.body.reference);
});

test('maintenance flow', async () => {
  const created = await j('/maintenance', {
    method: 'POST',
    body: { tenantId: 't1', title: 'Broken faucet', category: 'Plumbing', priority: 'High', description: 'Drips' },
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.status, 'Open');
  const moved = await j(`/maintenance/${created.body.id}/status`, { method: 'PATCH', body: { status: 'In Progress' } });
  assert.equal(moved.body.status, 'In Progress');
  assert.equal((await j(`/maintenance/${created.body.id}/status`, { method: 'PATCH', body: { status: 'Nope' } })).status, 400);
});

test('reports: totals, trend and CSV export', async () => {
  const nov = await j('/reports/2026-11');
  assert.equal(nov.body.totalBilled, 55000);
  assert.equal(nov.body.totalCollected, 52000);
  const trend = await j('/reports/trend');
  assert.deepEqual(trend.body.map((t) => t.month), ['2026-10', '2026-11', '2026-12']);
  const csv = await j('/reports/2026-11/export.csv');
  assert.equal(csv.status, 200);
  assert.match(csv.body, /Month,Unit,Tenant Name/);
  assert.equal((await j('/reports/bogus')).status, 400);
});

test('reset restores demo data', async () => {
  await j('/reset', { method: 'POST' });
  const { body } = await j('/dashboard');
  assert.equal(body.collectedRent, 34000);
});
