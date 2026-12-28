/**
 * ============================================================
 *  vitrinaGuiasYServicios.js — Guías y servicios de cada ruta
 *
 *  Se pide aparte (import dinámico en vitrina.jsx): las guías, los
 *  ebooks y las áreas de capacitación pesan, y no hacen falta para el
 *  primer pantallazo. Nada se copia: precios, portadas y textos salen
 *  de su fuente.
 * ============================================================
 */

import { GUIAS_DEL_AULA } from '../ebooks/vitrina.js';
import { GUIAS_VENTA } from '../guiasVenta.js';
import { portadaChica } from '../portadas.js';
import { PRECIOS_GUIAS } from '../preciosGuias.js';
import { AREAS_CAPACITACION } from './capacitacion.js';
import { SERVICIOS_MARKETING } from './marketing.js';
import { KITS_PROFESIONALES } from './productos.js';
import { PAQUETES, paqueteTo } from './servicios.js';

export const TIPOS_DE_GUIA = [
  { id: 'calidad', nombre: 'Calidad' },
  { id: 'clinica', nombre: 'Farmacia clínica' },
  { id: 'marketing', nombre: 'Marketing' },
  { id: 'ia', nombre: 'IA y productividad' },
  { id: 'kits', nombre: 'Kits editables' },
];

const TIPO_DEL_AREA = { Calidad: 'calidad', 'Marketing farmacéutico': 'marketing' };

const EBOOKS = GUIAS_DEL_AULA.filter((g) => g.publico !== 'pacientes' && g.precio > 0).map((g) => ({
  id: `ebook-${g.slug}`,
  coleccion: g.coleccion,
  publico: g.publico,
  tipo: TIPO_DEL_AREA[g.area] || 'clinica',
  titulo: g.titulo,
  sello: g.volumen?.de > 1 ? `${g.edicion}, vol. ${g.volumen.n} de ${g.volumen.de}` : g.edicion,
  portada: g.portada,
  precio: g.precio,
  to: `/ebooks/${g.slug}`,
  accion: 'Comprar ebook',
}));

// Las guías de Hotmart con precio verificado muestran su precio; sin él, no.
const GUIAS = GUIAS_VENTA.filter((g) => g.marca !== 'fst' && g.portada).map((g) => ({
  id: `guia-${g.slug}`,
  slug: g.slug,
  tipo: g.marca === 'edvanta' ? 'ia' : 'clinica',
  titulo: g.titulo,
  sello: 'Guía digital',
  portada: portadaChica(g.portada),
  precio: PRECIOS_GUIAS[g.slug]?.moneda === 'COP' ? PRECIOS_GUIAS[g.slug].valor : null,
  to: `/guia/${g.slug}`,
  accion: 'Comprar guía',
}));

// Los kits se entregan por WhatsApp: el botón no promete pago en línea.
const KITS = KITS_PROFESIONALES.filter((k) => k.portada).map((k) => ({
  id: k.slug,
  kitId: k.kitId,
  tipo: 'kits',
  titulo: k.nombre,
  sello: 'Kit editable',
  portada: portadaChica(k.portada),
  precio: k.precio,
  to: '/guias#profesionales',
  accion: 'Ver el kit',
}));

/** Una de cada colección por turno: así no salen cinco volúmenes seguidos. */
function porTurnos(grupos) {
  const salida = [];
  const largo = Math.max(0, ...grupos.map((g) => g.length));
  for (let i = 0; i < largo; i += 1) for (const g of grupos) if (g[i]) salida.push(g[i]);
  return salida;
}

const coleccionesDe = (inicio) => [...new Set(EBOOKS.filter((e) => e.coleccion.startsWith(inicio)).map((e) => e.coleccion))];

/** { nuevas, ruta, todas } para un tema de vitrinaDeRutas.js. */
export function guiasDeVitrina(tema) {
  const guias = (tema.guias || []).map((s) => GUIAS.find((g) => g.slug === s)).filter(Boolean);
  const kits = (tema.kits || []).map((id) => KITS.find((k) => k.kitId === id)).filter(Boolean);
  // Primero los de profesionales: la guía de estudio lleva el mismo título.
  const colecciones = (tema.ebooks || []).flatMap(coleccionesDe).map((col) => EBOOKS.filter((e) => e.coleccion === col));
  const deProfesionales = (col) => col[0]?.publico === 'profesionales';
  const ebooks = [...porTurnos(colecciones.filter(deProfesionales)), ...porTurnos(colecciones.filter((col) => !deProfesionales(col)))];
  const ruta = [...porTurnos([guias, ebooks.slice(0, guias.length), kits]), ...ebooks.slice(guias.length)];
  const dentro = new Set(ruta.map((g) => g.id));
  return {
    // Los ebooks son lo último que publicó Edvanta (diciembre de 2026).
    nuevas: ebooks.slice(0, 10),
    ruta,
    todas: [...ruta, ...GUIAS, ...KITS, ...EBOOKS].filter((g, i) => i < ruta.length || !dentro.has(g.id)),
  };
}

/** Lo que una empresa puede pedir para el tema. Todo es bajo propuesta. */
export function serviciosDeVitrina(tema) {
  const areas = (tema.empresas || []).map((s) => AREAS_CAPACITACION.find((a) => a.slug === s)).filter(Boolean);
  const marketing = (tema.marketing || []).map((s) => SERVICIOS_MARKETING.find((m) => m.slug === s)).filter(Boolean);
  const paquetes = PAQUETES.filter((p) => ['equipo-que-cuida', 'biblioteca-contigo'].includes(p.slug)
    || (p.slug === 'comunicacion-con-evidencia' && marketing.length > 0));
  return [
    ...areas.map((a) => ({ id: `area-${a.slug}`, sello: 'Capacitación para equipos', titulo: a.nombre, texto: a.resumen, imagen: a.imagen, to: `/empresas/${a.slug}` })),
    ...marketing.map((m) => ({ id: `mkt-${m.slug}`, sello: 'Servicio de marketing', titulo: m.nombre, texto: m.resumen, imagen: '/img/escuelas/marketing.webp', to: `/empresas/marketing/${m.slug}` })),
    ...paquetes.map((p) => ({ id: `paq-${p.slug}`, sello: 'Programa institucional', titulo: p.nombre, texto: p.lema, imagen: p.imagen, to: paqueteTo(p.slug) })),
    {
      id: 'talento', sello: 'Selección de talento', titulo: 'Encuentra talento farmacéutico', texto: 'Cuéntanos qué perfil buscas para tu equipo.',
      imagen: '/img/empresas/seleccion-revisando-perfiles.webp', to: '/empresas/recluta-talento-farmaceutico',
    },
  ];
}
