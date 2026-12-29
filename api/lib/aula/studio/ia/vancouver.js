/** El agente de citas: cálculo, sin modelo ni costo. */
import { comprimir, idsCitados, numerosEn, ordenDeAparicion, traducirNumeros } from '../../../estudio/citas.js';
import { fuentesSinCitar, renumerar } from '../../../estudio/citas-de-clase.js';
import { textosCitables } from '../../../estudio/monografia.js';
import { cargarReferencias } from '../citar.js';
import { FORMATOS } from '../formatos.js';
import { claveDeTitulo } from '../referencias/normalizar.js';

const SIN_CITAS = new Set(['referencias', 'enlaces', 'slug', 'seo', 'url', 'id', 'icono', 'tono', 'smiles', 'formula', 'atc']);
/** Una monografía con las referencias en el orden en que se leen; la misma si ya lo estaban. */
export function renumerarMonografia(m) {
  const total = m.referencias.length;
  const { orden, mapa } = ordenDeAparicion(textosCitables(m), total);
  if (orden.every((n, i) => n === i + 1)) return m;
  const ver = (v, k = '') => {
    if (SIN_CITAS.has(k)) return v;
    if (typeof v === 'string') return traducirNumeros(v, mapa);
    if (Array.isArray(v)) return v.map((x) => ver(x));
    return v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([kk, x]) => [kk, ver(x, kk)])) : v;
  };
  return { ...ver(m), referencias: orden.map((n) => m.referencias[n - 1]) };
}

const lista = (refs, texto) => refs.map((r, i) => `${i + 1}. ${r[texto]}`).join('\n');
/** Vuelve a ordenar lo que indica un cambio «orden» sobre los datos de hoy. */
export function aplicarOrden(formato, datos, ruta) {
  if (formato === 'monografia') return renumerarMonografia(datos);
  const i = Number(ruta.split('.')[1]);
  return { ...datos, bloques: datos.bloques.map((b, k) => (k === i && b.type === 'experiencia' ? { ...b, data: renumerar(b.data) } : b)) };
}

export async function revisarCitas(db, { formato, datos }) {
  const cambios = []; const advertencias = [];
  const avisa = (mensaje, ruta = null) => advertencias.push({ ruta, mensaje, de: 'sistema' });
  const orden = (ruta, antes, despues, campo) => { if (despues !== antes) cambios.push({ id: `o${cambios.length + 1}`, tipo: 'orden', ruta, antes: lista(antes.referencias, campo), despues: lista(despues.referencias, campo), motivo: 'Las referencias se numeran en el orden en que se leen. Se ajustan los números en todo el texto.', alertas: [] }); };
  const fueraDeLista = (textos, total) => [...new Set(textos.flatMap(numerosEn))].filter((n) => n < 1 || n > total);

  if (formato === 'monografia') {
    orden('', datos, renumerarMonografia(datos), 'texto');
    const citadas = new Set(textosCitables(datos).flatMap(numerosEn)); const total = datos.referencias.length;
    const mal = fueraDeLista(textosCitables(datos), total);
    if (mal.length) avisa(`El texto cita números que no están en la lista: ${mal.join(', ')}.`);
    const sin = datos.referencias.map((_r, i) => i + 1).filter((n) => !citadas.has(n));
    if (sin.length) avisa(`Referencias de la lista que el texto no cita: ${comprimir(sin)}.`);
  }
  if (formato === 'clase') datos.bloques.forEach((b, i) => {
    if (b.type !== 'experiencia' || !b.data.referencias?.length) return;
    orden(`bloques.${i}.data`, b.data, renumerar(b.data), 'cita');
    const sin = fuentesSinCitar(b.data);
    if (sin.length) avisa(`Referencias de la clase que el texto no cita: ${comprimir(sin)}.`, `bloques.${i}.data`);
  });

  const textos = FORMATOS[formato].textos(datos);
  const ids = FORMATOS[formato].referenciasCitadas(datos);
  const refs = await cargarReferencias(db, ids);
  for (const t of textos) {
    if (!t.texto.includes('[@')) continue;
    // Una referencia unida a otra se cita con la que quedó, y nadie necesita la misma dos veces seguidas.
    const nuevo = t.texto.replace(/\[@(\d{1,9})\]/g, (todo, id) => { const r = refs.get(Number(id)); return r && r.vigente_id !== r.id ? `[@${r.vigente_id}]` : todo; }).replace(/(\[@\d+\])(?:\s*,?\s*\1)+/g, '$1');
    if (nuevo !== t.texto) cambios.push({ id: `c${cambios.length + 1}`, tipo: 'texto', ruta: t.ruta, html: t.html, antes: t.texto, despues: nuevo, motivo: 'La misma fuente estaba citada dos veces seguidas o con una ficha que se unió a otra.', alertas: [] });
  }
  const falta = ids.filter((id) => !refs.has(id));
  if (falta.length) avisa(`Hay citas a referencias que no existen en la biblioteca: ${falta.map((x) => `[@${x}]`).join(', ')}.`);
  const vistas = new Map();
  for (const [id, r] of refs) {
    const cual = `«${r.titulo.slice(0, 110)}»`;
    if (r.estado === 'retractada') avisa(`${cual} fue retractada. Cámbiala por otra fuente.`);
    if (r.estado === 'no_encontrada') avisa(`${cual} no se encontró en su base de datos.`);
    if (r.estado === 'pendiente') avisa(`${cual} está pendiente de verificar.`);
    const k = claveDeTitulo(r.titulo); const otra = vistas.get(k);
    if (otra && otra !== r.vigente_id) avisa(`${cual} está dos veces en la biblioteca y este texto cita las dos. Únelas en Referencias.`);
    vistas.set(k, r.vigente_id); void id;
  }
  if (formato === 'documento') {
    const citadas = new Set(idsCitados(textos.map((t) => t.texto)));
    const sueltas = (datos.bibliografia || []).filter((id) => !citadas.has(id)).length;
    if (sueltas) avisa(`${sueltas} de la bibliografía no se ${sueltas === 1 ? 'cita' : 'citan'} en el texto.`);
    const aMano = textos.filter((t) => numerosEn(t.texto).length);
    if (aMano.length) avisa(`Hay números de cita escritos a mano en ${aMano.length === 1 ? 'un texto' : `${aMano.length} textos`}. Reemplázalos con «Citar» para que se numeren solos.`, aMano[0].ruta);
  }
  return { cambios, descartados: [], advertencias, busquedas: [] };
}
