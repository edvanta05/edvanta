/**
 * Proveedor de IA de mentira para las pruebas y el entorno local: no sale a
 * la red y responde siempre lo mismo. Se niega a existir en producción.
 */
export function proveedorSimulado({ responder = null, demoraMs = 0 } = {}) {
  if (process.env.NODE_ENV === 'production') throw new Error('El proveedor de IA simulado no se usa en producción.');
  const llamadas = [];
  return {
    nombre: 'Proveedor de prueba', simulado: true, llamadas,
    async completar(p) {
      llamadas.push(p);
      if (demoraMs) await new Promise((r) => { setTimeout(r, demoraMs); });
      const contenido = JSON.parse(/<contenido>\n([\s\S]*?)\n<\/contenido>/.exec(p.mensajes[0].content)[1]);
      const json = responder ? await responder({ ...p, contenido }) : porDefecto(p, contenido);
      return { json, modelo: p.modelo, uso: [{ modelo: p.modelo, entrada: Math.round(JSON.stringify(p.mensajes).length / 3.2) + 1400, salida: Math.round(JSON.stringify(json).length / 3.2) }] };
    },
  };
}

function porDefecto({ esquema }, contenido) {
  if (esquema.properties.observaciones) return { observaciones: contenido.cambios.slice(0, 1).map((c) => ({ id: c.id, mensaje: 'Observación del proveedor de prueba.' })) };
  const largos = contenido.textos.filter((t) => t.texto.replace(/<[^>]+>/g, '').length > 60);
  const agrega = (t, frase) => (/<\/p>\s*$/.test(t) ? t.replace(/<\/p>\s*$/, ` ${frase}</p>`) : `${t} ${frase}`);
  const r = { cambios: [], advertencias: [{ ruta: '', mensaje: 'Advertencia del proveedor de prueba: aquí irían las dudas del agente.' }], busquedas: [{ fuente: 'pubmed', consulta: 'pharmacovigilance hospital', para: 'Respaldar la primera afirmación (consulta de prueba).' }] };
  if (esquema.properties.seo) r.seo = { titulo: `${contenido.titulo}`.slice(0, 50), descripcion: 'Descripción escrita por el proveedor de prueba para ver cómo se compara con la vigente.', palabraClave: 'consulta de prueba', motivo: 'Propuesta de prueba.' };
  else if (esquema.properties.bloques) r.bloques = [{ tipo: 'flujo', despuesDe: contenido.bloques?.[0]?.clave || '', motivo: 'Propuesta de prueba.', datos: { titulo: 'Diagrama de prueba', nodos: [{ id: 'A', texto: 'Recibir', tipo: 'inicio' }, { id: 'B', texto: 'Revisar', tipo: 'proceso' }, { id: 'C', texto: 'Entregar', tipo: 'fin' }], conexiones: [{ de: 'A', a: 'B', texto: '' }, { de: 'B', a: 'C', texto: '' }], fuente: '' } }];
  else r.cambios = [
    ...largos.slice(0, 1).map((t) => ({ ruta: t.ruta, texto: agrega(t.texto, 'Frase del proveedor de prueba.'), motivo: 'Cambio de prueba.' })),
    ...largos.slice(1, 2).map((t) => ({ ruta: t.ruta, texto: agrega(t.texto, 'La dosis es de 5 mg.'), motivo: 'Cambio de prueba que agrega una cifra.' })),
    ...largos.slice(2, 3).map((t) => ({ ruta: t.ruta, texto: agrega(t.texto, 'Según un estudio [@999999].'), motivo: 'Cambio de prueba con una cita inventada.' })),
  ];
  return r;
}
