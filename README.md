# PropTrack — Rental Property Management & Payment Monitoring

The PropTrack mobile web app, rebuilt as a full-stack web app. Same five screens and the same
functions as the original HTML/JS version — now with a real database, a REST API, and a responsive
layout that works as a phone app **and** a desktop dashboard.

| Layer     | Tech                                             |
|-----------|--------------------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS, React Router, Lucide icons |
| Backend   | Node.js, Express                                 |
| Database  | SQLite (single file, via `better-sqlite3`)       |

Modules (unchanged from the original): **Dashboard**, **Tenants**, **Payments**, **Repairs (maintenance)**, **Reports**.

---

## 1. What you need installed

* **Node.js 20.19 or newer** (22 LTS recommended) — download from <https://nodejs.org>
  Check with: `node -v`
* That's it. No database server to install — SQLite is a file.

## 2. Run it (development mode)

Open a terminal **in this folder** (the one containing this README) and run:

```bash
# 1) install everything for both client and server (one time)
npm install

# 2) start the API (port 4000) and the React app (port 5173) together
npm run dev
```

Now open **<http://localhost:5173>** in your browser.

* On the first start the server creates the database at `server/data/proptrack.db` and fills it with
  the same demo tenants, payments and repair tickets as the original app.
* Edit any file in `client/src` or `server/src` — the browser / API reload automatically.
* Press `Ctrl + C` in the terminal to stop.

## 3. Run it (production mode — one server, one port)

```bash
npm install          # skip if you already did it
npm run build        # builds the React app into client/dist
npm start            # Express serves the API *and* the built app
```

Open **<http://localhost:4000>**.

To use a different port: `PORT=8080 npm start` (Windows PowerShell: `$env:PORT=8080; npm start`).

## 4. Check that everything works

```bash
npm test             # 7 automated API tests (tenants, payments, repairs, reports, CSV, reset)
```

Then click through the app:

1. **Home** — collected ₱34,000 of ₱73,000 (47%), 3 pending payments, 3 open repairs.
2. **Tenants** — search, filter (All / Active / Pending), **Register** a tenant (they are billed automatically for the current month), open a tenant, **Edit** or **Remove**.
3. **Payments** — switch month, filter, **Mark Paid**, **Record Payment** (partial payments add up), open a **Receipt** and copy it.
4. **Repairs** — **Log Request**, then move a ticket Open → In Progress → Resolved (and Reopen).
5. **Reports** — pick a month, click the bars in the trend chart, **Summary View**, **Export CSV** (opens in Excel).
6. The ↺ button (or *Reset demo data* in the sidebar) restores the original demo data.

## 5. Project structure

```
proptrack/
├── package.json            ← root scripts: dev, build, start, test
├── client/                 ← React frontend (Vite + Tailwind)
│   ├── index.html
│   ├── vite.config.js      ← dev proxy: /api → http://localhost:4000
│   └── src/
│       ├── main.jsx · App.jsx · index.css
│       ├── api.js          ← fetch wrapper for the REST API
│       ├── format.js       ← ₱ / date helpers
│       ├── useFetch.js     ← data-loading hook (auto-refreshes after changes)
│       ├── context/AppContext.jsx   ← shared state: toasts, modal, month pickers
│       ├── components/     ← Layout (sidebar + bottom tabs), Modal, ui.jsx
│       ├── views/          ← Dashboard, Tenants, Payments, Maintenance, Reports
│       └── modals/         ← tenant / payment / repair forms, receipt, confirm, summary
└── server/                 ← Express API
    ├── src/
    │   ├── index.js        ← starts the server
    │   ├── app.js          ← all routes + validation
    │   ├── db.js           ← SQLite schema
    │   └── seed.js         ← demo data
    ├── test/api.test.js
    └── data/               ← proptrack.db is created here (git-ignored)
```

## 6. REST API

All routes are under `/api`. Errors return `{ "error": "message" }` with a 4xx status.

| Method & path | What it does |
|---|---|
| `GET /meta` | current month, today, list of months with data |
| `GET /dashboard` | totals, pending rent, repair counts, recent activity |
| `GET /tenants` · `GET /tenants/:id` | list · one tenant with payment history |
| `POST /tenants` · `PUT /tenants/:id` · `DELETE /tenants/:id` | register · edit · remove (also removes their payments & tickets) |
| `GET /payments?month=YYYY-MM` | ledger for a month + totals |
| `POST /payments` | log a payment (adds to an existing month bill; status becomes Partial/Paid) |
| `POST /payments/:id/mark-paid` | settle the full balance |
| `GET /maintenance` · `POST /maintenance` | list · create ticket |
| `PATCH /maintenance/:id/status` | Open / In Progress / Resolved |
| `GET /reports/:month` · `GET /reports/trend` | month totals + per-unit rows · trend for the chart |
| `GET /reports/:month/export.csv` | CSV download |
| `POST /reset` | restore demo data |

## 7. Settings (optional environment variables)

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `4000` | API / production server port |
| `DB_FILE` | `server/data/proptrack.db` | where the SQLite file lives |
| `CURRENT_MONTH` | this month (e.g. `2026-12`) | pin the "current" billing month (handy for demos) |

## 8. Troubleshooting

* **"Can't reach the PropTrack server" screen** — the API isn't running. Use `npm run dev` (not `npm run dev -w client`) so both start.
* **`Port 4000/5173 already in use`** — close the other program, or run with `PORT=4001` (and set `VITE_API_TARGET=http://localhost:4001` for the client).
* **`npm install` fails while building `better-sqlite3`** — this only happens when no pre-built binary exists for your Node version. Install Node 22 LTS (best fix), or install build tools: *Windows* → "Desktop development with C++" from Visual Studio Build Tools; *macOS* → `xcode-select --install`; *Linux* → `sudo apt install build-essential python3`.
* **Want a clean slate?** Stop the server and delete `server/data/` — it is recreated with demo data on next start.
* **Tab doesn't show the new month** — the app bills every tenant for the current calendar month automatically the first time the app is opened that month.

## 9. Behaviour notes (what changed vs. the original)

* Data is stored in SQLite instead of the browser's `localStorage`, so it is shared between devices and survives clearing the browser.
* "Current month" follows the real calendar (the original was hard-coded to December 2026). Unpaid bills from earlier months automatically become **Overdue**.
* Removing a tenant also removes their payments and tickets (the original left "Unknown Tenant" rows behind).
* Dates such as "Mark Paid" use today's date instead of a fixed one.
* Accessibility: keyboard-navigable, focus trapped in dialogs (Esc closes), labelled form fields, screen-reader announcements for toasts, colour-contrast-checked badges, zoom no longer disabled, reduced-motion respected.

## 10. Good next steps for real-world use

1. **Login & roles** (landlord / staff) — e.g. JWT or session cookies; add a `users` table.
2. **Multiple properties** — add a `properties` table and a `property_id` on units/tenants.
3. **Move to PostgreSQL** when you have many users — the SQL is plain and the data layer is in `server/src/app.js` + `db.js`.
4. **Online payments** (GCash / Maya via a payment gateway) and SMS/email reminders for overdue rent.
5. **Deploy** — one small server (Render, Railway, Fly.io, a VPS). Run `npm run build && npm start` and keep `server/data/` on a persistent disk.
