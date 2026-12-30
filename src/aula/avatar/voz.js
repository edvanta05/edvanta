/**
 * La voz de la tutora virtual: la del navegador, en español. Cada avatar
 * tiene su ritmo y su tono; si el equipo no trae voces en español, no se
 * ofrece escuchar. Nada de esto sale del navegador ni tiene costo.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

const sintesis = () => (typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window ? window.speechSynthesis : null);

const DE_MUJER = /paulina|monica|mónica|sabina|helena|elvira|dalia|salome|salomé|soledad|angelica|angélica|marisol|laura|luciana|female|mujer|google español/i;
const REGION = ['es-CO', 'es-MX', 'es-US', 'es-419', 'es-ES'];

/** La mejor voz en español: de mujer si se reconoce, y de América primero. */
export function elegirVoz(voces) {
  const puntos = (v) => (DE_MUJER.test(v.name) ? 10 : 0) + (REGION.length - ((REGION.indexOf(v.lang.replace('_', '-')) + REGION.length + 1) % (REGION.length + 1)));
  return voces.filter((v) => /^es([-_]|$)/i.test(v.lang)).sort((a, b) => puntos(b) - puntos(a))[0] || null;
}

export function useVoz({ ritmo = 1, tono = 1 } = {}) {
  const [voz, setVoz] = useState(null);
  const [hablando, setHablando] = useState(null);
  const turno = useRef(0);

  useEffect(() => {
    const s = sintesis();
    if (!s) return undefined;
    const leer = () => setVoz(elegirVoz(s.getVoices()));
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
      u.voice = voz; u.lang = voz.lang; u.rate = ritmo; u.pitch = tono;
      const fin = () => { if (mio === turno.current && i === frases.length - 1) setHablando(null); };
      u.onend = fin; u.onerror = fin;
      s.speak(u);
    });
    setHablando(clave);
  }, [voz, ritmo, tono]);

  return { hayVoz: Boolean(voz), hablando, decir, callar };
}

/** Dictar la pregunta, en los navegadores que lo permiten. */
export function useDictado(alTexto) {
  const [oyendo, setOyendo] = useState(false);
  const ref = useRef(null);
  const Reconocedor = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
  useEffect(() => () => ref.current?.abort?.(), []);
  const alternar = () => {
    if (oyendo) { ref.current?.stop(); return; }
    const r = new Reconocedor();
    r.lang = 'es-CO'; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = (e) => alTexto(e.results[0][0].transcript);
    r.onend = () => setOyendo(false);
    r.onerror = () => setOyendo(false);
    ref.current = r;
    r.start();
    setOyendo(true);
  };
  return { puede: Boolean(Reconocedor), oyendo, alternar };
}
