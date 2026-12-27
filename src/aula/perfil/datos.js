/**
 * Lo que el perfil necesita saber de sus datos: los nombres de cada opción
 * (los mismos que acepta el servidor, en api/lib/aula/perfil.js), cómo se
 * escriben las fechas y cuánto le falta a un perfil para estar completo.
 */

export const TIPOS_EXPERIENCIA = {
  'tiempo-completo': 'Tiempo completo',
  'medio-tiempo': 'Medio tiempo',
  practicas: 'Prácticas',
  'servicio-social': 'Servicio social obligatorio',
  independiente: 'Independiente',
  voluntariado: 'Voluntariado',
};

export const NIVELES_IDIOMA = {
  basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado', nativo: 'Nativo o bilingüe',
};

export const MAXIMOS = { experiencia: 20, educacion: 10, aptitudes: 30, idiomas: 8 };

export const MESES = ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sept.', 'oct.', 'nov.', 'dic.'];
export const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Mes de hoy en Colombia, como «AAAA-MM». */
export function mesDeHoy(ahora = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit' }).format(ahora).slice(0, 7);
}

/** «2024-01» → «ene. 2024». */
export function mesCorto(ym) {
  if (!ym) return '';
  const [a, m] = ym.split('-').map(Number);
  return `${MESES[m - 1]} ${a}`;
}

/** Meses entre dos «AAAA-MM», contando el primero y el último (ene. a mar. son 3). */
export function mesesEntre(desde, hasta) {
  const [a1, m1] = desde.split('-').map(Number);
  const [a2, m2] = hasta.split('-').map(Number);
  return Math.max(1, (a2 - a1) * 12 + (m2 - m1) + 1);
}

/** 17 → «1 año 5 meses». */
export function duracion(meses) {
  const a = Math.floor(meses / 12);
  const m = meses % 12;
  return [a && `${a} ${a === 1 ? 'año' : 'años'}`, m && `${m} ${m === 1 ? 'mes' : 'meses'}`].filter(Boolean).join(' ');
}

/** «ene. 2024 - actualidad · 1 año 5 meses». */
export function rangoDeExperiencia(e, hoy = mesDeHoy()) {
  const fin = e.hasta || hoy;
  return `${mesCorto(e.desde)} - ${e.hasta ? mesCorto(e.hasta) : 'actualidad'} · ${duracion(mesesEntre(e.desde, fin))}`;
}

/** «2017 - 2022», «2026 - 2028 (previsto)», «2019». */
export function rangoDeEducacion(e, anioActual = Number(mesDeHoy().slice(0, 4))) {
  if (e.desde && e.hasta) return `${e.desde} - ${e.hasta}${e.hasta > anioActual ? ' (previsto)' : ''}`;
  return String(e.desde || e.hasta || '');
}

/**
 * Los pasos para un perfil completo, en el orden en que más ayudan a que
 * los colegas te encuentren y te reconozcan.
 */
export function pasosDelPerfil(d) {
  const p = d.perfil;
  return [
    { clave: 'foto', texto: 'Foto de perfil', hecho: Boolean(p.fotoId) },
    { clave: 'titular', texto: 'Titular', hecho: Boolean(p.titular) },
    { clave: 'acerca', texto: 'Acerca de', hecho: Boolean(p.sobreMi) },
    { clave: 'experiencia', texto: 'Experiencia', hecho: d.experiencia.length > 0 },
    { clave: 'educacion', texto: 'Educación', hecho: d.educacion.length > 0 },
    { clave: 'aptitudes', texto: 'Tres aptitudes', hecho: d.aptitudes.length >= 3 },
    { clave: 'portada', texto: 'Portada', hecho: Boolean(p.portadaId || p.portadaLista) },
    { clave: 'ciudad', texto: 'Ciudad', hecho: Boolean(p.ciudad) },
    { clave: 'visible', texto: 'Perfil visible para colegas', hecho: p.visible },
  ];
}

/** Nivel del perfil según los pasos hechos. */
export function nivelDelPerfil(pasos) {
  const hechos = pasos.filter((x) => x.hecho).length;
  const pct = Math.round((hechos / pasos.length) * 100);
  const nombre = hechos === pasos.length ? 'Experto' : pct >= 66 ? 'Avanzado' : pct >= 33 ? 'Intermedio' : 'Principiante';
  return { hechos, total: pasos.length, pct, nombre, siguiente: pasos.find((x) => !x.hecho) || null };
}
