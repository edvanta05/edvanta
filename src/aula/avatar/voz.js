/**
 * La voz de la tutora virtual: la del navegador, en español. Cada avatar
 * tiene su ritmo y su tono; si el equipo no trae voces en español, no se
 * ofrece escuchar. Nada de esto sale del navegador ni tiene costo.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

const sintesis = () => (typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null);

const DE_MUJER = /paulina|monica|mónica|sabina|helena|elvira|dalia|salome|salomé|soledad|angelica|angélica|marisol|laura|luciana|female|mujer|google español/i;
const REGION = ['es-CO', 'es-MX', 'es-US', 'es-419', 'es-ES'];

/** En una frase de una respuesta mezclada, si está en inglés: la voz en español no sirve de modelo. */
export const enIngles = (t) => !/[áéíóúñ¿¡]/i.test(t) && (t.match(/\b(the|is|are|am|i'm|it's|what|where|when|who|how|do|does|you|your|my|and|please|thank|have|this|that|to|at|in)\b/gi) || []).length >= 2;

/** La mejor voz en español: de mujer si se reconoce, y de América primero. */
export function elegirVoz(voces) {
  const puntos = (v) => (DE_MUJER.test(v.name) ? 10 : 0) + (REGION.length - ((REGION.indexOf(v.lang.replace('_', '-')) + REGION.length + 1) % (REGION.length + 1)));
  return voces.filter((v) => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => puntos(b) - puntos(a))[0] || null;
}

export function useVoz({ ritmo = 1, tono = 1 } = {}, { ingles = false } = {}) {
  const [voz, setVoz] = useState(null);
  const vozInglesa = useRef(null);
  const [hablando, setHablando] = useState(null);
  const turno = useRef(0);

  useEffect(() => {
    const s = sintesis();
    if (!s) return undefined;
    const leer = () => {
      const voces = s.getVoices();
      const en = voces.filter((v) => /^en[-_]US/i.test(v.lang));
      vozInglesa.current = en.find((v) => /samantha|ava|aria|jenny|zira|female|google us/i.test(v.name)) || en[0] || null;
      setVoz(elegirVoz(voces));
    };
    leer();
    s.addEventListener?.('voiceschanged', leer);
    return () => { s.removeEventListener?.('voiceschanged', leer); s.cancel(); };
  }, []);

  const callar = useCallback(() => { turno.current += 1; sintesis()?.cancel(); setHablando(null); }, []);

  const decir = useCallback((clave, texto) => {
    const s = sintesis();
    if (!s || !voz) return;
    s.cancel();
    turno.current += 1;
    const mio = turno.current;
    // Frase por frase: algunos navegadores cortan los textos largos.
    const frases = texto.match(/[^.!?\n]+[.!?]*\n?/g)?.map((f) => f.trim()).filter(Boolean) || [];
    if (!frases.length) return;
    frases.forEach((f, i) => {
      const u = new window.SpeechSynthesisUtterance(f);
      const suya = (ingles && enIngles(f) && vozInglesa.current) || voz;
      u.voice = suya; u.lang = suya.lang; u.rate = ritmo; u.pitch = tono;
      const fin = () => { if (mio === turno.current && i === frases.length - 1) setHablando(null); };
      u.onend = fin; u.onerror = fin;
      s.speak(u);
    });
    setHablando(clave);
  }, [voz, ritmo, tono, ingles]);

  return { hayVoz: Boolean(voz), hablando, decir, callar };
}

/** Dictar, en los navegadores que lo permiten. `idioma` es el que se espera oír. */
export function useDictado(alTexto, idioma = 'es-CO') {
  const [oyendo, setOyendo] = useState(false);
  const [fallo, setFallo] = useState('');
  const ref = useRef(null);
  const Reconocedor = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
  useEffect(() => () => ref.current?.abort?.(), []);
  const alternar = () => {
    if (oyendo) { ref.current?.stop(); return; }
    setFallo('');
    const r = new Reconocedor();
    r.lang = idioma; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = (e) => alTexto(e.results[0][0].transcript);
    r.onend = () => setOyendo(false);
    r.onerror = (e) => {
      setOyendo(false);
      if (e.error === 'aborted') return;
      setFallo(/not-allowed|service/.test(e.error) ? 'El navegador no tiene permiso para usar el micrófono. Puedes escribir tu respuesta.' : 'No te escuché bien. Intenta de nuevo o escribe tu respuesta.');
    };
    ref.current = r;
    try { r.start(); setOyendo(true); } catch { setFallo('No se pudo abrir el micrófono. Puedes escribir tu respuesta.'); }
  };
  return { puede: Boolean(Reconocedor), oyendo, fallo, alternar };
}

/**
 * Las grabaciones de la tutora: { a: archivo, b: cuánto abre la boca, 20 por segundo }.
 * `nivel()` la dice para este instante; lo lee CaraViva en cada cuadro.
 */
export function useGrabacion(carpeta) {
  const [sonando, setSonando] = useState(false);
  const [falla, setFalla] = useState(false);
  const actual = useRef(null);

  const callar = useCallback(() => { actual.current?.audio.pause(); actual.current = null; setSonando(false); }, []);
  const sonar = useCallback((linea, lento = false) => {
    actual.current?.audio.pause();
    const audio = new Audio(`${carpeta}/${linea.a}.mp3`);
    const mio = { audio, boca: linea.b };
    actual.current = mio;
    audio.playbackRate = lento ? 0.75 : 1;
    const acaba = (mal) => { if (actual.current === mio) { setSonando(false); setFalla(mal); } };
    audio.onended = () => acaba(false);
    audio.onerror = () => acaba(true);
    setFalla(false);
    setSonando(true);
    // Sin un toque previo, el navegador puede negarse a sonar.
    audio.play()?.catch?.(() => acaba(true));
  }, [carpeta]);
  const nivel = useCallback(() => {
    const x = actual.current;
    if (!x || x.audio.paused || x.audio.ended) return 0;
    return Number(x.boca[Math.floor(x.audio.currentTime * 20)] || 0) / 9;
  }, []);
  useEffect(() => () => { actual.current?.audio.pause(); actual.current = null; }, []);
  return { sonando, falla, nivel, sonar, callar };
}
