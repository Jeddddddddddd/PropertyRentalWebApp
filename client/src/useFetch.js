import { useEffect, useState, useCallback } from 'react';
import { api } from './api';
import { useApp } from './context/AppContext';

/**
 * GET `path` and keep it fresh: re-fetches when the path changes or after any
 * mutation anywhere in the app (the shared `version` counter bumps).
 * Existing data stays on screen during background refreshes (no flicker).
 */
export function useFetch(path) {
  const { version } = useApp();
  const [state, setState] = useState({ key: null, data: null, error: null });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!path) return undefined;
    let alive = true;
    api
      .get(path)
      .then((data) => alive && setState({ key: path, data, error: null }))
      .catch((error) =>
        alive && setState((prev) => ({ key: path, data: prev.key === path ? prev.data : null, error }))
      );
    return () => {
      alive = false;
    };
  }, [path, version, tick]);

  const fresh = state.key === path;
  const reload = useCallback(() => setTick((t) => t + 1), []);
  return {
    data: fresh ? state.data : null,
    error: fresh ? state.error : null,
    loading: !fresh,
    reload,
  };
}
