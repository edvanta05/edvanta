/**
 * La descripción (HTML) de la ficha de un curso de producto. La usan la
 * siembra (scripts/generar-cursos-de-producto.mjs, migración 277) y sus
 * correcciones (scripts/generar-migracion-producto.mjs, migración 342).
 */
export const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const otroCurso = (c) => (c.publico === 'profesionales' ? c.producto.pacientes.title : c.producto.visitadores.title);

/** Como quedó en la siembra: la 342 la busca igual para reemplazarla. */
export const descripcion = (c, minutos) => {
  const temario = c.unidades.map((u) => `<li><strong>${esc(u.titulo)}</strong>: ${u.clases.map((x) => esc(x.titulo.replace(/^Introducción al curso: /, ''))).join('; ')}.</li>`).join('');
  const horas = minutos / 60;
  const duracion = Number.isInteger(horas) ? `${horas} horas` : `${String(horas).replace('.', ',')} horas`;
  if (c.publico === 'profesionales') {
    return `<p>${esc(c.short)}</p>`
      + `<h2>Objetivo</h2><p>${esc(c.objective)}</p>`
      + `<h2>Para quién es</h2><p>${esc(c.audience)}</p>`
      + `<h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (${duracion}). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p>`
      + `<h2>Temario</h2><ul>${temario}</ul>`
      + `<h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p>`
      + `<h2>Curso hermano para pacientes</h2><p>${esc(otroCurso(c))}: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>`;
  }
  return `<p>${esc(c.short)}</p>`
    + `<h2>Qué vas a lograr</h2><p>${esc(c.objective)}</p>`
    + `<h2>Para quién es</h2><p>${esc(c.audience)}</p>`
    + `<h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (${duracion}), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p>`
    + `<h2>Temario</h2><ul>${temario}</ul>`
    + '<h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>';
};

/**
 * La ficha de hoy para visitadores. Las clases cortas se organizan distinto
 * de como prometía la siembra, y el curso hermano para pacientes está en
 * pausa: no se anuncia hasta que exista.
 */
export const descripcionVigente = (c, minutos, corta) => {
  const siembra = descripcion(c, minutos);
  const sinHermano = siembra.slice(0, siembra.indexOf('<h2>Curso hermano para pacientes</h2>'));
  if (!corta) return sinHermano;
  const [i, j] = [sinHermano.indexOf('<h2>Cómo está organizado</h2>'), sinHermano.indexOf('<h2>Temario</h2>')];
  return sinHermano.slice(0, i)
    + `<h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases cortas, de unos ${minutos / 12} minutos cada una (${minutos / 60} horas en total). Cada clase abre con una visita en diálogo, da cinco datos con su fuente, los explica en una lectura citada en norma Vancouver, corrige errores frecuentes y cierra con una práctica, tarjetas de repaso y un minicaso para comentar con los compañeros. La última clase es un plan de visita completo.</p>`
    + sinHermano.slice(j);
};
