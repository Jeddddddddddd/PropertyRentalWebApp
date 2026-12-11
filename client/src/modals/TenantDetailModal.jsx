import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { api } from '../api';
import { formatCurrency, formatDate, formatMonthLabel } from '../format';
import { ModalFrame } from '../components/Modal';
import { Avatar, Badge, ErrorState, PageLoader } from '../components/ui';

export default function TenantDetailModal({ id }) {
  const { closeModal, openModal, refresh, showToast } = useApp();
  const { data: t, error, loading, reload } = useFetch(`/tenants/${id}`);

  const remove = () =>
    openModal('confirm', {
      title: 'Remove Tenant?',
      message: `Are you sure you want to remove ${t.name} (${t.unit}) from the directory? Their payment history and repair tickets will be deleted too.`,
      confirmLabel: 'Remove',
      onConfirm: async () => {
        try {
          await api.del(`/tenants/${t.id}`);
          refresh();
          showToast('Tenant removed', 'info');
        } catch (e) {
          showToast(e.message, 'info');
        }
      },
    });

  return (
    <ModalFrame title="Tenant Profile" onClose={closeModal}>
      {error ? (
        <ErrorState error={error} onRetry={reload} />
      ) : loading || !t ? (
        <PageLoader />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
            <Avatar name={t.name} size="lg" />
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold text-slate-900 truncate">{t.name}</h3>
              <p className="text-sm font-semibold text-indigo-700">{t.unit}</p>
            </div>
            <Badge tone={t.status === 'Active' ? 'green' : 'amber'}>{t.status}</Badge>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['Monthly Rate', formatCurrency(t.monthlyRent)],
              ['Security Deposit', formatCurrency(t.deposit)],
              ['Phone', t.phone],
              ['Lease Start', formatDate(t.leaseStart)],
            ].map(([k, v]) => (
              <div key={k} className="p-3 rounded-xl border border-slate-200 bg-white">
                <dt className="text-slate-600 text-xs uppercase font-bold">{k}</dt>
                <dd className="font-bold text-slate-900 mt-0.5 break-words">{v}</dd>
              </div>
            ))}
            {t.email && t.email !== 'N/A' && (
              <div className="p-3 rounded-xl border border-slate-200 bg-white col-span-2">
                <dt className="text-slate-600 text-xs uppercase font-bold">Email</dt>
                <dd className="font-semibold text-slate-900 mt-0.5 break-words">{t.email}</dd>
              </div>
            )}
          </dl>

          <section aria-labelledby="hist-heading">
            <h4 id="hist-heading" className="text-sm font-bold text-slate-800 mb-2">Payment History ({t.payments.length})</h4>
            <ul className="space-y-2 max-h-40 overflow-y-auto app-scroll">
              {t.payments.length === 0 ? (
                <li className="text-sm text-slate-600">No payment records yet.</li>
              ) : (
                t.payments.map((p) => (
                  <li key={p.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 text-sm">
                    <div>
                      <span className="font-semibold text-slate-800">{formatMonthLabel(p.month)}</span>
                      <span className="block text-xs text-slate-600">{p.method !== '-' ? `${p.method} • ${formatDate(p.paymentDate)}` : 'Awaiting payment'}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-slate-900">{formatCurrency(p.amountPaid)}</span>
                      <span className={`block text-xs font-semibold ${p.status === 'Paid' ? 'text-emerald-700' : 'text-amber-800'}`}>{p.status}</span>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </section>

          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <button type="button" onClick={() => openModal('tenantForm', { id: t.id })} className="flex-1 py-3 rounded-xl bg-indigo-50 text-indigo-800 font-semibold text-sm hover:bg-indigo-100 transition">
              Edit Info
            </button>
            <button type="button" onClick={remove} className="py-3 px-5 rounded-xl bg-rose-50 text-rose-800 font-semibold text-sm hover:bg-rose-100 transition">
              Remove
            </button>
          </div>
        </div>
      )}
    </ModalFrame>
  );
}
