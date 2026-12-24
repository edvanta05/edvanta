/**
 * ============================================================
 *  Ofertas.jsx — /ofertas · La vitrina de guías
 *  (diseño de diciembre de 2026)
 *
 *  Arriba, una guía destacada y tres más; en #vitrina, todas las guías
 *  de Edvanta, AtenFarmaClinic y Feliz Sin Tiroides con su filtro.
 *  Mientras haya una oferta vigente (src/data/promocion.js) se muestran
 *  el cupón, la cuenta regresiva real y cómo usarlo. Cuando vence, la
 *  página sigue siendo la tienda, sin descuentos.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Sparkles } from 'lucide-react';
import { Boton, Flecha, HeroeFoto } from '../components/edvanta/instituciones';
import { BotonMas, FOTOS_RECURSOS, Pagina, Pg } from '../components/edvanta/biblioteca';
import { PortadaGenerada } from '../components/edvanta/catalogo';
import { CuentaRegresiva, CuponCopiable } from '../components/edvanta/promo';
import { GUIAS_VENTA, MARCAS } from '../data/guiasVenta';
import { portadaChica } from '../data/portadas';
import { PROMOCION, promoActiva } from '../data/promocion';
import { trackEvent } from '../utils/analytics';
import { updatePageSeo } from '../utils/seo';

const FILTROS = [
  ['todas', 'Todas'],
  ['edvanta', 'IA y calidad'],
  ['atenfarma', 'Farmacia clínica'],
  ['fst', 'Salud tiroidea'],
];
const TONO = { edvanta: 0, atenfarma: 1, fst: 2 };
const A_LA_VISTA = 12;

/** Selección editorial: la destacada y tres más, en este orden. */
const guia = (slug) => GUIAS_VENTA.find((g) => g.slug === slug);
const DESTACADA = guia('claude-control-de-calidad-farmaceutica');
const OTRAS = ['claude-aseguramiento-de-calidad-farmaceutica', 'claude-farmacia-asistencial', 'claude-automatizacion-de-tareas-farmaceuticas'].map(guia).filter(Boolean);

const PASOS = [
  ['Elige tu guía', 'Abre la guía que te sirve y toca «Comprar».'],
  [`Usa el cupón ${PROMOCION.codigo}`, 'Si no aparece aplicado, escríbelo en el pago de Hotmart.'],
  ['Paga seguro en Hotmart', 'Recibes el acceso en tu correo.'],
];

const nombreDe = (g) => g.titulo.split(' · ')[0];
const alAbrir = (g) => () => trackEvent('ofertas_click', { slug: g.slug });

function Portada({ g, alt = `Portada: ${nombreDe(g)}` }) {
  if (g.portada) return <img src={portadaChica(g.portada)} width="400" height="600" loading="lazy" decoding="async" alt={alt} />;
  return <span className="bp-gen"><PortadaGenerada titulo={g.titulo} sello={MARCAS[g.marca].sello} tono={TONO[g.marca]} /></span>;
}

export default function Ofertas() {
  const [filtro, setFiltro] = useState('todas');
  const [todas, setTodas] = useState(false);
  const oferta = promoActiva();
  const lista = useMemo(() => GUIAS_VENTA.filter((g) => filtro === 'todas' || g.marca === filtro), [filtro]);

  useEffect(() => updatePageSeo({
    title: oferta ? `Ofertas: ${PROMOCION.porcentaje} % en guías para químicos farmacéuticos y pacientes | Edvanta` : 'Guías para químicos farmacéuticos y pacientes | Edvanta',
    description: oferta
      ? `${PROMOCION.porcentaje} % de descuento con el cupón ${PROMOCION.codigo} hasta el ${PROMOCION.fechaTexto}: guías de IA con Claude, calidad, farmacia clínica y salud tiroidea.`
      : 'Guías de IA con Claude, calidad, farmacia clínica y salud tiroidea, escritas por una química farmacéutica clínica.',
    canonical: 'https://edvanta.co/ofertas',
    image: 'https://edvanta.co/img/unete/og-guias.jpg',
  }), [oferta]);

  const verTodas = `Ver las ${GUIAS_VENTA.length} guías`;
  return (
    <Pagina>
      <Pg>
        <HeroeFoto
          fondo="m"
          carpeta={FOTOS_RECURSOS}
          foto="guias-que-ahorran-horas"
          alt="Una profesional de la salud lee en una tableta, sentada junto a un ventanal"
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Guías prácticas' }]}
          icono={Sparkles}
          etiqueta="Guías prácticas"
          titulo={<>Guías que te <em>ahorran horas</em></>}
          lead="IA con Claude, calidad, farmacia clínica y salud tiroidea: guías prácticas escritas por una química farmacéutica clínica."
          acciones={<Boton href="#vitrina">{verTodas}</Boton>}
          ficha={{ icono: Bot, linea: '20 ejercicios', destacado: 'Claude para control de calidad' }}
        />
      </Pg>

      {oferta && (
        <section className="in-sec in-sec--lila" id="cupon">
          <div className="in-wrap in-dcol in-dcol--par in-dcol--centro">
            <div className="in-tit in-tit--sin">
              <h2>{PROMOCION.porcentaje} % de descuento en todas las guías</h2>
              <p>Válido hasta el {PROMOCION.fechaTexto}.</p>
              <ol className="bp-pasos">
                {PASOS.map(([t, d]) => <li key={t}><span><strong>{t}.</strong> {d}</span></li>)}
              </ol>
            </div>
            <div className="in-form">
              <CuponCopiable origen="ofertas" />
              <p className="bp-termina">Termina en</p>
              <CuentaRegresiva />
            </div>
          </div>
        </section>
      )}

      <Pg>
        <section className="s2 of" id="lista">
          <div className="wrap">
            <div className="s2h">
              <h2>Guías destacadas</h2>
              <Boton tono="s" href="#vitrina">{verTodas}</Boton>
            </div>
            <div className="ofg">
              <Link className="of1" to={`/guia/${DESTACADA.slug}`} onClick={alAbrir(DESTACADA)}>
                <span className="bk3"><Portada g={DESTACADA} /></span>
                <div>
                  <h3>{nombreDe(DESTACADA)}</h3>
                  <p>{DESTACADA.dolores[0]}</p>
                  <span className="bt w">Ver la guía<i aria-hidden="true"><ArrowRight className="i" /></i></span>
                </div>
              </Link>
              <ul>
                {OTRAS.map((g) => (
                  <li key={g.slug}>
                    <Link to={`/guia/${g.slug}`} onClick={alAbrir(g)}>
                      <Portada g={g} />
                      <span><b>{nombreDe(g)}</b><em>{g.dolores[0]}</em></span>
                      <Flecha />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="s2 pl" id="vitrina">
          <div className="wrap">
            <div className="s2h"><h2>Todas las guías</h2></div>
            <div className="tb2" role="group" aria-label="Filtrar guías por tema">
              {FILTROS.map(([k, t]) => (
                <button key={k} type="button" className={filtro === k ? 'on' : undefined} aria-pressed={filtro === k} onClick={() => { setFiltro(k); setTodas(false); }}>
                  {t}<em>{k === 'todas' ? GUIAS_VENTA.length : GUIAS_VENTA.filter((g) => g.marca === k).length}</em>
                </button>
              ))}
            </div>
            <ul className="bp-est">
              {lista.map((g, i) => (
                <li key={g.slug} hidden={!todas && i >= A_LA_VISTA}>
                  <Link to={`/guia/${g.slug}`} onClick={alAbrir(g)}>
                    <span className="bk3"><Portada g={g} alt="" /></span>
                    <small>{MARCAS[g.marca].nombre}</small>
                    <h3>{g.titulo}</h3>
                    <p>{g.dolores[0]}</p>
                    <span className="ul">Ver la guía</span>
                  </Link>
                </li>
              ))}
            </ul>
            {!todas && lista.length > A_LA_VISTA && <BotonMas onClick={() => setTodas(true)} faltan={lista.length - A_LA_VISTA}>Mostrar más guías</BotonMas>}
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
