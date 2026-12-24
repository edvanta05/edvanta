/**
 * Las monografías que ya tienen ficha interactiva (rediseño del
 * 23-dic-2026). Una monografía que no esté aquí conserva su
 * presentación actual, así que se puede ir ampliando de a una.
 */
import { INTERACTIVA_SALBUTAMOL } from './salbutamol.js';

export const FICHAS_INTERACTIVAS = {
  salbutamol: INTERACTIVA_SALBUTAMOL,
};

export const fichaInteractiva = (slug) => FICHAS_INTERACTIVAS[slug] || null;
