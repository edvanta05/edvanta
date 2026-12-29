/**
 * Tipos de pregunta: qué guarda cada uno, qué ve quien responde, cómo se
 * lee su respuesta y cómo se califica. Sin base de datos.
 *
 * El intento guarda una copia de la pregunta con su clave (`served`) al
 * empezar; se califica con esa copia. Por eso editar una pregunta no cambia
 * un intento empezado ni una nota puesta. Los intentos anteriores a estos
 * tipos no traen `type`: son de opción única y se leen igual que siempre.
 */
export const TIPOS_DE_PREGUNTA = {
  unica: 'Opción única',
  multiple: 'Opción múltiple',
  verdadero_falso: 'Verdadero o falso',
  relacionar: 'Relacionar',
  ordenar: 'Ordenar',
  abierta: 'Respuesta abierta',
  numerica: 'Respuesta numérica',
  caso_ramificado: 'Caso clínico ramificado',
};
export const tipoDe = (q) => (TIPOS_DE_PREGUNTA[q?.type] ? q.type : 'unica');
/** Los que guardan un solo id de opción, como el aula desde el principio. */
export const DE_UNA_OPCION = new Set(['unica', 'verdadero_falso']);

const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const lista = (v) => (Array.isArray(v) ? v : []);
export const textoPlano = (html) => String(html || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/** «1.234,5», «1234,5» y «1234.5» → número; null si no lo es. */
export function leerNumero(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  let t = String(v ?? '').trim().replace(/\s/g, '').replace(/−/g, '-');
  if (!t) return null;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  return /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d{1,3})?$/i.test(t) && Number.isFinite(Number(t)) ? Number(t) : null;
}

function mezclar(items, azar) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(azar() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Que no salga ya resuelta: si la mezcla deja el orden correcto, se gira. */
function desordenar(items, azar) {
  const m = mezclar(items, azar);
  return items.length > 1 && m.every((x, i) => x === items[i]) ? [...m.slice(1), m[0]] : m;
}

const nodosDe = (q) => new Map(lista(obj(q.caso).nodos).map((n) => [n.id, n]));

/** Mayor puntaje posible desde el inicio. Los ciclos no se dejan publicar. */
export function mejorCamino(caso) {
  const nodos = new Map(lista(caso?.nodos).map((n) => [n.id, n]));
  const memo = new Map();
  const ver = (id, vistos) => {
    if (!id || !nodos.has(id) || vistos.has(id)) return 0;
    if (memo.has(id)) return memo.get(id);
    const op = lista(nodos.get(id).opciones);
    const r = op.length ? Math.max(...op.map((o) => (Number(o.puntos) || 0) + ver(o.siguiente, new Set([...vistos, id])))) : 0;
    memo.set(id, r);
    return r;
  };
  return ver(caso?.inicio, new Set());
}

/**
 * La copia que se congela en el intento, con su clave.
 * `q`: { id, type, promptHtml, points, explanation, generalFeedback, config,
 *        options: [{ id, text, isCorrect, feedback, matchText }] }
 */
export function servir(q, azar = Math.random) {
  const type = tipoDe(q);
  const config = obj(q.config);
  const opciones = lista(q.options).map((o) => ({ id: Number(o.id), text: o.text, isCorrect: Boolean(o.isCorrect), feedback: o.feedback ?? null }));
  const base = {
    id: Number(q.id), type, promptHtml: q.promptHtml, points: Number(q.points), explanation: q.explanation ?? null, generalFeedback: q.generalFeedback ?? null,
    options: opciones, correctOptionId: null,
  };
  if (DE_UNA_OPCION.has(type)) return { ...base, correctOptionId: opciones.find((o) => o.isCorrect)?.id ?? null };
  if (type === 'relacionar') {
    // Dos filas pueden compartir pareja: se muestra una vez y vale para ambas.
    const textos = [...new Set(lista(q.options).map((o) => o.matchText || ''))];
    const parejas = desordenar(textos, azar).map((text, i) => ({ id: `p${i + 1}`, text }));
    const de = new Map(parejas.map((p) => [p.text, p.id]));
    return { ...base, parejas, clave: Object.fromEntries(lista(q.options).map((o) => [String(o.id), de.get(o.matchText || '')])) };
  }
  if (type === 'ordenar') return { ...base, options: desordenar(opciones, azar), clave: opciones.map((o) => o.id) };
  if (type === 'numerica') return { ...base, options: [], unidad: config.unidad || '', clave: { valor: leerNumero(config.valor), tolerancia: Math.abs(leerNumero(config.tolerancia) || 0) } };
  if (type === 'abierta') return { ...base, options: [], minimo: Number(config.minimo) || 0, guia: config.guia || '' };
  if (type === 'caso_ramificado') return { ...base, options: [], caso: { inicio: config.caso?.inicio || null, nodos: lista(config.caso?.nodos) } };
  return base;
}

/** Lo que ve quien responde: sin claves, puntos ni retroalimentación. */
export function publica(q) {
  const type = tipoDe(q);
  return {
    id: Number(q.id), type, promptHtml: q.promptHtml, points: Number(q.points),
    options: lista(q.options).map((o) => ({ id: Number(o.id), text: o.text })),
    ...(type === 'relacionar' ? { parejas: lista(q.parejas).map((p) => ({ id: p.id, text: p.text })) } : {}),
    ...(type === 'numerica' ? { unidad: q.unidad || '' } : {}),
    ...(type === 'abierta' ? { minimo: q.minimo || 0 } : {}),
    ...(type === 'caso_ramificado' ? { caso: { inicio: q.caso.inicio, nodos: q.caso.nodos.map((n) => ({ id: n.id, html: n.html, opciones: lista(n.opciones).map((o) => ({ id: o.id, texto: o.texto, siguiente: o.siguiente || null })) })) } } : {}),
  };
}

/**
 * Lee lo que envía el navegador y devuelve lo que se guarda, o null si la
 * persona la dejó vacía. Lanza Error con un mensaje claro si no encaja.
 */
export function leerRespuesta(q, item) {
  const type = tipoDe(q);
  const ids = new Set(lista(q.options).map((o) => Number(o.id)));
  const deOpcion = (v) => { const n = Number(v); if (!ids.has(n)) throw new Error('Una de las opciones no pertenece a la pregunta.'); return n; };
  if (DE_UNA_OPCION.has(type)) {
    const v = item.optionId ?? item.response?.optionId;
    return v === null || v === undefined || v === '' ? null : { optionId: deOpcion(v) };
  }
  const r = item.response;
  if (r === null || r === undefined) return null;
  if (typeof r !== 'object' || Array.isArray(r)) throw new Error('La respuesta no tiene un formato válido.');
  if (type === 'multiple') {
    const elegidas = [...new Set(lista(r.optionIds).map(deOpcion))];
    return elegidas.length ? { optionIds: elegidas } : null;
  }
  if (type === 'relacionar') {
    const parejas = new Set(lista(q.parejas).map((p) => p.id));
    const pares = {};
    for (const [k, v] of Object.entries(obj(r.pares))) {
      if (!v) continue;
      if (!parejas.has(v)) throw new Error('Una de las parejas no pertenece a la pregunta.');
      pares[String(deOpcion(k))] = v;
    }
    return Object.keys(pares).length ? { pares } : null;
  }
  if (type === 'ordenar') {
    const orden = [...new Set(lista(r.orden).map(deOpcion))];
    if (orden.length && orden.length !== ids.size) throw new Error('Ordena todos los elementos.');
    return orden.length ? { orden } : null;
  }
  if (type === 'numerica') {
    const t = String(r.valor ?? '').trim().slice(0, 40);
    if (!t) return null;
    if (leerNumero(t) === null) throw new Error('Escribe solo un número, por ejemplo 12,5.');
    return { valor: t };
  }
  if (type === 'abierta') {
    const t = String(r.texto ?? '').replace(/\r\n/g, '\n').slice(0, 20000);
    return t.trim() ? { texto: t } : null;
  }
  const nodos = nodosDe(q);
  const camino = [];
  let actual = obj(q.caso).inicio;
  for (const paso of lista(r.camino).slice(0, 60)) {
    const o = lista(nodos.get(actual)?.opciones).find((x) => x.id === paso);
    if (!o) throw new Error('El recorrido del caso no es válido.');
    camino.push(o.id);
    actual = o.siguiente || null;
  }
  return camino.length ? { camino } : null;
}

/** ¿Está respondida del todo? `q` puede ser la versión pública. */
export function completa(q, r) {
  if (r === null || r === undefined) return false;
  const type = tipoDe(q);
  if (DE_UNA_OPCION.has(type)) return Number.isFinite(Number(typeof r === 'object' ? r.optionId ?? NaN : r));
  if (type === 'multiple') return lista(r.optionIds).length > 0;
  if (type === 'relacionar') return lista(q.options).every((o) => obj(r.pares)[String(o.id)]);
  if (type === 'ordenar') return lista(r.orden).length === lista(q.options).length;
  if (type === 'numerica') return leerNumero(r.valor) !== null;
  if (type === 'abierta') return Boolean(String(r.texto || '').trim()) && String(r.texto).trim().length >= (q.minimo || 0);
  const nodos = nodosDe(q);
  let actual = obj(q.caso).inicio;
  for (const paso of lista(r.camino)) actual = lista(nodos.get(actual)?.opciones).find((o) => o.id === paso)?.siguiente || null;
  return lista(r.camino).length > 0 && !lista(nodos.get(actual)?.opciones).length;
}

/**
 * Califica una respuesta: fracción de 0 a 1; null si la lee una persona.
 * Múltiple: cada acierto suma y cada elección de más resta, sin bajar de 0.
 * Relacionar y ordenar: la parte que quedó en su lugar.
 */
export function fraccionDe(q, r) {
  const type = tipoDe(q);
  if (type === 'abierta') return null;
  if (!r) return 0;
  if (DE_UNA_OPCION.has(type)) return Number(r.optionId) === Number(q.correctOptionId) ? 1 : 0;
  if (type === 'multiple') {
    const buenas = new Set(lista(q.options).filter((o) => o.isCorrect).map((o) => Number(o.id)));
    const bien = lista(r.optionIds).filter((id) => buenas.has(Number(id))).length;
    return buenas.size ? Math.max(0, (bien - (lista(r.optionIds).length - bien)) / buenas.size) : 0;
  }
  if (type === 'relacionar') {
    const filas = Object.entries(obj(q.clave));
    return filas.length ? filas.filter(([id, p]) => obj(r.pares)[id] === p).length / filas.length : 0;
  }
  if (type === 'ordenar') {
    const clave = lista(q.clave);
    return clave.length ? clave.filter((id, i) => Number(lista(r.orden)[i]) === Number(id)).length / clave.length : 0;
  }
  if (type === 'numerica') {
    const n = leerNumero(r.valor);
    const { valor, tolerancia } = obj(q.clave);
    // El margen absorbe el redondeo binario (0,1 + 0,2).
    return n !== null && Math.abs(n - valor) <= tolerancia + Math.abs(valor) * 1e-9 + 1e-12 ? 1 : 0;
  }
  const nodos = nodosDe(q);
  let actual = obj(q.caso).inicio;
  let suma = 0;
  for (const paso of lista(r.camino)) {
    const o = lista(nodos.get(actual)?.opciones).find((x) => x.id === paso);
    suma += Number(o?.puntos) || 0;
    actual = o?.siguiente || null;
  }
  const mejor = mejorCamino(q.caso);
  return mejor > 0 ? Math.max(0, Math.min(1, suma / mejor)) : 0;
}

export function calificar(q, r) {
  const f = fraccionDe(q, r);
  const maxPoints = Number(q.points);
  if (f === null) return { questionId: Number(q.id), isCorrect: null, pointsAwarded: null, maxPoints, needsReview: true };
  return { questionId: Number(q.id), isCorrect: f >= 1 - 1e-9, pointsAwarded: f >= 1 - 1e-9 ? maxPoints : round2(maxPoints * f), maxPoints, needsReview: false };
}

/** La solución, para quien ya envió y puede verla. */
export function solucionDe(q, r) {
  const type = tipoDe(q);
  const texto = new Map(lista(q.options).map((o) => [Number(o.id), o.text]));
  if (type === 'relacionar') {
    const pareja = new Map(lista(q.parejas).map((p) => [p.id, p.text]));
    return { pares: lista(q.options).map((o) => ({ id: Number(o.id), text: o.text, correcta: pareja.get(obj(q.clave)[String(o.id)]) || '', tuya: pareja.get(obj(r?.pares)[String(o.id)]) || '', feedback: o.feedback || null })) };
  }
  if (type === 'ordenar') return { orden: lista(q.clave).map((id) => texto.get(Number(id)) || '') };
  if (type === 'numerica') return { valor: q.clave.valor, tolerancia: q.clave.tolerancia, unidad: q.unidad || '' };
  if (type === 'caso_ramificado') {
    const nodos = nodosDe(q);
    let actual = q.caso.inicio;
    const pasos = [];
    for (const paso of lista(r?.camino)) {
      const nodo = nodos.get(actual);
      const o = lista(nodo?.opciones).find((x) => x.id === paso);
      if (!o) break;
      pasos.push({ html: nodo.html, elegida: o.texto, retro: o.retro || '', puntos: Number(o.puntos) || 0 });
      actual = o.siguiente || null;
    }
    return { pasos, cierre: actual ? nodos.get(actual)?.html || '' : '' };
  }
  return null;
}

/** Lo que impide publicar una pregunta: textos listos para mostrar. */
export function problemasDePregunta(q) {
  const p = [];
  const type = tipoDe(q);
  const config = obj(q.config);
  const op = lista(q.options);
  if (!textoPlano(q.promptHtml)) p.push('no tiene enunciado');
  const textos = op.map((o) => String(o.text || '').trim());
  if (['unica', 'multiple', 'verdadero_falso', 'relacionar', 'ordenar'].includes(type)) {
    if (type === 'verdadero_falso' ? op.length !== 2 : op.length < 2) p.push(type === 'verdadero_falso' ? 'necesita exactamente dos opciones' : 'necesita al menos dos opciones');
    if (textos.some((t) => !t)) p.push('tiene una opción vacía');
    if (new Set(textos.map((t) => t.toLowerCase())).size !== textos.length) p.push('tiene opciones duplicadas');
  }
  const buenas = op.filter((o) => o.isCorrect).length;
  if (DE_UNA_OPCION.has(type) && buenas !== 1) p.push('debe tener exactamente una respuesta correcta');
  if (type === 'multiple' && !buenas) p.push('debe tener al menos una respuesta correcta');
  if (type === 'relacionar') {
    if (op.some((o) => !String(o.matchText || '').trim())) p.push('tiene una fila sin pareja');
    if (new Set(op.map((o) => String(o.matchText || '').trim())).size < 2) p.push('necesita al menos dos parejas distintas');
  }
  if (type === 'numerica') {
    if (leerNumero(config.valor) === null) p.push('no tiene el valor correcto');
    if (config.tolerancia !== undefined && config.tolerancia !== null && config.tolerancia !== '' && !(leerNumero(config.tolerancia) >= 0)) p.push('tiene una tolerancia que no es válida');
  }
  if (type === 'abierta' && !String(config.guia || '').trim()) p.push('no dice qué se espera en la respuesta: escribe la guía para quien califica');
  if (type === 'caso_ramificado') p.push(...problemasDeCaso(config.caso));
  return p;
}

function problemasDeCaso(caso) {
  const nodos = lista(caso?.nodos);
  if (nodos.length < 2) return ['necesita al menos una decisión y un desenlace'];
  const p = [];
  const por = new Map(nodos.map((n) => [n.id, n]));
  if (!por.has(caso.inicio)) p.push('no dice en qué momento empieza el caso');
  if (nodos.some((n) => !textoPlano(n.html))) p.push('tiene un momento sin texto');
  for (const n of nodos) {
    const op = lista(n.opciones);
    if (op.length === 1) p.push('tiene un momento con una sola opción');
    if (op.some((o) => !String(o.texto || '').trim())) p.push('tiene una decisión sin texto');
    if (op.some((o) => !o.siguiente || !por.has(o.siguiente))) p.push('tiene una decisión que no lleva a ningún momento');
  }
  const alcanzados = new Set();
  let ciclo = false;
  const ver = (id, pila) => {
    if (pila.has(id)) { ciclo = true; return; }
    if (alcanzados.has(id) || !por.has(id)) return;
    alcanzados.add(id);
    const s = new Set([...pila, id]);
    lista(por.get(id).opciones).forEach((o) => ver(o.siguiente, s));
  };
  ver(caso.inicio, new Set());
  if (ciclo) p.push('vuelve a un momento anterior: el caso no terminaría');
  else if (alcanzados.size < nodos.length) p.push('tiene momentos a los que no se llega');
  if (!ciclo && mejorCamino(caso) <= 0) p.push('no da puntos en ningún recorrido');
  return [...new Set(p)];
}
