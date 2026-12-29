/**
 * ============================================================
 *  analitica.js — Analítica propia del sitio y segmentos
 *
 *  Qué hace la gente en edvanta.co y en el aula, medido por la
 *  plataforma: visitas, páginas, clics y eventos. Con eso:
 *    · tráfico: canales, fuentes, campañas, páginas, países, equipos;
 *    · comportamiento: qué eventos ocurren, dónde y quién los hace;
 *    · embudo: de la visita a la compra, y por canal de llegada;
 *    · personas y segmentos: cada contacto del CRM con su navegación,
 *      reglas que se guardan, se cuentan, se exportan y se etiquetan.
 *
 *  Documento: docs/ANALITICA.md. Tablas: migración 316_aula_analitica.sql.
 *  Lo envía src/lib/analitica.js (POST /api/aula/analitica/eventos).
 *
 *  PRIVACIDAD (Ley 1581 de 2012; mismas reglas del CRM)
 *    · Sin permiso de analítica la visita es anónima: identificador de
 *      pestaña, sin visitante, sin cuenta y sin correo.
 *    · Con permiso, el visitante se une a su correo (formulario o cuenta).
 *    · Áreas de salud (pacientes, medicamentos): si la visita se puede
 *      unir a una persona, se guarda el área y no la página ni sus datos.
 *      El detalle por página queda solo en el conteo diario anónimo.
 *    · No se guarda la IP. Las visitas de administración no cuentan.
 *    · Lo que parece un correo o un teléfono no entra en los datos.
 * ============================================================
 */
import { audit } from './audit.js';
import { badRequest, bogotaDayStart, bogotaYmd, notFound } from './http.js';

// ── Áreas del sitio ─────────────────────────────────────────

/**
 * Cada página cae en un área. `sensible`: contenido de salud de pacientes;
 * con una persona identificable solo se guarda el área (ver arriba).
 * Un prefijo que termina en «-» se compara como texto (/curso-de-…);
 * los demás, por tramo de la dirección.
 */
export const AREAS = Object.freeze({
  inicio: { nombre: 'Inicio', prefijos: [] },
  aula: { nombre: 'Aula: estudio', prefijos: ['/aula', '/campus', '/academia/mis-cursos', '/academia/perfil', '/app'] },
  cursos: { nombre: 'Cursos y fichas', prefijos: ['/cursos', '/curso', '/curso-de-', '/diplomado-', '/academia', '/certificaciones', '/cursos-gratis'] },
  tienda: { nombre: 'Tienda, guías y ebooks', prefijos: ['/ebooks', '/guia', '/guias', '/carrito', '/ofertas'] },
  contenidos: {
    nombre: 'Artículos y recursos',
    prefijos: ['/articulos', '/noticias', '/tutoriales', '/herramientas', '/recursos', '/recursos-para-estudiantes-de-quimica-farmaceutica',
      '/examenes', '/casos-clinicos', '/buscar', '/autores', '/fuentes', '/metodologia', '/politica-editorial', '/equipo-editorial',
      '/politica-de-revision-clinica', '/prensa'],
  },
  carrera: {
    nombre: 'Carrera y empleo',
    prefijos: ['/escuelas', '/rutas', '/carreras', '/competencias', '/empleo', '/hoja-de-vida', '/oportunidades', '/practicas-profesionales-farmaceuticas',
      '/orientacion-vocacional', '/linkedin-farmaceutico', '/emprendimiento-farmaceutico', '/vitrina-de-talento-farmaceutico', '/proyectos',
      '/red', '/profesional', '/conecta', '/cuenta'],
  },
  comunidad: { nombre: 'Comunidad y webinars', prefijos: ['/comunidad', '/webinars', '/publicaciones', '/concurso-de-articulos-cientificos', '/unete', '/encuesta'] },
  instituciones: { nombre: 'Empresas e instituciones', prefijos: ['/empresas', '/instituciones', '/alianzas', '/operacion'] },
  atenfarma: { nombre: 'AtenFarmaClinic y Vida 360 Pro', prefijos: ['/atenfarmaclinic', '/vida-360-pro'] },
  pacientes: {
    nombre: 'Pacientes y salud',
    sensible: true,
    prefijos: ['/contigo', '/mi-cuidado', '/feliz-sin-tiroides', '/fst-app', '/nutrifst', '/recurso', '/recetas', '/comunidades',
      '/vida-360', '/mi-espacio', '/salud', '/enfermedades', '/academia/retos'],
  },
  medicamentos: { nombre: 'Medicamentos y vademécum', sensible: true, prefijos: ['/medicamentos', '/vademecum'] },
  brasil: { nombre: 'Edvanta Brasil', prefijos: ['/br'] },
  institucional: {
    nombre: 'Sobre Edvanta y legales',
    prefijos: ['/sobre-edvanta', '/contacto', '/privacidad', '/tratamiento-de-datos', '/terminos', '/reembolsos', '/descargo-medico',
      '/afiliados', '/programa-de-afiliados', '/certificados', '/diagnostico'],
  },
  otras: { nombre: 'Otras páginas', prefijos: [] },
});

// Nunca se miden: administración y docencia.
const EXCLUIDAS = ['/admin', '/admin-paneles', '/aula/admin', '/campus/admin', '/aula/docente'];

const PREFIJOS = Object.entries(AREAS)
  .flatMap(([clave, a]) => a.prefijos.map((p) => [p, clave]))
  .sort((a, b) => b[0].length - a[0].length);

const coincide = (ruta, prefijo) => (prefijo.endsWith('-')
  ? ruta.startsWith(prefijo)
  : ruta === prefijo || ruta.startsWith(`${prefijo}/`));

export function areaDeRuta(ruta) {
  const r = String(ruta || '/');
  if (r === '/') return 'inicio';
  for (const [prefijo, clave] of PREFIJOS) if (coincide(r, prefijo)) return clave;
  // Clase o inscripción de un curso público: /<curso>/clase/<clase>, /<curso>/inscripcion.
  if (/^\/[^/]+\/(clase|inscripcion)(\/|$)/.test(r)) return 'cursos';
  return 'otras';
}

export const esSensible = (area) => Boolean(AREAS[area]?.sensible);
export const esExcluida = (ruta) => EXCLUIDAS.some((p) => coincide(String(ruta || ''), p));

/**
 * La dirección sin consulta, sin correos y sin identificadores: números,
 * UUID y códigos se vuelven «:id» para que no se cuente cada uno aparte.
 */
export function rutaLimpia(valor) {
  let r = String(valor || '').trim();
  if (!r) return null;
  try {
    if (/^https?:\/\//i.test(r)) r = new URL(r).pathname;
  } catch { return null; }
  r = r.split(/[?#]/)[0];
  try { r = decodeURI(r); } catch { /* se queda como vino */ }
  if (!r.startsWith('/')) r = `/${r}`;
  const tramos = r.split('/').filter(Boolean).map((t) => {
    if (/@/.test(t)) return ':correo';
    if (/^\d+$/.test(t)) return ':id';
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)) return ':id';
    // Códigos y fichas: mayúsculas y dígitos (EDV-2026-AB12), o tokens largos sin palabras.
    if (/^[A-Z0-9][A-Z0-9-]{5,}$/.test(t) && /\d/.test(t) && /[A-Z]/.test(t)) return ':codigo';
    if (t.length >= 24 && /^[A-Za-z0-9_-]+$/.test(t) && /\d/.test(t) && !/^[a-z0-9]+(-[a-z0-9]+){2,}$/.test(t)) return ':token';
    return t;
  });
  const limpia = `/${tramos.join('/')}`.slice(0, 300);
  return limpia.length > 1 ? limpia.replace(/\/+$/, '') : '/';
}

// ── Canal, dispositivo y país ───────────────────────────────

export const CANALES = Object.freeze({
  organico: 'Buscadores (orgánico)',
  ia: 'Asistentes de IA',
  directo: 'Directo',
  social: 'Redes sociales',
  email: 'Correo',
  pagado: 'Publicidad pagada',
  afiliado: 'Afiliados',
  referido: 'Otros sitios',
  campana: 'Otras campañas',
});

const IA = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|bard\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|phind\.com|poe\.com|deepseek\.com|meta\.ai|grok\.com|mistral\.ai)$|^(chatgpt|perplexity|gemini|copilot|claude|openai|deepseek|grok)/i;
const BUSCADOR = /(^|\.)(google|bing|yahoo|duckduckgo|ecosia|yandex|baidu|brave|startpage|qwant|ask|aol|naver|seznam)\.[a-z.]+$/i;
const SOCIAL = /(^|\.)(facebook\.com|fb\.com|fb\.me|m\.facebook\.com|l\.facebook\.com|instagram\.com|l\.instagram\.com|linkedin\.com|lnkd\.in|t\.co|twitter\.com|x\.com|tiktok\.com|youtube\.com|youtu\.be|pinterest\.[a-z.]+|whatsapp\.com|wa\.me|web\.whatsapp\.com|telegram\.org|t\.me|reddit\.com|threads\.net)$|^(facebook|fb|instagram|ig|linkedin|twitter|x|tiktok|youtube|pinterest|whatsapp|telegram|reddit|threads)$/i;
const CORREO_FUENTE = /(^|\.)(mail\.google\.com|outlook\.live\.com|outlook\.office\.com|mail\.yahoo\.com)$|^(brevo|sendinblue|mailchimp|newsletter|correo|email)$/i;
const MEDIO_PAGADO = /^(cpc|ppc|paid|pagado|ads?|display|paid[_-]?social|paidsocial|cpm|retargeting|remarketing)$/i;
const MEDIO_CORREO = /^(email|e-mail|correo|newsletter|mail)$/i;
const MEDIO_SOCIAL = /^(social|social[_-]?organic|redes|organic[_-]?social|rrss)$/i;

/** Host sin «www.» de una dirección, o null. */
export function hostDe(url) {
  try {
    return new URL(String(url)).hostname.toLowerCase().replace(/^www\./, '') || null;
  } catch { return null; }
}

const PROPIOS = /(^|\.)edvanta\.co$/;

/** El canal de una visita, por sus parámetros y por la página de la que venía. */
export function canalDe({ referente = null, utm_source: fuente = '', utm_medium: medio = '', pagado = false, afiliado = false } = {}) {
  const src = String(fuente || '').toLowerCase().trim();
  const med = String(medio || '').toLowerCase().trim();
  const host = referente ? hostDe(referente) : null;
  if (pagado || MEDIO_PAGADO.test(med)) return 'pagado';
  if (afiliado || med === 'afiliado' || med === 'affiliate') return 'afiliado';
  if (MEDIO_CORREO.test(med) || CORREO_FUENTE.test(src)) return 'email';
  if (IA.test(src) || (host && IA.test(host))) return 'ia';
  if (MEDIO_SOCIAL.test(med) || SOCIAL.test(src) || (host && SOCIAL.test(host))) return 'social';
  if (src && /^(google|bing|yahoo|duckduckgo)$/.test(src) && med === 'organic') return 'organico';
  if (src) return 'campana';
  if (host && host !== 'localhost' && !PROPIOS.test(host)) {
    if (BUSCADOR.test(host)) return 'organico';
    if (CORREO_FUENTE.test(host)) return 'email';
    return 'referido';
  }
  return 'directo';
}

const BOT = /bot\b|bot\/|crawl|spider|slurp|facebookexternalhit|facebookcatalog|embedly|preview|headless|lighthouse|pagespeed|prerender|phantomjs|puppeteer|playwright|selenium|python-requests|python-urllib|aiohttp|curl\/|wget|axios\/|node-fetch|undici|go-http|java\/|okhttp|httpclient|scrapy|semrush|ahrefs|mj12|dotbot|petalbot|bytespider|gptbot|chatgpt-user|oai-searchbot|perplexity|claude|anthropic|ccbot|applebot|amazonbot|yandex|baiduspider|duckduck|bingpreview|google-inspectiontool|googleother|apis-google|mediapartners|adsbot|feedfetcher|uptime|monitor|statuscake|pingdom|^whatsapp|telegrambot|discordbot|slackbot|skypeuripreview|vkshare|quora link|redditbot|linkedinbot|pinterestbot|twitterbot/i;

export const esBot = (ua) => !ua || String(ua).length < 20 || BOT.test(String(ua));

export function dispositivoDe(ua) {
  const u = String(ua || '');
  if (/ipad|tablet|kindle|silk|playbook|(android(?!.*mobile))/i.test(u)) return 'tableta';
  if (/mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(u)) return 'celular';
  return 'computador';
}

export function sistemaDe(ua) {
  const u = String(ua || '');
  if (/iphone|ipad|ipod/i.test(u)) return 'iOS';
  if (/android/i.test(u)) return 'Android';
  if (/cros/i.test(u)) return 'ChromeOS';
  if (/windows/i.test(u)) return 'Windows';
  if (/mac os x|macintosh/i.test(u)) return 'macOS';
  if (/linux/i.test(u)) return 'Linux';
  return 'Otro';
}

export function navegadorDe(ua) {
  const u = String(ua || '');
  if (/FBAN|FBAV|FB_IAB/i.test(u)) return 'Facebook';
  if (/Instagram/i.test(u)) return 'Instagram';
  if (/LinkedInApp/i.test(u)) return 'LinkedIn';
  if (/Edg\//.test(u)) return 'Edge';
  if (/OPR\/|Opera/.test(u)) return 'Opera';
  if (/SamsungBrowser/.test(u)) return 'Samsung';
  if (/Firefox\/|FxiOS/.test(u)) return 'Firefox';
  if (/Chrome\/|CriOS/.test(u)) return 'Chrome';
  if (/Safari\//.test(u)) return 'Safari';
  return 'Otro';
}

// Zona horaria del navegador → país (sin IP). Lo más común entre quienes nos visitan.
const ZONAS = {
  'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Guayaquil': 'EC', 'Pacific/Galapagos': 'EC', 'America/Caracas': 'VE',
  'America/Santiago': 'CL', 'America/Punta_Arenas': 'CL', 'America/La_Paz': 'BO', 'America/Asuncion': 'PY', 'America/Montevideo': 'UY',
  'America/Buenos_Aires': 'AR', 'America/Panama': 'PA', 'America/Costa_Rica': 'CR', 'America/Guatemala': 'GT', 'America/El_Salvador': 'SV',
  'America/Tegucigalpa': 'HN', 'America/Managua': 'NI', 'America/Santo_Domingo': 'DO', 'America/Havana': 'CU', 'America/Puerto_Rico': 'PR',
  'Europe/Madrid': 'ES', 'Atlantic/Canary': 'ES', 'Africa/Ceuta': 'ES', 'Europe/Lisbon': 'PT', 'Europe/London': 'GB', 'Europe/Paris': 'FR',
  'Europe/Berlin': 'DE', 'Europe/Rome': 'IT', 'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Montreal': 'CA',
};
const PREFIJO_ZONA = [
  ['America/Argentina/', 'AR'], ['America/Mexico_City', 'MX'], ['America/Monterrey', 'MX'], ['America/Merida', 'MX'], ['America/Cancun', 'MX'],
  ['America/Chihuahua', 'MX'], ['America/Tijuana', 'MX'], ['America/Hermosillo', 'MX'], ['America/Mazatlan', 'MX'], ['America/Matamoros', 'MX'],
  ['America/Bahia_Banderas', 'MX'], ['America/Ciudad_Juarez', 'MX'], ['America/Sao_Paulo', 'BR'], ['America/Fortaleza', 'BR'], ['America/Recife', 'BR'],
  ['America/Bahia', 'BR'], ['America/Manaus', 'BR'], ['America/Belem', 'BR'], ['America/Cuiaba', 'BR'], ['America/Campo_Grande', 'BR'],
  ['America/Maceio', 'BR'], ['America/Porto_Velho', 'BR'], ['America/Rio_Branco', 'BR'], ['America/New_York', 'US'], ['America/Chicago', 'US'],
  ['America/Denver', 'US'], ['America/Los_Angeles', 'US'], ['America/Phoenix', 'US'], ['America/Detroit', 'US'], ['America/Indiana/', 'US'],
  ['America/Kentucky/', 'US'], ['America/Anchorage', 'US'], ['Pacific/Honolulu', 'US'],
];

export function paisDe({ headers = {}, zona = '', idioma = '' } = {}) {
  const cabecera = String(headers['cf-ipcountry'] || headers['cloudfront-viewer-country'] || '').trim().toUpperCase();
  if (/^[A-Z]{2}$/.test(cabecera) && cabecera !== 'XX' && cabecera !== 'T1') return cabecera;
  const z = String(zona || '').trim();
  if (ZONAS[z]) return ZONAS[z];
  const porPrefijo = PREFIJO_ZONA.find(([p]) => z.startsWith(p));
  if (porPrefijo) return porPrefijo[1];
  const region = String(idioma || '').match(/^[a-z]{2,3}[-_]([A-Za-z]{2})$/);
  return region ? region[1].toUpperCase() : null;
}

// ── Limpieza de lo que llega ────────────────────────────────

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const esUuid = (v) => typeof v === 'string' && UUID.test(v);
const TIPO = /^[a-z0-9_.:-]{1,60}$/;
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PARECE_CORREO = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const PARECE_TELEFONO = /^\+?[\d\s().-]{7,}$/;
const CLAVE_PERSONAL = /^(correo|email|e_?mail|mail|telefono|tel|phone|whatsapp|celular|movil|nombre|name|first_?name|last_?name|apellido|documento|cedula|dni|password|clave|contrasena|token|direccion|address|ip)$/i;
const CLAVE_RUTA = /^(ruta|destino|href|url|pagina|page|path|to|from|origen_ruta)$/i;

const texto = (v, max = 120) => {
  const t = String(v ?? '').replace(/\s+/g, ' ').trim();
  return t ? t.slice(0, max) : null;
};

/**
 * Los datos de un evento: solo valores simples, sin nada que parezca un
 * correo o un teléfono, sin claves personales. Las direcciones se limpian
 * como las de las páginas y, si son de un área de salud, no se guardan
 * cuando la persona es identificable.
 */
export function datosLimpios(datos, { identificable = false } = {}) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return {};
  const fuera = {};
  let n = 0;
  for (const [k, v] of Object.entries(datos)) {
    if (n >= 12) break;
    if (!/^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(k) || CLAVE_PERSONAL.test(k) || k === 'event' || k === 'page_path') continue;
    if (typeof v === 'number') { if (Number.isFinite(v)) { fuera[k] = Math.round(v * 100) / 100; n += 1; } continue; }
    if (typeof v === 'boolean') { fuera[k] = v; n += 1; continue; }
    if (typeof v !== 'string') continue;
    let t = texto(v);
    if (!t || PARECE_CORREO.test(t) || (PARECE_TELEFONO.test(t) && t.replace(/\D/g, '').length >= 7)) continue;
    if (CLAVE_RUTA.test(k) || t.startsWith('/')) {
      if (t.startsWith('/')) {
        const r = rutaLimpia(t);
        if (!r || (identificable && esSensible(areaDeRuta(r)))) continue;
        t = r;
      } else if (/^https?:\/\//i.test(t)) {
        const h = hostDe(t);
        if (!h) continue;
        t = PROPIOS.test(h) ? rutaLimpia(t) : h;
        if (!t || (identificable && t.startsWith('/') && esSensible(areaDeRuta(t)))) continue;
      }
    }
    fuera[k] = t;
    n += 1;
  }
  return fuera;
}

/**
 * Acciones que dicen «quiero algo»: formularios, pagos, WhatsApp,
 * inscripciones. Suben el puntaje de la persona.
 */
const ACCION_CLAVE = /(lead|solicitud|checkout|whatsapp|compra|comprar|carrito|pago|inscrip|contact|encuesta_enviada|cupon|registro|signup|account_created|cuenta_creada|affiliate_click|hotmart|descarga|download)/;
export const esAccionClave = (tipo) => tipo !== 'pagina' && tipo !== 'lectura' && ACCION_CLAVE.test(tipo);

// ── Recepción de un lote ────────────────────────────────────

const MAX_EVENTOS = 60;
const VENTANA_MS = 30 * 60 * 1000;

/**
 * Normaliza el cuerpo del rastreador. Devuelve null si no se puede usar.
 * Forma: { s: sesión, v: visitante|null, p: permiso, o: origen, c: contexto,
 *          id: { correo }, e: [{ t, r, ti, ts, s, d }] }
 */
export function loteValido(cuerpo) {
  if (!cuerpo || typeof cuerpo !== 'object') return null;
  if (!esUuid(cuerpo.s)) return null;
  const permiso = cuerpo.p === true && esUuid(cuerpo.v);
  const eventos = (Array.isArray(cuerpo.e) ? cuerpo.e : []).slice(0, MAX_EVENTOS)
    .filter((e) => e && typeof e === 'object' && typeof e.t === 'string' && TIPO.test(e.t));
  if (!eventos.length) return null;
  const o = cuerpo.o && typeof cuerpo.o === 'object' ? cuerpo.o : {};
  const c = cuerpo.c && typeof cuerpo.c === 'object' ? cuerpo.c : {};
  const correo = permiso && typeof cuerpo.id?.correo === 'string' ? cuerpo.id.correo.trim().toLowerCase().slice(0, 254) : '';
  return {
    sesion: cuerpo.s.toLowerCase(),
    visitante: permiso ? cuerpo.v.toLowerCase() : null,
    permiso,
    origen: {
      referente: texto(o.ref, 500),
      utm_source: texto(o.utm_source, 120),
      utm_medium: texto(o.utm_medium, 120),
      utm_campaign: texto(o.utm_campaign, 160),
      utm_content: texto(o.utm_content, 160),
      utm_term: texto(o.utm_term, 160),
      pagado: o.pagado === true,
      afiliado: o.afiliado === true,
    },
    contexto: { zona: texto(c.zona, 60), idioma: texto(c.idioma, 20) },
    correo: CORREO.test(correo) ? correo : null,
    eventos,
  };
}

/**
 * Guarda un lote del rastreador. `usuario`: la cuenta del aula de la
 * sesión (o null). Devuelve { guardados } o { omitido: motivo }.
 */
export async function registrarLote(db, cuerpo, { usuario = null, agente = '', headers = {}, now = new Date() } = {}) {
  if (esBot(agente)) return { omitido: 'bot' };
  if (usuario?.role === 'admin') return { omitido: 'administracion' };
  const lote = loteValido(cuerpo);
  if (!lote) return { omitido: 'invalido' };

  const identificable = lote.permiso;
  // Hora del servidor; el orden del lote se conserva con las marcas del navegador.
  const marcas = lote.eventos.map((e) => (Number.isFinite(e.ts) ? Number(e.ts) : null));
  const ultima = Math.max(...marcas.filter((m) => m !== null), 0);
  const instante = (i) => {
    const m = marcas[i];
    if (m === null || !ultima) return new Date(now.getTime() - (lote.eventos.length - 1 - i));
    return new Date(now.getTime() - Math.min(VENTANA_MS, Math.max(0, ultima - m)));
  };

  const filas = [];
  const lecturas = [];
  for (const [i, e] of lote.eventos.entries()) {
    const ruta = rutaLimpia(e.r) || '/';
    if (esExcluida(ruta)) continue;
    const area = areaDeRuta(ruta);
    const oculta = identificable && esSensible(area);
    const segundos = Number.isFinite(e.s) ? Math.max(0, Math.min(3600, Math.round(e.s))) : null;
    if (e.t === 'lectura') {
      lecturas.push({ ruta, segundos: segundos || 0, scroll: Number.isFinite(e.d?.scroll) ? Math.max(0, Math.min(100, Math.round(e.d.scroll))) : null, oculta });
      continue;
    }
    filas.push({
      tipo: e.t,
      ruta,
      rutaGuardada: oculta ? null : ruta,
      area,
      titulo: e.t === 'pagina' && !oculta ? texto(e.ti, 200) : null,
      datos: oculta ? {} : datosLimpios(e.d, { identificable }),
      creado: instante(i),
    });
  }
  if (!filas.length && !lecturas.length) return { omitido: 'sin_eventos' };

  const paginas = filas.filter((f) => f.tipo === 'pagina');
  const acciones = filas.filter((f) => esAccionClave(f.tipo)).length;
  const segundosLote = lecturas.reduce((t, l) => t + l.segundos, 0);
  const canal = canalDe(lote.origen);
  const fuente = lote.origen.utm_source?.toLowerCase() || hostDe(lote.origen.referente) || null;
  const pais = paisDe({ headers, ...lote.contexto });
  const dispositivo = dispositivoDe(agente);
  const primera = paginas[0] || filas[0] || null;
  const ultimaPagina = paginas[paginas.length - 1] || null;
  const userId = identificable && usuario ? usuario.id : null;
  const correo = identificable ? (usuario?.email || lote.correo) : null;
  const correoOrigen = correo ? (usuario?.email ? 'cuenta' : 'formulario') : null;
  const fin = filas.length ? filas[filas.length - 1].creado : now;

  return db.tx(async (t) => {
    const { rows: [existe] } = await t.query('SELECT 1 FROM analitica_sesiones WHERE id = $1', [lote.sesion]);
    const nueva = !existe;

    if (identificable) {
      await t.query(
        `INSERT INTO analitica_visitantes
           (id, creado_el, visto_el, correo, correo_origen, user_id, primer_canal, primera_fuente, primer_medio, primera_campana,
            primera_entrada, pais, dispositivo, sesiones, paginas, eventos, acciones_clave, segundos)
         VALUES ($1, $2, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
         ON CONFLICT (id) DO UPDATE SET
           visto_el = GREATEST(analitica_visitantes.visto_el, EXCLUDED.visto_el),
           correo = CASE WHEN EXCLUDED.correo_origen = 'cuenta' THEN EXCLUDED.correo
                         WHEN analitica_visitantes.correo_origen = 'cuenta' THEN analitica_visitantes.correo
                         ELSE COALESCE(EXCLUDED.correo, analitica_visitantes.correo) END,
           correo_origen = CASE WHEN EXCLUDED.correo_origen = 'cuenta' OR analitica_visitantes.correo_origen = 'cuenta' THEN 'cuenta'
                                ELSE COALESCE(EXCLUDED.correo_origen, analitica_visitantes.correo_origen) END,
           user_id = COALESCE(EXCLUDED.user_id, analitica_visitantes.user_id),
           pais = COALESCE(EXCLUDED.pais, analitica_visitantes.pais),
           dispositivo = EXCLUDED.dispositivo,
           sesiones = analitica_visitantes.sesiones + EXCLUDED.sesiones,
           paginas = analitica_visitantes.paginas + EXCLUDED.paginas,
           eventos = analitica_visitantes.eventos + EXCLUDED.eventos,
           acciones_clave = analitica_visitantes.acciones_clave + EXCLUDED.acciones_clave,
           segundos = analitica_visitantes.segundos + EXCLUDED.segundos`,
        [
          lote.visitante, fin, correo, correoOrigen, userId, canal, fuente, lote.origen.utm_medium, lote.origen.utm_campaign,
          primera && !esSensible(primera.area) ? primera.ruta : null, pais, dispositivo,
          nueva ? 1 : 0, paginas.length, filas.length - paginas.length, acciones, segundosLote,
        ],
      );
    }

    const referente = hostDe(lote.origen.referente);
    await t.query(
      `INSERT INTO analitica_sesiones
         (id, visitante_id, user_id, inicio_el, fin_el, entrada, salida, area_entrada, paginas, eventos, segundos,
          canal, fuente, medio, campana, contenido, termino, referente, pais, dispositivo, sistema, navegador, idioma)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23)
       ON CONFLICT (id) DO UPDATE SET
         fin_el = GREATEST(analitica_sesiones.fin_el, EXCLUDED.fin_el),
         salida = CASE WHEN EXCLUDED.paginas > 0 THEN EXCLUDED.salida ELSE analitica_sesiones.salida END,
         paginas = analitica_sesiones.paginas + EXCLUDED.paginas,
         eventos = analitica_sesiones.eventos + EXCLUDED.eventos,
         segundos = analitica_sesiones.segundos + EXCLUDED.segundos,
         user_id = COALESCE(EXCLUDED.user_id, analitica_sesiones.user_id)`,
      [
        lote.sesion, lote.visitante, userId, filas[0]?.creado || now, fin,
        primera?.rutaGuardada ?? null, ultimaPagina?.rutaGuardada ?? null, primera?.area || null,
        paginas.length, filas.length - paginas.length, segundosLote,
        canal, fuente, lote.origen.utm_medium?.toLowerCase() || null, lote.origen.utm_campaign, lote.origen.utm_content, lote.origen.utm_term,
        referente && !PROPIOS.test(referente) ? referente : null, pais, dispositivo, sistemaDe(agente), navegadorDe(agente),
        lote.contexto.idioma,
      ],
    );

    if (filas.length) {
      const valores = [];
      const params = [];
      for (const f of filas) {
        const b = params.length;
        params.push(f.creado, lote.sesion, lote.visitante, userId, f.tipo, f.rutaGuardada, f.area, f.titulo, JSON.stringify(f.datos));
        valores.push(`($${b + 1}, $${b + 2}, $${b + 3}, $${b + 4}, $${b + 5}, $${b + 6}, $${b + 7}, $${b + 8}, $${b + 9}::jsonb)`);
      }
      await t.query(
        `INSERT INTO analitica_eventos (creado_el, sesion_id, visitante_id, user_id, tipo, ruta, area, titulo, datos) VALUES ${valores.join(', ')}`,
        params,
      );
    }

    // Conteo diario anónimo por página (aquí sí con la dirección completa).
    const porRuta = new Map();
    paginas.forEach((p, i) => {
      const k = `${bogotaYmd(p.creado)}|${p.ruta}`;
      const x = porRuta.get(k) || { dia: bogotaYmd(p.creado), ruta: p.ruta, area: p.area, titulo: texto(lote.eventos.find((e) => rutaLimpia(e.r) === p.ruta && e.t === 'pagina')?.ti, 200), vistas: 0, entradas: 0, segundos: 0 };
      x.vistas += 1;
      if (nueva && i === 0) x.entradas += 1;
      porRuta.set(k, x);
    });
    for (const l of lecturas) {
      const k = `${bogotaYmd(now)}|${l.ruta}`;
      const x = porRuta.get(k) || { dia: bogotaYmd(now), ruta: l.ruta, area: areaDeRuta(l.ruta), titulo: null, vistas: 0, entradas: 0, segundos: 0 };
      x.segundos += l.segundos;
      porRuta.set(k, x);
    }
    if (porRuta.size) {
      const valores = [];
      const params = [];
      for (const x of porRuta.values()) {
        const b = params.length;
        params.push(x.dia, x.ruta, x.area, x.titulo, x.vistas, x.entradas, x.segundos);
        valores.push(`($${b + 1}::date, $${b + 2}, $${b + 3}, $${b + 4}, $${b + 5}, $${b + 6}, $${b + 7})`);
      }
      await t.query(
        `INSERT INTO analitica_paginas_dia (dia, ruta, area, titulo, vistas, entradas, segundos) VALUES ${valores.join(', ')}
         ON CONFLICT (dia, ruta) DO UPDATE SET
           vistas = analitica_paginas_dia.vistas + EXCLUDED.vistas,
           entradas = analitica_paginas_dia.entradas + EXCLUDED.entradas,
           segundos = analitica_paginas_dia.segundos + EXCLUDED.segundos,
           titulo = COALESCE(EXCLUDED.titulo, analitica_paginas_dia.titulo)`,
        params,
      );
    }

    // Tiempo de lectura: a la última vista de esa página en esta visita.
    for (const l of lecturas) {
      if (!l.segundos && l.scroll === null) continue;
      await t.query(
        `UPDATE analitica_eventos SET segundos = COALESCE(segundos, 0) + $3,
                datos = CASE WHEN $4::int IS NULL THEN datos ELSE datos || jsonb_build_object('scroll', GREATEST($4::int, COALESCE((datos->>'scroll')::int, 0))) END
          WHERE id = (SELECT id FROM analitica_eventos
                       WHERE sesion_id = $1 AND tipo = 'pagina' AND (ruta = $2::text OR ($2::text IS NULL AND ruta IS NULL))
                       ORDER BY creado_el DESC, id DESC LIMIT 1)`,
        [lote.sesion, l.oculta ? null : l.ruta, l.segundos, l.scroll],
      );
    }

    return { guardados: filas.length, lecturas: lecturas.length, nueva };
  });
}

// ── Periodos ────────────────────────────────────────────────

const DIA_MS = 86_400_000;
export const PERIODOS = [1, 7, 30, 90, 180, 365];

export function periodo(dias, now = new Date()) {
  const d = PERIODOS.includes(Number(dias)) ? Number(dias) : 30;
  const desde = bogotaDayStart(bogotaYmd(new Date(now.getTime() - (d - 1) * DIA_MS)));
  const largo = now.getTime() - desde.getTime();
  return { dias: d, desde, hasta: now, antesDesde: new Date(desde.getTime() - largo), antesHasta: desde };
}

const uno = async (db, sql, params) => (await db.query(sql, params)).rows[0] || null;
const varias = async (db, sql, params) => (await db.query(sql, params)).rows;
const hayTabla = async (db, nombre) => Boolean((await uno(db, 'SELECT to_regclass($1) IS NOT NULL AS hay', [nombre]))?.hay);

const KPIS_SQL = `
  SELECT count(*)::int AS sesiones,
         count(DISTINCT COALESCE(visitante_id, id))::int AS visitantes,
         COALESCE(sum(paginas), 0)::int AS paginas,
         COALESCE(round(avg(segundos) FILTER (WHERE segundos > 0)), 0)::int AS duracion,
         count(*) FILTER (WHERE paginas <= 1 AND eventos = 0)::int AS rebotes,
         count(*) FILTER (WHERE visitante_id IS NOT NULL)::int AS con_permiso,
         count(DISTINCT visitante_id) FILTER (WHERE visitante_id IS NOT NULL)::int AS visitantes_permiso
    FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2`;

/** Ventas del periodo (las mismas que lee Finanzas), sin fallar si falta una tabla. */
async function ventasDe(db, desde, hasta) {
  try {
    const { leerVentas } = await import('../finanzas.js');
    return await leerVentas(db, { desde, hasta });
  } catch {
    return [];
  }
}

async function nuevosContactos(db, desde, hasta) {
  return (await uno(db, 'SELECT count(*)::int AS n FROM crm_contactos WHERE NOT equipo AND primera_vez_el >= $1 AND primera_vez_el < $2', [desde, hasta]))?.n || 0;
}

/** KPIs, comparación con el periodo anterior, serie diaria y conversiones. */
export async function resumen(db, { dias = 30, now = new Date() } = {}) {
  const p = periodo(dias, now);
  const actual = await uno(db, KPIS_SQL, [p.desde, p.hasta]);
  const anterior = await uno(db, KPIS_SQL, [p.antesDesde, p.antesHasta]);
  const serie = await varias(db, `
    WITH d AS (SELECT to_char(g::date, 'YYYY-MM-DD') AS dia FROM generate_series($3::date, $4::date, interval '1 day') g),
         s AS (SELECT to_char((inicio_el AT TIME ZONE 'America/Bogota')::date, 'YYYY-MM-DD') AS dia, count(*)::int AS sesiones,
                      COALESCE(sum(paginas), 0)::int AS paginas
                 FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 GROUP BY 1),
         c AS (SELECT to_char((primera_vez_el AT TIME ZONE 'America/Bogota')::date, 'YYYY-MM-DD') AS dia, count(*)::int AS contactos
                 FROM crm_contactos WHERE NOT equipo AND primera_vez_el >= $1 AND primera_vez_el < $2 GROUP BY 1),
         u AS (SELECT to_char((created_at AT TIME ZONE 'America/Bogota')::date, 'YYYY-MM-DD') AS dia, count(*)::int AS cuentas
                 FROM aula_users WHERE deleted_at IS NULL AND role = 'participant' AND NOT is_demo AND created_at >= $1 AND created_at < $2 GROUP BY 1)
    SELECT d.dia, COALESCE(s.sesiones, 0) AS sesiones, COALESCE(s.paginas, 0) AS paginas,
           COALESCE(c.contactos, 0) AS contactos, COALESCE(u.cuentas, 0) AS cuentas
      FROM d LEFT JOIN s USING (dia) LEFT JOIN c USING (dia) LEFT JOIN u USING (dia) ORDER BY d.dia`,
  [p.desde, p.hasta, bogotaYmd(p.desde), bogotaYmd(p.hasta)]);

  const cuentas = async (a, b) => (await uno(db, `SELECT count(*)::int AS n FROM aula_users
     WHERE deleted_at IS NULL AND role = 'participant' AND NOT is_demo AND created_at >= $1 AND created_at < $2`, [a, b])).n;
  const inscripciones = async (a, b) => (await uno(db, `SELECT count(*)::int AS n FROM aula_enrollments e JOIN aula_users u ON u.id = e.user_id
     WHERE u.role = 'participant' AND NOT u.is_demo AND e.created_at >= $1 AND e.created_at < $2`, [a, b])).n;
  const ventas = await ventasDe(db, p.desde, p.hasta);
  const ventasAntes = await ventasDe(db, p.antesDesde, p.antesHasta);
  const enCop = (vs) => vs.reduce((t, v) => t + (v.moneda === 'COP' ? v.valor : (v.equivalenteCop || 0)), 0);

  return {
    dias: p.dias, desde: p.desde.toISOString(), hasta: p.hasta.toISOString(),
    actual, anterior, serie,
    conversiones: {
      contactos: await nuevosContactos(db, p.desde, p.hasta),
      contactosAntes: await nuevosContactos(db, p.antesDesde, p.antesHasta),
      cuentas: await cuentas(p.desde, p.hasta),
      cuentasAntes: await cuentas(p.antesDesde, p.antesHasta),
      inscripciones: await inscripciones(p.desde, p.hasta),
      inscripcionesAntes: await inscripciones(p.antesDesde, p.antesHasta),
      ventas: ventas.length,
      ventasAntes: ventasAntes.length,
      ingresos: Math.round(enCop(ventas)),
      ingresosAntes: Math.round(enCop(ventasAntes)),
    },
    enVivo: await enVivo(db, { now, resumido: true }),
  };
}

/** Quién está en el sitio ahora (últimos 5 minutos). */
export async function enVivo(db, { now = new Date(), resumido = false } = {}) {
  const desde = new Date(now.getTime() - 5 * 60 * 1000);
  const total = (await uno(db, 'SELECT count(*)::int AS n FROM analitica_sesiones WHERE fin_el >= $1', [desde])).n;
  if (resumido) return { total };
  const paginas = await varias(db, `
    SELECT COALESCE(salida, '(' || COALESCE(area_entrada, 'otras') || ')') AS ruta, count(*)::int AS n
      FROM analitica_sesiones WHERE fin_el >= $1 GROUP BY 1 ORDER BY 2 DESC LIMIT 15`, [desde]);
  const canales = await varias(db, 'SELECT canal, count(*)::int AS n FROM analitica_sesiones WHERE fin_el >= $1 GROUP BY 1 ORDER BY 2 DESC', [desde]);
  const recientes = await varias(db, `
    SELECT e.id, e.creado_el, e.tipo, e.ruta, e.area, e.datos, e.sesion_id, s.canal, s.pais, s.dispositivo, v.correo
      FROM analitica_eventos e
      JOIN analitica_sesiones s ON s.id = e.sesion_id
      LEFT JOIN analitica_visitantes v ON v.id = e.visitante_id
     WHERE e.creado_el >= $1 ORDER BY e.creado_el DESC, e.id DESC LIMIT 40`, [new Date(now.getTime() - 30 * 60 * 1000)]);
  return { total, paginas, canales, recientes };
}

/** De dónde llega la gente y qué páginas ve. */
export async function trafico(db, { dias = 30, now = new Date() } = {}) {
  const p = periodo(dias, now);
  const args = [p.desde, p.hasta];
  const porSesion = (col, limite = 12) => varias(db, `
    SELECT COALESCE(${col}, 'Sin dato') AS clave, count(*)::int AS sesiones, COALESCE(sum(paginas), 0)::int AS paginas,
           count(*) FILTER (WHERE paginas <= 1 AND eventos = 0)::int AS rebotes
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 GROUP BY 1 ORDER BY 2 DESC LIMIT ${limite}`, args);
  const canales = await varias(db, `
    SELECT canal AS clave, count(*)::int AS sesiones, COALESCE(sum(paginas), 0)::int AS paginas,
           count(*) FILTER (WHERE paginas <= 1 AND eventos = 0)::int AS rebotes,
           COALESCE(round(avg(segundos) FILTER (WHERE segundos > 0)), 0)::int AS duracion
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 GROUP BY 1 ORDER BY 2 DESC`, args);
  const fuentes = await varias(db, `
    SELECT COALESCE(fuente, '(directo)') AS clave, max(canal) AS canal, count(*)::int AS sesiones, COALESCE(sum(paginas), 0)::int AS paginas
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 GROUP BY 1 ORDER BY 3 DESC LIMIT 20`, args);
  const campanas = await varias(db, `
    SELECT campana AS clave, COALESCE(max(fuente), '') AS fuente, COALESCE(max(medio), '') AS medio, count(*)::int AS sesiones,
           COALESCE(sum(paginas), 0)::int AS paginas
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 AND campana IS NOT NULL GROUP BY 1 ORDER BY 4 DESC LIMIT 20`, args);
  const dia = [bogotaYmd(p.desde), bogotaYmd(p.hasta)];
  const paginas = await varias(db, `
    SELECT ruta AS clave, max(area) AS area, max(titulo) AS titulo, sum(vistas)::int AS vistas, sum(entradas)::int AS entradas,
           CASE WHEN sum(vistas) > 0 THEN round(sum(segundos)::numeric / sum(vistas))::int ELSE 0 END AS segundos
      FROM analitica_paginas_dia WHERE dia BETWEEN $1::date AND $2::date GROUP BY 1 ORDER BY 4 DESC LIMIT 30`, dia);
  const entradas = await varias(db, `
    SELECT ruta AS clave, max(area) AS area, max(titulo) AS titulo, sum(entradas)::int AS entradas, sum(vistas)::int AS vistas
      FROM analitica_paginas_dia WHERE dia BETWEEN $1::date AND $2::date GROUP BY 1 HAVING sum(entradas) > 0 ORDER BY 4 DESC LIMIT 20`, dia);
  const areas = await varias(db, `
    SELECT COALESCE(area, 'otras') AS clave, sum(vistas)::int AS vistas, sum(entradas)::int AS entradas,
           CASE WHEN sum(vistas) > 0 THEN round(sum(segundos)::numeric / sum(vistas))::int ELSE 0 END AS segundos
      FROM analitica_paginas_dia WHERE dia BETWEEN $1::date AND $2::date GROUP BY 1 ORDER BY 2 DESC`, dia);
  const referentes = await varias(db, `
    SELECT referente AS clave, max(canal) AS canal, count(*)::int AS sesiones
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 AND referente IS NOT NULL GROUP BY 1 ORDER BY 3 DESC LIMIT 20`, args);
  const horas = await varias(db, `
    SELECT extract(hour FROM inicio_el AT TIME ZONE 'America/Bogota')::int AS h, extract(isodow FROM inicio_el AT TIME ZONE 'America/Bogota')::int AS d,
           count(*)::int AS n
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2 GROUP BY 1, 2`, args);
  const porHora = Array(24).fill(0);
  const porDiaSemana = Array(7).fill(0);
  for (const x of horas) { porHora[x.h] += x.n; porDiaSemana[x.d - 1] += x.n; }
  return {
    dias: p.dias, canales, fuentes, campanas, paginas, entradas, areas, referentes,
    dispositivos: await porSesion('dispositivo', 5),
    sistemas: await porSesion('sistema', 8),
    navegadores: await porSesion('navegador', 10),
    paises: await porSesion('pais', 15),
    porHora, porDiaSemana,
  };
}

/** Qué hace la gente: eventos, detalle de uno y lo último que pasó. */
export async function comportamiento(db, { dias = 30, tipo = null, now = new Date() } = {}) {
  const p = periodo(dias, now);
  const eventos = await varias(db, `
    SELECT tipo AS clave, count(*)::int AS total, count(DISTINCT sesion_id)::int AS sesiones,
           count(DISTINCT visitante_id)::int AS personas
      FROM analitica_eventos WHERE creado_el >= $1 AND creado_el < $2 AND tipo <> 'pagina'
     GROUP BY 1 ORDER BY 2 DESC LIMIT 60`, [p.desde, p.hasta]);
  const sesiones = (await uno(db, 'SELECT count(*)::int AS n FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2', [p.desde, p.hasta])).n;
  let detalle = null;
  if (tipo) {
    if (!TIPO.test(tipo)) throw badRequest('El nombre del evento no es válido.', { field: 'tipo' });
    const valores = await varias(db, `
      SELECT d.key AS clave, d.value AS valor, count(*)::int AS n
        FROM analitica_eventos e CROSS JOIN LATERAL jsonb_each_text(e.datos) d
       WHERE e.creado_el >= $1 AND e.creado_el < $2 AND e.tipo = $3
       GROUP BY 1, 2 ORDER BY 3 DESC LIMIT 200`, [p.desde, p.hasta, tipo]);
    const porClave = {};
    for (const v of valores) {
      porClave[v.clave] = porClave[v.clave] || [];
      if (porClave[v.clave].length < 10) porClave[v.clave].push({ valor: v.valor, n: v.n });
    }
    const rutas = await varias(db, `
      SELECT COALESCE(ruta, '(' || COALESCE(area, 'otras') || ')') AS clave, count(*)::int AS n
        FROM analitica_eventos WHERE creado_el >= $1 AND creado_el < $2 AND tipo = $3 GROUP BY 1 ORDER BY 2 DESC LIMIT 15`, [p.desde, p.hasta, tipo]);
    const canales = await varias(db, `
      SELECT s.canal AS clave, count(*)::int AS n
        FROM analitica_eventos e JOIN analitica_sesiones s ON s.id = e.sesion_id
       WHERE e.creado_el >= $1 AND e.creado_el < $2 AND e.tipo = $3 GROUP BY 1 ORDER BY 2 DESC`, [p.desde, p.hasta, tipo]);
    detalle = { tipo, valores: porClave, rutas, canales };
  }
  const recientes = await varias(db, `
    SELECT e.id, e.creado_el, e.tipo, e.ruta, e.area, e.datos, e.sesion_id, s.canal, s.pais, s.dispositivo, v.correo
      FROM analitica_eventos e
      JOIN analitica_sesiones s ON s.id = e.sesion_id
      LEFT JOIN analitica_visitantes v ON v.id = e.visitante_id
     WHERE e.creado_el >= $1 AND e.creado_el < $2 AND e.tipo <> 'pagina' ${tipo ? 'AND e.tipo = $3' : ''}
     ORDER BY e.creado_el DESC, e.id DESC LIMIT 80`, tipo ? [p.desde, p.hasta, tipo] : [p.desde, p.hasta]);
  return { dias: p.dias, sesiones, eventos: eventos.map((e) => ({ ...e, clave_accion: esAccionClave(e.clave) })), detalle, recientes };
}

/** Del visitante al comprador, y qué canal trae a quienes convierten. */
export async function embudo(db, { dias = 30, now = new Date() } = {}) {
  const p = periodo(dias, now);
  const args = [p.desde, p.hasta];
  const visitas = await uno(db, `
    SELECT count(*)::int AS visitas,
           count(*) FILTER (WHERE paginas >= 2 OR segundos >= 30 OR eventos > 0)::int AS interesadas
      FROM analitica_sesiones WHERE inicio_el >= $1 AND inicio_el < $2`, args);
  const conAccion = (await uno(db, `
    SELECT count(DISTINCT sesion_id)::int AS n FROM analitica_eventos
     WHERE creado_el >= $1 AND creado_el < $2 AND tipo <> 'pagina' AND tipo ~ $3`, [...args, ACCION_CLAVE.source])).n;
  const cuentas = (await uno(db, `SELECT count(*)::int AS n FROM aula_users
     WHERE deleted_at IS NULL AND role = 'participant' AND NOT is_demo AND created_at >= $1 AND created_at < $2`, args)).n;
  const inscritas = (await uno(db, `SELECT count(DISTINCT e.user_id)::int AS n FROM aula_enrollments e JOIN aula_users u ON u.id = e.user_id
     WHERE u.role = 'participant' AND NOT u.is_demo AND e.created_at >= $1 AND e.created_at < $2`, args)).n;
  const ventas = await ventasDe(db, p.desde, p.hasta);
  const compradores = [...new Set(ventas.map((v) => v.correo).filter(Boolean))];

  // Por canal de la primera visita: solo navegadores con permiso.
  const porCanal = await varias(db, `
    SELECT v.primer_canal AS clave, count(*)::int AS visitantes,
           count(*) FILTER (WHERE v.correo IS NOT NULL)::int AS identificados,
           count(*) FILTER (WHERE v.correo IS NOT NULL AND EXISTS (
             SELECT 1 FROM aula_users u WHERE u.email = v.correo AND u.deleted_at IS NULL))::int AS con_cuenta,
           count(*) FILTER (WHERE v.correo = ANY($3::text[]))::int AS compradores,
           COALESCE(sum(v.acciones_clave), 0)::int AS acciones
      FROM analitica_visitantes v WHERE v.creado_el >= $1 AND v.creado_el < $2
     GROUP BY 1 ORDER BY 2 DESC`, [...args, compradores]);
  const campanas = await varias(db, `
    SELECT v.primera_campana AS clave, max(v.primera_fuente) AS fuente, count(*)::int AS visitantes,
           count(*) FILTER (WHERE v.correo IS NOT NULL)::int AS identificados,
           count(*) FILTER (WHERE v.correo = ANY($3::text[]))::int AS compradores
      FROM analitica_visitantes v WHERE v.creado_el >= $1 AND v.creado_el < $2 AND v.primera_campana IS NOT NULL
     GROUP BY 1 ORDER BY 3 DESC LIMIT 15`, [...args, compradores]);
  const entradas = await varias(db, `
    SELECT v.primera_entrada AS clave, count(*)::int AS visitantes,
           count(*) FILTER (WHERE v.correo IS NOT NULL)::int AS identificados,
           count(*) FILTER (WHERE v.correo = ANY($3::text[]))::int AS compradores
      FROM analitica_visitantes v WHERE v.creado_el >= $1 AND v.creado_el < $2 AND v.primera_entrada IS NOT NULL
     GROUP BY 1 ORDER BY 3 DESC, 2 DESC LIMIT 15`, [...args, compradores]);
  return {
    dias: p.dias,
    pasos: [
      { clave: 'visitas', nombre: 'Visitas', n: visitas.visitas },
      { clave: 'interesadas', nombre: 'Visitas con interés (2+ páginas, 30 s o una acción)', n: visitas.interesadas },
      { clave: 'accion', nombre: 'Visitas con una acción clave (formulario, WhatsApp, pago)', n: conAccion },
      { clave: 'contactos', nombre: 'Personas nuevas en la base (CRM)', n: await nuevosContactos(db, p.desde, p.hasta) },
      { clave: 'cuentas', nombre: 'Crearon cuenta en el aula', n: cuentas },
      { clave: 'inscritas', nombre: 'Se inscribieron a un curso', n: inscritas },
      { clave: 'compradores', nombre: 'Compraron', n: compradores.length },
    ],
    porCanal, campanas, entradas,
  };
}

// ── Visitas una por una ─────────────────────────────────────

export async function listarSesiones(db, { dias = 1, canal = null, soloIdentificadas = false, now = new Date() } = {}) {
  const p = periodo(dias, now);
  const params = [p.desde, p.hasta];
  const cond = ['s.inicio_el >= $1', 's.inicio_el < $2'];
  if (canal) {
    if (!CANALES[canal]) throw badRequest('Ese canal no existe.', { field: 'canal' });
    params.push(canal); cond.push(`s.canal = $${params.length}`);
  }
  if (soloIdentificadas) cond.push('v.correo IS NOT NULL');
  return varias(db, `
    SELECT s.id, s.inicio_el, s.fin_el, s.entrada, s.salida, s.area_entrada, s.paginas, s.eventos, s.segundos, s.canal, s.fuente,
           s.campana, s.pais, s.dispositivo, s.navegador, v.correo, (s.visitante_id IS NOT NULL) AS con_permiso
      FROM analitica_sesiones s LEFT JOIN analitica_visitantes v ON v.id = s.visitante_id
     WHERE ${cond.join(' AND ')}
     ORDER BY s.inicio_el DESC LIMIT 150`, params);
}

export async function detalleSesion(db, id) {
  if (!esUuid(id)) throw notFound('Esta visita no existe.');
  const sesion = await uno(db, `
    SELECT s.*, v.correo FROM analitica_sesiones s LEFT JOIN analitica_visitantes v ON v.id = s.visitante_id WHERE s.id = $1`, [id]);
  if (!sesion) throw notFound('Esta visita no existe.');
  const eventos = await varias(db, `
    SELECT id, creado_el, tipo, ruta, area, titulo, segundos, datos FROM analitica_eventos WHERE sesion_id = $1 ORDER BY creado_el, id LIMIT 500`, [id]);
  return { sesion, eventos };
}

// ── Personas y segmentos ────────────────────────────────────

export const ETAPAS = Object.freeze({
  visitante: 'Visitante sin identificar',
  lead: 'Contacto (dejó sus datos)',
  cuenta: 'Tiene cuenta en el aula',
  estudiante: 'Inscrito en un curso',
  cliente: 'Cliente (compró)',
});
export const TEMPERATURAS = Object.freeze({ caliente: 'Caliente', tibio: 'Tibio', frio: 'Frío' });
const ORDENES = { puntaje: 'puntaje DESC, ultima DESC NULLS LAST', reciente: 'ultima DESC NULLS LAST, puntaje DESC', visitas: 'sesiones DESC, puntaje DESC' };

const PUBLICOS = ['profesional', 'estudiante', 'institucion', 'paciente', 'cuidador', 'sin_clasificar'];
const MARCAS = ['edvanta', 'feliz-sin-tiroides', 'contigo'];
const DISPOSITIVOS = ['celular', 'computador', 'tableta'];
const entero = (v, campo, nombre, { min = 0, max = 100_000 } = {}) => {
  if (v === undefined || v === null || v === '') return null;
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) throw badRequest(`${nombre}: escribe un número entre ${min} y ${max}.`, { field: campo });
  return n;
};
const uno_de = (v, campo, nombre, permitidos) => {
  if (v === undefined || v === null || v === '') return null;
  if (!permitidos.includes(String(v))) throw badRequest(`${nombre} no es válido.`, { field: campo });
  return String(v);
};
const lista = (v, campo, nombre, permitidos) => {
  const xs = (Array.isArray(v) ? v : v ? [v] : []).map(String).filter(Boolean);
  const malo = xs.find((x) => !permitidos.includes(x));
  if (malo) throw badRequest(`${nombre}: «${malo.slice(0, 40)}» no es válido.`, { field: campo });
  return [...new Set(xs)].slice(0, 20);
};
const corto = (v, max = 80) => (v === undefined || v === null ? null : String(v).trim().slice(0, max) || null);

/**
 * Las reglas de un segmento, validadas. Lo que no viene, no filtra.
 * Las de comportamiento (áreas, ruta, evento) miran los últimos `dias`.
 */
export function reglasValidas(r = {}) {
  if (typeof r === 'string') {
    try { r = JSON.parse(r); } catch { throw badRequest('Las reglas del segmento no se pudieron leer.', { field: 'reglas' }); }
  }
  if (!r || typeof r !== 'object' || Array.isArray(r)) r = {};
  const ruta = corto(r.ruta, 200);
  const rutaLimpiaDe = ruta ? rutaLimpia(ruta) : null;
  if (rutaLimpiaDe && esSensible(areaDeRuta(rutaLimpiaDe))) {
    throw badRequest('Las páginas de salud no se segmentan una por una: usa el área «Pacientes y salud» o «Medicamentos».', { field: 'ruta' });
  }
  const evento = corto(r.evento, 60);
  if (evento && !TIPO.test(evento)) throw badRequest('El nombre del evento no es válido.', { field: 'evento' });
  const etiqueta = corto(r.etiqueta, 40)?.toLowerCase() || null;
  const fuente = corto(r.fuente, 80)?.toLowerCase() || null;
  const pais = corto(r.pais, 2)?.toUpperCase() || null;
  if (pais && !/^[A-Z]{2}$/.test(pais)) throw badRequest('El país va con su código de dos letras (CO, MX, PE…).', { field: 'pais' });
  return {
    tipo: uno_de(r.tipo, 'tipo', 'El tipo', ['contactos', 'visitantes']) || 'contactos',
    q: corto(r.q, 100),
    publico: uno_de(r.publico, 'publico', 'El público', PUBLICOS),
    profesion: corto(r.profesion, 40),
    etapa: uno_de(r.etapa, 'etapa', 'La etapa', Object.keys(ETAPAS)),
    temperatura: uno_de(r.temperatura, 'temperatura', 'La temperatura', Object.keys(TEMPERATURAS)),
    permiso: uno_de(r.permiso, 'permiso', 'El permiso', MARCAS),
    soloAptos: r.soloAptos === true || r.soloAptos === 'true',
    etiqueta,
    canal: uno_de(r.canal, 'canal', 'El canal', Object.keys(CANALES)),
    fuente,
    campana: corto(r.campana, 160),
    pais,
    dispositivo: uno_de(r.dispositivo, 'dispositivo', 'El dispositivo', DISPOSITIVOS),
    conNavegacion: uno_de(r.conNavegacion, 'conNavegacion', 'La navegación', ['si', 'no']),
    areas: lista(r.areas, 'areas', 'El área', Object.keys(AREAS)),
    sinArea: uno_de(r.sinArea, 'sinArea', 'El área', Object.keys(AREAS)),
    ruta: rutaLimpiaDe,
    evento,
    eventoMin: entero(r.eventoMin, 'eventoMin', 'Veces del evento', { min: 1, max: 1000 }) || (evento ? 1 : null),
    minSesiones: entero(r.minSesiones, 'minSesiones', 'Visitas mínimas', { max: 10_000 }),
    minPaginas: entero(r.minPaginas, 'minPaginas', 'Páginas mínimas', { max: 100_000 }),
    minAcciones: entero(r.minAcciones, 'minAcciones', 'Acciones mínimas', { max: 10_000 }),
    puntajeMin: entero(r.puntajeMin, 'puntajeMin', 'Puntaje mínimo', { max: 100 }),
    activoDias: entero(r.activoDias, 'activoDias', 'Activo en los últimos días', { min: 1, max: 730 }),
    inactivoDias: entero(r.inactivoDias, 'inactivoDias', 'Sin volver en días', { min: 1, max: 730 }),
    cursoId: entero(r.cursoId, 'cursoId', 'El curso', { min: 1, max: Number.MAX_SAFE_INTEGER }),
    dias: entero(r.dias, 'dias', 'La ventana de días', { min: 1, max: 400 }) || 90,
    orden: uno_de(r.orden, 'orden', 'El orden', Object.keys(ORDENES)) || 'puntaje',
  };
}

// Puntaje 0–100: frecuencia, profundidad, intención, recencia y relación con el aula.
const PUNTAJE = `LEAST(100,
    LEAST(COALESCE(w.sesiones, 0) * 4, 24) + LEAST(COALESCE(w.paginas, 0), 16) + LEAST(COALESCE(w.acciones, 0) * 8, 32)
    + CASE WHEN w.ultima >= $1::timestamptz - interval '7 days' THEN 16 WHEN w.ultima >= $1::timestamptz - interval '30 days' THEN 8 ELSE 0 END
    + %CUENTA%)`;

const BASE_CONTACTOS = `
  SELECT c.id AS contacto_id, c.codigo, c.correo AS clave, c.correo, c.nombre, c.publico_efectivo AS publico, c.perfiles_efectivos AS perfiles,
         c.profesion_efectiva AS profesion, c.apto, c.novedades, c.etiquetas, c.cuenta_aula, c.cursos_inscritos, c.compras,
         c.primera_vez_el, c.ultima_actividad_el,
         CASE WHEN c.compras > 0 THEN 'cliente' WHEN c.cursos_inscritos > 0 THEN 'estudiante' WHEN c.cuenta_aula THEN 'cuenta' ELSE 'lead' END AS etapa,
         w.ids, COALESCE(w.sesiones, 0) AS sesiones, COALESCE(w.paginas, 0) AS paginas, COALESCE(w.acciones, 0) AS acciones,
         COALESCE(w.segundos, 0) AS segundos, w.primera, w.ultima, w.canal, w.fuente, w.campana, w.pais, w.dispositivo,
         ${PUNTAJE.replace('%CUENTA%', "CASE WHEN c.cuenta_aula THEN 6 ELSE 0 END + CASE WHEN c.cursos_inscritos > 0 THEN 6 ELSE 0 END")} AS puntaje
    FROM crm_contactos c
    LEFT JOIN LATERAL (
      SELECT array_agg(v.id) AS ids, sum(v.sesiones)::int AS sesiones, sum(v.paginas)::int AS paginas,
             sum(v.acciones_clave)::int AS acciones, sum(v.segundos)::int AS segundos,
             min(v.creado_el) AS primera, max(v.visto_el) AS ultima,
             (array_agg(v.primer_canal ORDER BY v.creado_el))[1] AS canal,
             (array_agg(v.primera_fuente ORDER BY v.creado_el))[1] AS fuente,
             (array_agg(v.primera_campana ORDER BY v.creado_el))[1] AS campana,
             (array_agg(v.pais ORDER BY v.visto_el DESC))[1] AS pais,
             (array_agg(v.dispositivo ORDER BY v.visto_el DESC))[1] AS dispositivo
        FROM analitica_visitantes v WHERE v.correo = c.correo
      HAVING count(*) > 0
    ) w ON true
   WHERE NOT c.equipo AND c.datos_borrados_el IS NULL`;

const BASE_VISITANTES = `
  SELECT NULL::bigint AS contacto_id, NULL::text AS codigo, 'v:' || v.id::text AS clave, v.correo, NULL::text AS nombre,
         NULL::text AS publico, ARRAY[]::text[] AS perfiles, NULL::text AS profesion, false AS apto, ARRAY[]::text[] AS novedades,
         ARRAY[]::text[] AS etiquetas, false AS cuenta_aula, 0 AS cursos_inscritos, 0 AS compras, NULL::timestamptz AS primera_vez_el,
         NULL::timestamptz AS ultima_actividad_el,
         CASE WHEN v.correo IS NULL THEN 'visitante' ELSE 'lead' END AS etapa,
         ARRAY[v.id] AS ids, v.sesiones, v.paginas, v.acciones_clave AS acciones, v.segundos, v.creado_el AS primera, v.visto_el AS ultima,
         v.primer_canal AS canal, v.primera_fuente AS fuente, v.primera_campana AS campana, v.pais, v.dispositivo,
         ${PUNTAJE.replace('%CUENTA%', '0').replaceAll('w.sesiones', 'v.sesiones').replaceAll('w.paginas', 'v.paginas').replaceAll('w.acciones', 'v.acciones_clave').replaceAll('w.ultima', 'v.visto_el')} AS puntaje
    FROM analitica_visitantes v
   WHERE NOT EXISTS (SELECT 1 FROM crm_contactos c WHERE c.correo = v.correo)`;

/** SQL de un segmento: { sql, params } con las personas que cumplen (columna puntaje y temperatura). */
export function sqlDeSegmento(reglas, now = new Date()) {
  const r = reglasValidas(reglas);
  const params = [now];
  const p = (v) => { params.push(v); return `$${params.length}`; };
  const c = [];
  const desde = () => p(new Date(now.getTime() - r.dias * DIA_MS));
  if (r.q) {
    const patron = p(`%${r.q.replace(/[\\%_]/g, (x) => `\\${x}`)}%`);
    c.push(`(x.correo ILIKE ${patron} OR x.nombre ILIKE ${patron} OR x.codigo ILIKE ${patron})`);
  }
  if (r.publico) c.push(`x.perfiles @> ARRAY[${p(r.publico)}]::text[]`);
  if (r.profesion) c.push(`x.profesion = ${p(r.profesion)}`);
  if (r.etapa) c.push(`x.etapa = ${p(r.etapa)}`);
  if (r.permiso) c.push(`x.novedades @> ARRAY[${p(r.permiso)}]::text[]`);
  if (r.soloAptos) c.push('x.apto');
  if (r.etiqueta) c.push(`x.etiquetas @> ARRAY[${p(r.etiqueta)}]::text[]`);
  if (r.canal) c.push(`x.canal = ${p(r.canal)}`);
  if (r.fuente) c.push(`x.fuente ILIKE ${p(`%${r.fuente.replace(/[\\%_]/g, (x) => `\\${x}`)}%`)}`);
  if (r.campana) c.push(`x.campana = ${p(r.campana)}`);
  if (r.pais) c.push(`x.pais = ${p(r.pais)}`);
  if (r.dispositivo) c.push(`x.dispositivo = ${p(r.dispositivo)}`);
  if (r.conNavegacion === 'si') c.push('x.ids IS NOT NULL');
  if (r.conNavegacion === 'no') c.push('x.ids IS NULL');
  if (r.minSesiones) c.push(`x.sesiones >= ${p(r.minSesiones)}`);
  if (r.minPaginas) c.push(`x.paginas >= ${p(r.minPaginas)}`);
  if (r.minAcciones) c.push(`x.acciones >= ${p(r.minAcciones)}`);
  if (r.puntajeMin) c.push(`x.puntaje >= ${p(r.puntajeMin)}`);
  if (r.temperatura === 'caliente') c.push('x.puntaje >= 60');
  if (r.temperatura === 'tibio') c.push('x.puntaje >= 30 AND x.puntaje < 60');
  if (r.temperatura === 'frio') c.push('x.puntaje < 30');
  if (r.activoDias) c.push(`x.ultima >= ${p(new Date(now.getTime() - r.activoDias * DIA_MS))}`);
  if (r.inactivoDias) c.push(`x.ultima < ${p(new Date(now.getTime() - r.inactivoDias * DIA_MS))}`);
  if (r.areas.length) {
    c.push(`EXISTS (SELECT 1 FROM analitica_eventos e WHERE e.visitante_id = ANY(x.ids) AND e.tipo = 'pagina'
                     AND e.area = ANY(${p(r.areas)}::text[]) AND e.creado_el >= ${desde()})`);
  }
  if (r.sinArea) {
    c.push(`NOT EXISTS (SELECT 1 FROM analitica_eventos e WHERE e.visitante_id = ANY(x.ids) AND e.tipo = 'pagina'
                         AND e.area = ${p(r.sinArea)} AND e.creado_el >= ${desde()})`);
  }
  if (r.ruta) {
    const exacta = p(r.ruta);
    const prefijo = p(`${r.ruta === '/' ? '' : r.ruta.replace(/[\\%_]/g, (x) => `\\${x}`)}/%`);
    c.push(`EXISTS (SELECT 1 FROM analitica_eventos e WHERE e.visitante_id = ANY(x.ids) AND e.tipo = 'pagina'
                     AND (e.ruta = ${exacta} OR e.ruta LIKE ${prefijo}) AND e.creado_el >= ${desde()})`);
  }
  if (r.evento) {
    c.push(`(SELECT count(*) FROM analitica_eventos e WHERE e.visitante_id = ANY(x.ids) AND e.tipo = ${p(r.evento)}
              AND e.creado_el >= ${desde()}) >= ${p(r.eventoMin)}`);
  }
  if (r.cursoId) {
    c.push(`EXISTS (SELECT 1 FROM aula_enrollments en JOIN aula_users u ON u.id = en.user_id
                     WHERE u.email = x.correo AND u.deleted_at IS NULL AND en.course_id = ${p(r.cursoId)} AND en.withdrawn_at IS NULL)`);
  }
  const base = r.tipo === 'visitantes' ? BASE_VISITANTES : BASE_CONTACTOS;
  const sql = `SELECT x.*, CASE WHEN x.puntaje >= 60 THEN 'caliente' WHEN x.puntaje >= 30 THEN 'tibio' ELSE 'frio' END AS temperatura
                 FROM (${base}) x ${c.length ? `WHERE ${c.join(' AND ')}` : ''}`;
  return { sql, params, reglas: r, orden: ORDENES[r.orden] };
}

const POR_PAGINA = 50;

const aPersona = (x) => ({
  clave: x.clave, tipo: x.contacto_id ? 'contacto' : 'visitante', contactoId: x.contacto_id, codigo: x.codigo,
  correo: x.correo, nombre: x.nombre, publico: x.publico, profesion: x.profesion, etapa: x.etapa, apto: x.apto,
  etiquetas: x.etiquetas || [], novedades: x.novedades || [], cursosInscritos: x.cursos_inscritos, compras: x.compras,
  sesiones: x.sesiones, paginas: x.paginas, acciones: x.acciones, segundos: x.segundos,
  primeraVisita: x.primera, ultimaVisita: x.ultima, canal: x.canal, fuente: x.fuente, campana: x.campana, pais: x.pais,
  dispositivo: x.dispositivo, puntaje: x.puntaje, temperatura: x.temperatura, conNavegacion: Boolean(x.ids),
});

export async function buscarPersonas(db, reglas, { pagina = 1, now = new Date() } = {}) {
  const { sql, params, reglas: r, orden } = sqlDeSegmento(reglas, now);
  const pag = Math.max(1, Math.min(10_000, Number.parseInt(pagina, 10) || 1));
  const filas = await varias(db, `SELECT s.*, count(*) OVER()::int AS total_filtrado FROM (${sql}) s
    ORDER BY ${orden} LIMIT ${POR_PAGINA} OFFSET ${(pag - 1) * POR_PAGINA}`, params);
  let total = filas[0]?.total_filtrado ?? 0;
  if (!filas.length && pag > 1) total = (await uno(db, `SELECT count(*)::int AS n FROM (${sql}) s`, params)).n;
  const resumenSegmento = await uno(db, `SELECT count(*)::int AS total,
      count(*) FILTER (WHERE apto)::int AS aptos,
      count(*) FILTER (WHERE temperatura = 'caliente')::int AS calientes,
      count(*) FILTER (WHERE temperatura = 'tibio')::int AS tibios,
      count(*) FILTER (WHERE ids IS NOT NULL)::int AS con_navegacion
    FROM (${sql}) s`, params);
  return {
    reglas: r, personas: filas.map(aPersona), total, pagina: pag, porPagina: POR_PAGINA, hayMas: pag * POR_PAGINA < total,
    resumen: resumenSegmento,
  };
}

export async function contarSegmento(db, reglas, now = new Date()) {
  const { sql, params } = sqlDeSegmento(reglas, now);
  return (await uno(db, `SELECT count(*)::int AS n FROM (${sql}) s`, params)).n;
}

const csvCelda = (v) => {
  const t = v === null || v === undefined ? '' : Array.isArray(v) ? v.join(' | ') : v instanceof Date ? v.toISOString() : String(v);
  // Una celda que empieza con = + - @ se abre como fórmula en Excel.
  const seguro = /^[=+\-@\t\r]/.test(t) ? `'${t}` : t;
  return /[",\n;]/.test(seguro) ? `"${seguro.replaceAll('"', '""')}"` : seguro;
};

/** CSV del segmento (hasta 20.000 filas). Queda en la bitácora. */
export async function segmentoCsv(db, reglas, { actor = null, ip = null, now = new Date(), nombre = null } = {}) {
  const { sql, params, reglas: r, orden } = sqlDeSegmento(reglas, now);
  const filas = (await varias(db, `SELECT * FROM (${sql}) s ORDER BY ${orden} LIMIT 20000`, params)).map(aPersona);
  const columnas = [
    ['codigo', (x) => x.codigo], ['correo', (x) => x.correo], ['nombre', (x) => x.nombre], ['etapa', (x) => ETAPAS[x.etapa] || x.etapa],
    ['publico', (x) => x.publico], ['profesion', (x) => x.profesion], ['apto_correo_comercial', (x) => (x.apto ? 'si' : 'no')],
    ['marcas_con_permiso', (x) => x.novedades], ['puntaje', (x) => x.puntaje], ['temperatura', (x) => TEMPERATURAS[x.temperatura]],
    ['visitas', (x) => x.sesiones], ['paginas', (x) => x.paginas], ['acciones_clave', (x) => x.acciones],
    ['minutos', (x) => Math.round((x.segundos || 0) / 60)], ['primera_visita', (x) => x.primeraVisita], ['ultima_visita', (x) => x.ultimaVisita],
    ['canal', (x) => CANALES[x.canal] || x.canal], ['fuente', (x) => x.fuente], ['campana', (x) => x.campana], ['pais', (x) => x.pais],
    ['dispositivo', (x) => x.dispositivo], ['cursos_inscritos', (x) => x.cursosInscritos], ['compras', (x) => x.compras],
    ['etiquetas', (x) => x.etiquetas],
  ];
  const lineas = [columnas.map(([c]) => c).join(','), ...filas.map((x) => columnas.map(([, f]) => csvCelda(f(x))).join(','))];
  await audit(db, {
    actor, action: 'analitica.exportar', entityType: 'analitica_segmento', ip,
    summary: `Segmento exportado${nombre ? ` «${nombre}»` : ''}: ${filas.length} ${filas.length === 1 ? 'persona' : 'personas'}`,
    after: { reglas: r, filas: filas.length },
  });
  return { csv: lineas.join('\n'), filas: filas.length };
}

// La misma regla de etiquetas del CRM (crm-contactos.js).
const ETIQUETA = /^[a-z0-9áéíóúüñ][a-z0-9áéíóúüñ -]{0,39}$/;

/**
 * Pone una etiqueta del CRM a los contactos del segmento (máximo 5.000).
 * Luego se filtran por ella en Contactos y correos. Queda en la bitácora.
 */
export async function etiquetarSegmento(db, reglas, etiqueta, { actor = null, ip = null, now = new Date() } = {}) {
  const tag = String(etiqueta || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (!ETIQUETA.test(tag)) throw badRequest('La etiqueta solo admite letras, números, espacios y guiones (hasta 40).', { field: 'etiqueta' });
  const { sql, params, reglas: r } = sqlDeSegmento({ ...reglasValidas(reglas), tipo: 'contactos' }, now);
  const ids = (await varias(db, `SELECT contacto_id FROM (${sql}) s WHERE contacto_id IS NOT NULL LIMIT 5001`, params)).map((x) => x.contacto_id);
  if (ids.length > 5000) throw badRequest('El segmento tiene más de 5.000 contactos: acótalo antes de etiquetar.', { field: 'etiqueta' });
  if (!ids.length) return { etiquetados: 0, yaTenian: 0, sinCupo: 0 };
  const { rows } = await db.query(
    `UPDATE crm_contactos SET etiquetas = array_append(etiquetas, $2), updated_at = NOW()
      WHERE id = ANY($1::bigint[]) AND NOT (etiquetas @> ARRAY[$2]::text[]) AND cardinality(etiquetas) < 20
      RETURNING id`,
    [ids, tag],
  );
  const { rows: [conteo] } = await db.query(
    `SELECT count(*) FILTER (WHERE etiquetas @> ARRAY[$2]::text[])::int AS con, count(*)::int AS total FROM crm_contactos WHERE id = ANY($1::bigint[])`,
    [ids, tag],
  );
  await audit(db, {
    actor, action: 'analitica.etiquetar', entityType: 'analitica_segmento', ip,
    summary: `Etiqueta «${tag}» puesta a ${rows.length} ${rows.length === 1 ? 'contacto' : 'contactos'} de un segmento`,
    after: { reglas: r, etiqueta: tag, etiquetados: rows.length, contactos: ids.length },
  });
  return { etiquetados: rows.length, yaTenian: conteo.con - rows.length, sinCupo: conteo.total - conteo.con };
}

// Segmentos guardados.
const aSegmento = (s) => ({
  id: Number(s.id), nombre: s.nombre, descripcion: s.descripcion, reglas: s.reglas, ultimoConteo: s.ultimo_conteo,
  contadoEl: s.contado_el, creado: s.created_at, actualizado: s.updated_at,
});

export async function listarSegmentos(db) {
  return (await varias(db, 'SELECT * FROM analitica_segmentos ORDER BY updated_at DESC LIMIT 200')).map(aSegmento);
}

function datosDeSegmento(cuerpo = {}) {
  const nombre = String(cuerpo.nombre || '').trim().replace(/\s+/g, ' ');
  if (!nombre) throw badRequest('Ponle un nombre al segmento.', { field: 'nombre' });
  if (nombre.length > 80) throw badRequest('El nombre va hasta 80 caracteres.', { field: 'nombre' });
  const descripcion = String(cuerpo.descripcion || '').trim().slice(0, 300) || null;
  const reglas = reglasValidas(cuerpo.reglas);
  return { nombre, descripcion, reglas };
}

export async function guardarSegmento(db, cuerpo, { id = null, actor = null, ip = null, now = new Date() } = {}) {
  const { nombre, descripcion, reglas } = datosDeSegmento(cuerpo);
  const conteo = await contarSegmento(db, reglas, now);
  const repetido = await uno(db, 'SELECT id FROM analitica_segmentos WHERE lower(btrim(nombre)) = lower($1) AND ($2::bigint IS NULL OR id <> $2)', [nombre, id]);
  if (repetido) throw badRequest('Ya hay un segmento con ese nombre.', { field: 'nombre' });
  let fila;
  if (id) {
    fila = await uno(db, `UPDATE analitica_segmentos SET nombre = $2, descripcion = $3, reglas = $4::jsonb, ultimo_conteo = $5,
        contado_el = $6, updated_at = $6 WHERE id = $1 RETURNING *`, [id, nombre, descripcion, JSON.stringify(reglas), conteo, now]);
    if (!fila) throw notFound('Este segmento no existe.');
  } else {
    fila = await uno(db, `INSERT INTO analitica_segmentos (nombre, descripcion, reglas, creado_por, ultimo_conteo, contado_el, created_at, updated_at)
        VALUES ($1, $2, $3::jsonb, $4, $5, $6, $6, $6) RETURNING *`, [nombre, descripcion, JSON.stringify(reglas), actor?.id ?? null, conteo, now]);
  }
  await audit(db, {
    actor, action: id ? 'analitica.segmento_editar' : 'analitica.segmento_crear', entityType: 'analitica_segmento', entityId: Number(fila.id), ip,
    summary: `Segmento ${id ? 'editado' : 'creado'}: «${nombre}» (${conteo} ${conteo === 1 ? 'persona' : 'personas'})`,
    after: { nombre, reglas },
  });
  return aSegmento(fila);
}

export async function segmentoPorId(db, id) {
  const s = await uno(db, 'SELECT * FROM analitica_segmentos WHERE id = $1', [id]);
  if (!s) throw notFound('Este segmento no existe.');
  return aSegmento(s);
}

export async function recontarSegmento(db, id, now = new Date()) {
  const s = await segmentoPorId(db, id);
  const n = await contarSegmento(db, s.reglas, now);
  await db.query('UPDATE analitica_segmentos SET ultimo_conteo = $2, contado_el = $3 WHERE id = $1', [id, n, now]);
  return { ...s, ultimoConteo: n, contadoEl: now };
}

export async function borrarSegmento(db, id, { actor = null, ip = null } = {}) {
  const s = await segmentoPorId(db, id);
  await db.query('DELETE FROM analitica_segmentos WHERE id = $1', [id]);
  await audit(db, {
    actor, action: 'analitica.segmento_borrar', entityType: 'analitica_segmento', entityId: id, ip,
    summary: `Segmento borrado: «${s.nombre}»`, before: { nombre: s.nombre, reglas: s.reglas },
  });
  return { borrado: true };
}

// ── Una persona ─────────────────────────────────────────────

/** Todo lo de una persona: ficha del CRM, navegación, aula y compras. Por correo o por visitante. */
export async function persona(db, { correo = null, visitante = null, now = new Date() } = {}) {
  let ids = [];
  let contacto = null;
  let mail = correo ? String(correo).trim().toLowerCase() : null;
  if (visitante) {
    if (!esUuid(visitante)) throw notFound('Este visitante no existe.');
    const v = await uno(db, 'SELECT id, correo FROM analitica_visitantes WHERE id = $1', [visitante]);
    if (!v) throw notFound('Este visitante no existe.');
    mail = mail || v.correo;
    ids = [v.id];
  }
  if (mail) {
    contacto = await uno(db, `SELECT id, codigo, correo, nombre, pais, ciudad, publico_efectivo AS publico, profesion_efectiva AS profesion,
        apto, novedades, etiquetas, fuentes, marcas, cuenta_aula, cursos_inscritos, compras, primera_vez_el, ultima_actividad_el,
        suprimido, equipo, datos_borrados_el
      FROM crm_contactos WHERE correo = $1`, [mail]);
    const propios = await varias(db, 'SELECT id FROM analitica_visitantes WHERE correo = $1', [mail]);
    ids = [...new Set([...ids, ...propios.map((x) => x.id)])];
  }
  if (!contacto && !ids.length) throw notFound('No encontramos a esta persona.');

  const visitantes = ids.length ? await varias(db, `
    SELECT id, creado_el, visto_el, correo_origen, primer_canal, primera_fuente, primera_campana, primera_entrada, pais, dispositivo,
           sesiones, paginas, eventos, acciones_clave, segundos
      FROM analitica_visitantes WHERE id = ANY($1::uuid[]) ORDER BY creado_el`, [ids]) : [];
  const areas = ids.length ? await varias(db, `
    SELECT area AS clave, count(*)::int AS vistas, COALESCE(sum(segundos), 0)::int AS segundos, max(creado_el) AS ultima
      FROM analitica_eventos WHERE visitante_id = ANY($1::uuid[]) AND tipo = 'pagina' GROUP BY 1 ORDER BY 2 DESC`, [ids]) : [];
  const eventos = ids.length ? await varias(db, `
    SELECT tipo AS clave, count(*)::int AS n, max(creado_el) AS ultima
      FROM analitica_eventos WHERE visitante_id = ANY($1::uuid[]) AND tipo <> 'pagina' GROUP BY 1 ORDER BY 2 DESC LIMIT 30`, [ids]) : [];
  const linea = ids.length ? await varias(db, `
    SELECT e.id, e.creado_el, e.tipo, e.ruta, e.area, e.titulo, e.segundos, e.datos, e.sesion_id, s.canal, s.fuente, s.dispositivo
      FROM analitica_eventos e JOIN analitica_sesiones s ON s.id = e.sesion_id
     WHERE e.visitante_id = ANY($1::uuid[]) ORDER BY e.creado_el DESC, e.id DESC LIMIT 300`, [ids]) : [];
  const sesiones = ids.length ? await varias(db, `
    SELECT id, inicio_el, fin_el, entrada, salida, area_entrada, paginas, eventos, segundos, canal, fuente, campana, dispositivo, pais
      FROM analitica_sesiones WHERE visitante_id = ANY($1::uuid[]) ORDER BY inicio_el DESC LIMIT 40`, [ids]) : [];

  let aula = null;
  let compras = [];
  if (mail) {
    const cuenta = await uno(db, `SELECT id, first_name, last_name, role, status, created_at, last_login_at
      FROM aula_users WHERE email = $1 AND deleted_at IS NULL`, [mail]);
    if (cuenta) {
      const cursos = await varias(db, `
        SELECT c.id, c.title, e.created_at, e.progress_pct, e.completed_at, e.last_access_at
          FROM aula_enrollments e JOIN aula_courses c ON c.id = e.course_id
         WHERE e.user_id = $1 AND e.withdrawn_at IS NULL ORDER BY e.created_at DESC LIMIT 50`, [cuenta.id]);
      aula = { ...cuenta, cursos };
    }
    compras = (await ventasDe(db, new Date('2020-01-01T00:00:00Z'), new Date(now.getTime() + 1)))
      .filter((v) => v.correo === mail)
      .map((v) => ({ fecha: v.fecha, producto: v.producto, linea: v.linea, valor: v.valor, moneda: v.moneda, medio: v.medio }))
      .reverse()
      .slice(0, 50);
  }

  const suma = (k) => visitantes.reduce((t, v) => t + (v[k] || 0), 0);
  const acciones = suma('acciones_clave');
  const ultima = visitantes.reduce((m, v) => (!m || v.visto_el > m ? v.visto_el : m), null);
  const recencia = ultima && now - new Date(ultima) <= 7 * DIA_MS ? 16 : ultima && now - new Date(ultima) <= 30 * DIA_MS ? 8 : 0;
  const puntaje = Math.min(100, Math.min(suma('sesiones') * 4, 24) + Math.min(suma('paginas'), 16) + Math.min(acciones * 8, 32) + recencia
    + (contacto?.cuenta_aula ? 6 : 0) + (contacto?.cursos_inscritos > 0 ? 6 : 0));
  const etapa = contacto
    ? (contacto.compras > 0 || compras.length ? 'cliente' : contacto.cursos_inscritos > 0 ? 'estudiante' : contacto.cuenta_aula ? 'cuenta' : 'lead')
    : (mail ? 'lead' : 'visitante');

  return {
    correo: mail, contacto, aula, compras, visitantes, areas, eventos, linea, sesiones,
    resumen: {
      sesiones: suma('sesiones'), paginas: suma('paginas'), acciones, segundos: suma('segundos'),
      primera: visitantes[0]?.creado_el || null, ultima, canal: visitantes[0]?.primer_canal || null, fuente: visitantes[0]?.primera_fuente || null,
      puntaje, temperatura: puntaje >= 60 ? 'caliente' : puntaje >= 30 ? 'tibio' : 'frio', etapa,
    },
  };
}

// ── Opciones para los filtros ───────────────────────────────

export async function opciones(db, { now = new Date() } = {}) {
  const desde = new Date(now.getTime() - 90 * DIA_MS);
  const eventos = await varias(db, `SELECT tipo, count(*)::int AS n FROM analitica_eventos WHERE creado_el >= $1 AND tipo <> 'pagina'
    GROUP BY 1 ORDER BY 2 DESC LIMIT 80`, [desde]);
  const campanas = await varias(db, `SELECT campana, count(*)::int AS n FROM analitica_sesiones WHERE inicio_el >= $1 AND campana IS NOT NULL
    GROUP BY 1 ORDER BY 2 DESC LIMIT 50`, [desde]);
  const paises = await varias(db, `SELECT pais, count(*)::int AS n FROM analitica_sesiones WHERE inicio_el >= $1 AND pais IS NOT NULL
    GROUP BY 1 ORDER BY 2 DESC LIMIT 40`, [desde]);
  const cursos = await varias(db, `SELECT id, title FROM aula_courses WHERE deleted_at IS NULL ORDER BY title LIMIT 400`).catch(() => []);
  const etiquetas = await varias(db, `SELECT t AS etiqueta, count(*)::int AS n FROM crm_contactos CROSS JOIN unnest(etiquetas) t GROUP BY 1 ORDER BY 2 DESC LIMIT 60`);
  const { PROFESIONES, PUBLICOS: NOMBRES_PUBLICOS } = await import('./crm-contactos.js');
  return {
    areas: Object.fromEntries(Object.entries(AREAS).map(([k, a]) => [k, { nombre: a.nombre, sensible: Boolean(a.sensible) }])),
    canales: CANALES, etapas: ETAPAS, temperaturas: TEMPERATURAS, publicos: NOMBRES_PUBLICOS, profesiones: PROFESIONES,
    marcas: { edvanta: 'Edvanta', 'feliz-sin-tiroides': 'Feliz Sin Tiroides', contigo: 'Edvanta Contigo' },
    dispositivos: { celular: 'Celular', computador: 'Computador', tableta: 'Tableta' },
    eventos, campanas, paises, cursos, etiquetas,
  };
}

// ── Mantenimiento ───────────────────────────────────────────

/**
 * Depura lo viejo: eventos (180 días), visitas (400) y navegadores
 * anónimos sin volver (400). El conteo diario por página se conserva.
 */
export async function depurarAnalitica(db, { now = new Date(), diasEventos = 180, diasSesiones = 400, tanda = 20_000, maxTandas = 50 } = {}) {
  const limiteEventos = new Date(now.getTime() - diasEventos * DIA_MS);
  const limiteSesiones = new Date(now.getTime() - diasSesiones * DIA_MS);
  let eventos = 0;
  for (let i = 0; i < maxTandas; i += 1) {
    const { rowCount } = await db.query(`DELETE FROM analitica_eventos WHERE id IN (
      SELECT id FROM analitica_eventos WHERE creado_el < $1 LIMIT ${tanda})`, [limiteEventos]);
    eventos += rowCount || 0;
    if ((rowCount || 0) < tanda) break;
  }
  const { rowCount: sesiones } = await db.query('DELETE FROM analitica_sesiones WHERE fin_el < $1', [limiteSesiones]);
  const { rowCount: visitantes } = await db.query(
    'DELETE FROM analitica_visitantes WHERE visto_el < $1 AND correo IS NULL AND user_id IS NULL', [limiteSesiones],
  );
  return { eventos, sesiones: sesiones || 0, visitantes: visitantes || 0 };
}

/**
 * La persona pidió borrar sus datos: se borra su navegación unida a su
 * correo (visitantes y eventos) y sus visitas quedan anónimas.
 */
export async function olvidarNavegacion(db, correo) {
  const mail = String(correo || '').trim().toLowerCase();
  if (!mail) return { visitantes: 0 };
  const { rows } = await db.query('SELECT id FROM analitica_visitantes WHERE correo = $1', [mail]);
  const ids = rows.map((r) => r.id);
  if (!ids.length) return { visitantes: 0 };
  await db.query('DELETE FROM analitica_eventos WHERE visitante_id = ANY($1::uuid[])', [ids]);
  await db.query('UPDATE analitica_sesiones SET visitante_id = NULL, user_id = NULL, entrada = NULL, salida = NULL WHERE visitante_id = ANY($1::uuid[])', [ids]);
  await db.query('DELETE FROM analitica_visitantes WHERE id = ANY($1::uuid[])', [ids]);
  return { visitantes: ids.length };
}
