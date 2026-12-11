import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { api } from '../api';
import { ModalFrame } from '../components/Modal';
import { EmptyState, ErrorState, FormActions, FormError, PageLoader, SelectField, TextAreaField, TextField } from '../components/ui';

function MaintenanceForm({ tenants }) {
  const { closeModal, refresh, showToast } = useApp();
  const [f, setF] = useState({ tenantId: tenants[0].id, title: '', category: 'Plumbing', priority: 'Medium', description: '' });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.post('/maintenance', f);
      refresh();
      closeModal();
      showToast('Maintenance request logged!');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <FormError message={error} />
      <SelectField label="Unit / Tenant" required value={f.tenantId} onChange={set('tenantId')}>
        {tenants.map((t) => (
          <option key={t.id} value={t.id}>{t.unit} — {t.name}</option>
        ))}
      </SelectField>
      <TextField label="Issue Title" required value={f.title} onChange={set('title')} placeholder="e.g., Broken Faucet or AC Leak" autoComplete="off" />
      <div className="grid grid-cols-2 gap-2.5">
        <SelectField label="Category" value={f.category} onChange={set('category')}>
          <option>Plumbing</option>
          <option>Electrical</option>
          <option>Appliance</option>
          <option>General</option>
        </SelectField>
        <SelectField label="Priority Level" value={f.priority} onChange={set('priority')}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High / Urgent</option>
        </SelectField>
      </div>
      <TextAreaField label="Issue Description" required rows={3} value={f.description} onChange={set('description')} placeholder="Describe the problem and access details..." />
      <FormActions onCancel={closeModal} saving={saving} submitLabel="Submit Ticket" tone="red" />
    </form>
  );
}

export default function MaintenanceFormModal() {
  const { closeModal } = useApp();
  const { data, error, loading, reload } = useFetch('/tenants');
  return (
    <ModalFrame title="Submit Maintenance Request" onClose={closeModal}>
      {error ? (
        <ErrorState error={error} onRetry={reload} />
      ) : loading ? (
        <PageLoader />
      ) : data.length === 0 ? (
        <EmptyState title="No tenants yet" text="Register a tenant first, then you can log repairs for their unit." />
      ) : (
        <MaintenanceForm tenants={data} />
      )}
    </ModalFrame>
  );
}
