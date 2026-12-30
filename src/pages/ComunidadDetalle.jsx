/**
 * /comunidades/:slug — Página de una comunidad de enfermedad.
 *
 * Presenta el grupo de apoyo, sus reglas, los artículos para empezar y la
 * ruta del profesional. La acción principal es la inscripción con encuesta
 * (#inscripcion), que lleva al espacio del grupo y al WhatsApp de Karla
 * (+57 300 633 2244); el WhatsApp directo queda como segunda opción.
 */

import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MessageCircle, ShieldCheck, Wallet } from 'lucide-react';
import { Boton } from '../components/edvanta/instituciones';
import { Cierre, Encabezado, Filas, HeroeSimple, Lista, Numerada, Pagina, Pg, Preguntas } from '../components/edvanta/carrera';
import InscripcionComunidad from '../components/comunidad/InscripcionComunidad';
import { comunidadDeSlug } from '../data/comunidadesSalud';
import { DIFICULTADES } from '../data/encuestaComunidades';
import { articulos } from '../data/articulos';
import { articulosDeComunidad, TEXTO_GUIAS_COMUNIDAD, TITULO_GUIAS_COMUNIDAD } from '../lib/articulosRelacionados';
import { updatePageSeo } from '../utils/seo';
import { useFicha } from '../lib/contenidoStudio';
import RelacionadoDeFicha from '../components/studio/RelacionadoDeFicha';
import { descripcionDeComunidad, faqJsonLd, paraDeComunidad, preguntasDeComunidad, tituloSeoDeComunidad } from '../lib/comunidades/seo';
import ConFuentes from '../components/enfermedades/ConFuentes';
import { URGENCIA_CORTA } from '../lib/salud/normasPacientes';
import { trackEvent } from '../utils/analytics';

const SITIO = 'https://edvanta.co';

export default function ComunidadDetalle() {
  const { slug } = useParams();
  const comunidad = useFicha('comunidad', `comunidades/${slug}`, comunidadDeSlug(slug));
  const preguntas = comunidad
    ? preguntasDeComunidad(comunidad, (s) => articulos.find((a) => a.slug === s)?.title || null)
    : [];

  useEffect(() => {
    if (!comunidad) return undefined;
    const canonical = `${SITIO}${comunidad.ruta}`;
    return updatePageSeo({
      title: tituloSeoDeComunidad(comunidad),
      description: descripcionDeComunidad(comunidad),
      canonical,
      type: 'website',
      ...(comunidad.cabecera ? { image: `${SITIO}${comunidad.cabecera}` } : {}),
      keywords: comunidad.keywords,
      jsonLdId: 'comunidad',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: comunidad.titulo,
            description: descripcionDeComunidad(comunidad),
            url: canonical,
            inLanguage: 'es-CO',
            isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: SITIO },
            publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
              { '@type': 'ListItem', position: 2, name: 'Comunidades', item: `${SITIO}/comunidades` },
              { '@type': 'ListItem', position: 3, name: comunidad.nombre, item: canonical },
            ],
          },
          faqJsonLd(preguntas),
        ],
      },
    });
  }, [comunidad]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!comunidad) {
    return (
      <Pagina>
        <Pg>
          <section className="s2">
            <div className="wrap">
              <div className="s2h">
                <h1 className="ca-h1">No encontramos esta comunidad</h1>
                <p>Puede que la dirección haya cambiado. Aquí están todas las comunidades disponibles.</p>
              </div>
              <div className="act"><Boton to="/comunidades">Ver comunidades</Boton></div>
            </div>
          </section>
        </Pg>
      </Pagina>
    );
  }

  const relacionados = comunidad.articulos
    .map((s) => articulos.find((a) => a.slug === s))
    .filter(Boolean)
    .slice(0, 6);
  // Las guías del grupo (cómo participar, acompañar, preguntas, taller…).
  const guiasDelGrupo = articulosDeComunidad(comunidad.slug, articulos);

  const entrar = () => trackEvent('community_join_clicked', {
    enfermedad: comunidad.slug,
    origen: 'comunidad_pagina',
    destino: comunidad.entraAlGrupo ? 'grupo' : 'whatsapp',
  });

  const temasDelGrupo = DIFICULTADES[comunidad.slug] || [];
  const cursoDePacientes = /autocuidado/.test(comunidad.curso?.ruta || '');
  const textoEntrar = comunidad.entraAlGrupo ? 'Entrar al grupo de WhatsApp' : 'Escribir por WhatsApp';
  const paraAprender = [
    comunidad.curso && {
      to: comunidad.curso.ruta,
      titulo: `Curso: ${comunidad.curso.nombre}`,
      desc: cursoDePacientes ? 'Gratis, con certificado al terminar.' : 'Empieza por la primera unidad gratis; el curso completo incluye certificado verificable.',
      meta: cursoDePacientes ? 'Curso para pacientes' : 'Para profesionales',
    },
    comunidad.guia?.publico === 'pacientes' && {
      to: comunidad.guia.ruta,
      titulo: comunidad.guia.nombre,
      desc: 'Material educativo de Hotmart. No reemplaza la consulta.',
      meta: 'Guía para pacientes',
      onClick: () => trackEvent('guide_clicked', { enfermedad: comunidad.slug, origen: 'comunidad_pagina', tipo: 'paciente' }),
    },
    comunidad.guiaPro && {
      to: comunidad.guiaPro.ruta,
      titulo: comunidad.guiaPro.nombre,
      meta: 'Guía profesional',
      onClick: () => trackEvent('guide_clicked', { enfermedad: comunidad.slug, origen: 'comunidad_pagina', tipo: 'profesional' }),
    },
  ].filter(Boolean);

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Comunidades', to: '/comunidades' }, { label: comunidad.nombre }]}
          src={comunidad.foto}
          ancho={440}
          alto={440}
          alt={comunidad.fotoAlt}
          talla="sm"
          titulo={comunidad.titulo}
          lead={`Grupo de apoyo gratis por WhatsApp para ${paraDeComunidad(comunidad)}.`}
          acciones={(
            <>
              <Boton
                href="#inscripcion"
                onClick={() => trackEvent('community_signup_started', { enfermedad: comunidad.slug, origen: 'comunidad_hero' })}
              >
                Inscribirme gratis
              </Boton>
              {/* Con grupo creado, el botón lleva directo al grupo de WhatsApp de esta comunidad. */}
              <Boton tono="s" href={comunidad.entrar} target="_blank" rel="nofollow noopener noreferrer" onClick={entrar}>{textoEntrar}</Boton>
            </>
          )}
          puntos={[
            { icono: Wallet, texto: 'Gratis' },
            { icono: ShieldCheck, texto: 'No reemplaza la consulta ni el tratamiento' },
            { icono: MessageCircle, texto: 'WhatsApp de Karla: +57 300 633 2244' },
          ]}
        />
      </Pg>

      <InscripcionComunidad comunidad={comunidad} relacionados={relacionados} />

      <Pg>
        <section className="s2 ca-corta">
          <div className="wrap ca-dos ca-dos--texto">
            <div className="ca-texto">
              <section>
                <h2>Sobre el grupo</h2>
                {comunidad.intro.map((p) => <p key={p}>{p}</p>)}
              </section>
              <section>
                <h2>Qué encontrarás</h2>
                <Lista items={comunidad.queEncuentras} />
              </section>
              {temasDelGrupo.length > 0 && (
                <section>
                  <h2>Temas que se conversan en el grupo</h2>
                  <ul className="ca-etq">{temasDelGrupo.map(([id, t]) => <li key={id}>{t}</li>)}</ul>
                </section>
              )}
              <section>
                <h2>Para quién es</h2>
                <Lista items={comunidad.paraQuien} />
              </section>
              {comunidad.alarma && (
                <section id="alarma">
                  <h2>Cuándo pedir ayuda</h2>
                  <h3>Ve a urgencias o llama a la línea 123</h3>
                  <ul>{comunidad.alarma.urgencias.map((t) => <li key={t}><ConFuentes texto={t} /></li>)}</ul>
                  <h3>Llama hoy a tu equipo de salud</h3>
                  <ul>{comunidad.alarma.hoy.map((t) => <li key={t}><ConFuentes texto={t} /></li>)}</ul>
                </section>
              )}
              <section id="reglas">
                <h2>Reglas del grupo</h2>
                <Numerada items={comunidad.reglas} />
                <div className="ca-nota ca-nota--error" role="note">
                  <p><strong>Lo que no es.</strong> {comunidad.noEs}</p>
                  <p>{URGENCIA_CORTA}</p>
                </div>
              </section>
              {comunidad.fuentes?.length > 0 && (
                <section id="fuentes">
                  <h2>Fuentes</h2>
                  <p>Revisado por Karla Hernández, química farmacéutica, el {new Date(`${comunidad.reviewedAt}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
                  <ol className="practi-fuentes">
                    {comunidad.fuentes.map((f, i) => <li key={f.url} id={`fuente-${i + 1}`}>{f.texto} <a href={f.url} target="_blank" rel="noopener noreferrer">Ver la fuente</a></li>)}
                  </ol>
                </section>
              )}
            </div>

            <aside className="ca-lado" aria-label="Cómo entrar y quién coordina">
              <div className="ca-caja ca-caja--teal">
                <h2>Cómo entrar</h2>
                <Numerada items={[
                  'Inscríbete y responde la encuesta: toma un minuto.',
                  comunidad.entraAlGrupo ? 'Entra al grupo de WhatsApp con el botón y lee las reglas.' : 'Escribe por WhatsApp para recibir el acceso y las reglas.',
                  'Participa cuando quieras; no hay obligación de escribir.',
                ]} />
                <div className="act"><Boton href="#inscripcion">Inscribirme gratis</Boton></div>
                <a className="ca-ul ca-ul--solo" href={comunidad.entrar} target="_blank" rel="nofollow noopener noreferrer" onClick={entrar}>
                  {comunidad.entraAlGrupo ? 'O entra de una vez al grupo de WhatsApp' : 'O escribe a Karla por WhatsApp'}
                </a>
                {comunidad.grupo && (
                  <a className="ca-ul ca-ul--solo" href={comunidad.grupo} target="_blank" rel="noopener noreferrer" onClick={entrar}>
                    Grupo de Feliz Sin Tiroides
                  </a>
                )}
              </div>
              <div className="ca-caja">
                <h2>Quién coordina</h2>
                <p>
                  Karla Hernández, química farmacéutica clínica. La comunidad es un espacio educativo; las decisiones
                  clínicas siguen en manos de tu equipo de salud.
                </p>
                <Link className="ca-ul ca-ul--solo" to="/autores/karla-hernandez">Conocer a la autora</Link>
              </div>
            </aside>
          </div>
        </section>

        {relacionados.length > 0 && (
          <section className="s2 ca-corta pl">
            <div className="wrap">
              <Encabezado titulo="Artículos para empezar">
                <Boton tono="s" to="/articulos">Ver todos los artículos</Boton>
              </Encabezado>
              <Filas items={relacionados.map((a) => ({ id: a.slug, to: `/articulos/${a.slug}`, titulo: a.title, desc: a.description, meta: a.category }))} />
            </div>
          </section>
        )}

        {(guiasDelGrupo.length > 0 || paraAprender.length > 0) && (
          <section className="s2 ca-corta">
            <div className="wrap">
              {guiasDelGrupo.length > 0 && (
                <>
                  <Encabezado titulo={TITULO_GUIAS_COMUNIDAD} desc={TEXTO_GUIAS_COMUNIDAD} />
                  <Filas items={guiasDelGrupo.map((a) => ({ id: a.slug, to: `/articulos/${a.slug}`, titulo: a.titulo }))} />
                </>
              )}
              {paraAprender.length > 0 && (
                <div className={guiasDelGrupo.length > 0 ? 'ca-sub' : undefined}>
                  <Encabezado titulo="Cursos y guías" />
                  <Filas items={paraAprender} />
                </div>
              )}
            </div>
          </section>
        )}

        <section className="s2 ca-corta pl">
          <div className="wrap ca-texto ca-angosta">
            <section>
              <h2>Preguntas sobre el grupo de apoyo</h2>
              <Preguntas items={preguntas} />
            </section>
          </div>
        </section>

        <RelacionadoDeFicha tipo="comunidad" slug={`comunidades/${comunidad.slug}`} />

        <Cierre titulo="Entra cuando lo necesites" desc="Puedes leer, aprender y participar a tu ritmo, sin contar tu historia.">
          <Boton href={comunidad.entrar} target="_blank" rel="nofollow noopener noreferrer" onClick={entrar}>{textoEntrar}</Boton>
          <Boton tono="s" to="/comunidades">Ver todas las comunidades</Boton>
        </Cierre>
      </Pg>
    </Pagina>
  );
}
