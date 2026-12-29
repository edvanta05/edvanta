/** Nombre con colección y volumen, como lo ve el comprador en el carrito. */
export function nombreDeEbook(e, coleccion) {
  const col = coleccion?.nombre;
  return e.volumen && col && !e.titulo.startsWith(col) ? `${col} · Vol. ${e.volumen.n}: ${e.titulo}` : e.titulo;
}
