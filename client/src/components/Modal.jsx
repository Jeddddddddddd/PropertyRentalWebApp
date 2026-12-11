import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import QuickAddModal from '../modals/QuickAddModal';
import TenantFormModal from '../modals/TenantFormModal';
import TenantDetailModal from '../modals/TenantDetailModal';
import PaymentFormModal from '../modals/PaymentFormModal';
import ReceiptModal from '../modals/ReceiptModal';
import MaintenanceFormModal from '../modals/MaintenanceFormModal';
import ConfirmModal from '../modals/ConfirmModal';
import SummaryModal from '../modals/SummaryModal';

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Accessible dialog frame: traps focus, closes on Esc / backdrop, restores focus when closed. */
export function ModalFrame({ title, onClose, children }) {
  const panelRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const opener = document.activeElement;
    const panel = panelRef.current;
    // Focus the first form control / button inside the body (not the close button) when there is one.
    const first = panel.querySelector(`[data-modal-body] ${FOCUSABLE}`) || panel.querySelector(FOCUSABLE) || panel;
    first.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'Tab') {
        const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
        if (items.length === 0) return;
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (opener && document.contains(opener)) opener.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center animate-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="w-full sm:max-w-md max-h-[90dvh] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-modal"
      >
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <h2 id={titleId} className="text-base font-bold text-slate-900">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div data-modal-body className="p-5 overflow-y-auto app-scroll space-y-4 text-sm pb-safe">
          {children}
        </div>
      </div>
    </div>
  );
}

const MODALS = {
  quickAdd: QuickAddModal,
  tenantForm: TenantFormModal,
  tenantDetail: TenantDetailModal,
  paymentForm: PaymentFormModal,
  receipt: ReceiptModal,
  maintForm: MaintenanceFormModal,
  confirm: ConfirmModal,
  summary: SummaryModal,
};

export default function ModalHost() {
  const { modal } = useApp();
  if (!modal) return null;
  const Component = MODALS[modal.type];
  // key forces a fresh dialog (and focus handling) when one modal replaces another
  return <Component key={`${modal.type}-${modal.props.id || modal.props.payment?.id || ''}`} {...modal.props} />;
}
