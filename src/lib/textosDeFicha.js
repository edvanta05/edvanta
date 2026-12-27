/**
 * Los textos de la base de datos, repartidos como los pide la ficha de
 * curso. Nada se reescribe: se corta, se separa o se deja como está.
 */

const ENLACES = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'en', 'para', 'y', 'ante', 'al', 'con', 'por', 'a', 'un', 'una', 'cómo', '—']);

/**
 * El título en dos tonos: [«Curso de Farmacoterapia de la», «Hipertensión
 * Arterial»]. Corta después de dos puntos o de una preposición, lo más
 * cerca posible de la mitad.
 */
export function partirTitulo(titulo) {
  const t = String(titulo || '').trim();
  const signo = /^(.{8,}?(?::| —))\s+(.+)$/.exec(t);
  if (signo && signo[1].length <= 60 && signo[2].length >= 8) return [signo[1], signo[2]];
  const palabras = t.split(/\s+/);
  let mejor = null;
  let largo = 0;
  for (let i = 1; i < palabras.length; i += 1) {
    largo += palabras[i - 1].length + 1;
    if (ENLACES.has(palabras[i - 1].toLowerCase()) && !ENLACES.has(palabras[i].toLowerCase())) {
      const distancia = Math.abs(largo / t.length - 0.5);
      if (!mejor || distancia < mejor.distancia) mejor = { i, distancia };
    }
  }
  const i = mejor?.i ?? Math.max(1, Math.floor(palabras.length / 2));
  return [palabras.slice(0, i).join(' '), palabras.slice(i).join(' ')];
}

/**
 * El título como lo escribe la portada del curso: «Curso de» en una línea
 * chica y el nombre debajo. ['Curso de', 'Farmacología Renal']; sin esa
 * entrada, [null, nombre].
 */
export function partirComoPortada(nombre) {
  const t = String(nombre || '').trim();
  const m = /^(curso\s+(?:de|para))\s+(.+)$/i.exec(t);
  return m ? [m[1], m[2]] : [null, t];
}

/** «Farmacoterapia de la Hipertensión Arterial», sin «Curso de». */
export const nombreCorto = (nombre) => {
  const t = String(nombre || '').replace(/^Curso\s+(de|para)\s+/i, '');
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/** ¿La posición cae dentro de un paréntesis? */
const enParentesis = (t, i) => {
  const antes = t.slice(0, i);
  return (antes.match(/\(/g) || []).length > (antes.match(/\)/g) || []).length;
};

/**
 * El resumen para el héroe: la primera frase y, si pasa de `max`, hasta
 * dos puntos o la última coma que quepa. El resumen completo va más abajo.
 */
export function resumenCorto(resumen, max = 210) {
  const t = String(resumen || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cortes = (re) => [...t.matchAll(re)].map((m) => m.index)
    .filter((i) => i >= 60 && i <= max && !enParentesis(t, i));
  const corte = cortes(/\.\s+(?=[A-ZÁÉÍÓÚÑ¿])/g).pop() ?? cortes(/:\s/g).pop() ?? cortes(/,\s/g).pop();
  if (corte) return `${t.slice(0, corte)}.`;
  return `${t.slice(0, t.lastIndexOf(' ', max))}…`;
}

const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/**
 * A quién va dirigido, en renglones. Solo separa donde el texto ya separa
 * (punto y coma, punto) y el grupo de estudiantes del final. Lo demás
 * queda en un renglón: partir por comas cambiaría lo que dice.
 */
export function publicoEnLista(publico) {
  const t = String(publico || '').trim().replace(/\.$/, '');
  if (!t) return [];
  return t.split(/;\s*|\.\s+(?=[A-ZÁÉÍÓÚÑ])/)
    .flatMap((x) => {
      const m = /^(.*?),?\s+y\s+(estudiantes de [^,;()]*)$/i.exec(x);
      return m ? [m[1], m[2]] : [x];
    })
    .map((x) => mayuscula(x.trim()))
    .filter(Boolean);
}

/**
 * La descripción del curso separada por sus propios títulos.
 * [{ titulo: null | «Vigencia de la información», html }]
 */
export function apartadosDeDescripcion(html) {
  const partes = String(html || '').split(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/i);
  const salida = [];
  const texto = (h) => h.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
  if (texto(partes[0])) salida.push({ titulo: null, html: partes[0] });
  for (let i = 1; i < partes.length; i += 2) {
    if (texto(partes[i + 1] || '')) salida.push({ titulo: texto(partes[i]) || null, html: partes[i + 1] });
  }
  return salida;
}

/** «Unidad 1. Fundamentos…» → { etiqueta: 'Unidad 1', titulo: 'Fundamentos…' } */
export function partesDeUnidad(titulo, i) {
  const m = /^((?:unidad|m[oó]dulo|semana|cap[ií]tulo|tema)\s+\d+|anexo(?:\s+\w{1,3})?)\s*[.:–—-]\s*(.+)$/i.exec(String(titulo || '').trim());
  return m ? { etiqueta: m[1], titulo: m[2] } : { etiqueta: `Unidad ${i + 1}`, titulo: String(titulo || '').trim() };
}

export const esCaso = (titulo) => /^(mini)?caso\b/i.test(String(titulo || ''));

/** «Caso: clasificación…» → «Clasificación…» (la etiqueta ya dice que es un caso). */
export const sinPrefijoDeCaso = (titulo) => {
  const t = String(titulo).replace(/^caso(?:\s+cl[ií]nico)?(?:\s+\d+)?\s*[:.–—]\s*/i, '');
  return mayuscula(t);
};

/** 169 → «2 h 49 min». */
export function duracion(minutos) {
  const m = Number(minutos) || 0;
  if (!m) return null;
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const resto = m % 60;
  return resto ? `${h} h ${resto} min` : `${h} h`;
}

/**
 * La clase que se muestra por dentro: la del diseño si el curso la tiene;
 * si no, la primera clase abierta con video que no sea la introducción ni
 * un caso.
 */
export function claseDeMuestra(temario, slugPreferido) {
  const abiertas = (temario || []).flatMap((u) => u.lessons || []).filter((l) => l.ruta);
  if (!abiertas.length) return null;
  return abiertas.find((l) => slugPreferido && l.ruta.endsWith(`/${slugPreferido}`))
    || abiertas.find((l) => l.hasVideo && !esCaso(l.title) && !/^(introducci[oó]n|presentaci[oó]n|bienvenida)/i.test(l.title))
    || abiertas[0];
}
