/**
 * Cómo ve el participante cada bloque de una clase. Lo usan la vista
 * previa del administrador y el reproductor del curso.
 *
 * `files` trae nombre, tamaño y formato de los archivos del bloque.
 * `onMedia` (opcional) recibe lo que pasa en videos y audios:
 *   onMedia(block, { type: 'meta' | 'time' | 'seek' | 'pause' | 'ended', current, duration, playing })
 * `positions` (opcional) indica dónde retomar cada video: { [blockId]: segundos }.
 * `modoAutoria` muestra lo que solo ve autoría (sugerencias de imagen de una
 * experiencia); lo usan la vista previa y la vista en vivo de Edvanta Docs.
 */
import { lazy, Suspense, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, ChevronLeft, ChevronRight, Download, ExternalLink, FileText, Info, Lightbulb, Megaphone, X, ZoomIn,
} from 'lucide-react';
import { fileUrl } from '../api';
import { fmtBytes } from '../labels';
import { Button, IconButton } from '../ui/Button';
import { Modal } from '../ui/Dialog';
import { RichText } from '../ui/RichText';
import { Spinner } from '../ui/States';
import { PosterDeVideo } from '../../components/clase/piezas';
import { videosPrimero } from './orden';
import { ALTO_INICIAL, HTML_SANDBOX, altoDelMensaje, altoValido, srcdocDeHtml } from './htmlPropio';
import { ALTO_EMBED_MAX, ALTO_EMBED_MIN, nombreProveedor, proporcion } from './inserciones';

const PdfViewer = lazy(() => import('./PdfViewer'));
const ExperienciaDeClase = lazy(() => import('../../components/experiencia/ExperienciaDeClase'));

const fileOf = (files, id) => (id ? files?.[id] || files?.[String(id)] || null : null);

function Transcript({ html, label = 'Transcripción' }) {
  if (!html) return null;
  return (
    <details className="group mt-2 rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white">
      <summary className="cursor-pointer select-none px-4 py-2.5 text-sm font-semibold text-[var(--aula-primary)]">{label}</summary>
      <div className="border-t border-[var(--aula-border)] px-4 py-2"><RichText html={html} /></div>
    </details>
  );
}

function DownloadButton({ fileId, file, label = 'Descargar' }) {
  return (
    <Button size="sm" variant="secondary" icon={Download} href={fileUrl(fileId, { download: true })}>
      {label}{file?.size ? <span className="font-normal text-[var(--aula-muted)]"> · {fmtBytes(file.size)}</span> : null}
    </Button>
  );
}

// ── Medios ──────────────────────────────────────────────────

const RESUME_MIN_S = 5;

function MediaFile({ kind, block, fileId, file, onMedia, startAt = 0 }) {
  const ref = useRef(null);
  const Tag = kind === 'video' ? 'video' : 'audio';
  const emit = (type) => {
    const el = ref.current;
    if (!el || !onMedia) return;
    onMedia(block, {
      type,
      current: el.currentTime,
      duration: Number.isFinite(el.duration) ? el.duration : 0,
      playing: !el.paused && !el.ended,
    });
  };
  return (
    <Tag
      ref={ref}
      src={fileUrl(fileId)}
      controls
      preload="metadata"
      playsInline
      controlsList={block.allowDownload ? undefined : 'nodownload'}
      onContextMenu={block.allowDownload ? undefined : (e) => e.preventDefault()}
      onLoadedMetadata={() => {
        const el = ref.current;
        // Retoma donde quedó la persona (salvo que ya estuviera casi al final).
        if (el && startAt > RESUME_MIN_S && el.duration && startAt < el.duration - RESUME_MIN_S) el.currentTime = startAt;
        emit('meta');
      }}
      onPlay={() => emit('time')}
      onTimeUpdate={() => emit('time')}
      onSeeking={() => emit('seek')}
      onPause={() => emit('pause')}
      onEnded={() => emit('ended')}
      className={kind === 'video' ? 'aspect-video w-full rounded-[var(--aula-radius)] bg-black' : 'w-full'}
      aria-label={block.data.title || file?.name || (kind === 'video' ? 'Video' : 'Audio')}
    >
      Tu navegador no puede reproducir este {kind === 'video' ? 'video' : 'audio'}.
    </Tag>
  );
}

const YOUTUBE_ORIGINS = ['https://www.youtube-nocookie.com', 'https://www.youtube.com'];
const VIMEO_ORIGIN = 'https://player.vimeo.com';

/**
 * YouTube y Vimeo, con su protocolo de mensajes (sin cargar scripts de
 * terceros): así se sabe cuánto del video se reproduce.
 */
function EmbeddedVideo({ block, onMedia, startAt = 0, autoplay = false }) {
  const { data } = block;
  const ref = useRef(null);
  const frameId = useId();
  const [start] = useState(() => (startAt > RESUME_MIN_S ? Math.floor(startAt) : 0));
  const youtube = data.provider === 'youtube';
  // En refs: aunque el padre se vuelva a dibujar, el oyente no se reinicia.
  const onMediaRef = useRef(onMedia);
  const blockRef = useRef(block);
  onMediaRef.current = onMedia;
  blockRef.current = block;
  const tracked = Boolean(onMedia);
  const src = youtube
    ? `https://www.youtube-nocookie.com/embed/${data.videoId}?rel=0&modestbranding=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}${start ? `&start=${start}` : ''}${autoplay ? '&autoplay=1' : ''}`
    : `https://player.vimeo.com/video/${data.videoId}?dnt=1${data.hash ? `&h=${data.hash}` : ''}${start ? `#t=${start}s` : ''}`;

  useEffect(() => {
    const iframe = ref.current;
    if (!tracked || !iframe) return undefined;
    let duration = 0;
    let state = -1;
    let heard = false;
    const emit = (type, current) => onMediaRef.current?.(blockRef.current, {
      type, current: Number(current) || 0, duration, playing: state === 1,
    });
    const send = (message, origin) => iframe.contentWindow?.postMessage(JSON.stringify(message), origin);
    const listen = () => send({ event: 'listening', id: frameId, channel: 'widget' }, YOUTUBE_ORIGINS[0]);

    const onMessage = (e) => {
      if (e.source !== iframe.contentWindow) return;
      let msg;
      try { msg = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
      if (!msg || typeof msg !== 'object') return;
      if (youtube && YOUTUBE_ORIGINS.includes(e.origin)) {
        heard = true;
        const info = msg.info && typeof msg.info === 'object' ? msg.info : {};
        if (info.duration > 0) duration = info.duration;
        if (typeof info.playerState === 'number' && info.playerState !== state) {
          state = info.playerState;
          if (state === 2) emit('pause', info.currentTime);
          if (state === 0) emit('ended', info.currentTime ?? duration);
        }
        if (typeof info.currentTime === 'number') emit('time', info.currentTime);
      } else if (!youtube && e.origin === VIMEO_ORIGIN) {
        const d = msg.data || {};
        if (d.duration > 0) duration = d.duration;
        if (msg.event === 'ready') {
          ['play', 'pause', 'ended', 'seeked', 'timeupdate'].forEach((value) => send({ method: 'addEventListener', value }, VIMEO_ORIGIN));
        } else if (msg.event === 'play') {
          state = 1;
        } else if (msg.event === 'timeupdate') {
          emit('time', d.seconds);
        } else if (msg.event === 'seeked') {
          emit('seek', d.seconds);
        } else if (msg.event === 'pause') {
          state = 2;
          emit('pause', d.seconds);
        } else if (msg.event === 'ended') {
          state = 0;
          emit('ended', d.seconds ?? duration);
        }
      }
    };

    window.addEventListener('message', onMessage);
    let timer = null;
    if (youtube) {
      iframe.addEventListener('load', listen);
      // Hasta que el reproductor responda, se le vuelve a avisar que escuchamos.
      timer = setInterval(() => { if (heard) clearInterval(timer); else listen(); }, 1500);
    }
    return () => {
      window.removeEventListener('message', onMessage);
      iframe.removeEventListener('load', listen);
      clearInterval(timer);
    };
  }, [frameId, tracked, youtube]);

  return (
    <div className="aspect-video w-full overflow-hidden rounded-[var(--aula-radius)] bg-black">
      <iframe
        ref={ref}
        src={src}
        title={data.title || (youtube ? 'Video de YouTube' : 'Video de Vimeo')}
        className="h-full w-full"
        loading="lazy"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        data-provider={data.provider}
      />
    </div>
  );
}

/**
 * Crédito de un video de YouTube: el canal (si la API lo trae) y la
 * licencia estándar de YouTube (api/lib/videos-youtube.js).
 */
function CreditoYoutube({ data }) {
  const c = data.credito || {};
  const enlace = 'underline underline-offset-2';
  return (
    <p className="text-xs leading-5 text-[var(--aula-muted,#5b6475)]">
      {data.disponible === false && <strong className="mr-1 text-[var(--aula-danger,#b42318)]">Este video no está disponible en YouTube.</strong>}
      Video de{' '}
      {c.canal
        ? (c.canalUrl ? <a className={enlace} href={c.canalUrl} target="_blank" rel="nofollow noopener noreferrer">{c.canal}</a> : c.canal)
        : 'su autor'}{' '}
      en YouTube ·{' '}
      <a className={enlace} href={c.licenciaUrl || 'https://www.youtube.com/t/terms'} target="_blank" rel="nofollow noopener noreferrer">
        {c.licencia || 'Licencia estándar de YouTube'}
      </a>
      {' '}· Los derechos del video son de su autor.
    </p>
  );
}

function VideoBlock({ block, files, onMedia, startAt }) {
  const { data } = block;
  const file = fileOf(files, data.fileId);
  return (
    <figure className="flex flex-col gap-2">
      {data.source === 'archivo'
        ? <MediaFile kind="video" block={block} fileId={data.fileId} file={file} onMedia={onMedia} startAt={startAt} />
        : <EmbeddedVideo block={block} onMedia={onMedia} startAt={startAt} />}
      {(data.title || (block.allowDownload && data.source === 'archivo')) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold">{data.title}</span>
          {block.allowDownload && data.source === 'archivo' && <DownloadButton fileId={data.fileId} file={file} />}
        </figcaption>
      )}
      {data.provider === 'youtube' && data.credito && <CreditoYoutube data={data} />}
      <Transcript html={data.transcriptHtml} />
    </figure>
  );
}

/**
 * Un video de la clase en el reproductor del curso (diseño «Curso y
 * clase»): el de YouTube muestra su imagen y se carga al tocarlo, con el
 * mismo registro de avance de siempre. Los de Vimeo y los archivos traen
 * su propio reproductor. Va dentro de .c-raiz.
 */
export function VideoDeClase({ block, files, onMedia, startAt }) {
  const { data } = block;
  const [activo, setActivo] = useState(false);
  const file = fileOf(files, data.fileId);
  const youtube = data.source !== 'archivo' && data.provider === 'youtube';
  const c = data.credito || {};
  const titulo = data.title || 'Video de la clase';
  return (
    <div>
      <figure className="c-vd">
        {data.source === 'archivo'
          ? <MediaFile kind="video" block={block} fileId={data.fileId} file={file} onMedia={onMedia} startAt={startAt} />
          : youtube && !activo
            ? <PosterDeVideo videoId={data.videoId} titulo={titulo} canal={c.canal} onReproducir={() => setActivo(true)} />
            : <EmbeddedVideo block={block} onMedia={onMedia} startAt={startAt} autoplay={youtube} />}
      </figure>
      {youtube ? (
        <p className="c-cr">
          {data.disponible === false && <strong>Este video no está disponible en YouTube. </strong>}
          Video de{' '}
          {c.canal
            ? (c.canalUrl ? <a href={c.canalUrl} target="_blank" rel="nofollow noopener noreferrer">{c.canal}</a> : c.canal)
            : 'su autor'}{' '}
          en YouTube. <a href={c.licenciaUrl || 'https://www.youtube.com/t/terms'} target="_blank" rel="nofollow noopener noreferrer">{c.licencia || 'Licencia estándar de YouTube'}</a>.
          {' '}Los derechos del video son de su autor.
        </p>
      ) : (data.title || (block.allowDownload && data.source === 'archivo')) && (
        <p className="c-cr">
          {data.title}
          {block.allowDownload && data.source === 'archivo' && (
            <>{data.title && '. '}<a href={fileUrl(data.fileId, { download: true })}>Descargar el video{file?.size ? ` (${fmtBytes(file.size)})` : ''}</a></>
          )}
        </p>
      )}
      {data.transcriptHtml && (
        <details className="c-tr"><summary>Transcripción</summary><div><RichText html={data.transcriptHtml} /></div></details>
      )}
    </div>
  );
}

function AudioBlock({ block, files, onMedia, startAt }) {
  const { data } = block;
  const file = fileOf(files, data.fileId);
  return (
    <figure className="flex flex-col gap-2 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-4">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold">{data.title || 'Audio'}</span>
        {block.allowDownload && <DownloadButton fileId={data.fileId} file={file} />}
      </figcaption>
      <MediaFile kind="audio" block={block} fileId={data.fileId} file={file} onMedia={onMedia} startAt={startAt} />
      <Transcript html={data.transcriptHtml} />
    </figure>
  );
}

// ── Imágenes ────────────────────────────────────────────────

// Tamaño y alineación de una imagen (CONTRATO.md, punto 3.3). Sin tamaño
// se ve como siempre: normal y centrada.
const IMAGEN_ANCHO = { pequena: 'max-w-sm', normal: 'max-w-3xl', ancho: 'w-full', completa: 'w-full' };
const IMAGEN_LADO = { centro: 'mx-auto', izquierda: 'mr-auto', derecha: 'ml-auto' };

function ImageBlock({ block, files }) {
  const { data } = block;
  const size = IMAGEN_ANCHO[data.size] ? data.size : 'normal';
  const lado = size === 'ancho' || size === 'completa' ? '' : (IMAGEN_LADO[data.align] || IMAGEN_LADO.centro);
  const completa = size === 'completa';
  return (
    <figure className={`flex w-full flex-col gap-2 ${IMAGEN_ANCHO[size]} ${lado}`} data-size={size} data-align={data.align || undefined}>
      <img
        src={fileUrl(data.fileId)}
        alt={data.decorative ? '' : data.alt}
        loading="lazy"
        decoding="async"
        className={completa
          ? 'w-full bg-white object-cover'
          : 'w-full rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white object-contain'}
      />
      {(data.caption || block.allowDownload) && (
        <figcaption className={`flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--aula-muted)] ${data.align === 'derecha' && !completa ? 'text-right' : ''}`}>
          <span>{data.caption}</span>
          {block.allowDownload && <DownloadButton fileId={data.fileId} file={fileOf(files, data.fileId)} />}
        </figcaption>
      )}
    </figure>
  );
}

function Lightbox({ items, index, onClose, onIndex, allowDownload, files }) {
  const item = items[index];
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, onIndex]);
  if (!item) return null;
  return (
    <Modal open onClose={onClose} title={`Imagen ${index + 1} de ${items.length}`} size="xl"
      footer={(
        <>
          {allowDownload && <DownloadButton fileId={item.fileId} file={fileOf(files, item.fileId)} />}
          <span className="flex-1" />
          <Button variant="secondary" icon={ChevronLeft} onClick={() => onIndex((index - 1 + items.length) % items.length)}>Anterior</Button>
          <Button variant="secondary" iconRight={ChevronRight} onClick={() => onIndex((index + 1) % items.length)}>Siguiente</Button>
        </>
      )}>
      <figure className="flex flex-col items-center gap-2">
        <img src={fileUrl(item.fileId)} alt={item.decorative ? '' : item.alt} className="max-h-[65vh] w-auto rounded-[var(--aula-radius-sm)] object-contain" />
        {item.caption && <figcaption className="text-sm text-[var(--aula-muted)]">{item.caption}</figcaption>}
      </figure>
    </Modal>
  );
}

function GalleryBlock({ block, files }) {
  const { data } = block;
  const items = data.items || [];
  const [open, setOpen] = useState(null);
  const [current, setCurrent] = useState(0);
  if (!items.length) return null;

  if (data.layout === 'carrusel') {
    const item = items[current];
    return (
      <section aria-roledescription="carrusel" aria-label="Galería de imágenes" className="flex flex-col gap-2">
        <div className="relative overflow-hidden rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white">
          <figure aria-roledescription="diapositiva" aria-label={`${current + 1} de ${items.length}`} className="flex flex-col items-center">
            <img src={fileUrl(item.fileId)} alt={item.decorative ? '' : item.alt} className="max-h-[480px] w-full object-contain" />
            {item.caption && <figcaption className="w-full px-4 py-2 text-sm text-[var(--aula-muted)]">{item.caption}</figcaption>}
          </figure>
          <IconButton icon={ChevronLeft} label="Imagen anterior" variant="secondary" onClick={() => setCurrent((current - 1 + items.length) % items.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90" />
          <IconButton icon={ChevronRight} label="Imagen siguiente" variant="secondary" onClick={() => setCurrent((current + 1) % items.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90" />
        </div>
        <div className="flex items-center justify-center gap-1.5">
          {items.map((it, i) => (
            <button key={`${it.fileId}-${i}`} type="button" onClick={() => setCurrent(i)} aria-label={`Ver imagen ${i + 1}`} aria-current={i === current || undefined}
              className={`h-2.5 rounded-full transition-all ${i === current ? 'w-6 bg-[var(--aula-primary)]' : 'w-2.5 bg-[var(--aula-border-strong)]'}`} />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Imagen {current + 1} de {items.length}</p>
      </section>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Galería de imágenes">
        {items.map((item, i) => (
          <li key={`${item.fileId}-${i}`}>
            <figure className="flex flex-col gap-1">
              <button type="button" onClick={() => setOpen(i)} className="group relative block overflow-hidden rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white"
                aria-label={`Ampliar imagen ${i + 1}${item.alt ? `: ${item.alt}` : ''}`}>
                <img src={fileUrl(item.fileId)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-[1.03]" />
                <span className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-[var(--aula-primary)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
              {item.caption && <figcaption className="text-xs text-[var(--aula-muted)]">{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} allowDownload={block.allowDownload} files={files} />
      )}
    </>
  );
}

function InfographicBlock({ block, files }) {
  const { data } = block;
  const [zoomed, setZoomed] = useState(false);
  return (
    <figure className="flex flex-col gap-2">
      <button type="button" onClick={() => setZoomed(true)} className="group relative block overflow-hidden rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white"
        aria-label={`Ampliar infografía: ${data.alt}`}>
        <img src={fileUrl(data.fileId)} alt={data.alt} loading="lazy" className="max-h-[640px] w-full object-contain" />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--aula-primary)] shadow">
          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" /> Ampliar
        </span>
      </button>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--aula-muted)]">
        <span>{data.caption}</span>
        {block.allowDownload && <DownloadButton fileId={data.fileId} file={fileOf(files, data.fileId)} />}
      </figcaption>
      <Transcript html={data.longDescriptionHtml} label="Descripción completa de la infografía" />
      {zoomed && (
        <Modal open onClose={() => setZoomed(false)} title={data.caption || 'Infografía'} size="xl">
          <div className="max-h-[75vh] overflow-auto">
            <img src={fileUrl(data.fileId)} alt={data.alt} className="h-auto min-w-full max-w-none" style={{ width: '160%' }} />
          </div>
        </Modal>
      )}
    </figure>
  );
}

// ── Documentos y enlaces ───────────────────────────────────

function PdfBlock({ block, mode }) {
  const { data } = block;
  return (
    <div className="flex flex-col gap-2">
      <Suspense fallback={<div className="flex h-60 items-center justify-center rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)]"><Spinner label="Preparando el visor…" /></div>}>
        <PdfViewer fileId={data.fileId} title={data.title} canDownload={block.allowDownload} mode={mode} />
      </Suspense>
      {data.description && <p className="text-sm text-[var(--aula-muted)]">{data.description}</p>}
    </div>
  );
}

function SlidesBlock({ block }) {
  const { data } = block;
  if (data.source === 'archivo') return <PdfBlock block={block} mode="presentacion" />;
  return (
    <figure className="flex flex-col gap-2">
      <div className="aspect-video w-full overflow-hidden rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white">
        <iframe src={data.embedUrl} title={data.title || 'Presentación'} className="h-full w-full" loading="lazy" allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin" />
      </div>
      {data.title && <figcaption className="text-sm font-semibold">{data.title}</figcaption>}
    </figure>
  );
}

function FilesBlock({ block, files }) {
  const { data } = block;
  return (
    <section className="rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white">
      <h3 className="border-b border-[var(--aula-border)] px-4 py-3 text-base font-bold">{data.title || 'Material para descargar'}</h3>
      <ul className="divide-y divide-[var(--aula-border)]">
        {(data.items || []).map((item, i) => {
          const file = fileOf(files, item.fileId);
          return (
            <li key={`${item.fileId}-${i}`} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--aula-radius-sm)] bg-[var(--aula-primary-soft)] text-xs font-bold uppercase text-[var(--aula-primary)]">
                {file?.extension || <FileText className="h-5 w-5" aria-hidden="true" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{item.label || file?.name || 'Archivo'}</p>
                {item.description && <p className="text-xs text-[var(--aula-muted)]">{item.description}</p>}
              </div>
              <Button size="sm" variant="secondary" icon={Download} href={fileUrl(item.fileId, { download: true })}
                aria-label={`Descargar ${item.label || file?.name || 'archivo'}${file?.size ? ` (${fmtBytes(file.size)})` : ''}`}>
                {file?.size ? fmtBytes(file.size) : 'Descargar'}
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function LinkBlock({ block }) {
  const { data } = block;
  let host = '';
  try { host = new URL(data.url).hostname.replace(/^www\./, ''); } catch { /* enlace inválido: no se muestra el dominio */ }
  return (
    <a href={data.url} target="_blank" rel="noopener noreferrer"
      className="group flex items-start gap-4 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-4 transition-colors hover:border-[var(--aula-primary)]">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--aula-radius-sm)] bg-[var(--aula-secondary-soft)] text-[var(--aula-secondary)]">
        <ExternalLink className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-[var(--aula-primary)] group-hover:underline">{data.title}</span>
        {data.description && <span className="mt-0.5 block text-sm text-[var(--aula-muted)]">{data.description}</span>}
        {host && <span className="mt-1 block text-xs text-[var(--aula-subtle)]">{host} · se abre en otra pestaña</span>}
      </span>
    </a>
  );
}

// ── HTML propio e inserciones ──────────────────────────────

/**
 * HTML propio: SIEMPRE en un iframe aislado (sandbox sin allow-same-origin,
 * con srcdoc). Nunca se inserta en el DOM del sitio. Con alto automático,
 * el documento avisa su alto y el iframe se ajusta.
 */
export function HtmlPropio({ data, className = '' }) {
  const ref = useRef(null);
  const fijo = altoValido(data?.height);
  const [alto, setAlto] = useState(fijo || ALTO_INICIAL);
  const srcDoc = useMemo(() => srcdocDeHtml(data?.html || '', { medirAlto: !fijo }), [data?.html, fijo]);

  useEffect(() => {
    if (fijo) { setAlto(fijo); return undefined; }
    const onMessage = (e) => {
      if (!ref.current || e.source !== ref.current.contentWindow) return;
      const a = altoDelMensaje(e.data);
      if (a) setAlto(a);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [fijo]);

  return (
    <iframe
      ref={ref}
      title={data?.title || 'Contenido interactivo'}
      sandbox={HTML_SANDBOX}
      srcDoc={srcDoc}
      referrerPolicy="no-referrer"
      style={{ height: `${alto}px` }}
      className={`block w-full rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white ${className}`}
      data-bloque="html"
    />
  );
}

function HtmlBlock({ block }) {
  return <HtmlPropio data={block.data} />;
}

/** Página de un servicio conocido (Genially, Canva, H5P…) dentro de la clase. */
export function Insercion({ data, className = '' }) {
  const libre = data?.aspect === 'libre';
  const alto = Math.min(ALTO_EMBED_MAX, Math.max(ALTO_EMBED_MIN, Number(data?.height) || 480));
  const vertical = data?.aspect === '9:16';
  if (!data?.embedUrl) {
    return (
      <p className="rounded-[var(--aula-radius)] border border-dashed border-[var(--aula-border-strong)] px-4 py-3 text-sm text-[var(--aula-muted)]">
        Esta inserción todavía no tiene una dirección válida.
      </p>
    );
  }
  return (
    <div
      className={`w-full overflow-hidden rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white ${vertical ? 'mx-auto max-w-sm' : ''} ${className}`}
      style={libre ? { height: `${alto}px` } : { aspectRatio: proporcion(data.aspect) }}
    >
      <iframe
        src={data.embedUrl}
        title={data.title || nombreProveedor(data.provider)}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="fullscreen; clipboard-write; encrypted-media; picture-in-picture"
        allowFullScreen
        className="h-full w-full border-0"
        data-provider={data.provider || undefined}
      />
    </div>
  );
}

function EmbedBlock({ block }) {
  const { data } = block;
  return (
    <figure className="flex flex-col gap-2">
      <Insercion data={data} />
      {(data.title || data.url) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--aula-muted)]">
          <span className="font-semibold text-[var(--aula-text)]">{data.title}</span>
          {data.url && (
            <a href={data.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[var(--aula-primary)] underline-offset-2 hover:underline">
              Abrir en {nombreProveedor(data.provider)} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}

export const CALLOUT = {
  info: { icon: Info, box: 'border-[#C9D6F2] bg-[var(--aula-info-soft)]', text: 'text-[var(--aula-info)]', label: 'Información' },
  importante: { icon: Megaphone, box: 'border-[#D9D2F5] bg-[var(--aula-accent-soft)]', text: 'text-[#5E51A8]', label: 'Importante' },
  advertencia: { icon: AlertTriangle, box: 'border-[#F5DDAD] bg-[var(--aula-warning-soft)]', text: 'text-[var(--aula-warning)]', label: 'Advertencia' },
  consejo: { icon: Lightbulb, box: 'border-[#BEE6E3] bg-[var(--aula-secondary-soft)]', text: 'text-[var(--aula-success)]', label: 'Consejo' },
};

function CalloutBlock({ block }) {
  const { data } = block;
  const tone = CALLOUT[data.tone] || CALLOUT.info;
  const Icon = tone.icon;
  return (
    <aside aria-label={data.title || tone.label} className={`flex gap-3 rounded-[var(--aula-radius-lg)] border px-4 py-3 ${tone.box}`}>
      <Icon className={`mt-1 h-5 w-5 shrink-0 ${tone.text}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-bold ${tone.text}`}>{data.title || tone.label}</p>
        <RichText html={data.html} className="text-[0.95rem] [&>*:first-child]:mt-1" />
      </div>
    </aside>
  );
}

export function BlockView({ block, files, onMedia, startAt, modoAutoria, onAvance }) {
  const { data } = block;
  switch (block.type) {
    case 'encabezado': {
      const align = ['center', 'right'].includes(data.align) ? { textAlign: data.align } : undefined;
      return data.level === 3
        ? <h3 className="text-xl font-bold text-[var(--aula-text)]" style={align}>{data.text}</h3>
        : <h2 className="text-2xl font-extrabold text-[var(--aula-primary)]" style={align}>{data.text}</h2>;
    }
    case 'texto': return <RichText html={data.html} />;
    case 'imagen': return <ImageBlock block={block} files={files} />;
    case 'galeria': return <GalleryBlock block={block} files={files} />;
    case 'video': return <VideoBlock block={block} files={files} onMedia={onMedia} startAt={startAt} />;
    case 'audio': return <AudioBlock block={block} files={files} onMedia={onMedia} startAt={startAt} />;
    case 'pdf': return <PdfBlock block={block} mode="documento" />;
    case 'presentacion': return <SlidesBlock block={block} />;
    case 'archivos': return <FilesBlock block={block} files={files} />;
    case 'infografia': return <InfographicBlock block={block} files={files} />;
    case 'enlace': return <LinkBlock block={block} />;
    case 'destacado': return <CalloutBlock block={block} />;
    case 'html': return <HtmlBlock block={block} />;
    case 'embed': return <EmbedBlock block={block} />;
    case 'experiencia':
      return (
        <Suspense fallback={<div className="flex justify-center py-10"><Spinner /></div>}>
          <ExperienciaDeClase data={data} idBase={`clase-${block.id}`} modoAutoria={Boolean(modoAutoria)} onAvance={onAvance} />
        </Suspense>
      );
    default:
      return (
        <p className="flex items-center gap-2 rounded-[var(--aula-radius)] border border-dashed border-[var(--aula-border-strong)] px-4 py-3 text-sm text-[var(--aula-muted)]">
          <X className="h-4 w-4" aria-hidden="true" /> Este contenido todavía no se puede mostrar.
        </p>
      );
  }
}

/**
 * Todos los bloques de una clase, con el espaciado de lectura. Los videos
 * van primero; si `videoEnEscenario` trae el id del que ya se ve arriba,
 * aquí no se repite.
 */
export function BlockList({ blocks, files, onMedia, positions, videoEnEscenario = null, onAvance, modoAutoria }) {
  const orden = videosPrimero(blocks).filter((b) => b.id !== videoEnEscenario);
  if (!orden.length) return null;
  return (
    <div className="c-bl">
      {orden.map((b) => (
        <div key={b.id} id={`bloque-${b.id}`} className={b.type === 'video' ? 'pg c-ov' : undefined}>
          {b.type === 'video'
            ? <VideoDeClase block={b} files={files} onMedia={onMedia} startAt={positions?.[b.id]} />
            : <BlockView block={b} files={files} onMedia={onMedia} startAt={positions?.[b.id]} onAvance={onAvance} modoAutoria={modoAutoria} />}
        </div>
      ))}
    </div>
  );
}
