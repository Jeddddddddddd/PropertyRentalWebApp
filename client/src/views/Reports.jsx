import { Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { csvUrl } from '../api';
import { formatCurrency, formatMonthLabel, formatShortMonth } from '../format';
import { Badge, ErrorState, PageLoader, inputClass, paymentTone } from '../components/ui';

export default function Reports() {
  const { meta, reportMonth, setReportMonth, openModal, showToast } = useApp();
  const report = useFetch(`/reports/${reportMonth}`);
  const trend = useFetch('/reports/trend');

  const months = meta?.months || [reportMonth];
  const r = report.data;
  const t = trend.data;

  const exportCsv = () => showToast(`Exported ${formatMonthLabel(reportMonth)} CSV report`);

  const max = t ? Math.max(...t.map((d) => Math.max(d.billed, d.collected)), 1) : 1;

  return (
    <div className="animate-view space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <label htmlFor="report-month" className="sr-only">Report month</label>
          <select
            id="report-month"
            value={reportMonth}
            onChange={(e) => setReportMonth(e.target.value)}
            className={`${inputClass} !w-auto font-bold`}
          >
            {months.map((m) => (
              <option key={m} value={m}>{formatMonthLabel(m)}</option>
            ))}
          </select>
        </div>
        <a
          href={csvUrl(reportMonth)}
          download
          onClick={exportCsv}
          className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export CSV</span>
        </a>
      </div>

      {(report.error && !r) || (trend.error && !t) ? (
        <ErrorState error={report.error || trend.error} onRetry={() => { report.reload(); trend.reload(); }} />
      ) : !r || !t ? (
        <PageLoader label="Loading report…" />
      ) : (
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-6 items-start">
          <div className="space-y-4">
            <section aria-label="Income summary" className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-600 uppercase">Net Collected Income</p>
                  <p className="text-3xl font-extrabold text-slate-900 mt-0.5">{formatCurrency(r.totalCollected)}</p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col items-center justify-center">
                  <span className="text-base font-extrabold text-emerald-800">{r.collectionRate}%</span>
                  <span className="text-xs font-bold uppercase text-emerald-800">Rate</span>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-sm">
                <div className="bg-slate-50 p-3 rounded-2xl">
                  <dt className="text-slate-600 text-xs font-bold uppercase">Total Billed</dt>
                  <dd className="text-base font-bold text-slate-800 mt-0.5">{formatCurrency(r.totalBilled)}</dd>
                </div>
                <div className="bg-rose-50 p-3 rounded-2xl">
                  <dt className="text-rose-800 text-xs font-bold uppercase">Uncollected</dt>
                  <dd className="text-base font-bold text-rose-700 mt-0.5">{formatCurrency(r.outstanding)}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="trend-heading" className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
                <h2 id="trend-heading" className="text-sm font-bold text-slate-800">Monthly Income Trend</h2>
                <div className="flex items-center gap-3 text-xs font-semibold" aria-hidden="true">
                  <span className="flex items-center gap-1 text-slate-600"><span className="w-2.5 h-2.5 rounded-full bg-slate-300" /> Billed</span>
                  <span className="flex items-center gap-1 text-indigo-700"><span className="w-2.5 h-2.5 rounded-full bg-indigo-600" /> Collected</span>
                </div>
              </div>

              <div className="flex items-end gap-3 h-40 pt-4 px-2 border-b border-slate-200">
                {t.map((d) => {
                  const selected = d.month === reportMonth;
                  return (
                    <button
                      key={d.month}
                      type="button"
                      onClick={() => setReportMonth(d.month)}
                      aria-pressed={selected}
                      aria-label={`${formatMonthLabel(d.month)}: collected ${formatCurrency(d.collected)} of ${formatCurrency(d.billed)} billed`}
                      className="group flex-1 flex flex-col items-center justify-end h-full min-w-0"
                    >
                      <span className="text-xs font-bold text-slate-700 mb-1">{Math.round(d.collected / 1000)}k</span>
                      <span className="w-full max-w-[56px] h-24 flex items-end justify-center gap-1">
                        <span className="w-4 bg-slate-300 rounded-t-md transition-all" style={{ height: `${Math.round((d.billed / max) * 100)}%` }} />
                        <span
                          className={`w-4 rounded-t-md transition-all ${selected ? 'bg-indigo-600' : 'bg-indigo-400 group-hover:bg-indigo-500'}`}
                          style={{ height: `${Math.round((d.collected / max) * 100)}%` }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-3 pt-2 px-2 text-center">
                {t.map((d) => (
                  <span key={d.month} className={`flex-1 text-xs font-bold ${d.month === reportMonth ? 'text-indigo-700' : 'text-slate-600'}`}>
                    {formatShortMonth(d.month)}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <section aria-labelledby="breakdown-heading" className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 id="breakdown-heading" className="text-sm font-bold text-slate-800">Unit Breakdown ({formatShortMonth(reportMonth)})</h2>
              <button type="button" onClick={() => openModal('summary', { month: reportMonth })} className="text-sm font-semibold text-indigo-700 hover:underline">
                Summary View
              </button>
            </div>
            {r.records.length === 0 ? (
              <p className="text-sm text-slate-600 py-4 text-center">No billing records for this month.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {r.records.map((p) => (
                  <li key={p.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-bold text-slate-800">{p.tenantUnit}</p>
                      <p className="text-xs text-slate-600 truncate">{p.tenantName}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-slate-900">
                        {formatCurrency(p.amountPaid)} <span className="text-slate-600 font-normal">/ {formatCurrency(p.amountDue)}</span>
                      </p>
                      <Badge tone={paymentTone[p.status]} className="mt-0.5">{p.status}</Badge>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
