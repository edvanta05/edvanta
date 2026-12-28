/**
 * Lectura de los CSV de Edvanta Docs, sin red ni React (se prueba aparte):
 *
 *  · la importación masiva de cursos (CONTRATO.md, punto 4.7): una fila
 *    por clase; las filas del mismo `curso` forman un curso y las de la
 *    misma `unidad`, una unidad, en el orden del archivo;
 *  · las cuentas del equipo (punto 4.6): nombre, apellido y correo.
 *
 * El navegador lee el archivo (papaparse), revisa lo que puede sin el
 * servidor y manda los cursos por partes de hasta 50. El servidor vuelve
 * a revisar todo: esto solo evita viajes inútiles y muestra los errores
 * con el número de línea del archivo.
 */

/** Columnas de la plantilla, en este orden (CONTRATO.md, 4.7). */
export const COLUMNAS = [
  'curso', 'escuela', 'nivel', 'descripcion_corta', 'unidad', 'clase',
  'subtitulo', 'minutos', 'redactor', 'revisor', 'fecha_limite', 'prioridad',
];

export const OBLIGATORIAS = ['curso', 'unidad', 'clase'];

/** Cursos por envío al servidor. */
export const CURSOS_POR_PARTE = 50;

/** Tope de filas de un archivo (1.000 cursos de 20 clases caben). */
export const MAX_FILAS = 25000;

const NOMBRE_DE_COLUMNA = {
  curso: 'Curso',
  escuela: 'Escuela',
  nivel: 'Nivel',
  descripcion_corta: 'Descripción corta',
  unidad: 'Unidad',
  clase: 'Clase',
  subtitulo: 'Subtítulo',
  minutos: 'Minutos',
  redactor: 'Redactor',
  revisor: 'Revisor',
  fecha_limite: 'Fecha límite',
  prioridad: 'Prioridad',
};
export const nombreDeColumna = (c) => NOMBRE_DE_COLUMNA[c] || c;

/** Otras formas de escribir el encabezado que también se aceptan. */
const ALIAS = {
  titulo_del_curso: 'curso',
  nombre_del_curso: 'curso',
  categoria: 'escuela',
  area: 'escuela',
  descripcion: 'descripcion_corta',
  resumen: 'descripcion_corta',
  modulo: 'unidad',
  titulo_de_la_unidad: 'unidad',
  leccion: 'clase',
  titulo_de_la_clase: 'clase',
  duracion: 'minutos',
  duracion_minutos: 'minutos',
  redactora: 'redactor',
  correo_redactor: 'redactor',
  revisora: 'revisor',
  correo_revisor: 'revisor',
  fecha: 'fecha_limite',
  fecha_de_entrega: 'fecha_limite',
  entrega: 'fecha_limite',
};

/** «Descripción corta» → «descripcion_corta». */
export function normalizarEncabezado(texto) {
  return String(texto ?? '')
    .replace(/^\uFEFF/, '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

const columnaDe = (encabezado) => {
  const n = normalizarEncabezado(encabezado);
  if (COLUMNAS.includes(n)) return n;
  return ALIAS[n] || null;
};

const limpio = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const sinTildes = (v) => limpio(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Clave para agrupar: igual sin importar mayúsculas, tildes ni espacios de más. */
export const claveDeTitulo = (titulo) => sinTildes(titulo);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NIVELES = { basico: 'basico', intermedio: 'intermedio', avanzado: 'avanzado' };
const PRIORIDADES = { alta: 'alta', media: 'media', baja: 'baja', '1': 'alta', '2': 'media', '3': 'baja' };

/** AAAA-MM-DD, o DD/MM/AAAA (como guarda Excel en Colombia) convertido. `null` si no es una fecha real. */
export function leerFecha(texto) {
  const t = limpio(texto);
  let a; let m; let d;
  let r = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (r) [, a, m, d] = r;
  else {
    r = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(t);
    if (!r) return null;
    [, d, m, a] = r;
  }
  const iso = `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const fecha = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(fecha.getTime()) || fecha.toISOString().slice(0, 10) !== iso) return null;
  return iso;
}

/**
 * Lee los registros que devuelve papaparse con `header: true`.
 *
 * Devuelve `{ filas, errores, avisos, columnas: { faltantes, desconocidas } }`.
 * Cada fila lleva las claves de COLUMNAS (texto limpio; nivel, prioridad,
 * fecha y correos ya en su forma canónica cuando son válidos) y `fila`, el
 * número de fila de la hoja de cálculo (el encabezado es la 1; las filas
 * vacías cuentan, por eso se lee con `skipEmptyLines: false`).
 */
export function leerFilasDeCursos(registros = [], encabezados = null) {
  const crudos = encabezados || Object.keys(registros[0] || {});
  const mapa = {};
  const desconocidas = [];
  for (const h of crudos) {
    const col = columnaDe(h);
    if (col && !Object.values(mapa).includes(col)) mapa[h] = col;
    else if (!col && limpio(h)) desconocidas.push(limpio(h));
  }
  const presentes = new Set(Object.values(mapa));
  const faltantes = OBLIGATORIAS.filter((c) => !presentes.has(c));

  const filas = [];
  const errores = [];
  const avisos = [];
  if (faltantes.length) return { filas, errores, avisos, columnas: { faltantes, desconocidas } };

  registros.forEach((registro, i) => {
    const fila = { fila: i + 2 };
    for (const c of COLUMNAS) fila[c] = '';
    for (const [h, col] of Object.entries(mapa)) fila[col] = limpio(registro?.[h]);
    if (COLUMNAS.every((c) => !fila[c])) return; // línea vacía

    const error = (campo, mensaje) => errores.push({ fila: fila.fila, campo, mensaje });
    for (const c of OBLIGATORIAS) {
      if (!fila[c]) error(c, `Falta ${nombreDeColumna(c).toLowerCase()}.`);
    }
    if (fila.curso.length > 160) error('curso', 'El título del curso admite hasta 160 caracteres.');
    if (fila.unidad.length > 200) error('unidad', 'El título de la unidad admite hasta 200 caracteres.');
    if (fila.clase.length > 200) error('clase', 'El título de la clase admite hasta 200 caracteres.');
    if (fila.descripcion_corta.length > 300) error('descripcion_corta', 'La descripción corta admite hasta 300 caracteres.');
    if (fila.nivel) {
      const nivel = NIVELES[sinTildes(fila.nivel)];
      if (nivel) fila.nivel = nivel;
      else error('nivel', 'El nivel debe ser básico, intermedio o avanzado.');
    }
    if (fila.minutos) {
      if (/^\d{1,4}$/.test(fila.minutos) && Number(fila.minutos) >= 1 && Number(fila.minutos) <= 600) fila.minutos = Number(fila.minutos);
      else error('minutos', 'Los minutos deben ser un número entero entre 1 y 600.');
    }
    for (const c of ['redactor', 'revisor']) {
      if (!fila[c]) continue;
      fila[c] = fila[c].toLowerCase();
      if (!EMAIL.test(fila[c])) error(c, `El ${nombreDeColumna(c).toLowerCase()} debe ser el correo de su cuenta.`);
    }
    if (fila.fecha_limite) {
      const iso = leerFecha(fila.fecha_limite);
      if (iso) fila.fecha_limite = iso;
      else error('fecha_limite', 'La fecha límite debe tener la forma AAAA-MM-DD (por ejemplo 2027-03-15).');
    }
    if (fila.prioridad) {
      const p = PRIORIDADES[sinTildes(fila.prioridad)];
      if (p) fila.prioridad = p;
      else error('prioridad', 'La prioridad debe ser alta, media o baja.');
    }
    filas.push(fila);
  });

  if (filas.length > MAX_FILAS) {
    errores.push({ fila: null, campo: null, mensaje: `El archivo tiene ${filas.length} filas; el máximo es ${MAX_FILAS}. Divídelo en varios archivos.` });
  }

  // Datos del curso repetidos en sus filas: vale el primero que se escribió.
  const vistos = new Map();
  for (const f of filas) {
    if (!f.curso) continue;
    const k = claveDeTitulo(f.curso);
    const previo = vistos.get(k);
    if (!previo) { vistos.set(k, { ...f }); continue; }
    for (const c of ['escuela', 'nivel', 'descripcion_corta', 'fecha_limite', 'prioridad']) {
      if (f[c] && previo[c] && claveDeTitulo(f[c]) !== claveDeTitulo(previo[c])) {
        avisos.push({ fila: f.fila, campo: c, mensaje: `${nombreDeColumna(c)} distinta a la de la fila ${previo.fila}; se usa la de la fila ${previo.fila}.` });
      } else if (f[c] && !previo[c]) previo[c] = f[c];
    }
  }

  return { filas, errores, avisos, columnas: { faltantes, desconocidas } };
}

/**
 * Agrupa las filas en cursos, unidades y clases, en el orden del archivo.
 * Devuelve `[{ clave, curso, escuela, nivel, descripcion_corta, fecha_limite,
 * prioridad, redactores, revisores, unidades: [{ title, clases: [{ title, subtitulo, minutos, fila }] }],
 * filas, clases, errores, avisos }]`.
 */
export function agruparCursos(filas = [], errores = [], avisos = []) {
  const cursos = new Map();
  const porFila = (lista) => {
    const m = new Map();
    for (const e of lista) {
      if (e.fila == null) continue;
      if (!m.has(e.fila)) m.set(e.fila, []);
      m.get(e.fila).push(e);
    }
    return m;
  };
  const erroresPorFila = porFila(errores);
  const avisosPorFila = porFila(avisos);

  for (const f of filas) {
    if (!f.curso) continue;
    const clave = claveDeTitulo(f.curso);
    if (!cursos.has(clave)) {
      cursos.set(clave, {
        clave, curso: f.curso, escuela: '', nivel: '', descripcion_corta: '', fecha_limite: '', prioridad: '',
        redactores: [], revisores: [], unidades: [], filas: [], clases: 0, errores: [], avisos: [],
        _unidades: new Map(),
      });
    }
    const c = cursos.get(clave);
    c.filas.push(f);
    for (const k of ['escuela', 'nivel', 'descripcion_corta', 'fecha_limite', 'prioridad']) if (!c[k] && f[k]) c[k] = f[k];
    if (f.redactor && !c.redactores.includes(f.redactor)) c.redactores.push(f.redactor);
    if (f.revisor && !c.revisores.includes(f.revisor)) c.revisores.push(f.revisor);
    c.errores.push(...(erroresPorFila.get(f.fila) || []));
    c.avisos.push(...(avisosPorFila.get(f.fila) || []));
    if (!f.unidad || !f.clase) continue;
    const ku = claveDeTitulo(f.unidad);
    if (!c._unidades.has(ku)) {
      const u = { title: f.unidad, clases: [], _clases: new Set() };
      c._unidades.set(ku, u);
      c.unidades.push(u);
    }
    const u = c._unidades.get(ku);
    const kc = claveDeTitulo(f.clase);
    if (u._clases.has(kc)) {
      c.avisos.push({ fila: f.fila, campo: 'clase', mensaje: `La clase «${f.clase}» ya está en la unidad «${u.title}»: se crearán las dos.` });
    }
    u._clases.add(kc);
    u.clases.push({ title: f.clase, subtitulo: f.subtitulo, minutos: f.minutos === '' ? null : f.minutos, fila: f.fila });
    c.clases += 1;
  }

  return [...cursos.values()].map(({ _unidades, ...c }) => ({
    ...c,
    unidades: c.unidades.map(({ _clases, ...u }) => u),
  }));
}

/** Parte la lista de cursos en envíos de hasta `tam` cursos, cada uno con sus filas. */
export function partirEnPartes(cursos = [], tam = CURSOS_POR_PARTE) {
  const partes = [];
  for (let i = 0; i < cursos.length; i += tam) {
    const grupo = cursos.slice(i, i + tam);
    partes.push({ indice: partes.length, cursos: grupo.map((c) => c.curso), filas: grupo.flatMap((c) => c.filas) });
  }
  return partes;
}

/** Totales de lo que se va a crear. */
export function totalesDe(cursos = []) {
  return cursos.reduce((t, c) => ({
    cursos: t.cursos + 1,
    unidades: t.unidades + c.unidades.length,
    clases: t.clases + c.clases,
    conErrores: t.conErrores + (c.errores.length ? 1 : 0),
  }), { cursos: 0, unidades: 0, clases: 0, conErrores: 0 });
}

const celda = (v) => {
  const s = String(v ?? '');
  return /[",;\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Convierte filas (arreglos) en CSV con fin de línea de Windows, como lo espera Excel. */
export function aCsv(filas) {
  return filas.map((f) => f.map(celda).join(',')).join('\r\n');
}

/**
 * La plantilla para descargar: el encabezado exacto y dos cursos de
 * ejemplo que muestran cómo se repite el curso y la unidad en cada clase.
 * Los correos son de ejemplo: cámbialos por los de tu equipo.
 */
export function plantillaDeCursos() {
  const ej = [
    ['Curso de ejemplo: almacenamiento de medicamentos', 'Servicio farmacéutico', 'basico', 'Qué se revisa al recibir, guardar y despachar medicamentos.', 'Unidad 1. Recepción técnica', 'Qué se revisa al recibir un pedido', 'Documentos y condiciones del producto', '20', 'redactora@ejemplo.com', 'revisora@ejemplo.com', '2027-03-15', 'alta'],
    ['Curso de ejemplo: almacenamiento de medicamentos', '', '', '', 'Unidad 1. Recepción técnica', 'Registro de la recepción', '', '15', 'redactora@ejemplo.com', 'revisora@ejemplo.com', '', ''],
    ['Curso de ejemplo: almacenamiento de medicamentos', '', '', '', 'Unidad 2. Condiciones de almacenamiento', 'Temperatura y humedad', '', '20', 'redactora@ejemplo.com', 'revisora@ejemplo.com', '', ''],
    ['Curso de ejemplo: comunicación con el paciente', 'Comunicación interpersonal', 'intermedio', 'Cómo explicar un tratamiento con palabras sencillas.', 'Unidad 1. Escuchar', 'La primera conversación', '', '25', 'redactor@ejemplo.com', '', '2027-04-30', 'media'],
  ];
  return `\uFEFF${aCsv([COLUMNAS, ...ej])}\r\n`;
}

/** Huella corta de un texto (FNV-1a de 32 bits), para reconocer el mismo archivo al reanudar. */
export function huella(texto = '') {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i += 1) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `${h.toString(16).padStart(8, '0')}-${texto.length}`;
}

// ── Equipo (cuentas de asistentes) ─────────────────────────

const ALIAS_EQUIPO = {
  firstName: ['nombre', 'nombres', 'first_name', 'firstname', 'name', 'primer_nombre'],
  lastName: ['apellido', 'apellidos', 'last_name', 'lastname', 'surname'],
  email: ['correo', 'correo_electronico', 'email', 'e_mail', 'mail'],
};

export const MAX_FILAS_EQUIPO = 500;

/**
 * Lee el CSV del equipo (nombre, apellido, correo). Devuelve
 * `{ filas: [{ fila, firstName, lastName, email }], errores, faltantes }`.
 * Si falta el apellido pero el nombre trae dos o más palabras, se parte.
 */
export function leerFilasDeEquipo(registros = [], encabezados = null) {
  const crudos = encabezados || Object.keys(registros[0] || {});
  const mapa = {};
  for (const [campo, alias] of Object.entries(ALIAS_EQUIPO)) {
    const h = crudos.find((x) => alias.includes(normalizarEncabezado(x)));
    if (h) mapa[campo] = h;
  }
  const faltantes = ['firstName', 'email'].filter((c) => !mapa[c]);
  const filas = [];
  const errores = [];
  if (faltantes.length) return { filas, errores, faltantes };
  const correos = new Map();
  registros.forEach((r, i) => {
    let firstName = limpio(r?.[mapa.firstName]);
    let lastName = mapa.lastName ? limpio(r?.[mapa.lastName]) : '';
    const email = limpio(r?.[mapa.email]).toLowerCase();
    if (!firstName && !lastName && !email) return;
    const fila = i + 2;
    if (!lastName && firstName.includes(' ')) {
      const partes = firstName.split(' ');
      firstName = partes.slice(0, Math.ceil(partes.length / 2)).join(' ');
      lastName = partes.slice(Math.ceil(partes.length / 2)).join(' ');
    }
    if (!firstName) errores.push({ fila, campo: 'firstName', mensaje: 'Falta el nombre.' });
    if (!EMAIL.test(email)) errores.push({ fila, campo: 'email', mensaje: 'El correo no parece válido.' });
    else if (correos.has(email)) errores.push({ fila, campo: 'email', mensaje: `El correo se repite (fila ${correos.get(email)}).` });
    else correos.set(email, fila);
    filas.push({ fila, firstName, lastName, email });
  });
  if (filas.length > MAX_FILAS_EQUIPO) {
    errores.push({ fila: null, campo: null, mensaje: `Son ${filas.length} personas; el máximo por archivo es ${MAX_FILAS_EQUIPO}.` });
  }
  return { filas, errores, faltantes };
}

export function plantillaDeEquipo() {
  return `\uFEFF${aCsv([['nombre', 'apellido', 'correo'], ['Ana', 'Ruiz', 'ana.ruiz@ejemplo.com'], ['Juan Pablo', 'Gómez', 'juan.gomez@ejemplo.com']])}\r\n`;
}

/** Descarga un texto como archivo desde el navegador. */
export function descargarTexto(nombre, texto, tipo = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([texto], { type: tipo }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Excel en Windows suele guardar en windows-1252: si el texto no es UTF-8 válido, se lee así. */
export async function leerTextoDeArchivo(file) {
  const buffer = await file.arrayBuffer();
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer).replace(/^\uFEFF/, '');
  } catch {
    return new TextDecoder('windows-1252').decode(buffer);
  }
}
