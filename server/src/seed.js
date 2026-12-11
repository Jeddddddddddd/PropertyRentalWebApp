import { db } from './db.js';

const tenants = [
  ['t1', 'Maria Clara Santos', 'Unit 101 - Ground Flr', '+63 917 555 0142', 'maria.santos@email.com', 12500, 25000, '2026-06-01', 'Active'],
  ['t2', 'Juan Carlos Reyes', 'Unit 102 - Ground Flr', '+63 918 442 8891', 'jcreyes@email.com', 12500, 25000, '2026-07-15', 'Active'],
  ['t3', 'Angela Mae Mendoza', 'Unit 201 - 2nd Flr', '+63 927 891 3304', 'angela.mendoza@email.com', 15000, 30000, '2026-08-01', 'Active'],
  ['t4', 'Roberto D. Villanueva', 'Unit 202 - 2nd Flr', '+63 905 712 9940', 'rvillanueva@email.com', 15000, 30000, '2026-09-01', 'Active'],
  ['t5', 'Sophia Grace Lim', 'Unit 301 - Penthouse', '+63 919 304 7712', 'sophia.lim@email.com', 18000, 36000, '2026-12-01', 'Pending'],
];

// [id, tenant, month, due, paid, status, method, date, reference]
const payments = [
  ['p101', 't1', '2026-12', 12500, 12500, 'Paid', 'GCash', '2026-12-02', 'GC-98234102'],
  ['p102', 't2', '2026-12', 12500, 6500, 'Partial', 'Bank Transfer', '2026-12-05', 'BPI-441092'],
  ['p103', 't3', '2026-12', 15000, 15000, 'Paid', 'Bank Transfer', '2026-12-01', 'BDO-773120'],
  ['p104', 't4', '2026-12', 15000, 0, 'Overdue', '-', '', ''],
  ['p105', 't5', '2026-12', 18000, 0, 'Unpaid', '-', '', ''],
  ['p091', 't1', '2026-11', 12500, 12500, 'Paid', 'GCash', '2026-11-03', 'GC-88120311'],
  ['p092', 't2', '2026-11', 12500, 12500, 'Paid', 'Cash', '2026-11-04', 'OR-1042'],
  ['p093', 't3', '2026-11', 15000, 15000, 'Paid', 'Bank Transfer', '2026-11-02', 'BDO-662910'],
  ['p094', 't4', '2026-11', 15000, 12000, 'Partial', 'Cash', '2026-11-10', 'OR-1049'],
  ['p081', 't1', '2026-10', 12500, 12500, 'Paid', 'GCash', '2026-10-02', 'GC-77129044'],
  ['p082', 't2', '2026-10', 12500, 12500, 'Paid', 'Cash', '2026-10-05', 'OR-1019'],
  ['p083', 't3', '2026-10', 15000, 15000, 'Paid', 'Bank Transfer', '2026-10-01', 'BDO-551902'],
  ['p084', 't4', '2026-10', 15000, 15000, 'Paid', 'GCash', '2026-10-04', 'GC-77451200'],
];

const maintenance = [
  ['m1', 't2', 'Kitchen Sink Pipe Leak', 'Plumbing', 'Water dripping steadily from the U-bend pipe under the kitchen sink whenever the faucet runs.', 'High', 'Open', '2026-12-09'],
  ['m2', 't3', 'Split-Type Aircon Not Cooling', 'Appliance', 'Bedroom AC unit blows warm air and blinks timer light after 15 minutes.', 'Medium', 'In Progress', '2026-12-07'],
  ['m3', 't4', 'Bathroom Exhaust Fan Noise', 'Electrical', 'Exhaust fan makes a loud rattling sound when switched on.', 'Low', 'Open', '2026-12-08'],
  ['m4', 't1', 'Main Door Deadbolt Alignment', 'General', 'Deadbolt latch needs slight filing to lock smoothly without pushing the door.', 'Low', 'Resolved', '2026-11-28'],
];

// [text, type, created_at]  (oldest first so newest ends with the highest id)
const activities = [
  ['Sophia Grace Lim registered for Unit 301', 'tenant', '2026-12-01T09:00:00Z'],
  ['Full rent ₱12,500 paid by Maria Clara Santos via GCash', 'payment', '2026-12-02T10:00:00Z'],
  ['Partial payment ₱6,500 received from Juan Carlos Reyes', 'payment', '2026-12-05T11:00:00Z'],
  ['New repair ticket: Kitchen Sink Pipe Leak (Unit 102)', 'maintenance', '2026-12-09T15:00:00Z'],
];

export function seed({ reset = false } = {}) {
  const run = db.transaction(() => {
    if (reset) {
      db.exec('DELETE FROM activities; DELETE FROM maintenance; DELETE FROM payments; DELETE FROM tenants;');
      db.exec("DELETE FROM sqlite_sequence WHERE name = 'activities'");
    }
    const insT = db.prepare(
      `INSERT INTO tenants (id,name,unit,phone,email,monthly_rent,deposit,lease_start,status) VALUES (?,?,?,?,?,?,?,?,?)`
    );
    const insP = db.prepare(
      `INSERT INTO payments (id,tenant_id,month,amount_due,amount_paid,status,method,payment_date,reference) VALUES (?,?,?,?,?,?,?,?,?)`
    );
    const insM = db.prepare(
      `INSERT INTO maintenance (id,tenant_id,title,category,description,priority,status,created_at) VALUES (?,?,?,?,?,?,?,?)`
    );
    const insA = db.prepare(`INSERT INTO activities (text,type,created_at) VALUES (?,?,?)`);
    tenants.forEach((r) => insT.run(...r));
    payments.forEach((r) => insP.run(...r));
    maintenance.forEach((r) => insM.run(...r));
    activities.forEach((r) => insA.run(...r));
  });
  run();
}

export function seedIfEmpty() {
  const { c } = db.prepare('SELECT COUNT(*) AS c FROM tenants').get();
  if (c === 0) seed();
}

// `node src/seed.js --reset`
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seed({ reset: process.argv.includes('--reset') });
  console.log('Database seeded with demo data.');
}
