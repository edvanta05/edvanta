/**
 * Las guías de Edvanta dentro del aula.
 *
 * Quien estudia ya está adentro y con sesión: es el mejor lugar para
 * ofrecerle la guía de lo que está viendo. Se eligen en este orden:
 *
 *   1. La guía del curso que tiene abierto, emparejada por su dirección.
 *   2. Guías del área de sus cursos o de su carrera objetivo.
 *   3. Guías de su público, para que haya algo que mostrar siempre.
 *
 * Nunca se le ofrece a un profesional una guía escrita para pacientes.
 *
 * El catálogo completo pesa casi medio mega, así que el aula lee el
 * índice corto (src/data/ebooks/vitrina.js) y lo carga aparte, cuando
 * hace falta. La ficha y la compra siguen en /ebooks/<slug>.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookMarked } from 'lucide-react';
import { fmtCOP } from '../labels';

const CUANTAS = 4;

/** De la carrera objetivo al área de las guías. */
const AREA_DE_CARRERA = {
  'farmacia-clinica': ['Farmacología clínica', 'Farmacoterapia', 'Atención farmacéutica', 'Farmacología y farmacoterapia'],
  calidad: ['Calidad'],
  'asuntos-regulatorios': ['Calidad'],
  farmacovigilancia: ['Farmacología clínica', 'Farmacoterapia'],
};

/**
 * Las guías para pacientes no se le ofrecen a quien estudia su profesión.
 * El orden es el de preferencia: una misma guía suele existir en edición
 * profesional y universitaria, y en el aula pesa primero la profesional.
 */
const PROFESIONALES = ['profesionales', 'universitarios', 'estudiantes'];

/**
 * Elige las guías que se muestran. Primero la del curso abierto, después
 * las del área y al final las del público, sin repetir ni mezclar
 * volúmenes de una misma colección.
 */
export function elegirGuias(guias, { cursos = [], carrera = null, cuantas = CUANTAS } = {}) {
  const direcciones = new Set(cursos.map((c) => c.slug && `/${c.slug}`).filter(Boolean));
  const areas = new Set(AREA_DE_CARRERA[carrera] || []);
  const escogidas = [];
  const colecciones = new Set();
  const titulos = new Set();
  const clave = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const tomar = (candidatas) => {
    for (const g of candidatas) {
      if (escogidas.length >= cuantas) return;
      // Ni dos volúmenes de la misma colección, ni la misma guía en dos
      // ediciones: el estudiante vería lo mismo dos veces.
      if (colecciones.has(g.coleccion) || titulos.has(clave(g.titulo))) continue;
      colecciones.add(g.coleccion);
      titulos.add(clave(g.titulo));
      escogidas.push(g);
    }
  };

  const ordenadas = guias
    .filter((g) => PROFESIONALES.includes(g.publico))
    // El volumen 1 primero, que es por donde se empieza una colección, y
    // antes la edición profesional que la universitaria.
    .sort((a, b) => (a.volumen?.n || 1) - (b.volumen?.n || 1)
      || PROFESIONALES.indexOf(a.publico) - PROFESIONALES.indexOf(b.publico));

  tomar(ordenadas.filter((g) => g.cursoRelacionado && direcciones.has(g.cursoRelacionado)));
  tomar(ordenadas.filter((g) => areas.has(g.area)));
  tomar(ordenadas);
  return escogidas;
}

function Guia({ guia, deTuCurso }) {
  return (
    <Link className="cd gu" to={`/ebooks/${guia.slug}`}>
      <img src={guia.portada} alt="" width="300" height="424" loading="lazy" decoding="async" />
      <span className="gux">
        <small className="lb">{deTuCurso ? 'La guía de tu curso' : guia.edicion}</small>
        <b>{guia.volumen ? `Vol. ${guia.volumen.n}. ` : ''}{guia.titulo}</b>
        <small>{[guia.paginas ? `${guia.paginas} páginas` : null, guia.area].filter(Boolean).join(' · ')}</small>
        <span className="gup">{fmtCOP(guia.precio)}</span>
      </span>
    </Link>
  );
}

export default function GuiasParaTi({ cursos = [], carrera = null }) {
  const [guias, setGuias] = useState(null);

  useEffect(() => {
    let vivo = true;
    import('../../data/ebooks/vitrina.js')
      .then((m) => { if (vivo) setGuias(m.GUIAS_DEL_AULA); })
      .catch(() => { if (vivo) setGuias([]); });
    return () => { vivo = false; };
  }, []);

  if (!guias?.length) return null;
  const elegidas = elegirGuias(guias, { cursos, carrera });
  if (!elegidas.length) return null;
  const direcciones = new Set(cursos.map((c) => c.slug && `/${c.slug}`).filter(Boolean));

  return (
    <section>
      <div className="h0">
        <h2><BookMarked className="i" aria-hidden="true" />Guías para lo que estudias</h2>
        <Link className="lk" to="/ebooks">Ver todas las guías<ArrowRight className="i" aria-hidden="true" /></Link>
      </div>
      <p className="gud">Lectura citada, figuras para decidir y casos resueltos, en PDF. La descargas apenas la compras.</p>
      <div className="g4">
        {elegidas.map((g) => (
          <Guia key={g.slug} guia={g} deTuCurso={Boolean(g.cursoRelacionado && direcciones.has(g.cursoRelacionado))} />
        ))}
      </div>
    </section>
  );
}
