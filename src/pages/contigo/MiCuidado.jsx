/**
 * MiCuidado.jsx — /mi-cuidado
 *
 * Puerta al espacio privado. Las herramientas reales viven en
 * Feliz Sin Tiroides; aquí se ordenan y se explica qué está disponible.
 * No duplica historias clínicas ni datos de salud.
 */

import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, HeartPulse, Info, Lock, ShieldCheck, Stethoscope } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Aviso, Boton, Flotante, FotoHero, HERRAMIENTAS, Icono, Migas, Pg, SeccionFormulario,
} from '../../components/contigo/PacientesPg';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { useAuth } from '../../context/AuthContext';
import { AULAS_DE_CUIDADO } from '../../data/contigo/rutas';
import { updatePageSeo } from '../../utils/seo';

function PlanEnPreparacion() {
  return (
    <Pg>
      <section className="s2 pl">
        <div className="wrap">
          <span className="ci"><Icono de={Stethoscope} /></span>
          <div className="s2h pc-cta">
            <h2>Mi plan todavía no está disponible</h2>
            <p>
              Aquí aparecerán los acuerdos que registre el profesional responsable cuando el acompañamiento esté habilitado. No mostramos planes clínicos de ejemplo ni indicaciones automáticas.
            </p>
          </div>
          <div className="act">
            <Boton to="/contigo/profesionales">Conocer la red profesional</Boton>
            <Boton to="/contigo/planes" tono="s">Ver planes propuestos</Boton>
          </div>
        </div>
      </section>
    </Pg>
  );
}

function SuscripcionEnPreparacion() {
  return (
    <SeccionFormulario
      texto={(
        <>
          <div className="s2h">
            <h2>La membresía todavía no está habilitada</h2>
            <p>
              No hay cobros, renovaciones ni cancelaciones activas. Puedes dejar tu interés para recibir novedades cuando las condiciones estén revisadas.
            </p>
          </div>
          <Aviso icono={ShieldCheck}>La comunidad abierta de Feliz Sin Tiroides sigue disponible sin membresía.</Aviso>
        </>
      )}
    >
      <FormularioSolicitud
        tipo="interes"
        referencia="contigo-suscripcion"
        roles={['paciente', 'cuidador', 'otro']}
        pacientes
        boton="Recibir novedades"
        exito="Te escribiremos cuando la membresía tenga condiciones revisadas. No se activó ningún cobro."
        resumenWa="Quiero recibir novedades de la membresía de Edvanta Contigo."
      />
    </SeccionFormulario>
  );
}

/** Lo que aún no está abierto y a dónde seguir. */
const SEGUIR = [
  { to: '/mi-cuidado/plan', titulo: 'Mi plan', texto: 'Los acuerdos del acompañamiento profesional aparecerán aquí cuando el servicio esté habilitado.' },
  { to: '/mi-cuidado/suscripcion', titulo: 'Mi suscripción', texto: 'Contigo Plus es una propuesta de piloto. Aún no hay cobros ni renovaciones activas.' },
  { to: '/contigo/rutas', titulo: 'Explorar otras rutas', texto: 'Diabetes, salud renal, cardiovascular, respiratoria y apoyo oncológico, en preparación.' },
  { to: '/feliz-sin-tiroides#comunidad', titulo: 'Ir a la comunidad', texto: 'Es voluntaria y no es un canal para compartir diagnósticos, medicamentos o resultados.' },
];

export default function MiCuidado() {
  const { pathname } = useLocation();
  const { user, profile } = useAuth();
  const esPlan = pathname.endsWith('/plan');
  const esSuscripcion = pathname.endsWith('/suscripcion');

  useEffect(() => {
    updatePageSeo({
      title: 'Mi cuidado | Edvanta Contigo',
      description: 'Tu espacio privado para organizar medicamentos, documentos, citas y preguntas. Las herramientas se abren en Feliz Sin Tiroides.',
      canonical: 'https://edvanta.co/mi-cuidado',
      robots: 'noindex,follow',
    });
  }, []);

  const nombre = profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || null;

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas
            items={[
              { label: 'Inicio', to: '/' },
              { label: 'Edvanta Contigo', to: '/contigo' },
              ...(esPlan || esSuscripcion
                ? [{ label: 'Mi cuidado', to: '/mi-cuidado' }, { label: esPlan ? 'Mi plan' : 'Mi suscripción' }]
                : [{ label: 'Mi cuidado' }]),
            ]}
          />
          <section className="hb" data-sin-revelado>
            <div className="wrap">
              <div className="tx">
                <h1 className="h1">{nombre ? <>Hola, <em>{nombre}</em></> : <>Tu espacio <em>de cuidado</em></>}</h1>
                <p className="ld">
                  Un punto de entrada para tus herramientas de salud tiroidea. La información clínica vive en tu espacio privado de Feliz Sin Tiroides, no en la comunidad.
                </p>
                <div className="act">
                  <Boton to="/fst-app">{user ? 'Ir a mi espacio de Feliz Sin Tiroides' : 'Entrar o crear mi cuenta'}</Boton>
                  <Boton to="/contigo/tiroides" tono="s">Volver a la ruta</Boton>
                </div>
                <Aviso icono={ShieldCheck}>No diagnostica ni modifica tratamientos. Si tienes una urgencia, acude a un servicio de salud.</Aviso>
              </div>
              <div className="bx">
                <FotoHero
                  foto="mi-cuidado-desde-el-celular"
                  alt="Mujer sentada en su casa mira el celular con tranquilidad"
                  ancho={960}
                  alto={768}
                />
                <Flotante icono={Lock} arriba="Tu información" texto="En un espacio privado" />
              </div>
            </div>
          </section>
        </Pg>

        {esPlan ? <PlanEnPreparacion /> : esSuscripcion ? <SuscripcionEnPreparacion /> : (
          <Pg>
            {/* Cada ruta tiene su aula de herramientas: lo que esa
                persona necesita para sostener su tratamiento. */}
            <section className="s2" id="rutas">
              <div className="wrap">
                <div className="s2h">
                  <h2>Tu ruta y sus herramientas</h2>
                  <p>Cada condición tiene su aula: lo que tomas, lo que sientes y lo que te rodea, en un solo lugar.</p>
                </div>
                <div className="qdg">
                  {AULAS_DE_CUIDADO.map((a) => (
                    <Link key={a.slug} to={`/mi-cuidado/ruta/${a.slug}`}>
                      <span className="ci"><Icono de={a.estado === 'disponible' ? HeartPulse : Lock} /></span>
                      <h3>{a.nombre}</h3>
                      <p>{a.promesa}</p>
                      <dl><div><dt>{a.estado === 'disponible'
                        ? `${a.herramientas.filter((h) => h.estado === 'disponible').length} herramientas listas`
                        : 'En preparación'}</dt><dd>Ver el aula</dd></div></dl>
                      <span className="ra"><Icono de={ArrowRight} /></span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <section className="s2 qd" id="herramientas">
              <div className="wrap">
                <div className="s2h">
                  <h2>Abrir una herramienta</h2>
                  <p>Las herramientas de salud tiroidea viven en Feliz Sin Tiroides.</p>
                </div>
                <div className="qdg">
                  {HERRAMIENTAS.map((h) => (
                    <Link key={h.id} to={h.to}>
                      <span className="ci"><Icono de={h.icono} /></span>
                      <h3>{h.titulo}</h3>
                      <p>{h.texto}</p>
                      <dl>
                        {h.filas.slice(0, 2).map(([campo, pista]) => <div key={campo}><dt>{campo}</dt><dd>{pista}</dd></div>)}
                      </dl>
                      <span className="ra"><Icono de={ArrowRight} /></span>
                    </Link>
                  ))}
                </div>
                {!user && (
                  <p className="pc-nota">
                    <Icono de={Info} />
                    <span>Puedes mirar el recorrido sin compartir datos. Las herramientas privadas piden una cuenta. No necesitas Discord para usarlas.</span>
                  </p>
                )}
              </div>
            </section>

            <section className="s2 te ed">
              <div className="wrap">
                <div className="edh">
                  <div className="s2h">
                    <h2>Lo que sigue en tu cuidado</h2>
                    <p>Tus herramientas se abren en tu espacio de Feliz Sin Tiroides. La comunidad es voluntaria.</p>
                  </div>
                </div>
                <ul>
                  {SEGUIR.map((x) => (
                    <li key={x.to}>
                      <Link to={x.to}>
                        <h3>{x.titulo}</h3>
                        <p>{x.texto}</p>
                        <span className="ra"><Icono de={ArrowRight} /></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Pg>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
