import { Check, Copy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate, formatMonthLabel } from '../format';
import { ModalFrame } from '../components/Modal';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}

export default function ReceiptModal({ payment: p }) {
  const { closeModal, showToast } = useApp();
  const paid = p.status === 'Paid';

  const copy = async () => {
    const text = `RENT RECEIPT - PropTrack\nTenant: ${p.tenantName} (${p.tenantUnit})\nMonth: ${formatMonthLabel(p.month)}\nAmount Paid: ${formatCurrency(p.amountPaid)}\nStatus: ${p.status}\nMethod: ${p.method}\nRef #: ${p.reference || 'N/A'}`;
    showToast((await copyText(text)) ? 'Receipt copied to clipboard!' : 'Could not copy — select the text manually', 'info');
  };

  const rows = [
    ['Tenant', p.tenantName],
    ['Unit', p.tenantUnit],
    ['Period Covered', formatMonthLabel(p.month)],
    ['Payment Date', formatDate(p.paymentDate) || '—'],
    ['Method', p.method],
  ];

  return (
    <ModalFrame title="Official Payment Receipt" onClose={closeModal}>
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">PropTrack Verified</p>
            <h3 className="text-base font-extrabold text-slate-900">RENT RECEIPT</h3>
          </div>
          <span aria-hidden="true" className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Check className="w-5 h-5" />
          </span>
        </div>

        <div className="text-center py-2">
          <p className="text-xs text-slate-600">Amount Paid</p>
          <p className="text-3xl font-extrabold text-slate-900">{formatCurrency(p.amountPaid)}</p>
          <span className={`inline-block mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${paid ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'}`}>
            {p.status.toUpperCase()}
          </span>
        </div>

        <dl className="space-y-2 text-sm border-t border-dashed border-slate-300 pt-3">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-slate-600">{k}:</dt>
              <dd className="font-semibold text-slate-900 text-right">{v}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-3">
            <dt className="text-slate-600">Reference #:</dt>
            <dd className="font-mono font-semibold text-slate-900">{p.reference || 'N/A'}</dd>
          </div>
          <div className="flex justify-between gap-3 pt-2 border-t border-slate-200">
            <dt className="text-slate-600">Remaining Balance:</dt>
            <dd className={`font-bold ${p.balance > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>{formatCurrency(p.balance)}</dd>
          </div>
        </dl>
      </div>

      <div className="flex gap-2 pt-1">
        <button type="button" onClick={copy} className="flex-1 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-800 transition">
          <Copy className="w-4 h-4" aria-hidden="true" /> Copy Receipt
        </button>
        <button type="button" onClick={closeModal} className="py-3 px-5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Done
        </button>
      </div>
    </ModalFrame>
  );
}
