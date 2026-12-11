import { Link } from 'react-router-dom';
import { Bell, Banknote, CheckCircle2, ChevronRight, ClockAlert, Hammer, TrendingUp, UserCheck, UserPlus, Users, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../api';
import { formatCurrency, formatMonthLabel, formatShortMonth, formatShortMonthYear, timeAgo } from '../format';
import { ErrorState, PageLoader } from '../components/ui';

const ACTIVITY_ICON = {
  payment: { icon: CheckCircle2, color: 'text-emerald-700 bg-emerald-50' },
  maintenance: { icon: Wrench, color: 'text-rose-700 bg-rose-50' },
  tenant: { icon: UserCheck, color: 'text-indigo-700 bg-indigo-50' },
  info: { icon: Bell, color: 'text-slate-700 bg-slate-100' },
};

function Kpi({ to, icon: Icon, tint, chip, chipClass, value, label }) {
  return (
    <Link
      to={to}
      className="block bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 transition active:scale-[0.98]"
    >
      <span className="flex items-center justify-between mb-2">
        <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${tint}`}>
          <Icon className="w-4 h-4" aria-hidden="true" />
        </span>
        {chip && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${chipClass}`}>{chip}</span>}
      </span>
      <span className="block text-xl font-bold text-slate-900">{value}</span>
      <span className="block text-sm text-slate-600 font-medium">{label}</span>
    </Link>
  );
}

export default function Dashboard() {
  const { summary: s, bootError, retryBoot, openModal, showToast, refresh } = useApp();
  if (bootError && !s) return <ErrorState error={bootError} onRetry={retryBoot} />;
  if (!s) return <PageLoader label="Loading dashboard…" />;

  const markPaid = async (p) => {
    try {
      const paid = await api.post(`/payments/${p.id}/mark-paid`);
      refresh();
      showToast(`Rent marked as Paid for ${p.tenantName}`);
      openModal('receipt', { payment: paid });
    } catch (e) {
      showToast(e.message, 'info');
    }
  };

  const quick = [
    { label: 'Add Tenant', icon: UserPlus, tint: 'bg-indigo-100 text-indigo-700', action: () => openModal('tenantForm') },
    { label: 'Log Payment', icon: Banknote, tint: 'bg-emerald-100 text-emerald-700', action: () => openModal('paymentForm') },
    { label: 'New Repair', icon: Hammer, tint: 'bg-rose-100 text-rose-700', action: () => openModal('maintForm') },
  ];

  return (
    <div className="animate-view space-y-4 lg:space-y-6">
      {/* Hero collection card */}
      <section aria-label="Rent collection this month" className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-800 rounded-3xl p-5 lg:p-7 text-white shadow-lg shadow-indigo-200/70">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-full">{formatMonthLabel(s.month)}</span>
          <span className="text-sm font-semibold text-indigo-50">{s.collectionPct}% Collected</span>
        </div>
        <p className="text-sm text-indigo-100 font-medium">Collected Rent This Month</p>
        <div className="flex items-baseline gap-2 mt-0.5">
          <p className="text-3xl font-extrabold tracking-tight">{formatCurrency(s.collectedRent)}</p>
          <span className="text-sm text-indigo-100">/ {formatCurrency(s.expectedRent)}</span>
        </div>
        <div
          role="progressbar"
          aria-label="Rent collected"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={s.collectionPct}
          className="w-full h-2.5 bg-white/20 rounded-full mt-3.5 overflow-hidden"
        >
          <div className="h-full bg-emerald-400 rounded-full transition-all duration-500" style={{ width: `${s.collectionPct}%` }} />
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/20 text-sm text-indigo-50">
          <span>
            Outstanding: <strong className="text-white">{formatCurrency(Math.max(0, s.expectedRent - s.collectedRent))}</strong>
          </span>
          <Link to="/reports" className="flex items-center gap-1 font-semibold text-white hover:underline">
            View Report <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* KPI tiles */}
      <section aria-label="Key numbers" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Kpi to="/tenants" icon={Users} tint="bg-blue-50 text-blue-700" chip={`${s.activeTenants} Active`} chipClass="text-emerald-800 bg-emerald-50" value={s.totalTenants} label="Registered Tenants" />
        <Kpi to="/payments" icon={ClockAlert} tint="bg-amber-50 text-amber-700" chip="Action" chipClass="text-amber-800 bg-amber-50" value={s.pendingCount} label="Pending Payments" />
        <Kpi to="/repairs" icon={Wrench} tint="bg-rose-50 text-rose-700" chip={s.urgentRepairs > 0 ? `${s.urgentRepairs} Urgent` : null} chipClass="text-rose-800 bg-rose-50" value={s.openRepairs} label="Open Repairs" />
        <Kpi to="/reports" icon={TrendingUp} tint="bg-emerald-50 text-emerald-700" chip={formatShortMonthYear(s.month)} chipClass="text-slate-700 bg-slate-100" value={formatCurrency(s.expectedRent)} label="Expected Monthly" />
      </section>

      <div className="grid lg:grid-cols-2 gap-4 lg:gap-6 items-start">
        <div className="space-y-4 lg:space-y-6">
          <section aria-labelledby="qa-heading">
            <h2 id="qa-heading" className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5 px-0.5">Quick Actions</h2>
            <div className="grid grid-cols-3 gap-2.5">
              {quick.map(({ label, icon: Icon, tint, action }) => (
                <button
                  key={label}
                  type="button"
                  onClick={action}
                  className="bg-white hover:bg-slate-50 border border-slate-200 p-3 rounded-2xl shadow-sm flex flex-col items-center text-center gap-1.5 transition active:scale-95"
                >
                  <span className={`w-10 h-10 rounded-full flex items-center justify-center ${tint}`}>
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-slate-800 leading-tight">{label}</span>
                </button>
              ))}
            </div>
          </section>

          {s.pendingCount > 0 && (
            <section aria-labelledby="pending-heading" className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 id="pending-heading" className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-amber-500" />
                  Pending Rent ({formatShortMonth(s.month)})
                </h2>
                <Link to="/payments" className="text-sm font-semibold text-indigo-700 hover:underline">See All</Link>
              </div>
              <ul className="space-y-2.5">
                {s.pendingPreview.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-800 truncate">{p.tenantName}</p>
                      <p className="text-xs text-slate-600">
                        {p.tenantUnit} • Bal: <span className="font-semibold text-rose-700">{formatCurrency(p.balance)}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => markPaid(p)}
                      aria-label={`Mark ${p.tenantName}'s rent as paid`}
                      className="shrink-0 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-3 py-2 rounded-lg transition active:scale-95"
                    >
                      Mark Paid
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <section aria-labelledby="activity-heading" className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h2 id="activity-heading" className="text-sm font-bold text-slate-800 mb-3">Recent Activity</h2>
          {s.activities.length === 0 ? (
            <p className="text-sm text-slate-600">Nothing yet — activity shows up here as you work.</p>
          ) : (
            <ul className="space-y-3">
              {s.activities.map((a) => {
                const meta = ACTIVITY_ICON[a.type] || ACTIVITY_ICON.info;
                const Icon = meta.icon;
                return (
                  <li key={a.id} className="flex items-start gap-2.5">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${meta.color}`}>
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-800 leading-snug">{a.text}</p>
                      <span className="text-xs text-slate-600 font-medium">{timeAgo(a.createdAt)}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
