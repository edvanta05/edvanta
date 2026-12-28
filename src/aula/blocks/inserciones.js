/**
 * Inserciones (bloque `embed`) y enlaces de video y presentaciones.
 *
 * El servidor decide: `parseEmbedUrl` de api/lib/aula/blocks.js acepta
 * solo una lista cerrada de servicios y arma `embedUrl` al guardar
 * (CONTRATO.md, punto 3.3). Estas funciones son su copia para el
 * navegador: sirven para la vista previa mientras se escribe y para
 * avisar antes de guardar si un enlace no es de un servicio conocido.
 */

export const ASPECTOS = [
  { valor: '16:9', etiqueta: 'Horizontal 16:9', ratio: '16 / 9' },
  { valor: '4:3', etiqueta: 'Clásico 4:3', ratio: '4 / 3' },
  { valor: '1:1', etiqueta: 'Cuadrado 1:1', ratio: '1 / 1' },
  { valor: '9:16', etiqueta: 'Vertical 9:16', ratio: '9 / 16' },
  { valor: 'libre', etiqueta: 'Alto fijo', ratio: null },
];

export const ALTO_EMBED_MIN = 120;
export const ALTO_EMBED_MAX = 4000;

/** Servicios aceptados, con el nombre que ve quien escribe. */
export const PROVEEDORES = {
  'google-docs': 'Documentos de Google',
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

export const nombreProveedor = (p) => PROVEEDORES[p] || 'Servicio externo';

function url(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    return u.protocol === 'https:' || u.protocol === 'http:' ? u : null;
  } catch { return null; }
}

const hostDe = (u) => u.hostname.toLowerCase().replace(/^(www\.|m\.)/, '');

// ── Video (copia de parseVideoUrl del servidor) ─────────────

export function parseVideoUrl(raw) {
  const u = url(raw);
  if (!u) return null;
  const host = hostDe(u);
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

/** Miniatura de un video de YouTube (o null). */
export const miniaturaYoutube = (videoId) => (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null);

// ── Presentaciones (copia de parseSlidesUrl del servidor) ────

export function parseSlidesUrl(raw) {
  const u = url(raw);
  if (!u || u.protocol !== 'https:') return null;
  const host = u.hostname.toLowerCase();
  if (host === 'docs.google.com') {
    const published = /^\/presentation\/d\/e\/([A-Za-z0-9_-]{20,})/.exec(u.pathname);
    if (published) return { provider: 'google', embedUrl: `https://docs.google.com/presentation/d/e/${published[1]}/embed?start=false&loop=false` };
    const shared = /^\/presentation\/d\/([A-Za-z0-9_-]{20,})/.exec(u.pathname);
    if (shared) return { provider: 'google', embedUrl: `https://docs.google.com/presentation/d/${shared[1]}/embed?start=false&loop=false` };
    return null;
  }
  if (host === 'www.canva.com' || host === 'canva.com') {
    const m = /^\/design\/([A-Za-z0-9_-]{6,})(?:\/([A-Za-z0-9_-]{6,}))?\/(?:view|watch)/.exec(u.pathname);
    if (!m) return null;
    return { provider: 'canva', embedUrl: `https://www.canva.com/design/${m[1]}${m[2] ? `/${m[2]}` : ''}/view?embed` };
  }
  return null;
}

// ── Inserciones ─────────────────────────────────────────────
// Copia literal de parseEmbedUrl y embedHint de api/lib/aula/blocks.js
// (el servidor no se puede importar en el navegador: usa la base de datos).
// Si el servidor cambia la lista, se cambia aquí también.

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

  if (host === 'view.genial.ly' || host === 'genial.ly' || host === 'app.genial.ly') {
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
export function embedHint(raw) {
  let host = '';
  try { host = new URL(String(raw || '').trim()).hostname.toLowerCase(); } catch { return null; }
  if (host === 'wordwall.net') return 'En Wordwall usa «Compartir» → «Insertar» y pega el enlace que empieza por https://wordwall.net/…/embed/.';
  if (host === 'forms.gle' || host === '1drv.ms' || host === 'menti.com' || host === 'www.menti.com') {
    return 'Ese es un enlace corto. Abre el enlace en el navegador y pega la dirección completa que aparece en la barra.';
  }
  if (host.endsWith('sharepoint.com')) return 'Los archivos de SharePoint no se pueden insertar. Comparte el archivo desde OneDrive personal o súbelo a la clase.';
  return null;
}

/** Proporción CSS de una inserción (o null si el alto es fijo). */
export function proporcion(aspect) {
  return ASPECTOS.find((a) => a.valor === aspect)?.ratio ?? '16 / 9';
}
