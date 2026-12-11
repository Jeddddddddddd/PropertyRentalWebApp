import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { api } from '../api';
import { ModalFrame } from '../components/Modal';
import { EmptyState, ErrorState, FormActions, FormError, PageLoader, SelectField, TextField } from '../components/ui';

const METHODS = [
  ['GCash', 'GCash'],
  ['Bank Transfer', 'Bank Transfer'],
  ['Cash', 'Cash'],
  ['Maya', 'Maya'],
  ['Card', 'Debit / Credit Card'],
];

function PaymentForm({ tenants }) {
  const { closeModal, openModal, refresh, showToast, paymentMonth, setPaymentMonth, today } = useApp();
  const [f, setF] = useState({
    tenantId: tenants[0].id,
    month: paymentMonth,
    paymentDate: today,
    amountPaid: tenants[0].monthlyRent,
    method: 'GCash',
    reference: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const pickTenant = (e) => {
    const t = tenants.find((x) => x.id === e.target.value);
    setF((p) => ({ ...p, tenantId: e.target.value, amountPaid: t ? t.monthlyRent : p.amountPaid }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payment = await api.post('/payments', { ...f, amountPaid: Number(f.amountPaid) });
      setPaymentMonth(f.month);
      refresh();
      showToast('Payment recorded successfully!');
      openModal('receipt', { payment });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <FormError message={error} />
      <SelectField label="Select Tenant" required value={f.tenantId} onChange={pickTenant}>
        {tenants.map((t) => (
          <option key={t.id} value={t.id}>{t.name} ({t.unit})</option>
        ))}
      </SelectField>
      <div className="grid grid-cols-2 gap-2.5">
        <TextField label="Month Covered" required type="month" value={f.month} onChange={set('month')} />
        <TextField label="Payment Date" required type="date" value={f.paymentDate} onChange={set('paymentDate')} />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <TextField label="Amount Paid (₱)" required type="number" inputMode="decimal" min="1" step="any" value={f.amountPaid} onChange={set('amountPaid')} />
        <SelectField label="Payment Method" value={f.method} onChange={set('method')}>
          {METHODS.map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </SelectField>
      </div>
      <TextField label="Reference / OR Number" value={f.reference} onChange={set('reference')} placeholder="e.g., GC-9012841 or OR-1088" hint="Leave blank to auto-generate an OR number." />
      <FormActions onCancel={closeModal} saving={saving} submitLabel="Save Payment" tone="green" />
    </form>
  );
}

export default function PaymentFormModal() {
  const { closeModal } = useApp();
  const { data, error, loading, reload } = useFetch('/tenants');
  return (
    <ModalFrame title="Log Rental Payment" onClose={closeModal}>
      {error ? (
        <ErrorState error={error} onRetry={reload} />
      ) : loading ? (
        <PageLoader />
      ) : data.length === 0 ? (
        <EmptyState title="No tenants yet" text="Register a tenant first, then you can log their payments." />
      ) : (
        <PaymentForm tenants={data} />
      )}
    </ModalFrame>
  );
}
