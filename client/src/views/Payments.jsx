import { useState } from 'react';
import { PlusCircle, Receipt, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { api } from '../api';
import { formatCurrency, formatDate, formatMonthLabel } from '../format';
import { Badge, Chips, EmptyState, ErrorState, PageLoader, inputClass, paymentTone } from '../components/ui';

const FILTERS = ['All', 'Paid', 'Partial', 'Unpaid/Overdue'];

export default function Payments() {
  const { meta, paymentMonth, setPaymentMonth, openModal, showToast, refresh } = useApp();
  const [filter, setFilter] = useState('All');
  const { data, error, loading, reload } = useFetch(`/payments?month=${paymentMonth}`);

  const months = meta?.months || [paymentMonth];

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

  const list = (data?.payments || []).filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Unpaid/Overdue') return p.status === 'Unpaid' || p.status === 'Overdue';
    return p.status === filter;
  });

  return (
    <div className="animate-view space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <label htmlFor="pay-month" className="sr-only">Month</label>
          <select
            id="pay-month"
            value={paymentMonth}
            onChange={(e) => setPaymentMonth(e.target.value)}
            className={`${inputClass} !w-auto font-bold`}
          >
            {months.map((m) => (
              <option key={m} value={m}>{formatMonthLabel(m)}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => openModal('paymentForm')}
          className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95"
        >
          <PlusCircle className="w-4 h-4" aria-hidden="true" />
          <span>Record Payment</span>
        </button>
      </div>

      {error && !data ? (
        <ErrorState error={error} onRetry={reload} />
      ) : loading ? (
        <PageLoader label="Loading payments…" />
      ) : (
        <>
          <section aria-label="Month summary" className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-600">Collected</p>
              <p className="text-lg font-extrabold text-emerald-700">{formatCurrency(data.totalCollected)}</p>
            </div>
            <div aria-hidden="true" className="h-8 w-px bg-slate-200" />
            <div className="text-right">
              <p className="text-xs font-bold uppercase text-slate-600">Balance Due</p>
              <p className="text-lg font-extrabold text-slate-800">{formatCurrency(Math.max(0, data.totalDue - data.totalCollected))}</p>
            </div>
          </section>

          <Chips label="Filter payments by status" options={FILTERS} value={filter} onChange={setFilter} />

          <ul className="grid md:grid-cols-2 gap-3">
            {list.length === 0 ? (
              <EmptyState icon={Wallet} title="No payment records in this filter" text="Switch filter tabs or log a new rent payment." />
            ) : (
              list.map((p) => (
                <li key={p.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 truncate">{p.tenantName}</h3>
                      <p className="text-xs text-slate-600">{p.tenantUnit}</p>
                    </div>
                    <Badge tone={paymentTone[p.status]}>{p.status}</Badge>
                  </div>

                  <dl className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl text-sm">
                    <div>
                      <dt className="text-xs text-slate-600">Rent Due</dt>
                      <dd className="font-bold text-slate-800">{formatCurrency(p.amountDue)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-600">Paid</dt>
                      <dd className="font-bold text-emerald-700">{formatCurrency(p.amountPaid)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-600">Balance</dt>
                      <dd className={`font-bold ${p.balance > 0 ? 'text-rose-700' : 'text-slate-600'}`}>{formatCurrency(p.balance)}</dd>
                    </div>
                  </dl>

                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="text-xs text-slate-600">
                      {p.amountPaid > 0 ? (
                        <>Via <strong>{p.method}</strong> • {formatDate(p.paymentDate)}</>
                      ) : (
                        'No payment recorded yet'
                      )}
                    </p>
                    <div className="flex items-center gap-1.5">
                      {p.amountPaid > 0 && (
                        <button
                          type="button"
                          onClick={() => openModal('receipt', { payment: p })}
                          aria-label={`View receipt for ${p.tenantName}`}
                          className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1 transition"
                        >
                          <Receipt className="w-3.5 h-3.5" aria-hidden="true" /> Receipt
                        </button>
                      )}
                      {p.status !== 'Paid' && (
                        <button
                          type="button"
                          onClick={() => markPaid(p)}
                          aria-label={`Mark ${p.tenantName}'s rent as paid`}
                          className="px-3 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition active:scale-95"
                        >
                          Mark Paid
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        </>
      )}
    </div>
  );
}
