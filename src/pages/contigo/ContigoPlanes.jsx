/**
 * ContigoPlanes.jsx — /contigo/planes
 *
 * Comparación de la oferta propuesta. Los precios son hipótesis de
 * piloto y la página queda noindex hasta que la oferta se valide.
 */

import { useEffect } from 'react';
import {
  Building2, HeartHandshake, Layers, ShieldCheck, Sparkles, UserCheck, Users,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Antetitulo, Aviso, Boton, HeroFoto, Icono, ListaSi, Migas, Pg, Preguntas, SeccionFormulario,
} from '../../components/contigo/PacientesPg';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { CONTIGO_PLANES } from '../../data/edvanta/contigo';
import { updatePageSeo } from '../../utils/seo';

const FAQ = [
  {
    q: '¿Puedo pagar Contigo Plus ahora?',
    a: 'No. El precio de $39.000 COP es una hipótesis del piloto y la membresía todavía no está habilitada.',
  },
  {
    q: '¿La consulta farmacéutica está incluida en Plus?',
    a: 'No. La consulta individual se plantea como un servicio separado. Una membresía educativa no debe incluir consultas individuales ilimitadas.',
  },
  {
    q: '¿Qué pasa si cancelo?',
    a: 'La cancelación se definirá antes de abrir la membresía. La intención es que sea sencilla y que puedas conservar tus documentos propios según la política aplicable.',
  },
  {
    q: '¿Los precios son definitivos?',
    a: 'No. Los valores de esta página son de prueba para discutir el piloto. Deben validarse con costos, impuestos y condiciones reales antes de cualquier cobro.',
  },
];

const ICONOS = {
  comunidad: Users, plus: Sparkles, consulta: UserCheck, 'nutricion-psicologia': HeartHandshake, instituciones: Building2,
};
const ESTADO = { disponible: 'Disponible' };

// La tabla del diseño tiene cuatro columnas; la quinta propuesta (otra
// disciplina) va como franja al pie. Todo sale de CONTIGO_PLANES.
const EN_FRANJA = 'nutricion-psicologia';
const PLANES = [
  ...CONTIGO_PLANES.filter((p) => p.id !== EN_FRANJA),
  ...CONTIGO_PLANES.filter((p) => p.id === EN_FRANJA),
];

/** «$39.000 COP/mes» → la cifra grande y, debajo, su unidad. */
function Precio({ children }) {
  const [, cifra, unidad] = /^(\$[\d.]+ COP)\s*\/?\s*(.*)$/.exec(children) || [null, children, ''];
  const texto = /^por /.test(unidad) ? unidad : `al ${unidad}`;
  return <b className="num">{cifra}{unidad && <small>{texto}</small>}</b>;
}

export default function ContigoPlanes() {
  useEffect(() => {
    updatePageSeo({
      title: 'Planes de Edvanta Contigo | Propuesta de piloto',
      description: 'Comparación de la comunidad gratuita, Contigo Plus, la consulta farmacéutica y los convenios institucionales. Precios de prueba, sin cobros activos.',
      canonical: 'https://edvanta.co/contigo/planes',
      robots: 'noindex,follow',
      jsonLdId: 'contigo-planes',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Planes de Edvanta Contigo',
        url: 'https://edvanta.co/contigo/planes',
        isAccessibleForFree: true,
        publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
      },
    });
  }, []);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo', to: '/contigo' }, { label: 'Planes' }]} />
          <HeroFoto
            foto="planes-conversacion-con-profesional"
            alt="Profesional de la salud con bata escucha a una paciente al otro lado de una mesa"
          >
            <Antetitulo icono={Layers}>Planes y servicios</Antetitulo>
            <h1 className="h1 sm">Educación, herramientas y acompañamiento <em>por separado</em></h1>
            <p className="ld">La comunidad es gratuita. La membresía y la consulta son propuestas de piloto con precios de prueba. Esta versión no procesa pagos.</p>
            <div className="act">
              <Boton to="/feliz-sin-tiroides#comunidad">Ir a la comunidad</Boton>
              <Boton href="#interes" tono="s">Recibir novedades</Boton>
            </div>
          </HeroFoto>

          <section className="s2 pl2" id="planes">
            <div className="wrap">
              <div className="s2h">
                <h2>Elige cómo quieres empezar</h2>
                <p>Los valores son hipótesis de trabajo. No se cobran en esta versión y no deben tratarse como tarifas definitivas.</p>
              </div>
              <ul>
                {PLANES.map((p) => {
                  const abierto = p.estado === 'disponible';
                  const franja = p.id === EN_FRANJA;
                  const titulo = <><small>{ESTADO[p.estado] || 'En preparación'}</small><h3>{p.nombre}</h3></>;
                  return (
                    <li key={p.id} className={franja ? 'pc-franja' : abierto ? 'on' : ''}>
                      <span className="ci"><Icono de={ICONOS[p.id] || Layers} /></span>
                      {franja ? <div>{titulo}</div> : titulo}
                      <Precio>{p.precio}</Precio>
                      {franja
                        ? <p>{p.lema}. {p.nota}</p>
                        : <><p>{p.lema}.</p><p>{p.nota}</p></>}
                      <Boton to={p.cta.to} tono={abierto ? 'w' : 's'}>{p.cta.label}</Boton>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section className="s2 pl">
            <div className="wrap">
              <div className="s2h"><h2>Qué incluye cada propuesta</h2></div>
              <div className="pc-inc">
                {PLANES.map((p) => (
                  <div key={p.id}>
                    <h3>{p.nombre}</h3>
                    <ListaSi items={p.incluye} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Pg>

        <SeccionFormulario
          id="interes"
          texto={(
            <>
              <div className="s2h">
                <h2>Avísame cuando los planes estén disponibles</h2>
                <p>Déjanos tu correo si quieres conocer el avance del piloto. No se te cobrará nada y no se activará una membresía por este formulario.</p>
              </div>
              <ListaSi
                items={[
                  'La comunidad gratuita sigue abierta en Feliz Sin Tiroides.',
                  'La consulta individual se activará cuando exista un profesional verificado y agenda.',
                  'Los precios se confirmarán antes de habilitar cualquier pago.',
                ]}
              />
            </>
          )}
        >
          <FormularioSolicitud
            tipo="interes"
            referencia="contigo-planes"
            roles={['paciente', 'cuidador', 'otro']}
            pacientes
            boton="Quiero recibir novedades"
            exito="Te escribiremos cuando los planes tengan condiciones revisadas. No se activó ningún cobro."
            resumenWa="Quiero recibir novedades de los planes de Edvanta Contigo."
          />
        </SeccionFormulario>

        <Pg>
          <section className="s2" id="preguntas">
            <div className="wrap">
              <div className="s2h"><h2>Antes de decidir</h2></div>
              <Preguntas items={FAQ} />
              <Aviso icono={ShieldCheck}>Educación y herramientas. No diagnostica ni modifica tu tratamiento. Si tienes una urgencia, acude a un servicio de salud.</Aviso>
              <div className="act">
                <Boton to="/contigo/tiroides" tono="s">Volver a salud tiroidea</Boton>
                <Boton to="/contigo/red-profesional" tono="s">Soy profesional</Boton>
              </div>
            </div>
          </section>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
