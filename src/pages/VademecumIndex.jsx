/**
 * /vademecum — Portada del vademécum (diseño de diciembre de 2026): una
 * repisa con un lomo por monografía de grupo y, debajo, los medicamentos
 * de la A a la Z. El buscador mira en los grupos y en los medicamentos.
 */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpenText, Quote } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton, HeroeFoto } from '../components/edvanta/instituciones';
import { Aviso, FichasPorLetra, Vacio } from '../components/estudio/piezas';
import { GRUPOS_VADEMECUM, META_VADEMECUM, MONOGRAFIAS, grupoDe } from '../data/vademecum';
import { robotsDelVademecum } from '../lib/vademecum/indexable.js';
import { buscarMedicamento, simplificar } from '../lib/vademecum/buscar.js';
import { updatePageSeo } from '../utils/seo';

/** El nombre que cabe en el lomo. Si falta uno, se usa el nombre completo. */
const LOMO = {
  'medicamentos-para-la-obesidad': 'Obesidad',
  'medicamentos-para-la-hipertension-arterial': 'Hipertensión arterial',
  'medicamentos-para-la-diabetes-tipo-2': 'Diabetes tipo 2',
  'medicamentos-oncologicos-de-alto-costo': 'Oncología de alto costo',
  'medicamentos-para-la-dislipidemia': 'Dislipidemia',
  'medicamentos-anticoagulantes': 'Anticoagulantes',
  'antibioticos-de-uso-ambulatorio': 'Antibióticos',
  'medicamentos-para-el-dolor-y-la-inflamacion': 'Dolor e inflamación',
  'medicamentos-para-el-aparato-digestivo': 'Aparato digestivo',
  'corticoides-sistemicos': 'Corticoides sistémicos',
  'alergia-y-vias-respiratorias': 'Alergia y respiratorio',
  'salud-mental-y-sistema-nervioso': 'Salud mental',
  'antimicoticos-antivirales-y-antiparasitarios': 'Antimicóticos y antivirales',
  'medicamentos-para-la-tiroides': 'Tiroides',
  'medicamentos-para-la-enfermedad-renal-cronica': 'Enfermedad renal crónica',
};
const lomoDe = (g) => LOMO[g.slug] || g.nombre;
const COLORES = [0, 2, 4, 1, 3];

const FICHAS = MONOGRAFIAS.map((m) => {
  const g = grupoDe(m);
  return { slug: m.slug, ruta: `/vademecum/${m.slug}`, nombre: m.nombre, clase: m.clase, texto: g ? lomoDe(g) : '' };
});

export default function VademecumIndex() {
  useEffect(() => {
    window.scrollTo(0, 0);
    return updatePageSeo({
      title: META_VADEMECUM.titulo,
      description: META_VADEMECUM.descripcion,
      canonical: 'https://edvanta.co/vademecum',
      robots: robotsDelVademecum(),
      jsonLdId: 'vademecum',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: META_VADEMECUM.h1,
        description: META_VADEMECUM.descripcion,
        url: 'https://edvanta.co/vademecum',
        inLanguage: 'es-CO',
      },
    });
  }, []);

  const [texto, setTexto] = useState('');
  const [elegido, setElegido] = useState(GRUPOS_VADEMECUM[0].slug);

  // Un grupo aparece por su nombre, su descripción o porque trae el medicamento buscado.
  const { grupos, medicamentos } = useMemo(() => {
    const q = simplificar(texto);
    if (q.length < 2) return { grupos: null, medicamentos: null };
    const meds = buscarMedicamento(MONOGRAFIAS, q, (m) => grupoDe(m)?.nombre, MONOGRAFIAS.length);
    const suyos = new Set(meds.map((m) => m.grupo));
    return {
      grupos: GRUPOS_VADEMECUM.filter((g) => suyos.has(g.slug) || simplificar(`${g.nombre} ${lomoDe(g)} ${g.seo.descripcion}`).includes(q)).map((g) => g.slug),
      medicamentos: new Set(meds.map((m) => m.slug)),
    };
  }, [texto]);
  const sinGrupos = grupos?.length === 0;
  const sinMedicamentos = medicamentos?.size === 0;

  const buscar = (t) => setTexto(t);
  // Al buscar, el lomo abierto es siempre uno de los que coinciden.
  const abierto = grupos?.length && !grupos.includes(elegido) ? grupos[0] : elegido;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg practi">
          <HeroeFoto
            fondo="l"
            carpeta="/img/recursos"
            foto="vademecum"
            alt="Química farmacéutica consulta un libro de farmacología"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Vademécum' }]}
            icono={BookOpenText}
            etiqueta="Para profesionales de la salud"
            titulo={<>Vademécum <em>de Edvanta</em></>}
            lead="Monografías con farmacoquímica, farmacodinamia, farmacocinética, evidencia clínica y situación regulatoria en Colombia, con referencias Vancouver y atención farmacéutica con el modelo de Minnesota."
            buscador={{
              etiqueta: 'Busca un grupo o un medicamento',
              valor: texto,
              onCambio: buscar,
              sugerencias: ['Obesidad', 'Diabetes', 'Anticoagulantes'],
              destino: sinGrupos && !sinMedicamentos ? 'medicamentos' : 'lista',
            }}
            ficha={{ icono: Quote, linea: 'Formato Vancouver', destacado: 'Con referencias' }}
          />

          {sinGrupos && sinMedicamentos && (
            <section className="s2" id="lista">
              <div className="wrap">
                <Vacio titulo="No encontramos ese grupo ni ese medicamento" onVerTodo={() => buscar('')}>Prueba con el nombre genérico, la marca o el código ATC.</Vacio>
              </div>
            </section>
          )}

          <section className="s2 dr5" id={sinGrupos ? undefined : 'lista'} hidden={sinGrupos}>
            <div className="wrap">
              <div className="vdd" aria-live="polite">
                <div className="s2h"><h2>Monografías por grupo</h2></div>
                {GRUPOS_VADEMECUM.map((g) => (
                  <div key={g.slug} className="vdd" hidden={g.slug !== abierto}>
                    <h3>{g.nombre}</h3>
                    <p>{g.seo.descripcion}</p>
                    <Boton to={`/vademecum/${g.slug}`}>Abrir la monografía<span className="practi-fuera"> de {lomoDe(g)}</span></Boton>
                  </div>
                ))}
              </div>
              <div className="shl">
                <div role="group" aria-label="Elegir una monografía" tabIndex={-1}>
                  {GRUPOS_VADEMECUM.map((g, i) => {
                    const activo = g.slug === abierto;
                    const fuera = grupos && !grupos.includes(g.slug);
                    return (
                      <button
                        key={g.slug}
                        type="button"
                        className={`k${COLORES[i % 5]} h${i % 4}${activo ? ' on' : ''}${fuera ? ' off' : ''}`}
                        aria-pressed={activo}
                        onClick={() => { if (fuera) setTexto(''); setElegido(g.slug); }}
                      >
                        <b>{lomoDe(g)}</b>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section className="s2 dr3 practi-blanco" id="medicamentos" hidden={sinMedicamentos}>
            <div className="wrap">
              <div className="s2h">
                <h2>Medicamentos de la A a la Z</h2>
                <p>{MONOGRAFIAS.length} monografías de un solo medicamento.</p>
              </div>
              <FichasPorLetra fichas={FICHAS} encontradas={medicamentos} onLetra={() => setTexto('')} />
              <Aviso>
                Escrito para profesionales y estudiantes de la salud con las fichas técnicas vigentes, las etiquetas de la FDA, el Código Único de Medicamentos del INVIMA y la literatura indexada en PubMed. No reemplaza la ficha técnica ni el criterio clínico.{' '}
                <Link to="/metodologia">Conoce la metodología</Link>
              </Aviso>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
