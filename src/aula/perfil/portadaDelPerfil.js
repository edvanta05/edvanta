/**
 * La imagen de portada de un perfil: la foto que la persona subió o, si
 * eligió una de las seis portadas de la red, esa portada
 * (src/data/edvanta/portadasDeLaRed.js). Sin ninguna, null.
 *   tam: 'ancha' (1600×400, el perfil) o 'media' (800×200, tarjetas).
 */
import { fileUrl } from '../api';
import { imagenesDePortada } from '../../data/edvanta/portadasDeLaRed';

export function fotoDePortada(portadaId, portadaLista, tam = 'ancha') {
  if (portadaId) return fileUrl(portadaId);
  return imagenesDePortada(portadaLista)?.[tam] || null;
}

export const tienePortada = (p) => Boolean(p?.portadaId || p?.portadaLista);
