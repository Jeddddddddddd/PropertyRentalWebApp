import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { api } from '../api';
import { ModalFrame } from '../components/Modal';
import { ErrorState, FormActions, FormError, PageLoader, SelectField, TextField } from '../components/ui';

function TenantForm({ tenant }) {
  const { closeModal, refresh, showToast, today } = useApp();
  const editing = Boolean(tenant);
  const [f, setF] = useState({
    name: tenant?.name ?? '',
    unit: tenant?.unit ?? '',
    status: tenant?.status ?? 'Active',
    phone: tenant?.phone ?? '',
    email: tenant?.email && tenant.email !== 'N/A' ? tenant.email : '',
    monthlyRent: tenant?.monthlyRent ?? 12000,
    deposit: tenant?.deposit ?? 24000,
    leaseStart: tenant?.leaseStart ?? today,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const body = { ...f, monthlyRent: Number(f.monthlyRent), deposit: Number(f.deposit || 0) };
      if (editing) await api.put(`/tenants/${tenant.id}`, body);
      else await api.post('/tenants', body);
      refresh();
      closeModal();
      showToast(editing ? 'Tenant record updated!' : 'New tenant registered & billed!');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <FormError message={error} />
      <TextField label="Full Name" required value={f.name} onChange={set('name')} placeholder="e.g., Juan Dela Cruz" autoComplete="off" />
      <div className="grid grid-cols-2 gap-2.5">
        <TextField label="Unit / Room #" required value={f.unit} onChange={set('unit')} placeholder="e.g., Unit 302" />
        <SelectField label="Lease Status" value={f.status} onChange={set('status')}>
          <option>Active</option>
          <option>Pending</option>
        </SelectField>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <TextField label="Phone Number" required type="tel" value={f.phone} onChange={set('phone')} placeholder="+63 917 000 0000" autoComplete="off" />
        <TextField label="Email Address" type="email" value={f.email} onChange={set('email')} placeholder="tenant@email.com" autoComplete="off" />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <TextField label="Monthly Rent (₱)" required type="number" inputMode="numeric" min="1" step="any" value={f.monthlyRent} onChange={set('monthlyRent')} />
        <TextField label="Security Deposit (₱)" type="number" inputMode="numeric" min="0" step="any" value={f.deposit} onChange={set('deposit')} />
      </div>
      <TextField label="Lease Start Date" required type="date" value={f.leaseStart} onChange={set('leaseStart')} />
      <FormActions onCancel={closeModal} saving={saving} submitLabel={editing ? 'Update Tenant' : 'Save Tenant'} />
    </form>
  );
}

export default function TenantFormModal({ id }) {
  const { closeModal } = useApp();
  const { data, error, loading, reload } = useFetch(id ? `/tenants/${id}` : null);
  const title = id ? 'Edit Tenant Record' : 'Register New Tenant';
  return (
    <ModalFrame title={title} onClose={closeModal}>
      {!id ? <TenantForm /> : error ? <ErrorState error={error} onRetry={reload} /> : loading || !data ? <PageLoader /> : <TenantForm tenant={data} />}
    </ModalFrame>
  );
}
