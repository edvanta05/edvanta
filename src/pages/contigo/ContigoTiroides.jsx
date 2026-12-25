/**
 * ContigoTiroides.jsx — /contigo/tiroides
 *
 *  La ruta abierta de Edvanta Contigo. No duplica Feliz Sin Tiroides:
 *  reúne sus guías, curso, comunidad y las herramientas privadas que
 *  ya existen en /fst-app. El acompañamiento profesional se anuncia
 *  como en preparación.
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Download, HeartPulse, MessageCircle, ShieldCheck,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import CourseCarousel from '../../components/CourseCarousel';
import {
  Antetitulo, Aviso, Boton, HERRAMIENTAS, HeroFoto, Icono, Migas, Pg, RutasPorCondicion,
} from '../../components/contigo/PacientesPg';
import { useCursosPropios } from '../../components/edvanta/oferta';
import { PRODUCTOS } from '../../data/edvanta/productos';
import { portadaChica, portadaDe } from '../../data/portadas';
import { FST_COMMUNITY_URL } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';

const CONDICIONES = [
  { nombre: 'Hipotiroidismo', to: '/enfermedades/hipotiroidismo' },
  { nombre: 'Hashimoto', to: '/enfermedades/hashimoto' },
  { nombre: 'Vivir sin tiroides', to: '/enfermedades/vivir-sin-tiroides' },
  { nombre: 'Hipertiroidismo', to: '/enfermedades/hipertiroidismo' },
  { nombre: 'Nódulos tiroideos', to: '/enfermedades/nodulos-tiroideos' },
  { nombre: 'Cáncer de tiroides', to: '/enfermedades/cancer-de-tiroides' },
  { nombre: 'Salud metabólica', to: '/enfermedades/salud-metabolica' },
  { nombre: 'Levotiroxina', to: '/enfermedades/levotiroxina' },
  { nombre: 'Nutrición y tiroides', to: '/enfermedades/nutricion-tiroidea' },
  { nombre: 'Recetas para la tiroides', to: '/recetas' },
];

/** Las cuatro herramientas privadas y, al lado, qué se anota en cada una. */
function Herramientas() {
  const [elegida, setElegida] = useState(0);
  const h = HERRAMIENTAS[elegida];
  return (
    <section className="s2 tl2" id="espacio">
      <div className="wrap">
        <div>
          <div className="s2h">
            <h2>Herramientas privadas que ya puedes usar</h2>
            <p>Se abren en Feliz Sin Tiroides con tu cuenta. Puedes usarlas sin entrar a la comunidad.</p>
          </div>
          <ol>
            {HERRAMIENTAS.map((x, i) => (
              <li key={x.id}>
                <button type="button" className={i === elegida ? 'on' : ''} aria-pressed={i === elegida} onClick={() => setElegida(i)}>
                  <span className="ci"><Icono de={x.icono} /></span>
                  <b>{x.titulo}</b>
                  <span className="tds">{x.texto}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="act">
            <Boton to="/fst-app">Abrir mis herramientas</Boton>
            <Boton to={h.to} tono="s">{`Ir a ${h.titulo}`}</Boton>
          </div>
        </div>
        <div className="ph2" role="group" aria-label={`Vista de ejemplo de la herramienta ${h.titulo}`}>
          {HERRAMIENTAS.map((x, i) => (
            <div key={x.id} className={i === elegida ? 'on' : ''}>
              <span className="ci"><Icono de={x.icono} /></span>
              <h3>{x.titulo}</h3>
              {x.filas.map(([campo, pista]) => <p key={campo}><small>{campo}</small><span>{pista}</span></p>)}
            </div>
          ))}
          <em className="ej">Vista de ejemplo</em>
        </div>
      </div>
    </section>
  );
}

const PORTADA_DE = { 'coleccion-sana-tu-tiroides': portadaDe('coleccion-bienestar-tiroideo') };

export default function ContigoTiroides() {
  const guias = PRODUCTOS.filter((p) => p.programa === 'feliz-sin-tiroides').slice(0, 2);
  const { cursos } = useCursosPropios({ publico: 'pacientes' });

  useEffect(() => {
    updatePageSeo({
      title: 'Salud tiroidea | Edvanta Contigo × Feliz Sin Tiroides',
      description: 'Guías, curso y recursos en lenguaje claro sobre hipotiroidismo, Hashimoto, levotiroxina y vivir sin tiroides. Herramientas privadas y comunidad opcional.',
      canonical: 'https://edvanta.co/contigo/tiroides',
      image: 'https://edvanta.co/img/publicos/pacientes.webp',
      keywords: ['salud tiroidea', 'hipotiroidismo', 'Hashimoto', 'levotiroxina', 'Feliz Sin Tiroides'],
      jsonLdId: 'contigo-tiroides',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Salud tiroidea — Edvanta Contigo',
          description: 'Ruta educativa de salud tiroidea con guías, curso y herramientas privadas.',
          url: 'https://edvanta.co/contigo/tiroides',
          publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Edvanta Contigo', item: 'https://edvanta.co/contigo' },
            { '@type': 'ListItem', position: 3, name: 'Salud tiroidea', item: 'https://edvanta.co/contigo/tiroides' },
          ],
        },
      ],
    });
  }, []);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo', to: '/contigo' }, { label: 'Salud tiroidea' }]} />
          <HeroFoto
            foto="tiroides-mujer-junto-a-la-ventana"
            alt="Mujer junto a una ventana que da a un jardín florecido, con la mano cerca del cuello"
          >
            <Antetitulo icono={HeartPulse}>Edvanta Contigo × Feliz Sin Tiroides</Antetitulo>
            <h1 className="h1">Tu tiroides, explicada <em>con claridad</em></h1>
            <p className="ld">
              Guías, contenido educativo y herramientas para personas con hipotiroidismo, Hashimoto o que viven sin tiroides. Lo creó Karla Hernández, química farmacéutica que también vive sin tiroides.
            </p>
            <div className="act">
              <Boton to="/mi-cuidado">Abrir Mi cuidado</Boton>
              <Boton to="/recurso/levotiroxina" tono="s" icono={Download}>Guía gratuita</Boton>
            </div>
            <Aviso icono={ShieldCheck}>Educación para pacientes. No reemplaza la consulta ni cambia tu tratamiento.</Aviso>
          </HeroFoto>

          <Herramientas />

          <section className="s2 kt" id="guias">
            <div className="wrap">
              <div className="pc-cab">
                <div className="s2h">
                  <h2>Recursos para llevar a la consulta</h2>
                  <p>Guías para leer en casa, con calma.</p>
                </div>
                <Link to="/contigo/tiroides/guias" className="lk">Ver todas las guías <Icono de={ArrowRight} /></Link>
              </div>
              <ul>
                {guias.map((g) => {
                  const portada = g.portada || PORTADA_DE[g.slug];
                  return (
                    <li key={g.slug}>
                      <span className="bk3">
                        {portada && <img src={portadaChica(portada)} alt={`Portada de «${g.nombre}»`} width="400" height="600" loading="lazy" decoding="async" />}
                      </span>
                      <div>
                        <small>{g.tipoTexto}</small>
                        <h3>{g.nombre}</h3>
                        <p>{g.objetivo}</p>
                        <p><strong>Para:</strong> {g.dirigidoA}</p>
                        <div className="act">
                          <Boton
                            to={g.accion.to}
                            href={g.accion.href}
                            externo={Boolean(g.accion.href)}
                            tono={g.accion.to ? 'p' : 's'}
                            icono={g.accion.to ? Download : ArrowRight}
                          >
                            {g.accion.etiqueta}
                          </Boton>
                        </div>
                        {g.accion.nota && <p>{g.accion.nota}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </Pg>

        {cursos.length > 0 && (
          <CourseCarousel title="Curso para pacientes" courses={cursos} sectionKey="contigo_tiroides" />
        )}

        <Pg>
          <section className="s2 te dr2">
            <div className="wrap">
              <div className="s2h">
                <h2>Información por tema</h2>
                <p>Páginas en lenguaje claro para leer con calma y conversar con tu equipo de salud.</p>
              </div>
              <ul className="pc-temas">
                {CONDICIONES.map((c) => (
                  <li key={c.to}>
                    <Link to={c.to}><b>{c.nombre}</b><Icono de={c.to === '/recetas' ? ArrowRight : BookOpen} /></Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="s2 mn pc-dos">
            <div className="wrap">
              <div className="s2h"><h2>Comunidad y acompañamiento</h2></div>
              <ul>
                <li>
                  <h3>No estás sola ni solo</h3>
                  <p>La comunidad de Feliz Sin Tiroides reúne a personas que viven con una condición tiroidea. Es un espacio para compartir experiencias, no para consultas clínicas.</p>
                  <div className="act">
                    <Boton href={FST_COMMUNITY_URL} externo icono={MessageCircle}>Unirme a la comunidad</Boton>
                  </div>
                </li>
                <li>
                  <h3>Acompañamiento profesional</h3>
                  <p>La consulta farmacéutica individual está en preparación. No hay profesionales verificados ni agenda activa todavía. Puedes conocer la propuesta y dejar tu interés.</p>
                  <div className="act">
                    <Boton to="/contigo/profesionales" tono="s">Ver acompañamiento</Boton>
                    <Boton to="/contigo/planes" tono="s">Conocer los planes</Boton>
                  </div>
                </li>
              </ul>
            </div>
          </section>

          <RutasPorCondicion
            id="otras-rutas"
            titulo="Si tu cuidado incluye otra condición"
            texto="Cada una tiene su guía interactiva: entiende tus exámenes, practica y prepara tu consulta."
            conAbierta={false}
          />
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
