/**
 * Bloques de contenido de una clase.
 *
 * Cada tipo define cómo se valida y normaliza su `data` (JSONB) y qué
 * archivos usa. Los archivos se verifican en la base (existen, terminaron
 * de subirse y son del formato que el bloque espera) y quedan enlazados en
 * aula_block_files; al publicar pasan a aula_version_files, que es lo que
 * decide si un participante puede verlos.
 *
 * Los tipos marcados como no disponibles se habilitan cuando su módulo
 * (evaluaciones, actividades, foros) está completo.
 */
import { many } from './db.js';
import { badRequest, bool, id as idField, int, oneOf, str } from './http.js';
import { FILE_TYPES } from './storage.js';
import { htmlToText, richText, sanitizeRichText } from './richtext.js';
import { ErrorDeExperiencia, leerExperiencia } from '../experiencia.js';

const IMAGE_EXT = ['png', 'jpg', 'jpeg', 'webp', 'gif'];
const VIDEO_EXT = Object.keys(FILE_TYPES).filter((e) => FILE_TYPES[e].kind === 'video');
const AUDIO_EXT = Object.keys(FILE_TYPES).filter((e) => FILE_TYPES[e].kind === 'audio');
const DOWNLOAD_EXT = Object.keys(FILE_TYPES);

export const BLOCK_TYPES = {
  encabezado: { label: 'Encabezado', available: true, downloadable: false },
  texto: { label: 'Texto', available: true, downloadable: false },
  imagen: { label: 'Imagen', available: true, downloadable: true },
  galeria: { label: 'Galería', available: true, downloadable: true },
  video: { label: 'Video', available: true, downloadable: true },
  audio: { label: 'Audio', available: true, downloadable: true },
  pdf: { label: 'Documento PDF', available: true, downloadable: true },
  presentacion: { label: 'Presentación', available: true, downloadable: true },
  archivos: { label: 'Archivos descargables', available: true, downloadable: false },
  infografia: { label: 'Infografía', available: true, downloadable: true },
  enlace: { label: 'Enlace externo', available: true, downloadable: false },
  destacado: { label: 'Recuadro destacado', available: true, downloadable: false },
  experiencia: { label: 'Experiencia de clase', available: true, downloadable: false },
  // Edvanta Docs (docs/docs-edvanta/CONTRATO.md, punto 3.3).
  html: { label: 'HTML propio', available: true, downloadable: false },
  embed: { label: 'Inserción de un servicio', available: true, downloadable: false },
  actividad: { label: 'Actividad', available: false, downloadable: false },
  quiz: { label: 'Evaluación', available: false, downloadable: false },
  foro: { label: 'Foro', available: false, downloadable: false },
};

const IMAGE_SIZES = ['pequena', 'normal', 'ancho', 'completa'];
const MAX_CUSTOM_HTML = 200_000;
const EMBED_HELP = 'Ese enlace no se puede insertar. Sirven Google (Docs, Hojas, Formularios, Drive y Presentaciones), '
  + 'Canva, Genially, H5P, Padlet, Miro, Figma, Loom, Wordwall, Quizlet, Mentimeter, GeoGebra, Desmos, Educaplay, '
  + 'LearningApps, Prezi, Spotify, SoundCloud, Microsoft Forms, OneDrive, Typeform, Vimeo y YouTube. '
  + 'Copia el enlace para compartir o el de «Insertar» del servicio (debe empezar por https://).';

const obj = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});

/** Alineación de una imagen: omitida = centro (así las imágenes de siempre no cambian). */
function imageAlign(value) {
  const align = oneOf(value, 'align', 'La alineación', ['centro', 'izquierda', 'derecha'], { optional: true });
  return align && align !== 'centro' ? { align } : {};
}
const text = (value, field, label, max, optional = true) => str(value, field, label, { max, optional });

// ── Enlaces externos permitidos ─────────────────────────────

export function parseVideoUrl(raw) {
  let u;
  try { u = new URL(String(raw || '').trim()); } catch { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  const host = u.hostname.toLowerCase().replace(/^(www\.|m\.)/, '');
  if (host === 'youtu.be' || host === 'youtube.com' || host === 'youtube-nocookie.com') {
    let videoId = null;
    if (host === 'youtu.be') videoId = u.pathname.split('/')[1];
    else if (u.pathname === '/watch') videoId = u.searchParams.get('v');
    else videoId = /^\/(?:embed|shorts|live|v)\/([^/?#]+)/.exec(u.pathname)?.[1];
    return /^[A-Za-z0-9_-]{11}$/.test(videoId || '') ? { provider: 'youtube', videoId } : null;
  }
  if (host === 'vimeo.com') {
    const m = /^\/(?:channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d{5,12})(?:\/([a-f0-9]{6,20}))?\/?$/.exec(u.pathname);
    return m ? { provider: 'vimeo', videoId: m[1], hash: m[2] || null } : null;
  }
  if (host === 'player.vimeo.com') {
    const m = /^\/video\/(\d{5,12})\/?$/.exec(u.pathname);
    const hash = u.searchParams.get('h');
    return m ? { provider: 'vimeo', videoId: m[1], hash: /^[a-f0-9]{6,20}$/.test(hash || '') ? hash : null } : null;
  }
  return null;
}

export function parseSlidesUrl(raw) {
  let u;
  try { u = new URL(String(raw || '').trim()); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const host = u.hostname.toLowerCase();
  if (host === 'docs.google.com') {
    const published = /^\/presentation\/d\/e\/([A-Za-z0-9_-]{20,})/.exec(u.pathname);
    if (published) {
      return { provider: 'google', embedUrl: `https://docs.google.com/presentation/d/e/${published[1]}/embed?start=false&loop=false` };
    }
    const shared = /^\/presentation\/d\/([A-Za-z0-9_-]{20,})/.exec(u.pathname);
    if (shared) {
      return { provider: 'google', embedUrl: `https://docs.google.com/presentation/d/${shared[1]}/embed?start=false&loop=false` };
    }
    return null;
  }
  if (host === 'www.canva.com' || host === 'canva.com') {
    const m = /^\/design\/([A-Za-z0-9_-]{6,})(?:\/([A-Za-z0-9_-]{6,}))?\/(?:view|watch)/.exec(u.pathname);
    if (!m) return null;
    return { provider: 'canva', embedUrl: `https://www.canva.com/design/${m[1]}${m[2] ? `/${m[2]}` : ''}/view?embed` };
  }
  return null;
}

// ── Inserciones (bloque «embed») ────────────────────────────
// Lista cerrada de servicios que se pueden mostrar dentro de una clase.
// El servidor arma `embedUrl`: lo que llega del navegador no se usa.

export const EMBED_PROVIDERS = {
  'google-docs': 'Google Docs',
  'google-sheets': 'Hojas de cálculo de Google',
  'google-forms': 'Formularios de Google',
  'google-slides': 'Presentaciones de Google',
  'google-drive': 'Google Drive',
  canva: 'Canva',
  genially: 'Genially',
  h5p: 'H5P',
  padlet: 'Padlet',
  miro: 'Miro',
  figma: 'Figma',
  loom: 'Loom',
  wordwall: 'Wordwall',
  quizlet: 'Quizlet',
  mentimeter: 'Mentimeter',
  geogebra: 'GeoGebra',
  desmos: 'Desmos',
  educaplay: 'Educaplay',
  learningapps: 'LearningApps',
  prezi: 'Prezi',
  spotify: 'Spotify',
  soundcloud: 'SoundCloud',
  'microsoft-forms': 'Microsoft Forms',
  office: 'Microsoft Office',
  typeform: 'Typeform',
  vimeo: 'Vimeo',
  youtube: 'YouTube',
};

export const EMBED_ASPECTS = ['16:9', '4:3', '1:1', '9:16', 'libre'];

const isHost = (host, domain) => host === domain || host.endsWith(`.${domain}`);
const ID = /^[A-Za-z0-9_-]{6,}$/;

/**
 * Lee el enlace de un servicio permitido y devuelve
 * { provider, embedUrl, aspect, height } o null si no se puede insertar.
 * `aspect` y `height` son la sugerencia para ese servicio.
 */
export function parseEmbedUrl(raw) {
  let u;
  try { u = new URL(String(raw || '').trim()); } catch { return null; }
  if (u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443')) return null;
  const host = u.hostname.toLowerCase().replace(/\.$/, '');
  const parts = u.pathname.split('/').filter(Boolean);
  const out = (provider, embedUrl, aspect = '16:9', height = null) => ({ provider, embedUrl, aspect, height });

  // Google: documentos, hojas, formularios, presentaciones y Drive.
  if (host === 'docs.google.com') {
    const [kind, d, a, b] = parts;
    if (d !== 'd') return null;
    const published = a === 'e' && ID.test(b || '');
    const docId = published ? b : a;
    if (!ID.test(docId || '')) return null;
    const base = `https://docs.google.com/${kind}/d/${published ? `e/${docId}` : docId}`;
    if (kind === 'document') return out('google-docs', published ? `${base}/pub?embedded=true` : `${base}/preview`, 'libre', 900);
    if (kind === 'spreadsheets') return out('google-sheets', published ? `${base}/pubhtml?widget=true&headers=false` : `${base}/preview`, 'libre', 600);
    if (kind === 'forms') return out('google-forms', `${base}/viewform?embedded=true`, 'libre', 900);
    if (kind === 'presentation') {
      const slides = parseSlidesUrl(u.toString());
      return slides ? out('google-slides', slides.embedUrl, '16:9') : null;
    }
    return null;
  }
  if (host === 'drive.google.com') {
    const fileId = parts[0] === 'file' && parts[1] === 'd' ? parts[2] : (parts[0] === 'open' ? u.searchParams.get('id') : null);
    if (ID.test(fileId || '')) return out('google-drive', `https://drive.google.com/file/d/${fileId}/preview`, '4:3');
    const folderId = parts[0] === 'drive' && parts.includes('folders') ? parts[parts.indexOf('folders') + 1] : null;
    if (ID.test(folderId || '')) return out('google-drive', `https://drive.google.com/embeddedfolderview?id=${folderId}#grid`, 'libre', 480);
    return null;
  }

  if (isHost(host, 'canva.com')) {
    const slides = parseSlidesUrl(`https://www.canva.com${u.pathname}`);
    return slides ? out('canva', slides.embedUrl, '16:9') : null;
  }

  if (['view.genial.ly', 'genial.ly', 'app.genial.ly', 'view.genially.com', 'app.genially.com'].includes(host)) {
    const gid = parts.find((p) => /^[a-f0-9]{24}$/i.test(p));
    return gid ? out('genially', `https://view.genial.ly/${gid}`, '16:9') : null;
  }

  // H5P: h5p.org/node/123 o <institución>.h5p.com/content/123.
  if (host === 'h5p.org') {
    const nodeId = parts[0] === 'node' ? parts[1] : parts[0] === 'h5p' && parts[1] === 'embed' ? parts[2] : null;
    return /^\d{1,10}$/.test(nodeId || '') ? out('h5p', `https://h5p.org/h5p/embed/${nodeId}`, 'libre', 500) : null;
  }
  if (host.endsWith('.h5p.com') && /^[a-z0-9-]+\.h5p\.com$/.test(host)) {
    const contentId = parts[0] === 'content' ? parts[1] : null;
    return /^\d{1,20}$/.test(contentId || '') ? out('h5p', `https://${host}/content/${contentId}/embed`, 'libre', 500) : null;
  }

  if (host === 'padlet.com') {
    let key = null;
    if (parts[0] === 'embed' || parts[0] === 'padlets') key = parts[1];
    else if (parts.length >= 2) key = parts[parts.length - 1].split('-').pop();
    return /^[a-z0-9]{8,32}$/i.test(key || '') ? out('padlet', `https://padlet.com/embed/${key}`, 'libre', 600) : null;
  }

  if (host === 'miro.com') {
    const boardId = parts[0] === 'app' && (parts[1] === 'board' || parts[1] === 'live-embed') ? parts[2] : null;
    return /^[A-Za-z0-9_=-]{6,}$/.test(boardId || '') ? out('miro', `https://miro.com/app/live-embed/${boardId}/`, '16:9') : null;
  }

  if (host === 'figma.com' || host === 'www.figma.com') {
    if (!['file', 'design', 'proto', 'board', 'slides', 'deck'].includes(parts[0]) || !/^[A-Za-z0-9]{10,}$/.test(parts[1] || '')) return null;
    const clean = `https://www.figma.com${u.pathname}${u.search}`;
    return out('figma', `https://www.figma.com/embed?embed_host=edvanta&url=${encodeURIComponent(clean)}`, '16:9');
  }

  if (host === 'loom.com' || host === 'www.loom.com') {
    const videoId = ['share', 'embed'].includes(parts[0]) ? parts[1] : null;
    return /^[a-f0-9]{20,40}$/i.test(videoId || '') ? out('loom', `https://www.loom.com/embed/${videoId}`, '16:9') : null;
  }

  if (host === 'wordwall.net') {
    const at = parts.indexOf('embed');
    const embedId = at >= 0 ? parts[at + 1] : null;
    if (!/^[a-f0-9]{16,40}$/i.test(embedId || '')) return null;
    const q = new URLSearchParams();
    for (const k of ['themeId', 'templateId', 'fontStackId']) {
      if (/^\d{1,6}$/.test(u.searchParams.get(k) || '')) q.set(k, u.searchParams.get(k));
    }
    return out('wordwall', `https://wordwall.net/embed/${embedId}${q.toString() ? `?${q}` : ''}`, '4:3');
  }

  if (host === 'quizlet.com') {
    const setId = parts.find((p) => /^\d{4,15}$/.test(p));
    return setId ? out('quizlet', `https://quizlet.com/${setId}/flashcards/embed`, 'libre', 500) : null;
  }

  if (host === 'mentimeter.com' || host === 'www.mentimeter.com') {
    const presId = parts[0] === 'app' && parts[1] === 'presentation' ? parts[2] : null;
    return /^[A-Za-z0-9_-]{8,}$/.test(presId || '') ? out('mentimeter', `https://www.mentimeter.com/app/presentation/${presId}/embed`, '16:9') : null;
  }

  if (host === 'geogebra.org' || host === 'www.geogebra.org') {
    let materialId = null;
    if (['m', 'classic', 'calculator', 'graphing', 'geometry', '3d', 'notes'].includes(parts[0])) materialId = parts[1];
    else if (parts[0] === 'material' && parts[1] === 'iframe' && parts[2] === 'id') materialId = parts[3];
    return /^[A-Za-z0-9]{4,20}$/.test(materialId || '') ? out('geogebra', `https://www.geogebra.org/material/iframe/id/${materialId}`, '4:3') : null;
  }

  if (host === 'desmos.com' || host === 'www.desmos.com') {
    const tool = parts[0];
    const graphId = parts[1];
    if (!['calculator', 'geometry', '3d'].includes(tool) || !/^[a-z0-9]{6,20}$/i.test(graphId || '')) return null;
    return out('desmos', `https://www.desmos.com/${tool}/${graphId}?embed`, '4:3');
  }

  if (isHost(host, 'educaplay.com') && /^([a-z]{2}\.)?educaplay\.com$/.test(host)) {
    const page = ['recursos-educativos', 'learning-resources', 'juego', 'game'].includes(parts[0]) ? parts[1] : null;
    const m = /^(\d{3,12})-([a-z0-9-]{1,120})\.html$/i.exec(page || '');
    return m ? out('educaplay', `https://${host}/juego/${m[1]}-${m[2]}.html`, '4:3') : null;
  }

  if (host === 'learningapps.org' || host === 'www.learningapps.org') {
    if (parts[0] === 'watch') {
      const v = u.searchParams.get('v');
      const app = u.searchParams.get('app');
      if (/^[a-z0-9]{6,20}$/i.test(v || '')) return out('learningapps', `https://learningapps.org/watch?v=${v}`, '4:3');
      if (/^\d{3,12}$/.test(app || '')) return out('learningapps', `https://learningapps.org/watch?app=${app}`, '4:3');
      return null;
    }
    const m = /^(?:view)?(\d{3,12})$/.exec(parts[0] || '');
    return m ? out('learningapps', `https://learningapps.org/watch?app=${m[1]}`, '4:3') : null;
  }

  if (host === 'prezi.com') {
    const [kind, second, third] = parts;
    const preziId = second === 'embed' ? third : second;
    if (!/^[A-Za-z0-9_-]{6,}$/.test(preziId || '')) return null;
    if (kind === 'p') return out('prezi', `https://prezi.com/p/embed/${preziId}/`, '16:9');
    if (kind === 'v') return out('prezi', `https://prezi.com/v/embed/${preziId}/`, '16:9');
    if (kind === 'view') return out('prezi', `https://prezi.com/view/${preziId}/`, '16:9');
    return null;
  }

  if (host === 'open.spotify.com') {
    const rest = parts[0]?.startsWith('intl-') ? parts.slice(1) : parts;
    const [kind, itemId] = rest[0] === 'embed' ? rest.slice(1) : rest;
    if (!['track', 'album', 'playlist', 'episode', 'show', 'artist'].includes(kind) || !/^[A-Za-z0-9]{10,40}$/.test(itemId || '')) return null;
    return out('spotify', `https://open.spotify.com/embed/${kind}/${itemId}`, 'libre', ['track', 'episode'].includes(kind) ? 152 : 352);
  }

  if (host === 'soundcloud.com' || host === 'www.soundcloud.com' || host === 'm.soundcloud.com') {
    if (parts.length < 2 || parts.some((p) => !/^[A-Za-z0-9_-]{1,100}$/.test(p))) return null;
    const track = `https://soundcloud.com/${parts.join('/')}`;
    return out('soundcloud', `https://w.soundcloud.com/player/?url=${encodeURIComponent(track)}&visual=false`, 'libre', parts.includes('sets') ? 450 : 166);
  }

  if (host === 'forms.office.com' || host === 'forms.microsoft.com') {
    if (parts[0] === 'r' && /^[A-Za-z0-9]{6,20}$/.test(parts[1] || '')) {
      return out('microsoft-forms', `https://${host}/r/${parts[1]}?embed=true`, 'libre', 900);
    }
    const formId = u.searchParams.get('id');
    if (/ResponsePage\.aspx$/i.test(u.pathname) && /^[A-Za-z0-9_-]{10,200}$/.test(formId || '')) {
      return out('microsoft-forms', `https://${host}${u.pathname}?id=${formId}&embed=true`, 'libre', 900);
    }
    return null;
  }

  if (host === 'onedrive.live.com') {
    const resid = u.searchParams.get('resid');
    if (!['embed', 'view.aspx', 'redir'].includes((parts[0] || '').toLowerCase()) || !/^[A-Za-z0-9!%._-]{6,80}$/.test(resid || '')) return null;
    const q = new URLSearchParams({ resid });
    for (const k of ['cid', 'authkey', 'em']) {
      const v = u.searchParams.get(k);
      if (v && /^[A-Za-z0-9!%._-]{1,80}$/.test(v)) q.set(k, v);
    }
    q.set('em', '2');
    return out('office', `https://onedrive.live.com/embed?${q}`, '16:9');
  }

  if (isHost(host, 'typeform.com') && /^([a-z0-9-]+\.)?typeform\.com$/.test(host)) {
    const formId = parts[0] === 'to' ? parts[1] : null;
    return /^[A-Za-z0-9]{4,20}$/.test(formId || '') ? out('typeform', `https://form.typeform.com/to/${formId}`, 'libre', 600) : null;
  }

  const video = parseVideoUrl(u.toString());
  if (video?.provider === 'youtube') return out('youtube', `https://www.youtube-nocookie.com/embed/${video.videoId}`, '16:9');
  if (video?.provider === 'vimeo') {
    return out('vimeo', `https://player.vimeo.com/video/${video.videoId}${video.hash ? `?h=${video.hash}` : ''}`, '16:9');
  }
  return null;
}

/** Consejo para un enlace de un servicio conocido que no se puede insertar tal cual. */
function embedHint(raw) {
  let host = '';
  try { host = new URL(String(raw || '').trim()).hostname.toLowerCase(); } catch { return null; }
  if (host === 'wordwall.net') return 'En Wordwall usa «Compartir» → «Insertar» y pega el enlace que empieza por https://wordwall.net/…/embed/.';
  if (host === 'forms.gle' || host === '1drv.ms' || host === 'menti.com' || host === 'www.menti.com') {
    return 'Ese es un enlace corto. Abre el enlace en el navegador y pega la dirección completa que aparece en la barra.';
  }
  if (host.endsWith('sharepoint.com')) return 'Los archivos de SharePoint no se pueden insertar. Comparte el archivo desde OneDrive personal o súbelo a la clase.';
  return null;
}

function webUrl(value, field, label) {
  const raw = text(value, field, label, 2000, false);
  let u;
  try { u = new URL(raw); } catch { throw badRequest(`${label} no es una dirección web válida. Debe empezar por https://`, { field }); }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') {
    throw badRequest(`${label} debe ser una dirección web (https://…).`, { field });
  }
  return u.toString();
}

// ── Validación por tipo ─────────────────────────────────────
// Cada lector devuelve { data, files: [{ fileId, kinds, label }] }.

function fileRef(value, field, label, extensions) {
  return { fileId: idField(value, field, label), extensions, label, field };
}

function imageItem(item, index, { requireAlt = true } = {}) {
  const i = obj(item);
  const decorative = bool(i.decorative, `items.${index}.decorative`, 'Decorativa', { optional: true });
  const alt = text(i.alt, `items.${index}.alt`, 'El texto alternativo', 300);
  if (requireAlt && !decorative && !alt) {
    throw badRequest(`Describe la imagen ${index + 1} (texto alternativo) o márcala como decorativa.`, { field: `items.${index}.alt` });
  }
  return {
    data: { fileId: Number(i.fileId), alt: alt || '', decorative, caption: text(i.caption, `items.${index}.caption`, 'La leyenda', 300) || '' },
    file: fileRef(i.fileId, `items.${index}.fileId`, `La imagen ${index + 1}`, IMAGE_EXT),
  };
}

const READERS = {
  encabezado(d) {
    const align = oneOf(d.align, 'align', 'La alineación', ['left', 'center', 'right'], { optional: true });
    return {
      data: {
        text: text(d.text, 'text', 'El encabezado', 200, false),
        level: int(d.level ?? 2, 'level', 'El nivel', { min: 2, max: 3 }),
        // Omitida = izquierda (así los encabezados de siempre no cambian).
        ...(align && align !== 'left' ? { align } : {}),
      },
      files: [],
    };
  },

  texto(d) {
    return { data: { html: richText(d.html, 'html', 'El texto') }, files: [] };
  },

  imagen(d) {
    const decorative = bool(d.decorative, 'decorative', 'Decorativa', { optional: true });
    const alt = text(d.alt, 'alt', 'El texto alternativo', 300);
    if (!decorative && !alt) {
      throw badRequest('Describe la imagen (texto alternativo) o márcala como decorativa.', { field: 'alt' });
    }
    return {
      data: {
        fileId: Number(d.fileId),
        alt: alt || '',
        decorative,
        caption: text(d.caption, 'caption', 'La leyenda', 300) || '',
        size: oneOf(d.size ?? 'normal', 'size', 'El tamaño', IMAGE_SIZES),
        ...imageAlign(d.align),
      },
      files: [fileRef(d.fileId, 'fileId', 'La imagen', IMAGE_EXT)],
    };
  },

  galeria(d) {
    const items = Array.isArray(d.items) ? d.items : [];
    if (items.length < 2) throw badRequest('Una galería necesita al menos 2 imágenes.', { field: 'items' });
    if (items.length > 30) throw badRequest('Una galería admite como máximo 30 imágenes.', { field: 'items' });
    const parsed = items.map((item, index) => imageItem(item, index));
    return {
      data: {
        items: parsed.map((p) => p.data),
        layout: oneOf(d.layout ?? 'cuadricula', 'layout', 'La presentación', ['cuadricula', 'carrusel']),
      },
      files: parsed.map((p) => p.file),
    };
  },

  video(d) {
    const source = oneOf(d.source ?? 'archivo', 'source', 'El origen del video', ['archivo', 'enlace']);
    const common = {
      title: text(d.title, 'title', 'El título', 200) || '',
      transcriptHtml: sanitizeRichText(d.transcriptHtml) || '',
    };
    if (source === 'archivo') {
      return {
        data: { source, fileId: Number(d.fileId), ...common },
        files: [fileRef(d.fileId, 'fileId', 'El video', VIDEO_EXT)],
      };
    }
    const url = text(d.url, 'url', 'El enlace del video', 2000, false);
    const parsed = parseVideoUrl(url);
    if (!parsed) {
      throw badRequest('Usa un enlace de YouTube o Vimeo (por ejemplo https://www.youtube.com/watch?v=…).', { field: 'url' });
    }
    return { data: { source, url, ...parsed, ...common }, files: [] };
  },

  audio(d) {
    return {
      data: {
        fileId: Number(d.fileId),
        title: text(d.title, 'title', 'El título', 200) || '',
        transcriptHtml: sanitizeRichText(d.transcriptHtml) || '',
      },
      files: [fileRef(d.fileId, 'fileId', 'El audio', AUDIO_EXT)],
    };
  },

  pdf(d) {
    return {
      data: {
        fileId: Number(d.fileId),
        title: text(d.title, 'title', 'El título', 200) || '',
        description: text(d.description, 'description', 'La descripción', 500) || '',
      },
      files: [fileRef(d.fileId, 'fileId', 'El documento', ['pdf'])],
    };
  },

  presentacion(d) {
    const source = oneOf(d.source ?? 'archivo', 'source', 'El origen', ['archivo', 'enlace']);
    const title = text(d.title, 'title', 'El título', 200) || '';
    if (source === 'archivo') {
      return {
        data: { source, fileId: Number(d.fileId), title },
        files: [fileRef(d.fileId, 'fileId', 'La presentación (PDF)', ['pdf'])],
      };
    }
    const url = text(d.url, 'url', 'El enlace de la presentación', 2000, false);
    const parsed = parseSlidesUrl(url);
    if (!parsed) {
      throw badRequest('Usa el enlace para compartir o publicar de Google Slides o de Canva.', { field: 'url' });
    }
    return { data: { source, url, title, ...parsed }, files: [] };
  },

  archivos(d) {
    const items = Array.isArray(d.items) ? d.items : [];
    if (!items.length) throw badRequest('Agrega al menos un archivo.', { field: 'items' });
    if (items.length > 30) throw badRequest('Un bloque admite como máximo 30 archivos.', { field: 'items' });
    const files = [];
    const data = items.map((item, index) => {
      const i = obj(item);
      files.push(fileRef(i.fileId, `items.${index}.fileId`, `El archivo ${index + 1}`, DOWNLOAD_EXT));
      return {
        fileId: Number(i.fileId),
        label: text(i.label, `items.${index}.label`, 'El nombre visible', 200) || '',
        description: text(i.description, `items.${index}.description`, 'La descripción', 300) || '',
      };
    });
    return { data: { title: text(d.title, 'title', 'El título', 200) || '', items: data }, files };
  },

  infografia(d) {
    const longDescriptionHtml = sanitizeRichText(d.longDescriptionHtml);
    const alt = text(d.alt, 'alt', 'El texto alternativo', 300, false);
    return {
      data: {
        fileId: Number(d.fileId),
        alt,
        caption: text(d.caption, 'caption', 'La leyenda', 300) || '',
        // Descripción completa para quien no puede ver la imagen.
        longDescriptionHtml: longDescriptionHtml || '',
      },
      files: [fileRef(d.fileId, 'fileId', 'La infografía', IMAGE_EXT)],
    };
  },

  enlace(d) {
    return {
      data: {
        url: webUrl(d.url, 'url', 'El enlace'),
        title: text(d.title, 'title', 'El título', 200, false),
        description: text(d.description, 'description', 'La descripción', 500) || '',
      },
      files: [],
    };
  },

  destacado(d) {
    return {
      data: {
        tone: oneOf(d.tone ?? 'info', 'tone', 'El estilo', ['info', 'importante', 'advertencia', 'consejo']),
        title: text(d.title, 'title', 'El título', 200) || '',
        html: richText(d.html, 'html', 'El contenido'),
      },
      files: [],
    };
  },

  // HTML propio: no se sanitiza porque el Aula lo muestra aislado en un
  // iframe sandbox sin allow-same-origin (no ve la sesión ni el sitio).
  // Nunca se inserta en una página del sitio.
  html(d) {
    if (d.html !== undefined && d.html !== null && typeof d.html !== 'string') {
      throw badRequest('El HTML del bloque no tiene un formato válido.', { field: 'html' });
    }
    const html = String(d.html ?? '').replace(/\u0000/g, '').trim();
    if (!html) throw badRequest('Escribe o pega el HTML del bloque.', { field: 'html' });
    if (html.length > MAX_CUSTOM_HTML) {
      throw badRequest('El HTML admite como máximo 200.000 caracteres. Divídelo en dos bloques o sube los recursos como archivos.', { field: 'html' });
    }
    const height = d.height === undefined || d.height === null || d.height === ''
      ? null : int(d.height, 'height', 'El alto', { min: 80, max: 4000 });
    return {
      data: {
        html,
        // Lo lee el lector de pantalla al llegar al iframe.
        title: text(d.title, 'title', 'El título del bloque HTML', 200, false),
        height,
      },
      files: [],
    };
  },

  embed(d) {
    const url = text(d.url, 'url', 'El enlace', 2000, false);
    const parsed = parseEmbedUrl(url);
    if (!parsed) {
      throw badRequest(embedHint(url) || EMBED_HELP, { field: 'url' });
    }
    const aspect = oneOf(d.aspect || parsed.aspect, 'aspect', 'La proporción', EMBED_ASPECTS);
    const height = aspect === 'libre'
      ? int(d.height === undefined || d.height === null || d.height === '' ? (parsed.height ?? 480) : d.height, 'height', 'El alto', { min: 120, max: 4000 })
      : null;
    return {
      data: {
        url,
        provider: parsed.provider,
        embedUrl: parsed.embedUrl,
        title: text(d.title, 'title', 'El título', 200) || '',
        aspect,
        height,
      },
      files: [],
    };
  },

  // La clase completa como datos (api/lib/experiencia.js).
  experiencia(d) {
    try {
      return { data: leerExperiencia(d), files: [] };
    } catch (e) {
      if (e instanceof ErrorDeExperiencia) throw badRequest(e.message, { field: e.field });
      throw e;
    }
  },
};

/** Valida el `data` de un bloque (sin consultar la base). */
export function readBlockData(type, input) {
  const def = BLOCK_TYPES[type];
  if (!def) throw badRequest('Ese tipo de bloque no existe.', { field: 'type' });
  if (!def.available || !READERS[type]) {
    throw badRequest(`Los bloques de tipo «${def.label}» todavía no están disponibles.`, { field: 'type' });
  }
  return READERS[type](obj(input));
}

/**
 * Verifica que los archivos existan, estén listos, sean contenido del
 * aula y tengan el formato que el bloque espera.
 */
export async function assertBlockFiles(db, files) {
  if (!files.length) return;
  const ids = [...new Set(files.map((f) => f.fileId))];
  const rows = await many(
    db,
    `SELECT id, extension, status, purpose FROM aula_files
      WHERE id = ANY($1::bigint[]) AND deleted_at IS NULL`,
    [ids],
  );
  const byId = new Map(rows.map((r) => [r.id, r]));
  for (const f of files) {
    const row = byId.get(f.fileId);
    if (!row || row.purpose !== 'contenido') {
      throw badRequest(`${f.label}: no encontramos el archivo. Vuelve a subirlo.`, { field: f.field });
    }
    if (row.status !== 'listo') {
      throw badRequest(`${f.label}: el archivo no terminó de subirse. Espera a que termine o vuelve a subirlo.`, { field: f.field });
    }
    if (!f.extensions.includes(row.extension)) {
      throw badRequest(`${f.label}: el formato ${row.extension.toUpperCase()} no sirve para este bloque.`, { field: f.field });
    }
  }
}

/** Archivos que usa un bloque ya guardado (para copiar y publicar). */
export function blockFileIds(type, data) {
  const d = obj(data);
  switch (type) {
    case 'imagen':
    case 'audio':
    case 'pdf':
    case 'infografia':
      return d.fileId ? [Number(d.fileId)] : [];
    case 'video':
    case 'presentacion':
      return d.source === 'archivo' && d.fileId ? [Number(d.fileId)] : [];
    case 'galeria':
    case 'archivos':
      return (Array.isArray(d.items) ? d.items : []).map((i) => Number(i.fileId)).filter(Boolean);
    default:
      return [];
  }
}

/** ¿Se puede descargar el archivo de este bloque? */
export function blockDownloadable(type, allowDownload) {
  if (type === 'archivos') return true;
  return BLOCK_TYPES[type]?.downloadable ? Boolean(allowDownload) : false;
}

/** Resumen corto de un bloque para listas y avisos. */
export function blockSummary(type, data) {
  const d = obj(data);
  switch (type) {
    case 'encabezado': return d.text || '';
    case 'texto': return htmlToText(d.html).slice(0, 140);
    case 'destacado': return d.title || htmlToText(d.html).slice(0, 140);
    case 'experiencia': return d.gancho?.titulo || '';
    case 'imagen': return d.caption || d.alt || '';
    case 'galeria': return `${(d.items || []).length} imágenes`;
    case 'archivos': return d.title || `${(d.items || []).length} archivos`;
    case 'enlace': return d.title || d.url || '';
    case 'infografia': return d.caption || d.alt || '';
    case 'html': return d.title || 'HTML propio';
    case 'embed': return d.title || EMBED_PROVIDERS[d.provider] || 'Inserción';
    default: return d.title || '';
  }
}
