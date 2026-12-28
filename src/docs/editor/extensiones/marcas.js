/**
 * Marcas que se ven en la hoja pero no son parte del documento:
 * - bloques con problemas para la plataforma (borde rojo),
 * - fragmentos con comentarios (fondo amarillo),
 * - coincidencias de «Buscar» (fondo y la actual resaltada).
 *
 * Son decoraciones de ProseMirror: no viajan al guardar ni entran al
 * historial de deshacer.
 */
import { Extension } from '@tiptap/core';
import { Plugin, PluginKey, TextSelection } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { buscarPorClave } from '../esquema/identidad';

export const claveMarcas = new PluginKey('edvantaMarcas');

const inicial = {
  problemas: new Set(), // claves de nodos del primer nivel
  comentarios: [], // [{ id, desde, hasta, activo }]
  busqueda: { termino: '', mayusculas: false, coincidencias: [], actual: -1 },
};

function buscarEn(doc, termino, mayusculas, desde = 0, hasta = doc.content.size) {
  if (!termino) return [];
  const fuera = [];
  const t = mayusculas ? termino : termino.toLocaleLowerCase('es');
  doc.nodesBetween(desde, hasta, (node, pos) => {
    if (!node.isTextblock) return true;
    // Texto del bloque con sus posiciones (los nodos en línea no-texto cuentan 1).
    let texto = '';
    const mapa = [];
    node.forEach((hijo, offset) => {
      if (hijo.isText) {
        for (let i = 0; i < hijo.text.length; i += 1) mapa.push(pos + 1 + offset + i);
        texto += hijo.text;
      } else {
        mapa.push(pos + 1 + offset);
        texto += '\ufffc';
      }
    });
    const fuente = mayusculas ? texto : texto.toLocaleLowerCase('es');
    let i = fuente.indexOf(t);
    while (i !== -1 && fuera.length < 2000) {
      fuera.push({ desde: mapa[i], hasta: mapa[i + t.length - 1] + 1 });
      i = fuente.indexOf(t, i + Math.max(1, t.length));
    }
    return false;
  });
  return fuera;
}

function decorar(doc, estado) {
  const decos = [];
  for (const clave of estado.problemas) {
    const hallado = buscarPorClave(doc, clave);
    if (hallado) decos.push(Decoration.node(hallado.pos, hallado.pos + hallado.node.nodeSize, { class: 'ed-con-problema' }));
  }
  for (const c of estado.comentarios) {
    if (c.hasta > c.desde && c.hasta <= doc.content.size) {
      decos.push(Decoration.inline(c.desde, c.hasta, {
        class: c.activo ? 'ed-comentado ed-comentado-activo' : 'ed-comentado',
        'data-comentario': String(c.id),
      }));
    }
  }
  estado.busqueda.coincidencias.forEach((m, i) => {
    decos.push(Decoration.inline(m.desde, m.hasta, { class: i === estado.busqueda.actual ? 'ed-hallado ed-hallado-actual' : 'ed-hallado' }));
  });
  return DecorationSet.create(doc, decos);
}

export const MarcasDelEditor = Extension.create({
  name: 'marcasDelEditor',

  addOptions() {
    return { alTocarComentario: { current: null } };
  },

  addCommands() {
    const conMeta = (meta) => ({ tr, dispatch }) => {
      if (dispatch) dispatch(tr.setMeta(claveMarcas, meta).setMeta('addToHistory', false).setMeta('edvantaSinCambios', true));
      return true;
    };
    return {
      marcarProblemas: (claves) => conMeta({ problemas: new Set(claves || []) }),
      marcarComentarios: (lista) => conMeta({ comentarios: lista || [] }),
      buscarTexto: (termino, { mayusculas = false } = {}) => conMeta({ buscar: { termino, mayusculas } }),
      irACoincidencia: (paso) => ({ state, tr, dispatch, view }) => {
        const b = claveMarcas.getState(state)?.busqueda;
        if (!b?.coincidencias.length) return false;
        const n = b.coincidencias.length;
        const actual = ((b.actual < 0 ? (paso > 0 ? -1 : 0) : b.actual) + paso + n) % n;
        const m = b.coincidencias[actual];
        if (dispatch) {
          tr.setMeta(claveMarcas, { actual }).setMeta('addToHistory', false).setMeta('edvantaSinCambios', true);
          tr.setSelection(TextSelection.create(tr.doc, m.desde, m.hasta)).scrollIntoView();
          dispatch(tr);
          view?.focus();
        }
        return true;
      },
      reemplazarCoincidencia: (texto) => ({ state, tr, dispatch }) => {
        const b = claveMarcas.getState(state)?.busqueda;
        const m = b?.coincidencias[b.actual >= 0 ? b.actual : 0];
        if (!m) return false;
        if (dispatch) {
          if (texto) tr.insertText(texto, m.desde, m.hasta);
          else tr.delete(m.desde, m.hasta);
          dispatch(tr);
        }
        return true;
      },
      reemplazarTodo: (texto) => ({ state, tr, dispatch }) => {
        const b = claveMarcas.getState(state)?.busqueda;
        if (!b?.coincidencias.length) return false;
        if (dispatch) {
          [...b.coincidencias].reverse().forEach((m) => {
            if (texto) tr.insertText(texto, m.desde, m.hasta);
            else tr.delete(m.desde, m.hasta);
          });
          dispatch(tr);
        }
        return true;
      },
    };
  },

  addProseMirrorPlugins() {
    const opciones = this.options;
    return [
      new Plugin({
        key: claveMarcas,
        state: {
          init: () => ({ ...inicial, decos: DecorationSet.empty }),
          apply(tr, viejo, _antes, despues) {
            const meta = tr.getMeta(claveMarcas);
            let estado = viejo;
            if (tr.docChanged) {
              estado = {
                ...estado,
                comentarios: estado.comentarios.map((c) => ({ ...c, desde: tr.mapping.map(c.desde, 1), hasta: tr.mapping.map(c.hasta, -1) })),
              };
            }
            if (meta) {
              estado = { ...estado };
              if (meta.problemas) estado.problemas = meta.problemas;
              if (meta.comentarios) estado.comentarios = meta.comentarios;
              if (meta.buscar) {
                const coincidencias = buscarEn(despues.doc, meta.buscar.termino, meta.buscar.mayusculas);
                estado.busqueda = { ...meta.buscar, coincidencias, actual: coincidencias.length ? 0 : -1 };
              }
              if (typeof meta.actual === 'number') estado.busqueda = { ...estado.busqueda, actual: meta.actual };
            } else if (tr.docChanged && estado.busqueda.termino) {
              const coincidencias = buscarEn(despues.doc, estado.busqueda.termino, estado.busqueda.mayusculas);
              estado.busqueda = { ...estado.busqueda, coincidencias, actual: Math.min(estado.busqueda.actual, coincidencias.length - 1) };
            }
            if (estado === viejo) return viejo;
            return { ...estado, decos: decorar(despues.doc, estado) };
          },
        },
        props: {
          decorations: (state) => claveMarcas.getState(state)?.decos,
          handleClick: (view, pos, event) => {
            const el = event.target?.closest?.('[data-comentario]');
            if (el) opciones.alTocarComentario.current?.(Number(el.getAttribute('data-comentario')));
            return false;
          },
        },
      }),
    ];
  },
});

/** Posiciones de un comentario guardado (ancla { clave, cita, desde }) en el documento actual. */
export function ubicarAncla(doc, ancla, cita) {
  if (!ancla?.clave) return null;
  const hallado = buscarPorClave(doc, ancla.clave);
  if (!hallado) return null;
  const texto = (cita || ancla.cita || '').split(/\s{2,}|\n/)[0].trim();
  if (!texto) return null;
  const encontrados = buscarEn(doc, texto, true, hallado.pos, hallado.pos + hallado.node.nodeSize);
  if (!encontrados.length) return null;
  const cerca = typeof ancla.desde === 'number' ? ancla.desde : 0;
  return encontrados.reduce((mejor, m) => (Math.abs(m.desde - hallado.pos - cerca) < Math.abs(mejor.desde - hallado.pos - cerca) ? m : mejor));
}

/** Ancla para guardar con un comentario nuevo sobre la selección. */
export function anclaDeSeleccion(state) {
  const { from, to, $from } = state.selection;
  if (from === to) return null;
  const nivel = $from.depth > 0 ? 1 : 0;
  if (!nivel) return null;
  const pos = $from.before(1);
  const nodo = state.doc.nodeAt(pos);
  return {
    ancla: { clave: nodo?.attrs?.clave || null, desde: from - pos },
    cita: state.doc.textBetween(from, to, ' ', ' ').slice(0, 500),
  };
}
