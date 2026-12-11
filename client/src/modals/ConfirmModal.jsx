import { useApp } from '../context/AppContext';
import { ModalFrame } from '../components/Modal';

export default function ConfirmModal({ title, message, confirmLabel = 'Confirm', onConfirm }) {
  const { closeModal } = useApp();
  return (
    <ModalFrame title={title} onClose={closeModal}>
      <p className="text-sm text-slate-700 leading-relaxed">{message}</p>
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={closeModal} className="flex-1 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            closeModal();
            onConfirm();
          }}
          className="flex-1 py-3 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700"
        >
          {confirmLabel}
        </button>
      </div>
    </ModalFrame>
  );
}
