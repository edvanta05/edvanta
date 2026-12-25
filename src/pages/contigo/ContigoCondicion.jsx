/**
 * ============================================================
 *  ContigoCondicion.jsx — /contigo/:ruta
 *
 *  La guía interactiva de cada condición: diabetes, enfermedad renal
 *  crónica, enfermedades cardiovasculares, asma y EPOC, y cáncer. El
 *  contenido vive en data/edvanta/condiciones/, y de ahí sale también
 *  el HTML prerenderizado.
 *
 *  La guía está abierta; el acompañamiento profesional de la ruta sigue
 *  en preparación, y la página lo dice junto a la lista de interés.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight, BookOpen, ClipboardList, GraduationCap, MessageCircle, ShieldCheck, Siren, SlidersHorizontal,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import HerramientaRuta from '../../components/contigo/HerramientaRuta';
import {
  Alarma, Explora, MiLista, Mitos, Practica,
} from '../../components/contigo/PiezasRuta';
import {
  Antetitulo, Aviso, Boton, Icono, Migas, Nota, Pg, Preguntas, SeccionFormulario,
} from '../../components/contigo/PacientesPg';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { CONDICIONES, RUTAS_CONSULTADAS, robotsDeCondicion } from '../../data/edvanta/condiciones';
import { rutaContigoPorSlug } from '../../data/edvanta/contigo';
import { comunidadDeSlug } from '../../data/comunidadesSalud';
import { tieneRevisionClinica } from '../../lib/seo/indexabilidad';
import { updatePageSeo } from '../../utils/seo';
import NotFound from '../NotFound';

const fechaLarga = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

const EN_ESTA_PAGINA = [
  ['#herramienta', 'Herramienta'], ['#entiende', 'Entiende'], ['#practica', 'Practica'], ['#alarma', 'Señales de alarma'],
  ['#mitos', 'Verdad o mito'], ['#consulta', 'Mi consulta'], ['#medicamentos', 'Medicamentos'],
];

export default function ContigoCondicion() {
  const { ruta: slug } = useParams();
  const ruta = rutaContigoPorSlug(slug);
  const c = ruta && CONDICIONES[ruta.id];

  useEffect(() => {
    if (!c) return;
    updatePageSeo({ ...c.seo, canonical: `https://edvanta.co${ruta.to}`, robots: robotsDeCondicion(c) });
  }, [c, ruta]);

  if (!ruta) return <NotFound />;
  if (!c) return <Navigate to={ruta.to} replace />;

  const revisada = tieneRevisionClinica(c);
  const comunidades = c.comunidades.map(comunidadDeSlug).filter(Boolean);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main key={ruta.slug}>
        <Pg>
          <Migas
            items={[
              { label: 'Inicio', to: '/' },
              { label: 'Edvanta Contigo', to: '/contigo' },
              { label: 'Rutas', to: '/contigo/rutas' },
              { label: ruta.condicion },
            ]}
          />
          <section className="pc-ht dos pr-hero" data-sin-revelado>
            <div className="wrap">
              <div className="tx">
                <Antetitulo icono={BookOpen}>{ruta.condicion}</Antetitulo>
                <h1 className="h1 sm">{c.h1[0]}<em>{c.h1[1]}</em></h1>
                <p className="ld">{c.lead}</p>
                <div className="act">
                  <Boton href="#herramienta" icono={SlidersHorizontal}>Usar la herramienta</Boton>
                  <Boton href="#alarma" tono="s" icono={Siren}>Señales de alarma</Boton>
                </div>
                <Aviso icono={ShieldCheck}>Educación gratuita. No diagnostica ni cambia tu tratamiento.</Aviso>
              </div>
              <div className="pr-foto">
                <img src={`/img/pacientes/condicion-${c.id}.webp`} width="540" height="675" alt={c.alt} loading="eager" fetchpriority="high" decoding="async" />
                <a href="#consulta" className="fl">
                  <Icono de={ClipboardList} />
                  <span><small>Para tu próxima cita</small><strong>Arma tu lista</strong></span>
                  <Icono de={ArrowRight} className="go2" />
                </a>
              </div>
            </div>
          </section>

          <nav className="pr-nav" aria-label="En esta página">
            <div className="wrap"><ul>{EN_ESTA_PAGINA.map(([href, t]) => <li key={href}><a href={href}>{t}</a></li>)}</ul></div>
          </nav>

          <section className="s2 pr-cla">
            <div className="wrap">
              <h2 className="pc-sub">Lo esencial en un minuto</h2>
              <ol>
                {c.claves.map((k, i) => (
                  <li key={k.titulo}><b className="num" aria-hidden="true">{i + 1}</b><h3>{k.titulo}</h3><p>{k.texto}</p></li>
                ))}
              </ol>
            </div>
          </section>

          <HerramientaRuta datos={c.herramienta} />
          <Explora datos={c.explora} />
          <Practica datos={c.practica} />
          <Alarma datos={c.alarma} />
          <Mitos items={c.mitos} />
          <MiLista preguntas={c.consulta} />

          <section className="s2 pl" id="medicamentos">
            <div className="wrap">
              <div className="s2h">
                <h2>Conoce tus medicamentos</h2>
                <p>Para qué sirven, cómo se toman y qué vigilar. No los empieces ni los suspendas por tu cuenta.</p>
              </div>
              <div className={`pc-inc${c.medicamentos.length === 4 ? ' cuatro' : ''}`}>
                {c.medicamentos.map((g) => (
                  <div key={g.nombre}>
                    <h3>{g.nombre}</h3>
                    <p>{g.que}</p>
                    <ul className="pc-chips">{g.items.map(([t, s]) => <li key={s}><Link to={`/articulos/${s}`}>{t}</Link></li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="s2 dr2" id="leer">
            <div className="wrap">
              <div className="s2h"><h2>Sigue leyendo</h2></div>
              <ul className="pc-temas">
                {c.articulos.map(([t, s]) => <li key={s}><Link to={`/articulos/${s}`}><b>{t}</b><Icono de={ArrowRight} /></Link></li>)}
              </ul>
            </div>
          </section>

          <section className="s2 te" id="comunidad">
            <div className="wrap">
              <div className="s2h">
                <h2>No tienes que hacerlo sin compañía</h2>
                <p>Grupos educativos y gratuitos de Edvanta. No son un canal de urgencias ni de consultas.</p>
              </div>
              <div className="pr-com">
                {c.programa && (
                  <Link to="/contigo/alto-costo">
                    <small>Programa gratuito</small><h3>Contigo Alto Costo</h3>
                    <p>Acompañamiento farmacéutico educativo para quienes reciben un tratamiento de alto costo.</p>
                    <span className="lk">Conocer el programa <Icono de={ArrowRight} /></span>
                  </Link>
                )}
                {comunidades.map((g) => (
                  <Link key={g.slug} to={g.ruta}>
                    <small><Icono de={MessageCircle} />Comunidad</small><h3>{g.nombre}</h3>
                    <p>{g.resumen}</p>
                    <span className="lk">Ver la comunidad <Icono de={ArrowRight} /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="s2" id="preguntas">
            <div className="wrap">
              <div className="s2h"><h2>Preguntas frecuentes</h2></div>
              <Preguntas items={c.faq} />
            </div>
          </section>
        </Pg>

        <SeccionFormulario
          id="novedades"
          lila
          texto={(
            <div className="s2h">
              <h2>Recibe lo nuevo de esta ruta</h2>
              <p>Te escribimos cuando haya guías, encuentros o el acompañamiento profesional, que todavía está en preparación.</p>
              <Nota icono={ShieldCheck}>Dejar tu interés no reserva un cupo ni genera un cobro. No nos cuentes tu diagnóstico ni tus resultados.</Nota>
            </div>
          )}
        >
          <FormularioSolicitud
            tipo="interes"
            referencia={ruta.id}
            roles={['paciente', 'cuidador', 'otro']}
            pacientes
            boton="Quiero recibir novedades"
            exito={`Te escribiremos cuando la ruta de ${ruta.nombre} tenga novedades.`}
            resumenWa={`Me interesa la ruta ${ruta.nombre} de Edvanta Contigo.`}
          />
        </SeccionFormulario>

        <Pg>
          <section className="s2 pc-corta">
            <div className="wrap pc-fila">
              <div>
                <small>Para profesionales y estudiantes</small>
                <h2>¿Atiendes pacientes con esta condición?</h2>
                <p>Curso de Edvanta: {c.pro.curso[0]}. También puedes consultar <Link to={c.pro.vademecum} className="pr-en">el vademécum</Link>.</p>
              </div>
              <Boton to={c.pro.curso[1]} tono="s" icono={GraduationCap}>Ver el curso</Boton>
            </div>
          </section>

          <section className="s2 pr-fue" id="fuentes">
            <div className="wrap">
              <h2>Fuentes y revisión</h2>
              <p>{revisada
                ? `Revisión clínica: ${c.revisor}, ${fechaLarga(c.reviewedAt)}.`
                : 'La revisión clínica completa de esta página está en curso.'} Fuentes consultadas el {fechaLarga(RUTAS_CONSULTADAS)}.
              </p>
              <ul>{c.fuentes.map((f) => <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.nombre}</a></li>)}</ul>
              <p>Esta página educa y no reemplaza una consulta. En una emergencia, llama al 123 o ve al servicio de urgencias más cercano.</p>
              <Link to="/contigo/rutas" className="lk">Ver las otras rutas <Icono de={ArrowRight} /></Link>
            </div>
          </section>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
