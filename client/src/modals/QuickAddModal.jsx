import { UserPlus, Wallet, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ModalFrame } from '../components/Modal';

export default function QuickAddModal() {
  const { closeModal, openModal } = useApp();
  const items = [
    { type: 'tenantForm', icon: UserPlus, tint: 'bg-indigo-600', hover: 'hover:bg-indigo-50 hover:border-indigo-300', title: 'Register New Tenant', text: 'Assign unit, monthly rent & lease start date' },
    { type: 'paymentForm', icon: Wallet, tint: 'bg-emerald-700', hover: 'hover:bg-emerald-50 hover:border-emerald-300', title: 'Log Rental Payment', text: 'Record cash, GCash, or bank transfer' },
    { type: 'maintForm', icon: Wrench, tint: 'bg-rose-600', hover: 'hover:bg-rose-50 hover:border-rose-300', title: 'Submit Maintenance Request', text: 'Log plumbing, electrical, or unit repairs' },
  ];
  return (
    <ModalFrame title="Quick Create" onClose={closeModal}>
      <div className="grid gap-2.5">
        {items.map(({ type, icon: Icon, tint, hover, title, text }) => (
          <button
            key={type}
            type="button"
            onClick={() => openModal(type)}
            className={`flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200 bg-slate-50 transition text-left ${hover}`}
          >
            <span className={`w-10 h-10 rounded-xl text-white flex items-center justify-center shrink-0 ${tint}`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-900">{title}</span>
              <span className="block text-xs text-slate-600">{text}</span>
            </span>
          </button>
        ))}
      </div>
    </ModalFrame>
  );
}
