/**
 * Sesión de Edvanta Docs.
 *
 * La cuenta es la del Aula (cookie aula_session). `GET /api/aula/docs/yo`
 * confirma que la persona puede usar el estudio (admin o redactor) y trae
 * sus permisos. Contrato: docs/docs-edvanta/CONTRATO.md, puntos 2 y 4.1.
 *
 * Estados: 'cargando' | 'sin_sesion' | 'sin_acceso' (tiene cuenta, pero no
 * es del estudio) | 'lista' | 'error'.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ApiError, salir, yo } from './api';

const DocsSessionContext = createContext(null);

const SIN_PERMISOS = { admin: false, publicar: false, equipo: false, importar: false, plantillas: false };

export function DocsSessionProvider({ children }) {
  const [state, setState] = useState({ status: 'cargando', user: null, permisos: SIN_PERMISOS, error: null });

  const refresh = useCallback(async () => {
    try {
      const data = await yo();
      setState({ status: 'lista', user: data.user, permisos: { ...SIN_PERMISOS, ...(data.permisos || {}) }, error: null });
      return data.user;
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setState({ status: 'sin_sesion', user: null, permisos: SIN_PERMISOS, error: null });
      } else if (err instanceof ApiError && err.status === 403) {
        setState({ status: 'sin_acceso', user: null, permisos: SIN_PERMISOS, error: err });
      } else {
        setState({ status: 'error', user: null, permisos: SIN_PERMISOS, error: err });
      }
      return null;
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  // El cliente del Aula avisa cuando la API responde 401 (sesión vencida).
  useEffect(() => {
    const onUnauthorized = () => setState((s) => (s.status === 'lista'
      ? { status: 'sin_sesion', user: null, permisos: SIN_PERMISOS, error: null } : s));
    window.addEventListener('aula:unauthorized', onUnauthorized);
    return () => window.removeEventListener('aula:unauthorized', onUnauthorized);
  }, []);

  const logout = useCallback(async () => {
    try { await salir(); } catch { /* la cookie se borra igual al vencer */ }
    setState({ status: 'sin_sesion', user: null, permisos: SIN_PERMISOS, error: null });
  }, []);

  const value = useMemo(() => ({
    ...state,
    esAdmin: state.user?.role === 'admin',
    refresh,
    logout,
  }), [state, refresh, logout]);

  return <DocsSessionContext.Provider value={value}>{children}</DocsSessionContext.Provider>;
}

/** { status, user, permisos, esAdmin, error, refresh, logout } */
export function useDocsSession() {
  const ctx = useContext(DocsSessionContext);
  if (!ctx) throw new Error('useDocsSession va dentro de <DocsSessionProvider>.');
  return ctx;
}
