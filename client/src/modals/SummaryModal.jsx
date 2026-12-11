import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { csvUrl } from '../api';
import { formatCurrency, formatMonthLabel } from '../format';
import { ModalFrame } from '../components/Modal';
import { ErrorState, PageLoader } from '../components/ui';

export default function SummaryModal({ month }) {
  const { closeModal, showToast } = useApp();
  const { data: r, error, loading, reload } = useFetch(`/reports/${month}`);

  return (
    <ModalFrame title={`Income Statement: ${formatMonthLabel(month)}`} onClose={closeModal}>
      {error ? (
        <ErrorState error={error} onRetry={reload} />
      ) : loading || !r ? (
        <PageLoader />
      ) : (
        <div className="space-y-3 text-sm">
          <dl className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between"><dt className="text-slate-600">Total Expected Rent:</dt><dd className="font-bold text-slate-900">{formatCurrency(r.totalBilled)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Total Collected:</dt><dd className="font-bold text-emerald-700">{formatCurrency(r.totalCollected)}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5"><dt className="text-slate-600">Outstanding Balance:</dt><dd className="font-bold text-rose-700">{formatCurrency(r.outstanding)}</dd></div>
          </dl>
          <ul className="space-y-2">
            {r.records.map((p) => (
              <li key={p.id} className="flex justify-between items-center p-2.5 rounded-xl border border-slate-200">
                <div>
                  <p className="font-bold text-slate-800">{p.tenantName}</p>
                  <p className="text-xs text-slate-600">{p.tenantUnit} • {p.status}</p>
                </div>
                <p className="font-bold text-slate-900">{formatCurrency(p.amountPaid)}</p>
              </li>
            ))}
          </ul>
          <a
            href={csvUrl(month)}
            download
            onClick={() => showToast(`Exported ${formatMonthLabel(month)} CSV report`)}
            className="block w-full text-center py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700 transition"
          >
            Download Spreadsheet (.CSV)
          </a>
        </div>
      )}
    </ModalFrame>
  );
}
