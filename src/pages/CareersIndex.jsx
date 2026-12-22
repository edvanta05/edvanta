/**
 * ============================================================
 *  /carreras — Centro profesional farmacéutico
 *
 *  Héroe, el recorrido en cuatro pasos y los programas de formación
 *  en Colombia (src/data/careerHub.js), con una pestaña por tipo.
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, MapPin } from 'lucide-react';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import { Dos, Filas, Pagina, Pestanas, Pg, Recorrido } from '../components/edvanta/carrera';
import {
  congresosColombia, diplomadosColombia, especializacionesColombia, formacionCentralMezclas,
  maestriasColombia, webinarsColombia,
} from '../data/careerHub';
import { updatePageSeo } from '../utils/seo';

const seoDescription = 'Carreras, maestrías, especializaciones, diplomados, empleo, prácticas y herramientas para el profesional farmacéutico en Colombia.';

const PASOS = [
  { titulo: 'Oriéntate', desc: 'Descubre el área que más encaja contigo.', cta: 'Empezar', to: '/orientacion-vocacional' },
  { titulo: 'Fórmate', desc: 'Cursos y rutas por competencias.', cta: 'Ver rutas', to: '/rutas' },
  { titulo: 'Postúlate', desc: 'Hoja de vida, correos y vacantes.', cta: 'Ir a empleo', to: '/empleo' },
  { titulo: 'Crece', desc: 'Emprende y avanza en tu carrera.', cta: 'Ver más', to: '/emprendimiento-farmaceutico' },
];

const TIPOS = [
  { id: 'maestrias', label: 'Maestrías', lista: maestriasColombia },
  { id: 'especializaciones', label: 'Especializaciones', lista: especializacionesColombia },
  { id: 'diplomados', label: 'Diplomados', lista: diplomadosColombia },
  { id: 'mezclas', label: 'Central de mezclas', lista: formacionCentralMezclas },
  { id: 'eventos', label: 'Congresos y eventos', lista: congresosColombia },
  { id: 'virtual', label: 'Formación virtual', lista: webinarsColombia },
];

const TITULARIDAD = { pública: 'Pública', privada: 'Privada' };
const esAfiliado = (url) => /^https:\/\/trk\.udemy\.com\//.test(url);

const fila = (p) => ({
  id: p.id,
  href: p.url,
  rel: esAfiliado(p.url) ? 'sponsored noopener noreferrer' : undefined,
  titulo: p.nombre,
  sub: p.universidad || p.organizador || p.unidad,
  desc: p.resumen,
  meta: [TITULARIDAD[p.tipo], p.modalidad, p.ciudad, esAfiliado(p.url) && 'Enlace de afiliado'].filter(Boolean).join(' · '),
});

function Formacion() {
  const [tipo, setTipo] = useState(TIPOS[0].id);
  const hayAfiliados = TIPOS.find((t) => t.id === tipo).lista.some((p) => esAfiliado(p.url));
  return (
    <section id="formacion" className="s2">
      <div className="wrap">
        <div className="s2h">
          <h2>Formación en Colombia</h2>
          <p>Cada programa enlaza a la página oficial de quien lo dicta. Confirma allí convocatorias, fechas y costos.</p>
        </div>
        <Pestanas
          etiqueta="Tipo de programa"
          opciones={TIPOS.map((t) => ({ id: t.id, label: t.label, n: t.lista.length }))}
          valor={tipo}
          onCambio={setTipo}
        />
        {TIPOS.map((t) => (
          <div key={t.id} hidden={t.id !== tipo}><Filas items={t.lista.map(fila)} /></div>
        ))}
        {hayAfiliados && (
          <p className="ca-pie">Edvanta puede recibir una comisión si compras un curso marcado como «Enlace de afiliado».</p>
        )}
        <p className="ca-pie">
          También te puede servir la guía de <Link className="ca-ul" to="/practicas-profesionales-farmaceuticas">prácticas profesionales</Link>,
          la de <Link className="ca-ul" to="/linkedin-farmaceutico">LinkedIn</Link>, las <Link className="ca-ul" to="/noticias">noticias del sector</Link>,
          las <Link className="ca-ul" to="/herramientas">herramientas</Link> y el <Link className="ca-ul" to="/cursos">catálogo de cursos</Link>.
        </p>
      </div>
    </section>
  );
}

export default function CareersIndex() {
  const location = useLocation();

  useEffect(() => updatePageSeo({
    title: 'Carreras farmacéuticas en Colombia | Edvanta',
    description: seoDescription,
    canonical: 'https://edvanta.co/carreras',
    keywords: ['carreras farmacéuticas', 'maestrías Colombia', 'especializaciones farmacia', 'empleo farmacéutico', 'orientación vocacional'],
    jsonLdId: 'careers-hub',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Carreras farmacéuticas en Colombia',
      description: seoDescription,
      url: 'https://edvanta.co/carreras',
      isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: 'https://edvanta.co' },
    },
  }), []);

  useEffect(() => {
    if (!location.hash) return undefined;
    const t = setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }, 150);
    return () => clearTimeout(t);
  }, [location.hash]);

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          carpeta="/img/recursos"
          foto="carreras"
          ancho={960}
          alto={768}
          alt="Profesional con bata blanca y brazos cruzados, sonriente, frente a un edificio de vidrio"
          icono={Compass}
          etiqueta="Centro profesional farmacéutico"
          talla="sm"
          titulo={<Dos a="Todo para construir tu carrera farmacéutica" b="en Colombia" />}
          lead="Formación verificada, orientación vocacional, empleo, prácticas, emprendimiento y herramientas en un solo lugar."
          acciones={(
            <>
              <Boton href="#formacion">Explorar formación</Boton>
              <Boton tono="s" to="/orientacion-vocacional">Orientación vocacional</Boton>
            </>
          )}
          ficha={{ icono: MapPin, linea: 'Maestrías y especializaciones', destacado: 'Formación en Colombia' }}
        />
        <Recorrido titulo="Tu recorrido" pasos={PASOS} oscuro />
        <Formacion />
      </Pg>
    </Pagina>
  );
}
