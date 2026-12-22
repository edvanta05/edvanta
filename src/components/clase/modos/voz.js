/**
 * La voz de la clase: un solo reproductor para toda la página, para que la
 * barra, la hoja y las pantallas muestren siempre lo mismo.
 *
 * No carga el archivo hasta que la persona pulsa «Escuchar», no se reproduce
 * solo, se detiene si empieza un video y recuerda dónde quedó cada clase en
 * este dispositivo. Con la pantalla bloqueada se maneja desde los controles
 * del teléfono (Media Session).
 */
import { useSyncExternalStore } from 'react';

export const VELOCIDADES = [0.75, 1, 1.25, 1.5, 1.75, 2];
const SALTO = 15;
const LLAVE_VELOCIDAD = 'edv-voz-velocidad';
const llaveDe = (clave) => `edv-voz:${clave}`;

const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const guardar = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* sin almacenamiento: no se recuerda */ } };

let audio = null;
let ultimoGuardado = 0;
const vacio = { clave: null, pista: null, fase: 'quieto', t: 0, dur: 0, velocidad: 1, empezada: false };
let estado = vacio;
const oyentes = new Set();

function poner(cambios) {
  estado = { ...estado, ...cambios };
  oyentes.forEach((f) => f());
}
const suscribir = (f) => { oyentes.add(f); return () => oyentes.delete(f); };

/** Lee del estado de la voz; `elegir` debe devolver un valor simple o estable. */
export const useVoz = (elegir) => useSyncExternalStore(suscribir, () => elegir(estado), () => elegir(vacio));
export const estadoDeVoz = () => estado;
export const vozSonando = () => estado.fase === 'sonando';

/** La parte que suena en el segundo t. */
export function parteEn(pista, t) {
  let id = pista?.marcas?.[0]?.[1] ?? null;
  for (const [s, parte] of pista?.marcas || []) { if (s <= t + 0.05) id = parte; else break; }
  return id;
}
export const inicioDe = (pista, parte) => pista?.marcas?.find((m) => m[1] === parte)?.[0] ?? null;
export const parteActual = (e) => (e.pista ? parteEn(e.pista, e.t) : null);

function recordar(forzar = false) {
  if (!estado.clave || !estado.empezada) return;
  if (!forzar && Math.abs(estado.t - ultimoGuardado) < 5) return;
  ultimoGuardado = estado.t;
  guardar(llaveDe(estado.clave), estado.t > 5 && estado.t < estado.dur - 5 ? String(Math.floor(estado.t)) : null);
}

/** Un video y la voz no suenan a la vez. */
function pausarVideos() {
  document.querySelectorAll('video').forEach((v) => v.pause());
  document.querySelectorAll('iframe[src*="youtube"]').forEach((f) => {
    f.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: '' }), new URL(f.src).origin);
  });
}
const alEmpezarVideo = (e) => { if (e.type !== 'play' || e.target?.tagName === 'VIDEO') pausar(); };

function mandosDelTelefono() {
  const ms = typeof navigator !== 'undefined' ? navigator.mediaSession : null;
  if (!ms || typeof MediaMetadata === 'undefined') return;
  const p = estado.pista;
  ms.metadata = new MediaMetadata({
    title: p.titulo, artist: 'Edvanta', album: p.curso || 'Edvanta',
    artwork: p.imagen ? [{ src: new URL(p.imagen, location.origin).href }] : [],
  });
  const pon = (accion, f) => { try { ms.setActionHandler(accion, f); } catch { /* el navegador no la tiene */ } };
  pon('play', () => tocar());
  pon('pause', pausar);
  pon('seekbackward', () => mover(-SALTO));
  pon('seekforward', () => mover(SALTO));
  pon('seekto', (x) => irAlSegundo(x.seekTime));
}

function crear() {
  audio = new Audio();
  audio.preload = 'none';
  audio.addEventListener('timeupdate', () => { if (audio.readyState && estado.fase !== 'cargando') { poner({ t: audio.currentTime }); recordar(); } });
  audio.addEventListener('playing', () => { pausarVideos(); poner({ fase: 'sonando', empezada: true, t: audio.currentTime }); });
  audio.addEventListener('waiting', () => { if (!audio.paused) poner({ fase: 'cargando' }); });
  audio.addEventListener('pause', () => { if (!audio.ended && estado.fase !== 'error') { poner({ fase: 'pausado' }); recordar(true); } });
  audio.addEventListener('durationchange', () => { if (Number.isFinite(audio.duration)) poner({ dur: audio.duration }); });
  audio.addEventListener('ended', () => { poner({ fase: 'fin', t: estado.dur }); guardar(llaveDe(estado.clave), null); });
  audio.addEventListener('error', () => { if (audio.getAttribute('src')) poner({ fase: 'error' }); });
}

/** Deja lista la clase, sin descargar nada. */
export function prepararVoz(clave, pista) {
  if (estado.clave === clave && estado.pista?.url === pista.url) return;
  soltarVoz();
  const t = Number(leer(llaveDe(clave))) || 0;
  const v = Number(leer(LLAVE_VELOCIDAD));
  estado = { ...vacio, clave, pista, t: t < pista.segundos ? t : 0, dur: pista.segundos, velocidad: VELOCIDADES.includes(v) ? v : 1 };
  poner({});
  window.addEventListener('edvanta:video', alEmpezarVideo);
  document.addEventListener('play', alEmpezarVideo, true);
}

export function soltarVoz() {
  if (!estado.clave) return;
  recordar(true);
  window.removeEventListener('edvanta:video', alEmpezarVideo);
  document.removeEventListener('play', alEmpezarVideo, true);
  estado = vacio;
  if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); }
  oyentes.forEach((f) => f());
}

/** Reproduce; con `desde` (segundos), a partir de ahí. */
export function tocar(desde = null) {
  if (!estado.pista) return;
  if (!audio) crear();
  const destino = desde ?? (estado.fase === 'fin' ? 0 : estado.t);
  const nueva = audio.getAttribute('src') !== estado.pista.url || estado.fase === 'error';
  if (nueva) { audio.src = estado.pista.url; audio.load(); }
  audio.playbackRate = estado.velocidad;
  audio.defaultPlaybackRate = estado.velocidad;
  poner({ fase: 'cargando', t: destino, empezada: true });
  const situar = () => { if (Math.abs(audio.currentTime - destino) > 0.3) audio.currentTime = destino; };
  if (audio.readyState >= 1) situar(); else audio.addEventListener('loadedmetadata', situar, { once: true });
  mandosDelTelefono();
  // Si el navegador no deja empezar sin un toque, queda en pausa y lista.
  audio.play().then(() => { if (!audio.paused) poner({ fase: 'sonando' }); }).catch((e) => { if (e?.name === 'NotAllowedError') poner({ fase: 'pausado' }); });
}
export function pausar() { if (audio && !audio.paused) audio.pause(); }
export const alternar = () => (estado.fase === 'sonando' || (estado.fase === 'cargando' && audio && !audio.paused) ? pausar() : tocar());

export function irAlSegundo(s) {
  const t = Math.min(Math.max(0, s), Math.max(0, estado.dur - 0.5));
  if (audio && audio.readyState >= 1 && audio.getAttribute('src')) audio.currentTime = t;
  poner({ t, fase: estado.fase === 'fin' ? 'pausado' : estado.fase });
}
export const mover = (s) => irAlSegundo(estado.t + s);
export function irALaParte(id, sonar = true) {
  const s = inicioDe(estado.pista, id);
  if (s === null) return;
  if (sonar) tocar(s); else irAlSegundo(s);
}
export function ponerVelocidad(v) {
  if (audio) { audio.playbackRate = v; audio.defaultPlaybackRate = v; }
  guardar(LLAVE_VELOCIDAD, String(v));
  poner({ velocidad: v });
}

/** 187 → «3:07» */
export const reloj = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
