import { useState } from 'react';
import { Plus, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { api } from '../api';
import { formatDate } from '../format';
import { Badge, Chips, EmptyState, ErrorState, PageLoader } from '../components/ui';

const PRIORITY_TONE = { High: 'red', Medium: 'amber', Low: 'gray' };
const STATUS_STYLE = { Open: 'bg-rose-700 text-white', 'In Progress': 'bg-amber-100 text-amber-900 border border-amber-300', Resolved: 'bg-emerald-700 text-white' };
const NEXT = {
  Open: { label: 'Start Work', next: 'In Progress', cls: 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200' },
  'In Progress': { label: 'Mark Resolved', next: 'Resolved', cls: 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200' },
  Resolved: { label: 'Reopen', next: 'Open', cls: 'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200' },
};

export default function Maintenance() {
  const { openModal, showToast, refresh } = useApp();
  const { data: tickets, error, loading, reload } = useFetch('/maintenance');
  const [filter, setFilter] = useState('All');

  if (error && !tickets) return <ErrorState error={error} onRetry={reload} />;
  if (loading) return <PageLoader label="Loading repair tickets…" />;

  const move = async (m, status) => {
    try {
      await api.patch(`/maintenance/${m.id}/status`, { status });
      refresh();
      showToast(`Ticket moved to ${status}`);
    } catch (e) {
      showToast(e.message, 'info');
    }
  };

  const filtered = tickets.filter((m) => filter === 'All' || m.status === filter);
  const count = (st) => (st === 'All' ? tickets.length : tickets.filter((m) => m.status === st).length);

  return (
    <div className="animate-view space-y-3.5">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">Repair Tickets</h2>
        <button
          type="button"
          onClick={() => openModal('maintForm')}
          className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Log Request</span>
        </button>
      </div>

      <Chips
        label="Filter tickets by status"
        value={filter}
        onChange={setFilter}
        options={['All', 'Open', 'In Progress', 'Resolved'].map((st) => ({ value: st, label: `${st} (${count(st)})` }))}
      />

      <ul className="grid md:grid-cols-2 gap-3">
        {filtered.length === 0 ? (
          <EmptyState icon={Wrench} title="No maintenance tickets here" text="All clear in this category!" />
        ) : (
          filtered.map((m) => {
            const next = NEXT[m.status];
            return (
              <li key={m.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2.5 flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge tone="indigo" className="uppercase !rounded-md !px-2">{m.category}</Badge>
                    <Badge tone={PRIORITY_TONE[m.priority]} className="!rounded-md !px-2">{m.priority} Priority</Badge>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 ${STATUS_STYLE[m.status]}`}>{m.status}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-slate-900">{m.title}</h3>
                  <p className="text-sm text-slate-700 mt-1 leading-relaxed">{m.description}</p>
                </div>
                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-600 min-w-0 truncate">
                    <span className="font-semibold text-slate-800">{m.tenantUnit}</span> • {formatDate(m.createdAt)}
                  </p>
                  <button
                    type="button"
                    onClick={() => move(m, next.next)}
                    aria-label={`${next.label}: ${m.title}`}
                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition active:scale-95 ${next.cls}`}
                  >
                    {next.label}
                  </button>
                </div>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
