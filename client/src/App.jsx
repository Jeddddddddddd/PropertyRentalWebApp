import { Route, Routes } from 'react-router-dom';
import { ServerCrash } from 'lucide-react';
import { useApp } from './context/AppContext';
import Layout from './components/Layout';
import { PageLoader } from './components/ui';
import Dashboard from './views/Dashboard';
import Tenants from './views/Tenants';
import Payments from './views/Payments';
import Maintenance from './views/Maintenance';
import Reports from './views/Reports';

function NotFound() {
  return (
    <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
      <p className="text-base font-bold text-slate-900">Page not found</p>
      <p className="text-sm text-slate-600 mt-1">Use the menu to head back to a section.</p>
    </div>
  );
}

export default function App() {
  const { meta, summary, bootError, retryBoot } = useApp();

  if (!meta || !summary) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center p-6">
        {bootError ? (
          <div role="alert" className="max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center mx-auto mb-3">
              <ServerCrash className="w-7 h-7" aria-hidden="true" />
            </div>
            <h1 className="text-lg font-bold text-slate-900">Can't reach the PropTrack server</h1>
            <p className="text-sm text-slate-600 mt-2">{bootError.message}</p>
            <p className="text-sm text-slate-600 mt-2">
              Start it with <code className="bg-slate-100 px-1.5 py-0.5 rounded">npm run dev</code> from the project folder, then try again.
            </p>
            <button type="button" onClick={retryBoot} className="mt-5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold">
              Try again
            </button>
          </div>
        ) : (
          <PageLoader label="Loading PropTrack…" />
        )}
      </div>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="tenants" element={<Tenants />} />
        <Route path="payments" element={<Payments />} />
        <Route path="repairs" element={<Maintenance />} />
        <Route path="reports" element={<Reports />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
