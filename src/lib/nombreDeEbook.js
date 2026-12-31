import { descripcionConCierre, tituloQueCabe } from '../../api/lib/meta-seo.js';

/** Nombre con colección y volumen, como lo ve el comprador en el carrito. */
export function nombreDeEbook(e, coleccion) {
  const col = coleccion?.nombre;
  return e.volumen && col && !e.titulo.startsWith(col) ? `${col} · Vol. ${e.volumen.n}: ${e.titulo}` : e.titulo;
}

/**
 * Lo que leen Google y las redes de la tienda, en un solo lugar: lo usan la
 * aplicación y la página estática (scripts/prerenderizar-paginas.mjs).
 * La tienda es primero para químicos farmacéuticos (Karla, 31-dic-2026) y
 * «libros de farmacología» es lo que más se busca (320 al mes en Colombia).
 */
export const TIENDA_DE_EBOOKS = {
  titulo: 'Libros de farmacología y ebooks para químicos farmacéuticos',
  descripcion: (n) => `Libros de farmacología clínica, calidad y marketing farmacéutico para químicos farmacéuticos: ${n} ebooks en PDF con pago único y descarga en tu correo.`,
  encabezado: ['Libros y ebooks para', 'químicos farmacéuticos'],
  entrada: 'Farmacología clínica, calidad y marketing farmacéutico en PDF, para actualizarte y resolver las dudas del trabajo. También hay guías para estudiantes, pacientes y cuidadores.',
};

const minuscula = (t) => t.charAt(0).toLowerCase() + t.slice(1);

/**
 * Título de búsqueda de cada ebook. Las ediciones de una colección (guía
 * profesional, guía de estudio, cuaderno de repaso) comparten nombre: el
 * título dice cuál es y qué volumen, para que no haya dos iguales.
 */
const EDICION_CORTA = { universitarios: 'guía de estudio', estudiantes: 'cuaderno de repaso' };

export function tituloSeoDeEbook(e, coleccion) {
  const col = coleccion?.nombre;
  const deCurso = /-(guia-profesional|guia-de-estudio|cuaderno-de-repaso)$/.test(e.coleccion);
  if (!col || !deCurso) return `${nombreDeEbook(e, coleccion)} | Ebook Edvanta`;
  const vol = e.volumen ? `, vol. ${e.volumen.n}` : '';
  const edicion = EDICION_CORTA[e.publico];
  return tituloQueCabe(edicion
    ? [`${col}: ${edicion}${vol} | Edvanta`, `${col}: ${edicion}${vol}`, `${col}${vol}: ${edicion.split(' ')[0]}`]
    : [
      `Libro de ${minuscula(col)} para farmacéuticos${vol} | Edvanta`,
      `Libro de ${minuscula(col)} para farmacéuticos${vol}`,
      `Libro de ${minuscula(col)}${vol} | Edvanta`,
      `Libro de ${minuscula(col)}${vol}`,
      `${col}: libro${vol}`,
      `${col}${vol}`,
    ]);
}

/** Descripción de búsqueda: la del ebook y cómo se compra. */
export const descripcionSeoDeEbook = (e) => (e.publico === 'pacientes' || e.descripcion.length > 150
  ? e.descripcion
  : descripcionConCierre(e.descripcion, ['Libro en PDF, pago único y descarga en tu correo.', 'Libro en PDF con pago único.', 'Libro en PDF.'], { obligatorio: true }));
