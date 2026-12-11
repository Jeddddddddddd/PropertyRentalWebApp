import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BarChart3, Building2, CheckCircle2, Info, LayoutDashboard, Plus, RotateCcw, Users, Wallet, Wrench,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../api';
import ModalHost from './Modal';

const NAV = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/tenants', label: 'Tenants', icon: Users },
  { to: '/payments', label: 'Payments', icon: Wallet },
  { to: '/repairs', label: 'Repairs', icon: Wrench, badge: true },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
];

function pageInfo(pathname, summary) {
  const n = summary?.totalTenants ?? 0;
  const map = {
    '/': ['PropTrack', 'Rental & Payment Monitor'],
    '/tenants': ['Tenant Directory', `${n} Registered Units`],
    '/payments': ['Payment Tracking', 'Rent Ledger & Receipts'],
    '/repairs': ['Maintenance', 'Repair Tickets & Status'],
    '/reports': ['Income Reports', 'Monthly Financial Analytics'],
  };
  return map[pathname] || map['/'];
}

function Logo() {
  return (
    <span className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-200 shrink-0">
      <Building2 className="w-5 h-5" aria-hidden="true" />
    </span>
  );
}

export default function Layout() {
  const { summary, openModal, refresh, showToast, setPaymentMonth, setReportMonth, toasts } = useApp();
  const { pathname } = useLocation();
  const [title, subtitle] = pageInfo(pathname, summary);
  const headingRef = useRef(null);
  const mainRef = useRef(null);
  const first = useRef(true);
  const openRepairs = summary?.openRepairs ?? 0;

  // On navigation: update the tab title, reset scroll, and move focus to the page heading for screen readers.
  useEffect(() => {
    document.title = pathname === '/' ? 'PropTrack - Dashboard' : `${title} - PropTrack`;
    mainRef.current?.scrollTo({ top: 0 });
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const resetDemo = () =>
    openModal('confirm', {
      title: 'Reset Demo Data?',
      message: 'This will restore the initial sample tenants, payments, and maintenance tickets. Anything you added will be lost.',
      confirmLabel: 'Reset data',
      onConfirm: async () => {
        try {
          await api.post('/reset');
          setPaymentMonth(null);
          setReportMonth(null);
          refresh();
          showToast('Demo data restored to defaults', 'info');
        } catch (e) {
          showToast(e.message, 'info');
        }
      },
    });

  const navItem = (item, variant) => {
    const Icon = item.icon;
    const showBadge = item.badge && openRepairs > 0;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        className={({ isActive }) =>
          variant === 'bottom'
            ? `flex flex-col items-center justify-center py-1 min-h-[52px] rounded-xl transition ${isActive ? 'text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`
            : `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm transition ${isActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-700 hover:bg-slate-100 font-medium'}`
        }
      >
        {({ isActive }) =>
          variant === 'bottom' ? (
            <>
              <span className={`relative p-1.5 rounded-xl mb-0.5 transition ${isActive ? 'bg-indigo-50' : ''}`}>
                <Icon className="w-5 h-5" aria-hidden="true" />
                {showBadge && <span aria-hidden="true" className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-600 ring-2 ring-white" />}
              </span>
              <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>{item.label}</span>
              {showBadge && <span className="sr-only">{openRepairs} open</span>}
            </>
          ) : (
            <>
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="flex-1">{item.label}</span>
              {showBadge && (
                <span className="text-xs font-bold bg-rose-600 text-white rounded-full px-2 py-0.5">
                  {openRepairs}
                  <span className="sr-only"> open</span>
                </span>
              )}
            </>
          )
        }
      </NavLink>
    );
  };

  return (
    <div className="h-[100dvh] flex bg-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:text-indigo-700 focus:font-semibold focus:px-4 focus:py-2 focus:rounded-xl focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col bg-white border-r border-slate-200 px-4 py-5">
        <div className="flex items-center gap-2.5 px-1.5 mb-6">
          <Logo />
          <div>
            <p className="text-base font-bold text-slate-900 leading-tight">PropTrack</p>
            <p className="text-xs font-medium text-slate-600">Rental & Payment Monitor</p>
          </div>
        </div>
        <nav aria-label="Main" className="space-y-1">
          {NAV.map((i) => navItem(i, 'side'))}
        </nav>
        <button
          type="button"
          onClick={resetDemo}
          className="mt-auto flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" /> Reset demo data
        </button>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="lg:hidden">
              <Logo />
            </span>
            <div className="min-w-0">
              <h1 ref={headingRef} tabIndex={-1} className="text-base lg:text-xl font-bold text-slate-900 leading-tight truncate focus:outline-none">
                {title}
              </h1>
              <p className="text-xs lg:text-sm font-medium text-slate-600 truncate">{subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={resetDemo}
              aria-label="Reset demo data"
              title="Reset demo data"
              className="lg:hidden p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition active:scale-95"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => openModal('quickAdd')}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-3.5 py-2.5 rounded-xl shadow-sm shadow-indigo-200 transition active:scale-95"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>New</span>
            </button>
          </div>
        </header>

        <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 overflow-y-auto app-scroll focus:outline-none">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 pt-4 lg:pt-6 pb-28 lg:pb-10">
            <Outlet />
          </div>
        </main>

        {/* Mobile bottom tab bar */}
        <nav aria-label="Main" className="lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 pt-2 pb-safe shrink-0">
          <div className="grid grid-cols-5 gap-1">{NAV.map((i) => navItem(i, 'bottom'))}</div>
        </nav>
      </div>

      {/* Toasts (announced politely to screen readers) */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed top-16 left-4 right-4 z-[70] flex flex-col items-center gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-modal border px-4 py-2.5 rounded-2xl shadow-lg text-sm font-semibold flex items-center gap-2 text-white ${
              t.type === 'success' ? 'bg-slate-900 border-slate-700' : 'bg-indigo-700 border-indigo-500'
            }`}
          >
            {t.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      <ModalHost />
    </div>
  );
}
