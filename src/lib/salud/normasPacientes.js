/**
 * ============================================================
 *  Normas de las páginas para pacientes, en código.
 *
 *  Una sola lista de lo que una página de salud no puede decir y de la
 *  norma que lo respalda. La usan:
 *   · src/__tests__/normas-pacientes.test.jsx (no deja pasar una página);
 *   · scripts/auditar-paginas-pacientes.mjs (revisa el sitio construido);
 *   · AvisoDeSalud.jsx y el HTML estático (el aviso visible).
 *  Qué páginas son de salud: src/lib/salud/paginasDeSalud.js.
 *  Explicado en docs/pacientes/NORMAS-DE-CONTENIDO.md.
 *
 *  Las normas se leyeron en su fuente oficial el 29-dic-2026. Esto no es
 *  un concepto jurídico: lo dudoso lo decide un abogado.
 * ============================================================
 */

const FP = 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=';
const INVIMA = 'https://normograma.invima.gov.co/normograma/compilacion/docs/';

export const NORMAS = {
  'decreto-334-2022': {
    nombre: 'Decreto 334 de 2022, artículo 11',
    exige: 'Prohíbe la información, publicidad y promoción de medicamentos de venta con fórmula en medios masivos, plataformas digitales, mensajería y redes sociales.',
    url: `${FP}219130`,
  },
  'resolucion-1896-2023': {
    nombre: 'Resolución 1896 de 2023, artículo 10',
    exige: 'La publicidad de medicamentos con fórmula solo va en publicaciones de acceso restringido para quienes pueden formularlos.',
    url: `${INVIMA}resolucion_minsaludps_1896_2023.htm`,
  },
  'decreto-3249-2006': {
    nombre: 'Decreto 3249 de 2006, artículos 24 y 25',
    exige: 'La publicidad de suplementos no puede exagerar ni decir que previenen, alivian, tratan o curan una enfermedad.',
    url: `${INVIMA}decreto_3249_2006.htm`,
  },
  'ley-1480-2011': {
    nombre: 'Ley 1480 de 2011, artículos 23, 29 y 30',
    exige: 'La información al consumidor debe ser veraz, suficiente y verificable. Prohíbe la publicidad engañosa.',
    url: `${FP}44306`,
  },
  'ley-1581-2012': {
    nombre: 'Ley 1581 de 2012, artículos 5 y 6',
    exige: 'Los datos de salud son sensibles: solo se tratan con autorización explícita.',
    url: `${FP}49981`,
  },
  'decreto-1377-2013': {
    nombre: 'Decreto 1377 de 2013, artículo 6',
    exige: 'Hay que avisar que nadie está obligado a dar datos sensibles, y ninguna actividad puede depender de que los dé.',
    url: `${FP}53646`,
  },
  'politica-editorial': {
    nombre: 'Política editorial de Edvanta',
    exige: 'Sin promesas de cura, sin dosis personales y sin contenido que reemplace la consulta.',
    url: 'https://edvanta.co/politica-editorial',
  },
};

/**
 * Lo que no se dice. `bloquea`: la página no pasa. `avisa`: alguien la mira.
 * Nombrar algo para negarlo («no hay curas milagro») sí se permite: lo
 * resuelve `estaNegado`. `siempre: true` no admite esa salida.
 */
export const REGLAS_DE_TEXTO = [
  {
    id: 'promesa-de-cura', gravedad: 'bloquea', normas: ['ley-1480-2011', 'decreto-3249-2006', 'politica-editorial'],
    porque: 'Promete curar o revertir una enfermedad.',
    patron: /\b(?:te cura|cura (?:el|la|los|las|tu|tus)\b|curar(?:te|á|ás)?\b|curan\b|sana (?:tu|el|la)\b|sanar (?:tu|el|la)\b|revertir(?:la|lo)?\b|revierte\b|cura definitiva|adi[óo]s (?:al?|a la) (?:hipotiroidismo|diabetes|dolor|gastritis))/gi,
  },
  {
    id: 'resultado-garantizado', gravedad: 'bloquea', normas: ['ley-1480-2011', 'politica-editorial'],
    porque: 'Garantiza un resultado en salud.',
    patron: /\b(?:(?:resultados?|mejor[íi]a|efecto) (?:garantizad|asegurad)\w*|garantiza(?:mos|n)?\b|100\s?% (?:efectiv|segur|natural)\w*|sin efectos secundarios|sin ning[úu]n riesgo|funciona siempre|cl[íi]nicamente (?:comprobad|probad)\w*)/gi,
  },
  {
    id: 'milagro-o-detox', gravedad: 'bloquea', normas: ['ley-1480-2011', 'decreto-3249-2006'],
    porque: 'Usa lenguaje de producto milagro.',
    patron: /\b(?:milagros?(?:[oa]s?)?|detox|desintoxica\w*|limpieza (?:renal|hep[áa]tica|del? (?:h[íi]gado|colon|ri[ñn][óo]n))|desinflama\w* tu|quema ?grasa\w*)\b/gi,
  },
  {
    id: 'resultado-corporal', gravedad: 'bloquea', normas: ['ley-1480-2011'],
    porque: 'Promete kilos, medidas o un cambio del cuerpo en un plazo.',
    patron: /\b(?:(?:baja|pierde|perder|adelgaza|elimina|reduce|bajar[áa]s|perder[áa]s)\s+(?:hasta\s+)?\d+(?:[.,]\d+)?\s?(?:kg|kilos?|libras|tallas?|cm)\b|antes y despu[ée]s\b(?= de (?:mi|su|bajar|perder)))/gi,
  },
  {
    id: 'cambio-de-tratamiento', gravedad: 'bloquea', normas: ['politica-editorial'],
    porque: 'Le dice a la persona que deje o cambie su medicamento.',
    patron: /\b(?:deja de tomar|suspende|abandona|olv[íi]date de|reemplaza|d[ée]jala?)\s+(?:tu|tus|la|el|los|las)\s+(?:medicamentos?|medicaci[óo]n|tratamiento|levotiroxina|pastillas?|insulina|metformina|anticoagulante)/gi,
  },
  {
    id: 'dosis-personal', gravedad: 'bloquea', normas: ['politica-editorial'],
    porque: 'Ordena una dosis a la persona que lee.',
    patron: /\b(?:toma|t[óo]mate|aumenta|sube|usa|apl[íi]cate|iny[ée]ctate)\s+(?:tu dosis a\s+)?\d+(?:[.,]\d+)?\s?(?:mg|mcg|µg|ug|g|ml|ui|gotas|c[áa]psulas|tabletas|pastillas|comprimidos)\b/gi,
  },
  {
    id: 'venta-con-formula', gravedad: 'bloquea', normas: ['decreto-334-2022', 'resolucion-1896-2023'],
    porque: 'Promociona o vende un medicamento de venta con fórmula.',
    patron: /\b(?:compra|pide|consigue|aprovecha|oferta de|descuento en|promoci[óo]n de)\s+(?:tu\s+|el\s+|la\s+)?(?:ozempic|wegovy|saxenda|mounjaro|semaglutida|liraglutida|tirzepatida|levotiroxina|euthyrox|eutirox|insulina|antibi[óo]ticos?)\b/gi,
  },
  {
    id: 'superlativo-sin-soporte', gravedad: 'bloquea', normas: ['ley-1480-2011'], siempre: true,
    porque: 'Se anuncia como el más grande, el mejor o el único. Necesita una prueba que se pueda mostrar.',
    patron: /(?:comunidad|grupo|programa|plataforma|m[ée]todo|gu[íi]a|curso|colecci[óo]n|equipo)\b[^.:;\n]{0,60}?\bm[áa]s (?:grande|complet[oa]|important[e]|efectiv[oa])\b|\b(?:somos|la|el) (?:n[úu]mero (?:uno|1)|mejor (?:comunidad|programa|gu[íi]a|m[ée]todo|curso))\b/gi,
  },
  {
    id: 'cifra-de-pacientes', gravedad: 'bloquea', normas: ['ley-1480-2011'], siempre: true,
    porque: 'Da un número de pacientes propios. Necesita una prueba que se pueda mostrar.',
    patron: /(?:\b(?:m[áa]s de|\+)\s?\d[\d.,]*(?:\s?mil)?\s+(?:pacientes|personas)\s+(?:con (?:FST|Edvanta)|conf[íi]an|cuidan|ya )|\b(?:miles|cientos) de pacientes\b)/gi,
  },
  {
    id: 'presion-de-compra', gravedad: 'avisa', normas: ['ley-1480-2011'],
    porque: 'Usa miedo o prisa para vender algo de salud.',
    patron: /\b(?:antes de que sea (?:demasiado )?tarde|[úu]ltim[oa] (?:oportunidad|cupo)|no esperes a (?:enfermarte|empeorar)|solo por hoy)\b/gi,
  },
];

/**
 * Frases que hoy incumplen y que decide Karla: son de su negocio (cifras
 * que ella puede probar) o nombres de productos que ya se venden. Están a
 * la vista para que no se olviden. La prueba falla si una frase nueva cae
 * en la regla y también si una de estas ya no aparece: ahí se borra.
 */
export const PENDIENTES_DE_KARLA = [
  { regla: 'superlativo-sin-soporte', frase: 'comunidad de pacientes tiroideos más grande', donde: '/feliz-sin-tiroides', falta: 'La prueba (medición o fuente) o una frase que se pueda sostener.' },
  { regla: 'cifra-de-pacientes', frase: 'Más de 10.000 pacientes', donde: '/feliz-sin-tiroides', falta: 'De dónde sale la cifra y con qué fecha.' },
  { regla: 'cifra-de-pacientes', frase: 'Miles de pacientes', donde: '/feliz-sin-tiroides', falta: 'De dónde sale la cifra y con qué fecha.' },
  { regla: 'superlativo-sin-soporte', frase: 'programa más completo', donde: '/guia/coleccion-bienestar-tiroideo', falta: 'Decir qué trae la colección en vez de compararla.' },
  { regla: 'milagro-o-detox', frase: 'Desinflama tu estómago en 21 días', donde: '/guia/desinflama-tu-estomago-21-dias', falta: 'Un nombre que no prometa un resultado, en Hotmart y aquí.' },
  { regla: 'promesa-de-cura', frase: 'Sana tu metabolismo', donde: '/guia/sana-tu-metabolismo', falta: 'Un nombre que no prometa curar, en Hotmart y aquí.' },
  { regla: 'promesa-de-cura', frase: 'Sana tu Tiroides', donde: 'Colección de guías de /guias y /contigo/tiroides', falta: 'Un nombre que no prometa curar.' },
  { regla: 'promesa-de-cura', frase: 'cómo revertirla', donde: 'Título del artículo de resistencia a la insulina', falta: 'Aprobar «cómo mejorarla» en el título.' },
];

const NIEGA = /\b(?:no|sin|ni|nunca|jam[áa]s|nadie|ning[úu]n[ao]?|evit\w+|desconf[íi]\w*|cuidado con|falsa?s?|mitos?|enga[ñn]\w+|fraud\w+|prohib\w+|lejos de|en vez de|en lugar de|tampoco|aunque)\b/i;

/** ¿La frase nombra esto para negarlo, o entre comillas como ejemplo? */
export function estaNegado(texto, desde, hasta) {
  const antes = texto.slice(Math.max(0, desde - 140), desde);
  const oracion = antes.split(/[.!?¿¡\n]/).pop();
  if (NIEGA.test(oracion)) return true;
  // «productos milagro que no te convencen», «detox que no funciona».
  if (/^\s*(?:\S+\s){0,2}?que no\b/i.test(texto.slice(hasta, hasta + 40))) return true;
  // Pregunta: «¿Sirve para curar…?» la responde el texto, no la afirma.
  const pregunta = antes.lastIndexOf('¿');
  if (pregunta > Math.max(antes.lastIndexOf('?'), antes.lastIndexOf('\n'))) return true;
  return false;
}

/** Lo que una página para pacientes dice y no debe decir. */
export function revisarTexto(texto, { pendientes = PENDIENTES_DE_KARLA } = {}) {
  const t = String(texto ?? '').replace(/[ \t\u00a0]+/g, ' ');
  const hallazgos = [];
  for (const regla of REGLAS_DE_TEXTO) {
    for (const m of t.matchAll(regla.patron)) {
      const fin = m.index + m[0].length;
      if (!regla.siempre && estaNegado(t, m.index, fin)) continue;
      const contexto = t.slice(Math.max(0, m.index - 50), fin + 50).replace(/\s+/g, ' ').trim();
      const pendiente = pendientes.find((p) => p.regla === regla.id && contexto.toLowerCase().includes(p.frase.toLowerCase()));
      hallazgos.push({
        regla: regla.id,
        gravedad: pendiente ? 'pendiente' : regla.gravedad,
        frase: m[0],
        contexto,
        porque: regla.porque,
        pendiente: pendiente?.frase || null,
      });
    }
  }
  return hallazgos;
}

/* ── El aviso visible ────────────────────────────────────────── */

/** Líneas de ayuda, comprobadas en su fuente oficial. */
export const LINEAS_DE_AYUDA = {
  emergencias: { numero: '123', fuente: 'https://crcom.gov.co/sites/default/files/normatividad/2024517221.pdf' },
  saludMental: { numero: '106', fuente: 'https://minsalud.gov.co/salud/publica/salud-mental/Paginas/linea-106.aspx' },
};

export const AVISO = {
  titulo: 'Antes de usar esta información',
  educativo: 'Es educación, no una consulta: no diagnostica ni reemplaza a tu equipo de salud. No empieces, cambies ni suspendas un medicamento sin hablar con quien te lo formuló.',
  tituloUrgencia: 'Si es una urgencia',
  urgencia: 'En Colombia, llama a la línea 123 o ve al servicio de urgencias más cercano. Si piensas en hacerte daño, llama a la línea 106: es gratis, confidencial y atiende a toda hora.',
  responsable: 'Dirección editorial: Karla Hernández, química farmacéutica.',
  enlaces: [['Conoce a la autora', '/autores/karla-hernandez'], ['Cómo revisamos', '/politica-de-revision-clinica'], ['Descargo médico', '/descargo-medico'], ['Tus datos', '/privacidad']],
};

/** Una línea para las páginas que ya traen su propio descargo. */
export const URGENCIA_CORTA = 'En una urgencia, llama a la línea 123 (Colombia) o ve al servicio de urgencias más cercano.';

/** Guías para pacientes de Edvanta Brasil. SAMU 192: gov.br/saude, consultado el 29-dic-2026. */
export const AVISO_BRASIL = 'Conteúdo educativo: não diagnostica nem substitui a consulta. Não comece, mude ou pare um medicamento sem falar com quem o prescreveu. Em uma emergência, ligue para o SAMU 192.';

/* ── Lo que una página debe traer ────────────────────────────── */

export const ELEMENTOS = {
  educativo: { nombre: 'Dice que es educativo y no reemplaza la consulta', esta: (t) => /no (?:diagnostica|reemplaza|sustituye)|ni reemplaza|n[ãa]o diagnostica/i.test(t) },
  urgencia: { nombre: 'Dice qué hacer en una urgencia', esta: (t) => /l[íi]nea 123|SAMU 192/i.test(t) },
  responsable: { nombre: 'Dice quién responde por el contenido', esta: (t) => /Karla Hern[áa]ndez/i.test(t) },
  descargo: { nombre: 'Enlaza el descargo médico', esta: (t, enlaces) => enlaces.some((e) => /\/(descargo-medico|br\/)/.test(e)) },
};

/** Una línea para el HTML de artículos y enfermedades, que ya traen su texto. */
export const htmlDeDescargo = () => `<p><strong>Descargo:</strong> esta información es educativa y no sustituye la consulta, el diagnóstico ni el tratamiento de un profesional de salud. No inicies, cambies ni suspendas un medicamento sin indicación. ${URGENCIA_CORTA} <a href="/descargo-medico">Ver descargo médico</a></p>`;

const escapar = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** El mismo aviso de AvisoDeSalud.jsx, para el HTML que lee Google. */
export const htmlDeAviso = () => `<section><h2>${escapar(AVISO.titulo)}</h2><p>${escapar(AVISO.educativo)}</p><p><strong>${escapar(AVISO.tituloUrgencia)}.</strong> ${escapar(AVISO.urgencia)}</p><p>${escapar(AVISO.responsable)} ${AVISO.enlaces.map(([t, u]) => `<a href="${u}">${escapar(t)}</a>`).join(' · ')}</p></section>`;
