import { useState } from 'react';
import { ChevronRight, Phone, Search, UserPlus, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useFetch } from '../useFetch';
import { formatCurrency, formatDate } from '../format';
import { Avatar, Badge, Chips, EmptyState, ErrorState, PageLoader } from '../components/ui';

export default function Tenants() {
  const { openModal } = useApp();
  const { data: tenants, error, loading, reload } = useFetch('/tenants');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  if (error && !tenants) return <ErrorState error={error} onRetry={reload} />;
  if (loading) return <PageLoader label="Loading tenants…" />;

  const q = search.trim().toLowerCase();
  const filtered = tenants.filter((t) => {
    const okStatus = filter === 'All' || t.status === filter;
    const okQuery = !q || [t.name, t.unit, t.phone].some((v) => v.toLowerCase().includes(q));
    return okStatus && okQuery;
  });
  const count = (st) => (st === 'All' ? tenants.length : tenants.filter((t) => t.status === st).length);

  return (
    <div className="animate-view space-y-3.5">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <label htmlFor="tenant-search" className="sr-only">Search tenants by name, unit or phone</label>
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            id="tenant-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tenant or unit..."
            className="w-full pl-10 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-base sm:text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>
        <button
          type="button"
          onClick={() => openModal('tenantForm')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-sm transition active:scale-95 shrink-0"
        >
          <UserPlus className="w-4 h-4" aria-hidden="true" />
          <span>Register</span>
        </button>
      </div>

      <Chips
        label="Filter tenants by status"
        value={filter}
        onChange={setFilter}
        options={['All', 'Active', 'Pending'].map((st) => ({ value: st, label: `${st} (${count(st)})` }))}
      />

      <p className="sr-only" role="status">{filtered.length} tenants shown</p>

      <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.length === 0 ? (
          <EmptyState icon={Users} title="No tenants found" text="Try adjusting your search or register a new tenant." />
        ) : (
          filtered.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => openModal('tenantDetail', { id: t.id })}
                aria-label={`${t.name}, ${t.unit}, ${t.status}. Open details`}
                className="w-full h-full text-left bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:border-indigo-300 transition active:scale-[0.99]"
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="flex items-center gap-3 min-w-0">
                    <Avatar name={t.name} />
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-slate-900 truncate">{t.name}</span>
                      <span className="block text-xs font-semibold text-indigo-700">{t.unit}</span>
                    </span>
                  </span>
                  <Badge tone={t.status === 'Active' ? 'green' : 'amber'}>{t.status}</Badge>
                </span>
                <span className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                  <span>
                    <span className="text-slate-600 block text-xs uppercase font-semibold">Monthly Rent</span>
                    <span className="block text-sm font-bold text-slate-800">{formatCurrency(t.monthlyRent)}</span>
                  </span>
                  <span>
                    <span className="text-slate-600 block text-xs uppercase font-semibold">Lease Start</span>
                    <span className="block text-sm font-medium text-slate-700">{formatDate(t.leaseStart)}</span>
                  </span>
                </span>
                <span className="mt-2.5 flex items-center justify-between text-xs text-slate-600">
                  <span className="flex items-center gap-1"><Phone className="w-3 h-3" aria-hidden="true" /> {t.phone}</span>
                  <span className="text-indigo-700 font-semibold flex items-center gap-0.5">Details <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" /></span>
                </span>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
