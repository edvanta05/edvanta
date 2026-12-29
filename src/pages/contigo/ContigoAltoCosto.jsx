/**
 * ContigoAltoCosto.jsx — /contigo/alto-costo
 *
 * Programa para pacientes y cuidadores con enfermedades de alto costo.
 * El registro pide autorizaciones separadas (Ley 1581 de 2012 y
 * Decreto 1377 de 2013): solo la de datos personales es necesaria, y
 * contar la condición o el medicamento es opcional y exige una
 * autorización expresa propia. Mientras la API no esté activa, el
 * formulario lo dice y no envía nada.
 *
 * Rendimiento: las guías y las fichas de medicamentos salen de los
 * datos de artículos (unos 100 KB). Se cargan cuando la sección está
 * por verse, no con la página.
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Check, ClipboardList, Clock, HeartPulse, Lock, Pill, ShieldCheck, Users,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Aviso, Boton, Icono, ListaSi, Migas, Nota, Pasos, Pg, Preguntas, SeccionFormulario,
} from '../../components/contigo/PacientesPg';
import {
  ALTO_COSTO, CONDICIONES_ALTO_COSTO, NECESIDADES_ALTO_COSTO, FINALIDADES_ALTO_COSTO,
} from '../../data/edvanta/contigoAltoCosto';
import { apiUrl } from '../../config/api';
import { updatePageSeo } from '../../utils/seo';
import { useFicha } from '../../lib/contenidoStudio';

export const DEPARTAMENTOS = [
  'Amazonas', 'Antioquia', 'Arauca', 'Atlántico', 'Bogotá D.C.', 'Bolívar', 'Boyacá', 'Caldas', 'Caquetá',
  'Casanare', 'Cauca', 'Cesar', 'Chocó', 'Córdoba', 'Cundinamarca', 'Guainía', 'Guaviare', 'Huila', 'La Guajira',
  'Magdalena', 'Meta', 'Nariño', 'Norte de Santander', 'Putumayo', 'Quindío', 'Risaralda',
  'San Andrés y Providencia', 'Santander', 'Sucre', 'Tolima', 'Valle del Cauca', 'Vaupés', 'Vichada',
  'Fuera de Colombia',
];

const campo = 'mt-1 w-full rounded-xl border border-edvanta-border bg-white px-3.5 py-2.5 text-[15px] text-edvanta-deep focus:border-edvanta-tealdark focus:outline-none focus:ring-2 focus:ring-edvanta-tealdark/20';

function Casilla({ checked, onChange, titulo, texto, obligatoria, disabled }) {
  return (
    <label className={`flex gap-3 rounded-2xl border p-4 ${checked ? 'border-edvanta-tealdark bg-edvanta-mint/50' : 'border-edvanta-border bg-white'} ${disabled ? 'opacity-60' : 'cursor-pointer'}`}>
      <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-edvanta-tealdark" checked={checked} onChange={(e) => onChange(e.target.checked)} disabled={disabled} />
      <span>
        <span className="block font-bold text-edvanta-deep">
          {titulo} {obligatoria ? <span className="text-xs font-semibold text-edvanta-tealdark">(necesaria para registrarte)</span> : <span className="text-xs font-semibold text-edvanta-muted">(opcional)</span>}
        </span>
        <span className="mt-1 block text-sm leading-6 text-edvanta-muted">{texto}</span>
      </span>
    </label>
  );
}

function FormularioAltoCosto() {
  const [estado, setEstado] = useState({ cargando: true, activo: false });
  const [f, setF] = useState({
    nombre: '', email: '', celular: '', departamento: '', rol: 'paciente', necesidades: [],
    contarCondicion: false, condicion: '', medicamento: '', eps: '', sitio_web: '',
    autorizaciones: Object.fromEntries(FINALIDADES_ALTO_COSTO.map((a) => [a.slug, false])),
  });
  const [envio, setEnvio] = useState({ enviando: false, ok: false, error: '' });

  useEffect(() => {
    let vivo = true;
    fetch(apiUrl('/api/contigo/alto-costo/estado'))
      .then((r) => (r.ok ? r.json() : { activo: false }))
      .then((d) => { if (vivo) setEstado({ cargando: false, activo: Boolean(d.activo) }); })
      .catch(() => { if (vivo) setEstado({ cargando: false, activo: false }); });
    return () => { vivo = false; };
  }, []);

  const set = (clave, valor) => setF((prev) => ({ ...prev, [clave]: valor }));
  const autorizar = (slug, valor) => setF((prev) => ({ ...prev, autorizaciones: { ...prev.autorizaciones, [slug]: valor } }));
  const alternarNecesidad = (slug) => setF((prev) => ({
    ...prev,
    necesidades: prev.necesidades.includes(slug) ? prev.necesidades.filter((n) => n !== slug) : [...prev.necesidades, slug],
  }));

  const sensibles = FINALIDADES_ALTO_COSTO.find((a) => a.slug === 'datos_sensibles');
  const otras = FINALIDADES_ALTO_COSTO.filter((a) => a.slug !== 'datos_sensibles');
  const puedeEnviar = estado.activo && !envio.enviando && f.autorizaciones.datos_personales
    && (!f.contarCondicion || f.autorizaciones.datos_sensibles);

  async function enviar(e) {
    e.preventDefault();
    if (!puedeEnviar) return;
    setEnvio({ enviando: true, ok: false, error: '' });
    const params = new URLSearchParams(window.location.search);
    const cuerpo = {
      nombre: f.nombre,
      email: f.email,
      celular: f.celular,
      departamento: f.departamento,
      rol: f.rol,
      necesidades: f.necesidades,
      sitio_web: f.sitio_web,
      autorizaciones: { ...f.autorizaciones, datos_sensibles: f.contarCondicion && f.autorizaciones.datos_sensibles },
      fuente: window.location.pathname,
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      ...(f.contarCondicion && f.autorizaciones.datos_sensibles
        ? { condicion: f.condicion, medicamento: f.medicamento, eps: f.eps }
        : {}),
    };
    try {
      const r = await fetch(apiUrl('/api/contigo/alto-costo/registro'), {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(cuerpo),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || d.mensaje || 'No pudimos guardar tu registro.');
      setEnvio({ enviando: false, ok: true, error: '' });
    } catch (err) {
      setEnvio({ enviando: false, ok: false, error: err.message });
    }
  }

  if (envio.ok) {
    return (
      <div className="rounded-2xl border border-edvanta-tealdark bg-edvanta-mint/50 p-6" role="status">
        <p className="flex items-center gap-2 font-display text-xl font-extrabold text-edvanta-deep">
          <Check className="h-6 w-6 text-edvanta-tealdark" aria-hidden="true" /> Revisa tu correo
        </p>
        <p className="mt-2 text-[15px] leading-7 text-edvanta-muted">
          Te enviamos un enlace personal para confirmar tu registro y gestionar tus datos y autorizaciones cuando quieras.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="space-y-8" noValidate>
      {!estado.cargando && !estado.activo && (
        <div className="rounded-2xl border border-[#d9d3f3] bg-edvanta-lilac p-4 text-sm leading-6 text-edvanta-deep" role="note">
          <strong>El registro todavía no está abierto.</strong> Estamos terminando la revisión legal del programa. Puedes leer cómo funcionará
          y, mientras tanto, conocer las <Link className="font-bold text-edvanta-tealdark underline" to="/contigo/rutas">rutas de Edvanta Contigo</Link>.
        </div>
      )}

      <fieldset>
        <legend className="font-display text-lg font-extrabold text-edvanta-deep">1. Sobre ti</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-edvanta-deep">Nombre
            <input className={campo} value={f.nombre} onChange={(e) => set('nombre', e.target.value)} autoComplete="given-name" required />
          </label>
          <label className="text-sm font-semibold text-edvanta-deep">Correo
            <input className={campo} type="email" value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" required />
          </label>
          <label className="text-sm font-semibold text-edvanta-deep">Celular <span className="font-normal text-edvanta-muted">(opcional)</span>
            <input className={campo} type="tel" value={f.celular} onChange={(e) => set('celular', e.target.value)} autoComplete="tel" />
          </label>
          <label className="text-sm font-semibold text-edvanta-deep">Departamento <span className="font-normal text-edvanta-muted">(opcional)</span>
            <select className={campo} value={f.departamento} onChange={(e) => set('departamento', e.target.value)}>
              <option value="">Elige uno</option>
              {DEPARTAMENTOS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-3" role="radiogroup" aria-label="Me registro como">
          {[['paciente', 'Soy paciente'], ['cuidador', 'Cuido a un paciente']].map(([valor, texto]) => (
            <label key={valor} className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-bold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-edvanta-tealdark ${f.rol === valor ? 'border-edvanta-tealdark bg-edvanta-mint/50 text-edvanta-deep' : 'border-edvanta-border text-edvanta-muted'}`}>
              <input type="radio" name="rol" value={valor} className="sr-only" checked={f.rol === valor} onChange={() => set('rol', valor)} />
              {texto}
            </label>
          ))}
        </div>
        <input type="text" name="sitio_web" value={f.sitio_web} onChange={(e) => set('sitio_web', e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-extrabold text-edvanta-deep">2. ¿En qué te ayudamos?</legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {NECESIDADES_ALTO_COSTO.map((n) => (
            <label key={n.slug} className="flex cursor-pointer items-start gap-2 rounded-xl border border-edvanta-border p-3 text-sm leading-6 text-edvanta-deep">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-edvanta-tealdark" checked={f.necesidades.includes(n.slug)} onChange={() => alternarNecesidad(n.slug)} />
              {n.texto}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-extrabold text-edvanta-deep">3. Tu condición y tu medicamento <span className="text-sm font-semibold text-edvanta-muted">(opcional)</span></legend>
        <p className="mt-2 text-sm leading-6 text-edvanta-muted">
          Son datos sensibles. No estás obligado a contarlos y puedes usar el programa sin ellos. Si los compartes, te enviaremos contenido de tu condición.
        </p>
        <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm font-bold text-edvanta-deep">
          <input type="checkbox" className="h-4 w-4 accent-edvanta-tealdark" checked={f.contarCondicion} onChange={(e) => set('contarCondicion', e.target.checked)} />
          Quiero contar mi condición y mi medicamento
        </label>
        {f.contarCondicion && (
          <div className="mt-4 space-y-4">
            <Casilla checked={f.autorizaciones.datos_sensibles} onChange={(v) => autorizar('datos_sensibles', v)} titulo={sensibles.titulo} texto={sensibles.texto} />
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="text-sm font-semibold text-edvanta-deep">Condición
                <select className={campo} value={f.condicion} onChange={(e) => set('condicion', e.target.value)} disabled={!f.autorizaciones.datos_sensibles}>
                  <option value="">Elige una</option>
                  {CONDICIONES_ALTO_COSTO.map((c) => <option key={c.slug} value={c.slug}>{c.nombre}</option>)}
                </select>
              </label>
              <label className="text-sm font-semibold text-edvanta-deep">Medicamento
                <input className={campo} value={f.medicamento} onChange={(e) => set('medicamento', e.target.value)} disabled={!f.autorizaciones.datos_sensibles} />
              </label>
              <label className="text-sm font-semibold text-edvanta-deep">EPS
                <input className={campo} value={f.eps} onChange={(e) => set('eps', e.target.value)} disabled={!f.autorizaciones.datos_sensibles} />
              </label>
            </div>
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-extrabold text-edvanta-deep">4. Tus autorizaciones</legend>
        <p className="mt-2 text-sm leading-6 text-edvanta-muted">
          Cada uso de tus datos tiene su casilla. Solo la primera es necesaria. Puedes cambiarlas cuando quieras desde el enlace que te enviaremos. Lee la{' '}
          <Link to="/privacidad" className="font-bold text-edvanta-tealdark underline">política de tratamiento de datos</Link>.
        </p>
        <div className="mt-4 space-y-3">
          {otras.map((a) => (
            <Casilla key={a.slug} checked={f.autorizaciones[a.slug]} onChange={(v) => autorizar(a.slug, v)} titulo={a.titulo} texto={a.texto} obligatoria={a.obligatoria} />
          ))}
        </div>
      </fieldset>

      {envio.error && <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800" role="alert">{envio.error}</p>}

      <button type="submit" disabled={!puedeEnviar} className="ed-btn ed-btn--primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-50">
        {envio.enviando ? 'Enviando…' : 'Registrarme en Contigo Alto Costo'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

/**
 * Las guías por enfermedad y las fichas «para qué sirve», en orden
 * alfabético. Los datos llegan cuando la sección se acerca a la
 * pantalla (o enseguida, si el navegador no sabe observarla).
 */
function useGuiasYFichas(ref) {
  const [datos, setDatos] = useState(null);
  useEffect(() => {
    let vivo = true;
    let observador;
    const cargar = () => {
      Promise.all([import('../../data/articulosCondiciones'), import('../../data/articulosAltoCosto')])
        .then(([c, a]) => {
          if (!vivo) return;
          setDatos({
            guias: c.ARTICULOS_CONDICIONES.map((g) => ({ slug: g.slug, nombre: g.title.split(':')[0] })),
            fichas: a.ARTICULOS_ALTO_COSTO
              .map((f) => ({ slug: f.slug, nombre: f.title.split(':')[0] }))
              .sort((x, y) => x.nombre.localeCompare(y.nombre, 'es')),
          });
        })
        .catch(() => {});
    };
    if (typeof IntersectionObserver === 'undefined' || !ref.current) cargar();
    else {
      observador = new IntersectionObserver((entradas) => {
        if (entradas.some((e) => e.isIntersecting)) { observador.disconnect(); cargar(); }
      }, { rootMargin: '1200px 0px' });
      observador.observe(ref.current);
    }
    return () => { vivo = false; observador?.disconnect(); };
  }, [ref]);
  return datos;
}

function Medicamentos() {
  const ref = useRef(null);
  const datos = useGuiasYFichas(ref);
  return (
    <div ref={ref}>
      <section className="s2 te dr2" id="medicamentos">
        <div className="wrap">
          <div className="s2h">
            <h2>Guías por enfermedad</h2>
            <p>Síntomas, tratamiento, medicamentos y cómo acceder al tratamiento en Colombia, con una lista para tu próxima cita.</p>
          </div>
          <ul className="pc-temas pc-reserva" aria-busy={!datos}>
            {datos?.guias.map((g) => (
              <li key={g.slug}>
                <Link to={`/articulos/${g.slug}`}><b>{g.nombre}</b><Icono de={BookOpen} /><em>Síntomas, tratamiento y medicamentos</em></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="s2" id="fichas">
        <div className="wrap">
          <div className="s2h">
            <h2>Fichas de medicamentos de alto costo</h2>
            <p>
              Para qué sirve cada medicamento, cómo se aplica o se toma, sus efectos secundarios y cuándo consultar, con la ficha técnica como fuente.
              {datos && ` Son ${datos.fichas.length} fichas del equipo editorial de Edvanta, revisadas por Karla Hernández, química farmacéutica.`}
            </p>
          </div>
          <ul className="pc-chips pc-reserva" aria-busy={!datos}>
            {datos?.fichas.map((f) => (
              <li key={f.slug}><Link to={`/articulos/${f.slug}`}>{f.nombre}</Link></li>
            ))}
          </ul>
          <div className="act">
            <Boton to="/articulos/categoria/medicamentos-de-alto-costo" tono="s">Ver todas las fichas</Boton>
          </div>
        </div>
      </section>
    </div>
  );
}

const ICONOS_OFRECE = { BookOpen, Pill, ClipboardList, Users };

export default function ContigoAltoCosto() {
  const programa = useFicha('contigo', 'contigo/alto-costo', ALTO_COSTO);
  useEffect(() => {
    updatePageSeo({
      title: 'Contigo Alto Costo: acompañamiento para pacientes | Edvanta',
      description: 'Programa gratuito de Edvanta para pacientes y cuidadores con artritis reumatoide, cáncer, enfermedad renal, hemofilia, hepatitis C, VIH o enfermedades huérfanas.',
      canonical: 'https://edvanta.co/contigo/alto-costo',
      robots: 'noindex,follow',
    });
  }, [programa]);

  const foto = programa.imagen;

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo', to: '/contigo' }, { label: 'Alto costo' }]} />
          <section className="hb" data-sin-revelado>
            <div className="wrap">
              <div className="tx">
                <h1 className="h1 sm">{programa.titulo}</h1>
                <p className="ld">{programa.lead}</p>
                <div className="act">
                  <Boton href="#registro">Quiero registrarme</Boton>
                  <Boton href="#medicamentos" tono="s">Entender mi medicamento</Boton>
                </div>
                <Aviso icono={Clock}>Programa en preparación. Es gratuito.</Aviso>
              </div>
              <div className="bx">
                <img
                  src={foto}
                  srcSet={`${foto.replace(/\.webp$/, '-600.webp')} 600w, ${foto} 1200w`}
                  sizes="(max-width:900px) 90vw, 560px"
                  width="1200"
                  height="800"
                  alt={programa.imagenAlt}
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </section>

          <section className="s2 te">
            <div className="wrap">
              <div className="s2h">
                <h2>Qué recibes en el programa</h2>
              </div>
              <div className="pc-inc cuatro">
                {programa.ofrece.map((o) => (
                  <div key={o.titulo}>
                    <span className="ci"><Icono de={ICONOS_OFRECE[o.icono] || HeartPulse} /></span>
                    <h3>{o.titulo}</h3>
                    <p>{o.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="s2">
            <div className="wrap pc-par">
              <div>
                <div className="s2h"><h2>Cómo funciona</h2></div>
                <Pasos items={programa.pasos} />
              </div>
              <div className="pc-caja">
                <span className="ci"><Icono de={Lock} /></span>
                <h3>Nuestras promesas sobre tus datos</h3>
                <ListaSi items={programa.promesas} />
              </div>
            </div>
          </section>
        </Pg>

        <SeccionFormulario
          id="registro"
          texto={(
            <>
              <div className="s2h">
                <h2>Únete a Contigo Alto Costo</h2>
                <p>Gratis. Solo necesitas tu nombre, tu correo y aceptar el tratamiento de tus datos de contacto. Todo lo demás es opcional.</p>
              </div>
              <Nota icono={ShieldCheck}>Cada uso de tus datos tiene su casilla y puedes cambiarla cuando quieras.</Nota>
            </>
          )}
        >
          <FormularioAltoCosto />
        </SeccionFormulario>

        <Pg>
          <Medicamentos />

          <section className="s2 pl" id="preguntas">
            <div className="wrap">
              <div className="s2h"><h2>Preguntas frecuentes</h2></div>
              <Preguntas items={programa.preguntas.map((q) => ({ q: q.p, a: q.r }))} />
              <Aviso icono={ShieldCheck}>Edvanta educa y acompaña; no diagnostica, no prescribe y no cambia tratamientos. Ante una urgencia, acude a un servicio de salud.</Aviso>
              <div className="act">
                <Boton href="#registro">Quiero registrarme</Boton>
                <Boton to="/contigo/rutas" tono="s" icono={ArrowRight}>Ver las rutas de Contigo</Boton>
              </div>
            </div>
          </section>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
