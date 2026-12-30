/**
 * Lo que sabe la tutora virtual: las clases del curso que la persona tiene
 * abiertas, y nada más.
 *
 * Recibe lo mismo que ya se le entregó al aula (courseForParticipant): las
 * unidades de pago llegan recortadas a quien ve la muestra, y las clases
 * bloqueadas se dejan fuera. Aquí nunca entran las evaluaciones, las
 * rúbricas, la guía del docente ni la respuesta del caso de cada clase.
 */

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' };
/** Sin etiquetas, sin negritas de Markdown y sin los números de las citas ([1,2]). */
const plano = (html) => String(html || '')
  .replace(/<(br|\/p|\/li|\/h[1-6]|\/tr)[^>]*>/gi, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/\*\*/g, '')
  .replace(/\s*\[\d+(?:\s*[,–-]\s*\d+)*\]/g, '')
  .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ENTIDADES[e])
  .replace(/\s+/g, ' ').trim();

/** Los fragmentos de un bloque: { titulo, texto, tipo }. */
function deBloque(b) {
  const d = b?.data || {};
  if (b?.type === 'texto') return [{ titulo: '', texto: plano(d.html), tipo: 'texto' }];
  if (b?.type === 'destacado') return [{ titulo: d.title || '', texto: plano(d.html), tipo: 'texto' }];
  if (b?.type !== 'experiencia') return [];
  const f = [];
  const pon = (titulo, texto, tipo = 'texto') => { const t = plano(texto); if (t) f.push({ titulo: plano(titulo), texto: t, tipo }); };
  pon(d.gancho?.titulo, d.gancho?.texto);
  for (const c of d.conceptos || []) pon(c.termino, c.definicion, 'concepto');
  for (const s of d.secciones || []) for (const p of s.parrafos || []) pon(s.titulo, p);
  for (const p of d.proceso?.pasos || []) pon(`${d.proceso.titulo}: ${p.titulo}`, p.detalle);
  for (const e of d.errores || []) pon('Error frecuente', `${e.error} ${e.correccion}`);
  for (const c of d.comprueba || []) pon(c.pregunta, c.respuesta, 'repaso');
  if (d.resumen?.length) pon('Resumen de la clase', d.resumen.join(' '), 'resumen');
  return f;
}

/** El curso como lo ve esta persona: sus clases abiertas y sus fragmentos. */
export function materialDelCurso({ snapshot, lessonStates = {} }) {
  const clases = [];
  const fragmentos = [];
  for (const m of snapshot?.modules || []) {
    for (const l of m.lessons || []) {
      if (lessonStates[l.id]?.status === 'bloqueado') continue;
      const id = Number(l.id);
      clases.push({ id, titulo: l.title, unidad: m.title, exp: (l.blocks || []).find((b) => b.type === 'experiencia')?.data || null });
      for (const b of l.blocks || []) for (const f of deBloque(b)) if (f.texto) fragmentos.push({ ...f, claseId: id, clase: l.title });
    }
  }
  return { clases, fragmentos };
}

/* ── Buscar en las clases ─────────────────────────────────── */

const VACIAS = new Set(('a al algo ante asi aun aunque cada como con cual cuales cuando cuanto cuantos de del desde donde dos el ella ellas ellos en entre era es esa ese eso esta estan estas este esto estos fue ha hace hacer hay la las le les lo los mas me mi muy ni no nos o para pero por porque puede pueden que quien se segun ser si sin sobre son su sus tan te tiene tienen todo tu un una uno unos y ya yo '
  + 'explica explicame dime cuentame significa quiero saber entender entiendo clase curso tema duda ayuda ejemplo favor').split(' '));

const llano = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Palabras con peso, sin plural ni tildes: «desviaciones» y «desviación» son la misma. */
export function palabras(texto) {
  return (llano(texto).match(/[a-z0-9]+/g) || [])
    .filter((p) => p.length > 1 && !VACIAS.has(p))
    .map((p) => (p.length > 5 ? p.replace(/(?:es|s)$/, '').replace(/[aeo]$/, '') : p.length > 3 ? p.replace(/s$/, '') : p));
}

const POR_TIPO = { concepto: 1.35, repaso: 1.3, resumen: 0.9, texto: 1 };

/**
 * Los fragmentos que mejor responden, del más al menos útil. Da más valor a
 * las palabras raras del curso, al título y a la clase que está abierta.
 */
export function buscar(fragmentos, pregunta, { claseId = null, max = 12 } = {}) {
  const pedidas = [...new Set(palabras(pregunta))];
  if (!pedidas.length || !fragmentos.length) return [];
  const docs = fragmentos.map((f) => {
    const cuenta = new Map();
    const suma = (t, peso) => { for (const p of palabras(t)) cuenta.set(p, (cuenta.get(p) || 0) + peso); };
    suma(f.titulo, 2.5); suma(f.clase, 0.8); suma(f.texto, 1);
    let largo = 0; for (const n of cuenta.values()) largo += n;
    return { f, cuenta, largo };
  });
  const medio = docs.reduce((s, d) => s + d.largo, 0) / docs.length || 1;
  const peso = new Map(pedidas.map((p) => {
    const n = docs.filter((d) => d.cuenta.has(p)).length;
    return [p, n ? Math.log(1 + (docs.length - n + 0.5) / (n + 0.5)) : 0];
  }));
  const alcanzable = pedidas.reduce((s, p) => s + (peso.get(p) || 1.5), 0);
  return docs.map(({ f, cuenta, largo }) => {
    let puntos = 0; let cubierto = 0;
    for (const p of pedidas) {
      const n = cuenta.get(p);
      if (!n) continue;
      puntos += peso.get(p) * ((n * 2.2) / (n + 1.2 * (0.25 + 0.75 * (largo / medio))));
      cubierto += peso.get(p);
    }
    return { ...f, cubierto: cubierto / alcanzable, puntos: puntos * (POR_TIPO[f.tipo] || 1) * (f.claseId === claseId ? 1.25 : 1) };
  }).filter((r) => r.puntos > 0).sort((a, b) => b.puntos - a.puntos).slice(0, max);
}

/** Tres preguntas para empezar, sacadas de la clase abierta. */
export function sugerencias(material, claseId) {
  const clase = material.clases.find((c) => c.id === claseId) || material.clases[0];
  if (!clase) return [];
  const salida = [];
  for (const c of clase.exp?.comprueba || []) if (salida.length < 2 && c.pregunta.length <= 110) salida.push(plano(c.pregunta));
  const concepto = clase.exp?.conceptos?.[0]?.termino;
  if (concepto) salida.push(`¿Qué significa «${plano(concepto)}»?`);
  if (clase.exp?.resumen?.length) salida.push('Resúmeme esta clase');
  return salida.slice(0, 3);
}

/* ── Responder sin IA ─────────────────────────────────────── */

const clasesDe = (frs) => [...new Map(frs.map((f) => [f.claseId, { id: f.claseId, titulo: f.clase }])).values()].slice(0, 3);

/**
 * Responde con las propias palabras del curso. No redacta nada: cita los
 * fragmentos que mejor responden y dice en qué clase están.
 */
export function responderBuscando(material, pregunta, claseId) {
  if (/\b(resum|repas)/.test(llano(pregunta)) && palabras(pregunta).length <= 2) {
    const clase = material.clases.find((c) => c.id === claseId);
    if (clase?.exp?.resumen?.length) {
      return { texto: `Lo esencial de «${clase.titulo}»:`, puntos: clase.exp.resumen.map(plano), clases: [{ id: clase.id, titulo: clase.titulo }] };
    }
  }
  const mejores = buscar(material.fragmentos, pregunta, { claseId, max: 6 }).filter((f) => f.cubierto >= 0.45);
  if (!mejores.length) {
    return {
      texto: 'No encontré esa respuesta en las clases que tienes abiertas. Prueba con otras palabras, por ejemplo el nombre del concepto, o pregúntala en el foro de la unidad.',
      puntos: [], clases: [], sinRespuesta: true,
    };
  }
  const elegidos = mejores.filter((f) => f.puntos >= mejores[0].puntos * 0.55 && f.cubierto >= mejores[0].cubierto * 0.75).slice(0, 3);
  return {
    texto: elegidos.length > 1 ? 'Esto dicen las clases sobre tu pregunta:' : 'Esto dice la clase sobre tu pregunta:',
    puntos: elegidos.map((f) => (f.tipo === 'texto' && !f.titulo ? f.texto : `${f.titulo}${/[?.:!]$/.test(f.titulo) ? '' : ':'} ${f.texto}`)),
    clases: clasesDe(elegidos),
  };
}
