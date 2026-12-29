/**
 * AulaDeHerramientas.jsx — /mi-cuidado/<ruta>
 *
 * El aula de herramientas de una ruta de condición. No es un panel de
 * datos: es el lugar donde una persona encuentra, ordenadas por lo que
 * le pasa, las herramientas que sostienen su tratamiento.
 *
 * Están agrupadas con el enfoque biopsicosocial de la atención
 * farmacéutica (src/data/contigo/aulas-de-herramientas.js): el
 * medicamento y el cuerpo, lo que la persona piensa y siente, y lo que
 * la rodea. La adherencia se pierde en las tres, no solo en la primera.
 *
 * Las herramientas que ya existen viven en Feliz Sin Tiroides
 * (/fst-app) y aquí se enlazan: no se duplica ninguna.
 */
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, BarChart3, HeartPulse, Pill, ShieldCheck, Users,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Aviso, Boton, Icono, Migas, Pg } from '../../components/contigo/PacientesPg';
import {
  AVISO_DE_URGENCIA, DIMENSIONES, ESTADOS, EVIDENCIA, INDICADORES, LIMITES,
  LO_QUE_NO_PROMETEMOS, ORDEN_DIMENSIONES,
} from '../../data/contigo/aulas-de-herramientas';
import { AULAS_DE_CUIDADO, aulaPorSlug } from '../../data/contigo/rutas';
import { updatePageSeo } from '../../utils/seo';
import { useFicha } from '../../lib/contenidoStudio';

const ICONOS = { Pill, HeartPulse, Users };

function Herramienta({ h }) {
  const cuerpo = (
    <>
      <span className="ah-t">{h.titulo}</span>
      <span className="ah-p">{h.paraQue}</span>
      <span className="ah-c">{h.comoSeUsa}</span>
      <span className="ah-f">{h.frecuencia} · {ESTADOS[h.estado]}</span>
      {h.falta && <span className="ah-c">Falta: {h.falta}</span>}
    </>
  );
  return h.to
    ? <Link className="ah-h on" to={h.to}>{cuerpo}<ArrowRight className="i" aria-hidden="true" /></Link>
    : <div className="ah-h">{cuerpo}</div>;
}

function Dimension({ dim, herramientas }) {
  const d = DIMENSIONES[dim];
  const Ic = ICONOS[d.icono] || Pill;
  const items = herramientas.filter((h) => h.dimension === dim);
  if (!items.length) return null;
  return (
    <section className={`s2 ah-d ah-${d.tono}`} id={d.id}>
      <div className="wrap">
        <div className="s2h">
          <span className="ci"><Ic className="i" aria-hidden="true" /></span>
          <h2>{d.nombre}</h2>
          <p>{d.texto}</p>
        </div>
        <div className="ah-g">{items.map((h) => <Herramienta key={h.id} h={h} />)}</div>
      </div>
    </section>
  );
}

export default function AulaDeHerramientas() {
  const { ruta } = useParams();
  const aula = useFicha('contigo', `mi-cuidado/ruta/${ruta}`, aulaPorSlug(ruta));

  useEffect(() => {
    if (!aula) return;
    updatePageSeo({
      title: `${aula.nombre} · Mi cuidado | Edvanta Contigo`,
      description: aula.promesa,
      canonical: `https://edvanta.co/mi-cuidado/ruta/${aula.slug}`,
      robots: 'noindex,nofollow',
    });
  }, [aula]);

  if (!aula) {
    return (
      <>
        <SiteHeader />
        <Pg>
          <section className="s2"><div className="wrap">
            <h1>Esa ruta todavía no tiene su aula</h1>
            <p>Mira las que ya están abiertas y deja tu interés en la que necesitas.</p>
            <Boton to="/mi-cuidado">Ver Mi cuidado</Boton>
          </div></section>
        </Pg>
        <SiteFooter />
      </>
    );
  }

  const disponibles = aula.herramientas.filter((h) => h.to).length;
  const limites = [...LIMITES, ...(aula.limites || [])];
  const indicadores = [...INDICADORES, ...(aula.indicadores || [])];
  const evidencia = [...EVIDENCIA, ...(aula.evidencia || [])];

  return (
    <>
      <SiteHeader />
      <Pg className="ah">
        <section className="s1 ah-he">
          <div className="wrap">
            <Migas items={[
              { label: 'Inicio', to: '/' },
              { label: 'Edvanta Contigo', to: '/contigo' },
              { label: 'Mi cuidado', to: '/mi-cuidado' },
              { label: aula.nombre },
            ]}
            />
            <h1>{aula.titulo}</h1>
            <p className="lead">{aula.promesa}</p>
            <p className="ah-n">
              {disponibles === 0
                ? `Las ${aula.herramientas.length} herramientas de esta ruta están en preparación. Aquí puedes ver cuáles son.`
                : `${disponibles} de ${aula.herramientas.length} herramientas ya están listas. Las demás llegan con la ruta.`}
            </p>
            <Aviso icono={ShieldCheck}>
              Organiza lo que ya te indicó tu equipo de salud. No cambia tu dosis, no interpreta tus exámenes y no diagnostica.
            </Aviso>
          </div>
        </section>

        {ORDEN_DIMENSIONES.map((dim) => <Dimension key={dim} dim={dim} herramientas={aula.herramientas} />)}

        <section className="s2 ah-lim">
          <div className="wrap">
            <div className="s2h"><h2>Lo que estas herramientas no hacen</h2></div>
            <ul className="ck">{limites.map((t) => <li key={t}><ShieldCheck className="i" aria-hidden="true" />{t}</li>)}</ul>
          </div>
        </section>

        {aula.alarmas.length > 0 && (
          <section className="s2 ah-al" id="alarmas">
            <div className="wrap">
              <div className="s2h">
                <span className="ci"><AlertTriangle className="i" aria-hidden="true" /></span>
                <h2>Cuándo consultar sin esperar</h2>
                <p>{AVISO_DE_URGENCIA}</p>
              </div>
              <ul className="ah-alm">
                {aula.alarmas.map((a) => (
                  <li key={a.texto}>
                    <span>{a.texto}</span>
                    <a href={a.url} target="_blank" rel="noopener noreferrer">{a.fuente}</a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="s2 ah-ind" id="medicion">
          <div className="wrap">
            <div className="s2h">
              <span className="ci"><BarChart3 className="i" aria-hidden="true" /></span>
              <h2>Qué se mide, y qué nunca se entrega</h2>
              <p>
                Tus anotaciones son tuyas. A una institución solo le llegan cifras del grupo, nunca de una persona, y
                solo cuando hay suficientes personas para que nadie quede identificado.
              </p>
            </div>
            <div className="ah-g">
              {indicadores.map((i) => (
                <div key={i.id} className="ah-h">
                  <span className="ah-t">{i.titulo}</span>
                  <span className="ah-p">{i.texto}</span>
                  <span className="ah-f">{i.para}</span>
                </div>
              ))}
            </div>
            <h3 className="ah-sub">Lo que no prometemos</h3>
            <ul className="ck">{LO_QUE_NO_PROMETEMOS.map((t) => <li key={t}><ShieldCheck className="i" aria-hidden="true" />{t}</li>)}</ul>
            <p className="ah-n">
              ¿Trabajas en una EPS, una IPS o un laboratorio y quieres este acompañamiento para su población?{' '}
              <Link className="enlace" to="/instituciones">Mira cómo funciona para instituciones</Link>.
            </p>
          </div>
        </section>

        <section className="s2 ah-ev" id="evidencia">
          <div className="wrap">
            <div className="s2h">
              <h2>En qué nos apoyamos</h2>
              <p>El acompañamiento farmacéutico mejora la adherencia, y las barreras de un tratamiento de por vida no son solo del medicamento. Estas son las fuentes.</p>
            </div>
            <ul className="ah-refs">
              {evidencia.map((e) => (
                <li key={e.url}>
                  <b>{e.dice}</b>
                  <a href={e.url} target="_blank" rel="noopener noreferrer">{e.cita}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {AULAS_DE_CUIDADO.length > 1 && (
          <section className="s2">
            <div className="wrap">
              <div className="s2h"><h2>Otras rutas</h2></div>
              <div className="ah-g">
                {AULAS_DE_CUIDADO.filter((a) => a.slug !== aula.slug).map((a) => (
                  <Link key={a.slug} className="ah-h on" to={`/mi-cuidado/ruta/${a.slug}`}>
                    <span className="ah-t">{a.nombre}</span>
                    <span className="ah-p">{a.promesa}</span>
                    <span className="ah-f">{a.estado === 'disponible' ? 'Abierta' : 'En preparación'}</span>
                    <ArrowRight className="i" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </Pg>
      <SiteFooter />
    </>
  );
}
