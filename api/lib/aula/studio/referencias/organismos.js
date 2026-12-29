/**
 * Organismos sin una base de metadatos que se pueda consultar: se registran
 * a mano y se reconoce si el enlace está en su dominio oficial. Que el
 * dominio sea oficial no verifica el contenido: eso lo declara una persona.
 */
export const ORGANISMOS = [
  { id: 'cochrane', nombre: 'Cochrane', dominios: ['cochranelibrary.com', 'cochrane.org'], tipo: 'articulo', jurisdiccion: 'Internacional', nota: 'Las revisiones Cochrane tienen DOI (10.1002/14651858…): con él se traen sus datos de Crossref.' },
  { id: 'oms', nombre: 'Organización Mundial de la Salud', dominios: ['who.int'], tipo: 'guia', jurisdiccion: 'Internacional' },
  { id: 'ops', nombre: 'Organización Panamericana de la Salud', dominios: ['paho.org'], tipo: 'guia', jurisdiccion: 'Américas' },
  { id: 'fda', nombre: 'U.S. Food and Drug Administration', dominios: ['fda.gov'], tipo: 'guia', jurisdiccion: 'Estados Unidos' },
  { id: 'ema', nombre: 'European Medicines Agency', dominios: ['ema.europa.eu'], tipo: 'guia', jurisdiccion: 'Unión Europea' },
  { id: 'invima', nombre: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos (Invima)', dominios: ['invima.gov.co'], tipo: 'norma', jurisdiccion: 'Colombia' },
  { id: 'minsalud', nombre: 'Ministerio de Salud y Protección Social de Colombia', dominios: ['minsalud.gov.co'], tipo: 'norma', jurisdiccion: 'Colombia' },
  { id: 'ich', nombre: 'International Council for Harmonisation (ICH)', dominios: ['ich.org'], tipo: 'guia', jurisdiccion: 'Internacional' },
  { id: 'iso', nombre: 'International Organization for Standardization (ISO)', dominios: ['iso.org'], tipo: 'norma', jurisdiccion: 'Internacional' },
];

/** El organismo dueño del dominio, o null. «who.int.ejemplo.com» no es la OMS. */
export function organismoDe(url) {
  let host;
  try { host = new URL(url).hostname.toLowerCase().replace(/\.$/, ''); } catch { return null; }
  return ORGANISMOS.find((x) => x.dominios.some((d) => host === d || host.endsWith(`.${d}`))) || null;
}
