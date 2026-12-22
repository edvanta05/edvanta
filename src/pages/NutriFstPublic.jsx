/**
 * ============================================================
 *  NutriFstPublic.jsx — /nutrifst
 *  NutriFST IA público: motor local, sin sesión requerida.
 *  Misma base de conocimiento y seguridad clínica que la app.
 * ============================================================
 */

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircleQuestion, ShieldCheck } from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import { LevelBadge } from '../components/fstApp/ui';
import { AvisoSalud, Boton, Heroe, Pg } from '../components/programas/Piezas';
import { analyzeQuestion, uid } from '../lib/fstApp/nutrifst';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import { trackFstClick } from '../lib/fstClicks';
import { waLink } from '../config/links';

const suggestionChips = [
  '¿Puedo tomar café?',
  '¿El calcio interfiere con mi levotiroxina?',
  'Hazme un menú para esta semana',
  'Cocina con lo que tengo: pollo, arroz, huevo',
  'Analiza este plato: arroz, pollo, ensalada',
  '¿Qué puedo desayunar?',
];

const greeting = {
  brief: 'Hola, soy NutriFST. Pregúntame sobre alimentos, interacciones con levotiroxina, menús, suplementos, síntomas y organización de tu tratamiento.',
  level: 'verde',
  evidence: [],
};

/** Las referencias que trae la respuesta (el motor ya las entrega completas). */
function Referencias({ items = [] }) {
  if (!items.length) return null;
  return (
    <details>
      <summary>{items.length === 1 ? 'Ver la referencia' : `Ver las ${items.length} referencias`}</summary>
      <ul>
        {items.map(r => (
          <li key={r.pmid || r.doi || r.title}>
            <strong>{r.title}</strong> {r.authors} {r.source}, {r.year}.{r.doi && ` DOI: ${r.doi}.`}{r.pmid && ` PMID: ${r.pmid}.`}
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function NutriFstPublic() {
  const [messages, setMessages] = useState([
    { id: uid('msg'), role: 'assistant', content: greeting.brief, level: 'verde', evidence: [] },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    trackEvent('page_view', { page_name: 'nutrifst_public' });
    trackFstClick({ section: 'nutrifst', element: 'page_view', label: 'Página NutriFST' });
    return updatePageSeo({
      title: 'NutriFST IA | Preguntas sobre alimentación y levotiroxina | Feliz Sin Tiroides',
      description: 'NutriFST IA responde tus dudas de alimentación, interacciones con levotiroxina, menús y suplementos con evidencia verificable.',
      canonical: 'https://edvanta.co/nutrifst',
      image: 'https://edvanta.co/img/feliz-sin-tiroides-hero-v2.webp',
    });
  }, []);

  // La última respuesta queda a la vista sin mover la página.
  useEffect(() => {
    const lista = listRef.current;
    if (lista && messages.length > 1) lista.scrollTop = lista.scrollHeight;
  }, [messages, typing]);

  const send = text => {
    const question = (text ?? input).trim();
    if (!question || typing) return;
    setInput('');
    setTyping(true);
    setMessages(current => [...current, { id: uid('msg'), role: 'user', content: question }]);
    window.setTimeout(() => {
      const answer = analyzeQuestion(question, {});
      setMessages(current => [...current, {
        id: uid('msg'), role: 'assistant', content: answer.brief, level: answer.level, evidence: answer.evidence,
      }]);
      setTyping(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Heroe
            imagen={{
              src: '/img/feliz-sin-tiroides-hero-v2.webp', ancho: 1440, alto: 960, encuadre: '70% center',
              alt: 'Una mujer escribe en su cuaderno junto a un plato de fruta y un vaso de agua',
            }}
            ficha={{ icono: ShieldCheck, linea: 'Sin crear cuenta', destacado: 'Pregunta y lee la respuesta' }}
            migas={[{ to: '/', label: 'Inicio' }, { to: '/feliz-sin-tiroides', label: 'Feliz Sin Tiroides' }, { label: 'NutriFST' }]}
            icono={MessageCircleQuestion}
            etiqueta="NutriFST"
            titulo={<>Resuelve tus dudas de alimentación <em>y levotiroxina</em></>}
            lead="Pregúntale a NutriFST por alimentos, interacciones, menús y suplementos. Son respuestas educativas ya preparadas, con sus referencias cuando las hay."
            acciones={<Boton href="#preguntar">Hacer una pregunta</Boton>}
          />
        </Pg>

        <section id="preguntar" className="prf-preg">
          <div>
            <Pg className="in-pg">
              <div className="s2h"><h2>¿Qué quieres saber?</h2></div>
              <p className="pr-prueba">Prueba con una de estas:</p>
              <div className="pr-fil">
                {suggestionChips.map(chip => <button key={chip} type="button" onClick={() => send(chip)}>{chip}</button>)}
              </div>
              <p className="pr-cuidado"><strong>NutriFST no diagnostica, no modifica dosis ni reemplaza a tu profesional de salud.</strong> Ante una emergencia, busca atención médica inmediata.</p>
            </Pg>

            <div className="prf-chat" role="region" aria-label="Chat con NutriFST">
              <div ref={listRef} className="prf-chat__l" role="log" aria-live="polite" tabIndex={0}>
                {messages.map(message => (
                  <div key={message.id} className={message.role === 'user' ? 'yo' : 'ella'}>
                    <p>{message.content}</p>
                    {message.role === 'assistant' && message.evidence !== undefined && message.id !== messages[0].id && (
                      <>
                        <LevelBadge level={message.level} />
                        <Referencias items={message.evidence} />
                      </>
                    )}
                  </div>
                ))}
                {typing && <div className="ella"><p>Escribiendo…</p></div>}
              </div>
              <form onSubmit={event => { event.preventDefault(); send(); }}>
                <input
                  type="text"
                  value={input}
                  onChange={event => setInput(event.target.value)}
                  placeholder="Escribe tu pregunta"
                  aria-label="Tu pregunta sobre alimentación o levotiroxina"
                />
                <button type="submit" disabled={typing || !input.trim()} aria-label="Enviar pregunta"><ArrowRight aria-hidden="true" /></button>
              </form>
            </div>
          </div>
        </section>

        <Pg>
          <section className="s2 dk pr-sigue">
            <div className="wrap">
              <div>
                <h2>Guarda tus preguntas y tus registros</h2>
                <p>Con tu cuenta de Feliz Sin Tiroides anotas tu medicación y tus síntomas, y preparas un reporte para tu consulta.</p>
              </div>
              <div className="act">
                <Boton
                  to="/fst-app?modo=registro"
                  tono="w"
                  onClick={() => {
                    trackEvent('hero_cta_click', { cta: 'crear_cuenta', location: 'nutrifst_public' });
                    trackFstClick({ section: 'nutrifst', element: 'cta_crear_cuenta', label: 'Crear mi cuenta', destination: '/fst-app?modo=registro' });
                  }}
                >
                  Crear mi cuenta gratis
                </Boton>
                <Boton
                  href={waLink('Hola, tengo una duda sobre NutriFST de Feliz Sin Tiroides.')}
                  externo
                  tono="s"
                  onClick={() => trackFstClick({ section: 'nutrifst', element: 'cta_whatsapp', label: 'Hablar con Karla' })}
                >
                  Hablar con Karla
                </Boton>
              </div>
            </div>
          </section>
          <AvisoSalud>
            NutriFST IA es una herramienta educativa. No sustituye valoración, diagnóstico, tratamiento ni seguimiento por profesionales de salud.{' '}
            <Link to="/descargo-medico">Ver descargo médico</Link>
          </AvisoSalud>
        </Pg>
      </main>
      <FstFooter />
    </div>
  );
}
