/**
 * PrepararConsulta.jsx — /mi-cuidado/ruta/<ruta>/consulta
 *
 * La primera herramienta del aula que funciona para cualquier ruta, sin
 * cuenta y sin servidor: lo que la persona escribe se queda en SU
 * navegador y nunca viaja. Por eso no pide autorización de datos de
 * salud: no hay dato que tratar del otro lado.
 *
 * Resuelve el problema que más repiten los pacientes: llegar a la
 * consulta, que dura doce minutos, y salir sin haber preguntado lo que
 * de verdad importaba. Se escribe cuando la duda aparece, no en la sala
 * de espera, y se imprime o se muestra en el celular.
 *
 * No interpreta nada, no sugiere preguntas clínicas que impliquen una
 * decisión de tratamiento y no guarda resultados de exámenes: ordena lo
 * que la persona ya sabe de sí misma.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Check, Plus, Printer, ShieldCheck, Trash2,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Aviso, Migas, Pg } from '../../components/contigo/PacientesPg';
import { aulaPorSlug } from '../../data/contigo/rutas';
import { updatePageSeo } from '../../utils/seo';

const VACIA = { objetivo: '', preguntas: [''], notado: '', medicamentos: '', cita: '' };
const llave = (ruta) => `edvanta:consulta:${ruta}`;

/** Lo que se escribió, del navegador de la persona. Nunca sale de ahí. */
function leer(ruta) {
  try {
    const crudo = window.localStorage.getItem(llave(ruta));
    if (!crudo) return VACIA;
    const datos = JSON.parse(crudo);
    return {
      ...VACIA,
      ...datos,
      preguntas: Array.isArray(datos.preguntas) && datos.preguntas.length ? datos.preguntas : [''],
    };
  } catch {
    return VACIA;
  }
}

const CAMPO = 'w-full rounded-xl border border-[#dcdbea] bg-white p-3 text-base leading-6 outline-none focus:border-[#27747b] focus:ring-2 focus:ring-[#d9efee]';

export default function PrepararConsulta() {
  const { ruta } = useParams();
  const aula = aulaPorSlug(ruta);
  const [datos, setDatos] = useState(VACIA);
  const [guardado, setGuardado] = useState(false);
  const [borrar, setBorrar] = useState(false);
  const reloj = useRef(null);

  useEffect(() => { setDatos(leer(ruta)); }, [ruta]);

  useEffect(() => {
    if (!aula) return;
    updatePageSeo({
      title: `Preparar mi consulta · ${aula.nombre} | Edvanta Contigo`,
      description: 'Escribe lo que quieres lograr en tu próxima consulta y las preguntas que no quieres olvidar. Se queda en tu dispositivo.',
      canonical: `https://edvanta.co/mi-cuidado/ruta/${ruta}/consulta`,
      robots: 'noindex,nofollow',
    });
  }, [aula, ruta]);

  // Se guarda solo, un segundo después de dejar de escribir, para que
  // nadie pierda lo escrito por cerrar la pestaña.
  const guardar = useCallback((siguiente) => {
    setDatos(siguiente);
    clearTimeout(reloj.current);
    reloj.current = setTimeout(() => {
      try {
        window.localStorage.setItem(llave(ruta), JSON.stringify(siguiente));
        setGuardado(true);
        setTimeout(() => setGuardado(false), 2200);
      } catch { /* el navegador puede tener el almacenamiento lleno o bloqueado */ }
    }, 800);
  }, [ruta]);

  if (!aula) {
    return (
      <>
        <SiteHeader />
        <Pg>
          <section className="s2"><div className="wrap">
            <h1>Esa ruta todavía no tiene su aula</h1>
            <Link className="enlace" to="/mi-cuidado">Volver a Mi cuidado</Link>
          </div></section>
        </Pg>
        <SiteFooter />
      </>
    );
  }

  const pon = (campo) => (e) => guardar({ ...datos, [campo]: e.target.value });
  const ponPregunta = (i) => (e) => {
    const preguntas = [...datos.preguntas];
    preguntas[i] = e.target.value;
    guardar({ ...datos, preguntas });
  };
  const quitarPregunta = (i) => {
    const preguntas = datos.preguntas.filter((_, j) => j !== i);
    guardar({ ...datos, preguntas: preguntas.length ? preguntas : [''] });
  };
  const escritas = datos.preguntas.filter((p) => p.trim()).length;

  return (
    <>
      <SiteHeader />
      <Pg className="ah pcon">
        <section className="s1 ah-he no-print">
          <div className="wrap">
            <Migas items={[
              { label: 'Mi cuidado', to: '/mi-cuidado' },
              { label: aula.nombre, to: `/mi-cuidado/ruta/${aula.slug}` },
              { label: 'Preparar mi consulta' },
            ]}
            />
            <h1>Preparar mi consulta</h1>
            <p className="lead">
              Escribe lo que quieres lograr y las preguntas que no quieres olvidar. Llévalo impreso o en el celular.
            </p>
            <Aviso icono={ShieldCheck}>
              Lo que escribes se queda en este dispositivo. No se envía a Edvanta, a tu EPS ni a nadie más.
            </Aviso>
          </div>
        </section>

        <section className="s1 pcon-s">
          <div className="wrap"><div className="pcon-f">
            <div className="pcon-c">
              <label htmlFor="objetivo"><b>¿Qué quiero lograr en esta consulta?</b></label>
              <p className="pcon-a">Una frase. Por ejemplo: entender por qué me cambiaron el medicamento.</p>
              <textarea id="objetivo" className={CAMPO} rows={2} maxLength={300} value={datos.objetivo} onChange={pon('objetivo')} />
            </div>

            <div className="pcon-c">
              <b>Mis preguntas</b>
              <p className="pcon-a">Escríbelas cuando se te ocurran, no en la sala de espera.</p>
              <ul className="pcon-p">
                {datos.preguntas.map((p, i) => (
                  // La posición es la identidad aquí: las preguntas se reordenan solas al borrar.
                  // eslint-disable-next-line react/no-array-index-key
                  <li key={i}>
                    <input
                      className={CAMPO} type="text" maxLength={240} value={p} onChange={ponPregunta(i)}
                      aria-label={`Pregunta ${i + 1}`} placeholder={i === 0 ? '¿Por qué debo tomarlo en ayunas?' : ''}
                    />
                    {datos.preguntas.length > 1 && (
                      <button type="button" className="pcon-x no-print" onClick={() => quitarPregunta(i)} aria-label={`Quitar la pregunta ${i + 1}`}>
                        <Trash2 className="i" aria-hidden="true" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              <button type="button" className="pcon-mas no-print" onClick={() => guardar({ ...datos, preguntas: [...datos.preguntas, ''] })}>
                <Plus className="i" aria-hidden="true" />Agregar otra pregunta
              </button>
            </div>

            <div className="pcon-c">
              <label htmlFor="notado"><b>Lo que he notado desde la última vez</b></label>
              <p className="pcon-a">Cambios, molestias o cualquier cosa que te llamó la atención. No lo interpretamos: lo lleva a su consulta.</p>
              <textarea id="notado" className={CAMPO} rows={4} maxLength={1200} value={datos.notado} onChange={pon('notado')} />
            </div>

            <div className="pcon-c">
              <label htmlFor="medicamentos"><b>Lo que estoy tomando</b></label>
              <p className="pcon-a">Como está en la caja, incluidos los que compraste sin fórmula y los naturales.</p>
              <textarea id="medicamentos" className={CAMPO} rows={3} maxLength={800} value={datos.medicamentos} onChange={pon('medicamentos')} />
            </div>

            <div className="pcon-c">
              <label htmlFor="cita"><b>Mi próxima cita</b></label>
              <input id="cita" className={CAMPO} type="text" maxLength={120} placeholder="Con quién y cuándo" value={datos.cita} onChange={pon('cita')} />
            </div>

            <div className="pcon-act no-print">
              <button type="button" className="bt p" onClick={() => window.print()}>
                <Printer className="i" aria-hidden="true" />Imprimir o guardar en PDF
              </button>
              <button type="button" className="bt s" onClick={() => setBorrar(true)}>
                <Trash2 className="i" aria-hidden="true" />Borrar lo que escribí
              </button>
              <span className={`pcon-g${guardado ? ' on' : ''}`} role="status">
                {guardado ? <><Check className="i" aria-hidden="true" />Guardado en este dispositivo</> : `${escritas} ${escritas === 1 ? 'pregunta escrita' : 'preguntas escritas'}`}
              </span>
            </div>

            {borrar && (
              <div className="pcon-del no-print" role="alertdialog" aria-label="Borrar lo que escribí">
                <p>Se borra de este dispositivo y no se puede recuperar.</p>
                <div>
                  <button type="button" className="bt p" onClick={() => { window.localStorage.removeItem(llave(ruta)); setDatos(VACIA); setBorrar(false); }}>Sí, borrar</button>
                  <button type="button" className="bt s" onClick={() => setBorrar(false)}>No</button>
                </div>
              </div>
            )}

            <p className="pcon-vol no-print">
              <Link className="enlace" to={`/mi-cuidado/ruta/${aula.slug}`}>
                <ArrowLeft className="i" aria-hidden="true" />Volver a mis herramientas de {aula.nombre.toLowerCase()}
              </Link>
            </p>
          </div></div>
        </section>
      </Pg>
      <SiteFooter />
    </>
  );
}
