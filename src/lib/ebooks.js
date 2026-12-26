/**
 * Utilidades de la tienda de ebooks (páginas /ebooks y /ebooks/:slug).
 * Los datos salen de src/data/ebooks/catalogo.js (generado por la fábrica);
 * el precio que se cobra lo pone el servidor (api/lib/ebooks-a-la-venta.js).
 */
import { apiUrl } from '../config/api';

export const SITIO = 'https://edvanta.co';
export const WHATSAPP = 'https://wa.me/573006332244';

export const pesos = (n) => `$${Number(n || 0).toLocaleString('es-CO')}`;

/** Nombre con colección y volumen, como lo ve el comprador en el carrito. */
export function nombreDeEbook(e, coleccion) {
  const col = coleccion?.nombre;
  return e.volumen && col && !e.titulo.startsWith(col) ? `${col} · Vol. ${e.volumen.n}: ${e.titulo}` : e.titulo;
}

/** Lo que va al carrito (CartContext): una unidad, precio de catálogo. */
export const ebookParaCarrito = (e, coleccion) => ({
  id: e.id,
  name: `Ebook: ${nombreDeEbook(e, coleccion)}`,
  price: e.precio,
  category: 'ebook',
  image: e.portada,
  url: `/ebooks/${e.slug}`,
});

/** Etiqueta corta del público, para tarjetas y filtros. */
export const PUBLICO_CORTO = {
  profesionales: 'Químicos farmacéuticos',
  universitarios: 'Universitarios de Química Farmacéutica',
  estudiantes: 'Técnicos y tecnólogos en farmacia',
  pacientes: 'Pacientes y cuidadores',
};

/** Área de cada colección → grupo de la tienda (el mismo de las plantillas). */
export const GRUPO_DEL_AREA = {
  'Farmacología clínica': 'clinica', Farmacoterapia: 'clinica', 'Farmacología y farmacoterapia': 'clinica', 'Atención farmacéutica': 'clinica',
  Calidad: 'calidad',
  'Marketing farmacéutico': 'marketing',
  Oncología: 'pacientes', Crónicas: 'pacientes', Tiroides: 'pacientes', 'Salud para pacientes y cuidadores': 'pacientes',
};
export const GRUPOS = [
  ['clinica', 'Farmacología clínica'],
  ['calidad', 'Calidad'],
  ['marketing', 'Marketing farmacéutico'],
  ['pacientes', 'Para pacientes'],
];

/** Ids con PDF listo para entregar (null si no se pudo saber: el servidor decide al pagar). */
let disponibles = null;
export async function ebooksDisponibles() {
  if (disponibles) return disponibles;
  try {
    const r = await fetch(apiUrl('/api/ebooks/disponibles'));
    if (!r.ok) return null;
    disponibles = new Set((await r.json()).ids || []);
    return disponibles;
  } catch {
    return null;
  }
}
