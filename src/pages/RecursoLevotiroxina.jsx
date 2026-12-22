/**
 * ============================================================
 *  RecursoLevotiroxina.jsx — /recurso/levotiroxina
 *  Guía gratuita en PDF de Feliz Sin Tiroides: formulario, visor y
 *  reseñas de quienes la leyeron.
 * ============================================================
 */

import { useCallback, useEffect, useState } from 'react';
import { BookOpen, Download, FileText, Star } from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import { AvisoSalud, Boton, Cabeza, Heroe, Pg } from '../components/programas/Piezas';
import { apiUrl } from '../config/api';
import { FORM_ENDPOINT, PRIVACY_POLICY_URL } from '../config/fst';
import { getAttribution, trackEvent } from '../utils/analytics';
import { rememberLeadEmail } from '../lib/leadIdentity';
import { updatePageSeo } from '../utils/seo';

const PDF_URL = '/descargas/como-tomar-levotiroxina-correctamente.pdf';
const PDF_FILENAME = 'Como-tomar-la-levotiroxina-correctamente.pdf';
const UNLOCK_KEY = 'recurso_levo_unlocked';
const REVIEW_SLUG = 'recurso-levotiroxina';
const CHECKOUT_COLECCION = 'https://pay.hotmart.com/C99303085S';

// El backend de comentarios de Héctor no tiene campo de estrellas, así que la
// calificación viaja dentro del cuerpo con un marcador ASCII "[5*] texto".
function encodeBody(stars, text) { return `[${stars}*] ${text}`; }
function parseComment(c) {
  const m = /^\[([1-5])\*\]\s?([\s\S]*)$/.exec(c.body || '');
  return { id: c.id, name: c.user_name || 'Anónimo', stars: m ? Number(m[1]) : null, text: m ? m[2] : (c.body || '') };
}

/** Calificación de una reseña, en estrellas y en palabras. */
function Estrellas({ valor }) {
  return (
    <span className="pr-est" role="img" aria-label={`${valor} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map(n => <Star key={n} aria-hidden="true" className={n <= valor ? 'i si' : 'i'} />)}
    </span>
  );
}

export default function RecursoLevotiroxina() {
  const [unlocked, setUnlocked] = useState(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('ok') === '1') {
      try { localStorage.setItem(UNLOCK_KEY, '1'); } catch { /* noop */ }
      return true;
    }
    try { return localStorage.getItem(UNLOCK_KEY) === '1'; } catch { return false; }
  });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const [acepta, setAcepta] = useState(false);
  const [error, setError] = useState('');
  const [justUnlocked, setJustUnlocked] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [rName, setRName] = useState('');
  const [rStars, setRStars] = useState(0);
  const [rText, setRText] = useState('');
  const [rDone, setRDone] = useState(false);
  const [rState, setRState] = useState('idle');
  const [rError, setRError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    return updatePageSeo({
      title: 'Descarga gratis: Cómo tomar la levotiroxina correctamente',
      description: 'Recurso gratuito para organizar la toma de levotiroxina y preparar tus consultas.',
      canonical: 'https://edvanta.co/recurso/levotiroxina',
      robots: 'noindex,follow',
    });
  }, []);

  useEffect(() => {
    let alive = true;
    fetch(apiUrl(`/api/article-comments/${REVIEW_SLUG}`))
      .then(r => (r.ok ? r.json() : { comments: [] }))
      .then(d => { if (alive) setReviews((d.comments || []).filter(c => !c.parent_id).map(parseComment).reverse()); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const download = useCallback(() => {
    const a = document.createElement('a');
    a.href = PDF_URL; a.download = PDF_FILENAME;
    document.body.appendChild(a); a.click(); a.remove();
    trackEvent('free_resource_download', { resource: 'guia_levotiroxina_pdf', action: 'button' });
  }, []);

  const handleGate = async (e) => {
    e.preventDefault();
    setError(''); setState('sending');
    try {
      await fetch(FORM_ENDPOINT, {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, email, interest: 'levotiroxina', consent: acepta, resource: 'guia-como-tomar-levotiroxina', ...getAttribution() }),
      }).catch(() => {});
      rememberLeadEmail(email);
      trackEvent('lead_form_submit', { form: 'guia_levotiroxina_pdf', interest: 'levotiroxina' });
      trackEvent('free_resource_download', { resource: 'guia_levotiroxina_pdf' });
      localStorage.setItem(UNLOCK_KEY, '1');
      setUnlocked(true); setJustUnlocked(true); setState('idle');
      setTimeout(() => document.getElementById('visor')?.scrollIntoView({ behavior: 'smooth' }), 300);
    } catch {
      setError('No se pudo procesar. Intenta de nuevo.'); setState('error');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!rName.trim() || !rText.trim() || !rStars) return;
    setRState('sending'); setRError('');
    try {
      const res = await fetch(apiUrl('/api/article-comments'), {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ article_slug: REVIEW_SLUG, user_name: rName.trim(), body: encodeBody(rStars, rText.trim()), parent_id: null }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.comment) throw new Error('No se pudo publicar.');
      setReviews(prev => [parseComment(data.comment), ...prev]);
      trackEvent('review_submit', { resource: 'guia_levotiroxina_pdf', stars: rStars });
      setRName(''); setRText(''); setRStars(0); setRState('idle'); setRDone(true);
    } catch {
      setRState('error'); setRError('No pudimos publicar tu reseña. Intenta de nuevo en un momento.');
    }
  };

  // Solo calificaciones reales: sin reseñas no se muestra ninguna.
  const conNota = reviews.filter(r => r.stars);
  const avg = conNota.length ? (conNota.reduce((s, r) => s + r.stars, 0) / conNota.length).toFixed(1) : null;

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Heroe
            tipo="foto"
            imagen={{
              src: '/img/pacientes/tiroides-mujer-junto-a-la-ventana.webp',
              srcSet: '/img/pacientes/tiroides-mujer-junto-a-la-ventana-1200.webp 1200w, /img/pacientes/tiroides-mujer-junto-a-la-ventana.webp 1920w',
              movil: '/img/pacientes/tiroides-mujer-junto-a-la-ventana-movil.webp',
              ancho: 1920, alto: 815, alt: 'Una mujer mira por la ventana hacia un jardín en flor',
            }}
            ficha={{ icono: FileText, linea: 'Guía gratuita', destacado: 'PDF para leer y descargar' }}
            migas={[{ to: '/', label: 'Inicio' }, { to: '/feliz-sin-tiroides', label: 'Feliz Sin Tiroides' }, { label: 'Guía gratis' }]}
            icono={BookOpen}
            etiqueta="Guía gratuita en PDF"
            titulo={<>Cómo tomar la levotiroxina <em>correctamente</em></>}
            lead="Una guía práctica sobre horarios, alimentos e interacciones, escrita por una química farmacéutica que vive sin tiroides."
            acciones={unlocked
              ? <Boton onClick={download}>Descargar la guía</Boton>
              : <Boton href="#gate">Quiero la guía gratis</Boton>}
          />
        </Pg>

        {/* La guía: formulario, o visor si ya la pidió */}
        <section id="gate" className="prf-preg">
          {!unlocked ? (
            <div>
              <Pg className="in-pg">
                <div className="s2h">
                  <h2>Recibe la guía</h2>
                  <p>Deja tu nombre y tu correo. El PDF se abre en esta misma página y lo puedes descargar.</p>
                </div>
                <img className="pr-portada" src="/img/portadas/como-tomar-la-levotiroxina-correctamente.webp" alt="Portada de la guía «Cómo tomar la levotiroxina correctamente», de Karla Hernández, química farmacéutica" width="800" height="1200" loading="lazy" decoding="async" />
              </Pg>
              <div className="in-form prf-form">
                <h3>Tu guía en PDF</h3>
                <p>Es gratis.</p>
                <form onSubmit={handleGate}>
                  <label htmlFor="guia-nombre">Tu nombre</label>
                  <input id="guia-nombre" autoComplete="given-name" value={name} onChange={e => setName(e.target.value)} />
                  <label htmlFor="guia-correo">Tu correo</label>
                  <input id="guia-correo" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
                  <label className="prf-acepto">
                    <input type="checkbox" required checked={acepta} onChange={e => setAcepta(e.target.checked)} />
                    <span>
                      He leído y autorizo el tratamiento de mis datos para recibir el recurso solicitado y comunicaciones educativas de Feliz Sin Tiroides. Consulta la{' '}
                      <a href={PRIVACY_POLICY_URL}>política de privacidad</a>.
                    </span>
                  </label>
                  {error && <p role="alert" className="prf-error">{error}</p>}
                  <button type="submit" className="prf-bt" disabled={state === 'sending'}>
                    {state === 'sending' ? 'Preparando tu descarga…' : 'Descargar la guía gratis'}
                    <Download aria-hidden="true" />
                  </button>
                  <small>Puedes darte de baja cuando quieras.</small>
                </form>
              </div>
            </div>
          ) : (
            <Pg className="in-pg pr-visor" id="visor">
              <div className="pr-cab">
                <div className="s2h">
                  <h2>Tu guía en PDF</h2>
                  <p role="status">{justUnlocked ? 'Listo, ya puedes leerla aquí o descargarla.' : 'Léela aquí o descárgala.'}</p>
                </div>
                <Boton onClick={download}>Descargar PDF</Boton>
              </div>
              <iframe src={`${PDF_URL}#view=FitH`} title="Guía cómo tomar la levotiroxina" loading="lazy" />
            </Pg>
          )}
        </section>

        <Pg>
          <section className="s2">
            <div className="wrap pr-dos pr-dos--par">
              <div>
                <Cabeza titulo="Quién la escribió" />
                <div className="pr-autora">
                  <img src="/img/karla-real.jpg" alt="Karla Hernández" width="224" height="224" loading="lazy" decoding="async" />
                  <div>
                    <h3>Karla Hernández</h3>
                    <small>Química farmacéutica y paciente sin tiroides</small>
                    <p>Sé lo confuso que es empezar con la levotiroxina. Por eso reuní en esta guía, en lenguaje claro, lo que conviene saber para tomarla bien.</p>
                  </div>
                </div>
              </div>
              <div>
                <Cabeza titulo="Si quieres seguir leyendo" />
                <div className="pr-libro">
                  <img src="/img/portadas/coleccion-bienestar-tiroideo.webp" alt="Portada de la Colección Bienestar Tiroideo desde 0" width="800" height="1200" loading="lazy" decoding="async" />
                  <div>
                    <h3>Colección Bienestar Tiroideo</h3>
                    <p>Alimentación, síntomas del día a día, organización del tratamiento y cómo leer tus laboratorios (TSH, T4 y T3).</p>
                    <a className="lk" href={CHECKOUT_COLECCION} target="_blank" rel="noopener noreferrer sponsored">Ver la colección en Hotmart</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Pg>

        {/* Reseñas de lectores */}
        <section id="resenas" className="prf-preg prf-preg--lila">
          <div>
            <Pg className="in-pg">
              <div className="s2h">
                <h2>{reviews.length ? 'Reseñas de lectores' : '¿Ya la leíste?'}</h2>
                {avg && <p>{avg} de 5 en {conNota.length} {conNota.length === 1 ? 'reseña' : 'reseñas'}.</p>}
                {reviews.length === 0 && <p>Todavía no hay reseñas. Cuéntanos qué te pareció.</p>}
              </div>
              {reviews.length > 0 && (
                <ul className="pr-res">
                  {reviews.map(r => (
                    <li key={r.id}>
                      <p>{r.text}</p>
                      <div><b>{r.name}</b>{r.stars && <Estrellas valor={r.stars} />}</div>
                    </li>
                  ))}
                </ul>
              )}
            </Pg>
            <div className="in-form prf-form">
              <h3>{rDone ? 'Gracias por tu reseña' : 'Escribe tu reseña'}</h3>
              {rDone ? <p role="status">Ya aparece en la lista.</p> : (
                <>
                  <p>Se publica con el nombre que escribas.</p>
                  <form onSubmit={submitReview}>
                    <fieldset className="prf-estrellas">
                      <legend>Tu calificación</legend>
                      {[1, 2, 3, 4, 5].map(n => (
                        <label key={n} className={n <= rStars ? 'si' : undefined}>
                          <input type="radio" name="estrellas" required value={n} checked={rStars === n} onChange={() => setRStars(n)} aria-label={n === 1 ? '1 estrella' : `${n} estrellas`} />
                          <Star aria-hidden="true" />
                        </label>
                      ))}
                    </fieldset>
                    <label htmlFor="resena-nombre">Tu nombre</label>
                    <input id="resena-nombre" required value={rName} onChange={e => setRName(e.target.value)} />
                    <label htmlFor="resena-texto">Tu opinión</label>
                    <textarea id="resena-texto" required rows={3} value={rText} onChange={e => setRText(e.target.value)} />
                    {rError && <p role="alert" className="prf-error">{rError}</p>}
                    <button type="submit" className="prf-bt" disabled={rState === 'sending'}>
                      {rState === 'sending' ? 'Publicando…' : 'Publicar reseña'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        <Pg>
          <AvisoSalud>
            La guía es educativa. No cambies tu dosis ni tu horario sin hablar antes con tu profesional de salud.
          </AvisoSalud>
        </Pg>
      </main>
      <FstFooter />
    </div>
  );
}
