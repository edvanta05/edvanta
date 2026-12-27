/**
 * Las dos aulas y sus direcciones.
 *
 * Edvanta atiende a dos clientes con promesas distintas
 * (docs/aula/PROFESIONALES-E-INSTITUCIONES.md) y cada uno tiene la suya:
 *
 *   /aula    el profesional que estudia por su cuenta
 *   /campus  el equipo de una institución y quien lo administra
 *
 * Son independientes: distinta dirección, distinto marco y distinto
 * inicio. Por dentro comparten las mismas páginas, porque un curso, una
 * sala o un perfil funcionan igual en las dos; lo que cambia es dónde
 * viven y qué se le muestra a cada quien.
 *
 * Para que una misma página sirva en las dos direcciones, el aula navega
 * con estos componentes en vez de los de react-router: traducen cualquier
 * dirección que empiece por `/aula` a la base donde está montada. Así un
 * `to="/aula/muro"` lleva a `/campus/muro` cuando se abre desde el campus,
 * sin tener que escribir la base en cada enlace.
 *
 * Quien necesite la dirección de la otra aula usa `otraAula`.
 */
import { createContext, useCallback, useContext, useMemo } from 'react';
import {
  Link as RouterLink, NavLink as RouterNavLink, Navigate as RouterNavigate,
  useNavigate as useRouterNavigate,
} from 'react-router-dom';

export const AULA_PROFESIONAL = '/aula';
export const AULA_INSTITUCIONAL = '/campus';
export const BASES = [AULA_PROFESIONAL, AULA_INSTITUCIONAL];

const BaseAula = createContext(AULA_PROFESIONAL);

export function BaseAulaProvider({ base = AULA_PROFESIONAL, children }) {
  return <BaseAula.Provider value={base}>{children}</BaseAula.Provider>;
}

/** Dónde está montada esta aula: '/aula' o '/campus'. */
export const useBaseAula = () => useContext(BaseAula);

/** La otra aula, para el enlace que lleva de una a otra. */
export const otraAula = (base) => (base === AULA_INSTITUCIONAL ? AULA_PROFESIONAL : AULA_INSTITUCIONAL);

/** La misma dirección en otra base: /aula/muro → /campus/muro. */
export function enBase(destino, base) {
  if (typeof destino !== 'string' || base === AULA_PROFESIONAL) return destino;
  if (destino === AULA_PROFESIONAL) return base;
  if (destino.startsWith(`${AULA_PROFESIONAL}/`)) return `${base}${destino.slice(AULA_PROFESIONAL.length)}`;
  return destino;
}

/** Traduce una dirección del aula a la base donde se está navegando. */
export function useRutaAula() {
  const base = useBaseAula();
  return useCallback((destino) => enBase(destino, base), [base]);
}

/**
 * Un enlace que NO se traduce: para ir de un aula a la otra, por ejemplo
 * desde el campus al aula personal de quien también estudia por su cuenta.
 */
export const LinkDeOtraAula = RouterLink;

export function Link({ to, ...resto }) {
  return <RouterLink to={useRutaAula()(to)} {...resto} />;
}

export function NavLink({ to, ...resto }) {
  return <RouterNavLink to={useRutaAula()(to)} {...resto} />;
}

export function Navigate({ to, ...resto }) {
  return <RouterNavigate to={useRutaAula()(to)} {...resto} />;
}

export function useNavigate() {
  const navegar = useRouterNavigate();
  const ruta = useRutaAula();
  return useMemo(() => (destino, opciones) => (typeof destino === 'number'
    ? navegar(destino)
    : navegar(ruta(destino), opciones)), [navegar, ruta]);
}
