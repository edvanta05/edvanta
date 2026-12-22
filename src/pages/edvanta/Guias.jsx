/**
 * ============================================================
 *  Guias.jsx — /guias · Guías y recursos (diseño de diciembre de 2026)
 *
 *    · #lista      kits de plantillas para profesionales, con portada y
 *                  precio. Sin archivo listo para entregar se piden por
 *                  WhatsApp; cuando lo haya, se agregan al carrito.
 *    · #pacientes  guías para pacientes y cuidadores (gratis o en Hotmart)
 *    · el aviso sobre los cursos de otras plataformas
 * ============================================================
 */

import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookHeart, BookMarked, ChevronDown, FileSpreadsheet, Newspaper } from 'lucide-react';
import { Boton, HeroeFoto } from '../../components/edvanta/instituciones';
import { FOTOS_RECURSOS, Pagina, Pg } from '../../components/edvanta/biblioteca';
import { waLink } from '../../config/links';
import { useCart } from '../../context/CartContext';
import { formatoPrecio, KITS_PROFESIONALES, PRODUCTOS } from '../../data/edvanta/productos';
import { seCobraEnLinea } from '../../data/entregaInmediata';
import { portadaChica } from '../../data/portadas';
import { updatePageSeo } from '../../utils/seo';
// Los textos viven en datos: el HTML para buscadores (prerender) dice lo mismo.
import { GUIAS } from '../../data/edvanta/paginasInstitucionales';

const PARA_PACIENTES = PRODUCTOS.filter((p) => p.publico === 'pacientes' && p.tipo === 'guia');

function Portada({ src, nombre }) {
  return (
    <span className="bk3">
      <img src={portadaChica(src)} width="400" height="600" loading="lazy" decoding="async" alt={`Portada: ${nombre}`} />
    </span>
  );
}

function Kit({ producto }) {
  const { addItem } = useCart();
  const navegar = useNavigate();
  const { kit, nombre, dirigidoA, objetivo, precio } = producto;
  return (
    <li>
      <Portada src={producto.portada} nombre={nombre} />
      <div>
        <h3>{nombre}</h3>
        <p>{dirigidoA}</p>
        <div className="kp">
          <b className="num">{formatoPrecio(precio)}</b>
          {seCobraEnLinea(kit.id) ? (
            <Boton onClick={() => { addItem(kit); navegar('/carrito'); }} aria-label={`Agregar ${nombre} al carrito`}>Agregar al carrito</Boton>
          ) : (
            <Boton externo href={waLink(`Hola, equipo Edvanta. Me interesa el ${nombre}. ¿Pueden darme más información?`)} aria-label={`Pedir ${nombre} por WhatsApp`}>Pedir por WhatsApp</Boton>
          )}
        </div>
      </div>
      <details className="bp-det">
        <summary>Qué incluye<ChevronDown className="i" aria-hidden="true" /></summary>
        <div>
          <p>{objetivo}</p>
          <p><strong>Formatos:</strong> {kit.formats}</p>
          <ul className="bp-pun">{kit.items.map((x) => <li key={x}>{x}</li>)}</ul>
          {kit.relatedCourses.length > 0 && (
            <p className="bp-txt">
              Cursos complementarios en Edutin:{' '}
              {kit.relatedCourses.map((c, i) => (
                <span key={c.code}>{i > 0 && ', '}<a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a></span>
              ))}.
            </p>
          )}
          <p><small>Este material es educativo y operativo. Debe adaptarse a la normativa vigente, al contexto institucional y al criterio profesional correspondiente.</small></p>
        </div>
      </details>
    </li>
  );
}

export default function Guias() {
  useEffect(() => updatePageSeo({
    title: 'Guías y recursos | Edvanta',
    description: 'Kits y guías de Edvanta para profesionales farmacéuticos, guías para pacientes, artículos y herramientas gratuitas para tu carrera.',
    canonical: 'https://edvanta.co/guias',
  }), []);

  return (
    <Pagina>
      <Pg>
        <HeroeFoto
          carpeta={FOTOS_RECURSOS}
          foto="guias"
          alt="Una química farmacéutica revisa documentos en su escritorio, junto a una ventana"
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Guías y recursos' }]}
          icono={BookMarked}
          etiqueta="Guías y recursos"
          titulo={<>Material para aplicar <em>lo que sabes</em></>}
          lead={GUIAS.lead}
          acciones={(
            <>
              <Boton href="#lista">Para profesionales</Boton>
              <Boton href="#pacientes" tono="s">Para pacientes</Boton>
            </>
          )}
          puntos={[
            { icono: FileSpreadsheet, texto: 'Kits editables' },
            { icono: BookHeart, texto: 'Guías para pacientes' },
            { icono: Newspaper, texto: 'Artículos gratis' },
          ]}
          ficha={{ icono: FileSpreadsheet, linea: 'Formatos editables', destacado: 'Word, Excel y PDF' }}
        />

        <section className="s2 kt" id="lista">
          <div className="wrap">
            <div className="s2h bp-anc" id="profesionales">
              <h2>{GUIAS.kits.titulo}</h2>
              <p>{GUIAS.kits.desc}</p>
            </div>
            <ul>{KITS_PROFESIONALES.map((k) => <Kit key={k.slug} producto={k} />)}</ul>
          </div>
        </section>

        <section className="s2 kt te bp-pac" id="pacientes">
          <div className="wrap">
            <div className="s2h">
              <h2>{GUIAS.pacientes.titulo}</h2>
              <p>{GUIAS.pacientes.desc}</p>
            </div>
            <ul>
              {PARA_PACIENTES.map((p) => (
                <li key={p.slug}>
                  <Portada src={p.portada} nombre={p.nombre} />
                  <div>
                    <h3>{p.nombre}</h3>
                    <p>{p.objetivo}</p>
                    <div className="kp">
                      {p.precio === 0 && <b className="num">{formatoPrecio(p.precio)}</b>}
                      {p.accion.tipo === 'externo'
                        ? <Boton href={p.accion.href} externo>{p.accion.etiqueta}</Boton>
                        : <Boton to={p.accion.to}>{p.accion.etiqueta}</Boton>}
                      {p.accion.nota && <small className="bp-pie">{p.accion.nota}</small>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="bp-nota bp-txt">
              {GUIAS.otrasPlataformas} <Link to="/cursos#otras-plataformas">Ver los cursos recomendados</Link> · <Link to="/afiliados">Aviso de afiliados</Link>
            </p>
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
