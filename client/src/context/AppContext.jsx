import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../api';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  // ---- core data shared by every screen ----
  const [version, setVersion] = useState(0);
  const [meta, setMeta] = useState(null);
  const [summary, setSummary] = useState(null);
  const [bootError, setBootError] = useState(null);
  const [bootTick, setBootTick] = useState(0);

  const refresh = useCallback(() => setVersion((v) => v + 1), []);
  const retryBoot = useCallback(() => {
    setBootError(null);
    setBootTick((t) => t + 1);
  }, []);

  useEffect(() => {
    let alive = true;
    Promise.all([api.get('/meta'), api.get('/dashboard')])
      .then(([m, s]) => {
        if (!alive) return;
        setMeta(m);
        setSummary(s);
        setBootError(null);
      })
      .catch((e) => alive && setBootError(e));
    return () => {
      alive = false;
    };
  }, [version, bootTick]);

  // ---- month selections (shared so a saved payment can jump the ledger to its month) ----
  const [paymentMonth, setPaymentMonth] = useState(null);
  const [reportMonth, setReportMonth] = useState(null);

  // ---- toasts ----
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);
  const showToast = useCallback((message, type = 'success') => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  // ---- modal (one at a time, like the original bottom sheet) ----
  const [modal, setModal] = useState(null);
  const openModal = useCallback((type, props = {}) => setModal({ type, props }), []);
  const closeModal = useCallback(() => setModal(null), []);

  const value = useMemo(
    () => ({
      version, refresh, meta, summary, bootError, retryBoot,
      currentMonth: meta?.currentMonth,
      today: meta?.today,
      paymentMonth: paymentMonth ?? meta?.currentMonth,
      setPaymentMonth,
      reportMonth: reportMonth ?? meta?.currentMonth,
      setReportMonth,
      toasts, showToast,
      modal, openModal, closeModal,
    }),
    [version, refresh, meta, summary, bootError, retryBoot, paymentMonth, reportMonth, toasts, showToast, modal, openModal, closeModal]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
