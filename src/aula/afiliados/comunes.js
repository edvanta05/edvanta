import { cop, dinero } from '../formato';

/** «$12.000», o «$12.000 + USD 3» si hay ventas en dólares. */
export const ganado = (g) => (g.USD ? [g.COP ? cop(g.COP) : null, dinero(g.USD, 'USD')].filter(Boolean).join(' + ') : cop(g.COP));
