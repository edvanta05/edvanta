/**
 * ============================================================
 *  EmprendimientosPage.jsx — /emprendimiento-farmaceutico
 *
 *  Un Lean Canvas por bloques con preguntas guiadas. Se guarda en
 *  el navegador, arma un pitch con lo escrito y se puede copiar,
 *  descargar o imprimir. No usa IA ni envía nada al servidor.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, Lightbulb, MonitorSmartphone, Printer, RotateCcw, SquareStack } from 'lucide-react';
import { Boton, CajaFormulario, Titulo } from '../components/edvanta/instituciones';
import { Dos, Encabezado, HeroeSimple, Lista, Numerada, Pagina, Pg } from '../components/edvanta/carrera';
import { waLink, EDVANTA_COMMUNITY_URL } from '../config/links';
import { updatePageSeo } from '../utils/seo';
import { guiaEmprendimiento, ideasEmprendimiento, plantillasEmprendimiento, pruebasProducto } from '../data/careerHub';

const STORAGE = 'edvanta_emprende_canvas_v1';

const BLOCKS = [
  { id: 'idea', titulo: 'Idea', pregunta: 'En una frase: ¿qué resuelves y para quién?', ph: 'Ej. Aseguramiento de calidad (BPM) como servicio para droguerías independientes.' },
  { id: 'problema', titulo: 'Problema', pregunta: '¿Qué problema real resuelves? ¿Qué hace hoy esa persona sin ti?', ph: 'Ej. Las droguerías pequeñas no cumplen BPM y arriesgan sanciones; hoy improvisan sin asesoría.' },
  { id: 'cliente', titulo: 'Cliente', pregunta: '¿Quién paga? (droguerías, laboratorios pequeños, regentes, pacientes…)', ph: 'Ej. Propietarios de droguerías independientes en ciudades intermedias.' },
  { id: 'valor', titulo: 'Propuesta de valor', pregunta: '¿Qué aporta tu perfil de químico farmacéutico que otros no?', ph: 'Ej. Criterio técnico regulatorio real + plantillas listas, no teoría.' },
  { id: 'mvp', titulo: 'Producto mínimo (MVP)', pregunta: '¿Qué versión pequeña puedes lanzar en 30 días? (una plantilla, un servicio, un taller)', ph: 'Ej. Auditoría exprés + kit de documentos BPM para 3 droguerías piloto.' },
  { id: 'validacion', titulo: 'Validación', pregunta: '¿Cómo mides que pagarían antes de invertir? (5 entrevistas, preventa, lista de espera)', ph: 'Ej. 5 entrevistas + 2 preventas con anticipo del 30%.' },
  { id: 'canales', titulo: 'Canales', pregunta: '¿Cómo llegas a tu cliente? (comunidad, LinkedIn, referidos, gremios)', ph: 'Ej. Grupos de droguistas, referidos de colegas, LinkedIn.' },
  { id: 'ingresos', titulo: 'Ingresos', pregunta: '¿Cómo cobras y cuánto pagaría? (por servicio, mensual, por proyecto)', ph: 'Ej. Plan mensual de acompañamiento + auditoría por proyecto.' },
];

const EMPTY = Object.fromEntries(BLOCKS.map(b => [b.id, '']));

const PROFESOR = ['Arma el temario en 5 sesiones', 'Publica tu convocatoria en la comunidad', 'Guía un grupo de estudio semanal', 'Recibe retroalimentación de tus estudiantes'];
const INVESTIGADOR = ['Publica tu línea de investigación', 'Forma un grupo de coautoría', 'Comparte datos y metodologías', 'Prepara el envío a revistas indexadas'];

export default function EmprendimientosPage() {
  const [canvas, setCanvas] = useState(() => {
    try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(STORAGE) || '{}') }; } catch { return { ...EMPTY }; }
  });
  const [copiado, setCopiado] = useState('');

  useEffect(() => updatePageSeo({
    title: 'Emprendimiento farmacéutico: Lean Canvas | Edvanta',
    description: 'Construye tu emprendimiento farmacéutico con un Lean Canvas guiado, genera tu pitch de 30 segundos y valida tu idea con la comunidad. Herramienta gratuita.',
    canonical: 'https://edvanta.co/emprendimiento-farmaceutico',
    jsonLdId: 'emprendimientos',
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Lean Canvas farmacéutico Edvanta', applicationCategory: 'BusinessApplication', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, url: 'https://edvanta.co/emprendimiento-farmaceutico' },
  }), []);

  useEffect(() => { try { localStorage.setItem(STORAGE, JSON.stringify(canvas)); } catch { /* noop */ } }, [canvas]);

  const setBlock = (id, v) => setCanvas(prev => ({ ...prev, [id]: v }));
  const llenos = useMemo(() => BLOCKS.filter(b => canvas[b.id].trim()).length, [canvas]);

  // Pitch de 30 segundos — plantilla determinista rellenada con el canvas.
  const pitch = useMemo(() => {
    const c = canvas;
    const partes = [];
    partes.push(`Ayudo a ${c.cliente.trim() || '[mi cliente]'} a resolver ${c.problema.trim() || '[el problema]'}.`);
    if (c.idea.trim() || c.mvp.trim()) partes.push(`Mi solución: ${c.idea.trim() || c.mvp.trim()}.`);
    if (c.valor.trim()) partes.push(`A diferencia de otras opciones, ${c.valor.trim().charAt(0).toLowerCase() + c.valor.trim().slice(1)}.`);
    if (c.validacion.trim()) partes.push(`Ya estoy validando interés: ${c.validacion.trim()}.`);
    partes.push('¿Te gustaría probarlo o conocer más?');
    return partes.join(' ');
  }, [canvas]);

  const canvasTexto = useMemo(() =>
    ['LEAN CANVAS FARMACÉUTICO — Edvanta', '', ...BLOCKS.map(b => `## ${b.titulo}\n${canvas[b.id].trim() || '(pendiente)'}`), '', '## Pitch de 30 segundos', pitch].join('\n'),
    [canvas, pitch]);

  const copiar = async (texto, key) => {
    try { await navigator.clipboard.writeText(texto); setCopiado(key); setTimeout(() => setCopiado(''), 2000); } catch { /* noop */ }
  };

  const descargar = () => {
    try {
      const blob = new Blob([canvasTexto], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'mi-emprendimiento-edvanta.txt';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { /* noop */ }
  };

  const imprimir = () => {
    const w = window.open('', '_blank');
    if (!w) return;
    const filas = BLOCKS.map(b => `<tr><th>${b.titulo}</th><td>${(canvas[b.id].trim() || '—').replace(/</g, '&lt;')}</td></tr>`).join('');
    w.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Lean Canvas — Edvanta</title><style>body{font-family:system-ui,Arial,sans-serif;color:#14213D;max-width:760px;margin:32px auto;padding:0 20px}h1{color:#163A5F}table{width:100%;border-collapse:collapse;margin-top:16px}th{text-align:left;width:190px;vertical-align:top;background:#EDF5FF;color:#163A5F;padding:10px 12px;border:1px solid #E5EAF0;font-size:13px}td{padding:10px 12px;border:1px solid #E5EAF0;font-size:14px}.pitch{margin-top:20px;padding:14px;background:#F7F9FC;border:1px solid #E5EAF0;border-radius:8px}</style></head><body><h1>Lean Canvas farmacéutico</h1><table>${filas}</table><div class="pitch"><strong>Pitch de 30 segundos</strong><p>${pitch.replace(/</g, '&lt;')}</p></div><p style="margin-top:24px;color:#5C6880;font-size:12px">Generado en edvanta.co</p></body></html>`);
    w.document.close(); w.focus();
    setTimeout(() => w.print(), 250);
  };

  const reiniciar = () => { if (window.confirm('¿Borrar tu canvas y empezar de nuevo?')) setCanvas({ ...EMPTY }); };

  const proponerIdea = () => {
    const resumen = canvas.idea.trim() || canvas.problema.trim() || 'Quiero compartir una idea de emprendimiento farmacéutico.';
    window.open(waLink(`¡Hola! Quiero compartir mi idea de emprendimiento con la comunidad:\n\n${resumen}\n\nPitch: ${pitch}`), '_blank', 'noopener');
  };

  const registrarProducto = () => window.open(waLink('Hola, quiero registrar mi emprendimiento en el escaparate "Descubre, prueba y valida" para que la comunidad lo pruebe.'), '_blank', 'noopener');

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          migas={[{ label: 'Carreras', to: '/carreras' }, { label: 'Emprendimiento farmacéutico' }]}
          src="/img/carrera/equipo-emprendimiento-farmaceutico.webp"
          ancho={1440}
          alto={810}
          alt="Tres profesionales farmacéuticos revisando un producto frente a un tablero con los pasos del proyecto: idea, desarrollo, validación e impacto en salud"
          icono={Lightbulb}
          etiqueta="Emprendimiento"
          talla="sm"
          titulo={<Dos a="Lleva tu conocimiento farmacéutico" b="a un proyecto" />}
          lead="Ordena tu idea con un Lean Canvas guiado, arma tu pitch de 30 segundos y muéstrala en la comunidad."
          acciones={(
            <>
              <Boton href="#canvas">Armar mi canvas</Boton>
              <Boton tono="s" href="#probar">Probar con la comunidad</Boton>
            </>
          )}
          puntos={[
            { icono: SquareStack, texto: `${BLOCKS.length} bloques guiados` },
            { icono: MonitorSmartphone, texto: 'Se guarda en tu navegador' },
          ]}
        />

        <section className="s2 ca-corta">
          <div className="wrap ca-dos">
            <div>
              <h2>De la idea a la primera prueba</h2>
              <p>Cuatro pasos para avanzar sin gastar de más.</p>
            </div>
            <Numerada items={guiaEmprendimiento.map((g) => ({ titulo: g.titulo.replace(/^\d+\.\s*/, ''), desc: g.texto }))} />
          </div>
        </section>
      </Pg>

      <section id="canvas" className="in-sec in-sec--teal">
        <div className="in-wrap ca-lienzo">
          <Titulo desc="Escribe lo que ya tienes claro. Puedes salir y volver: lo que escribes se queda en este navegador.">Tu Lean Canvas farmacéutico</Titulo>
          <div className="ca-ideas" role="group" aria-label="Ideas para empezar">
            <p>¿Sin idea? Elige una para empezar</p>
            {ideasEmprendimiento.map((idea) => (
              <button key={idea} type="button" aria-pressed={canvas.idea === idea} onClick={() => setBlock('idea', idea)}>{idea}</button>
            ))}
          </div>
          <CajaFormulario titulo="Los ocho bloques">
            <p className="ca-avance" role="status">{llenos} de {BLOCKS.length} bloques escritos</p>
            <progress className="ca-barra" value={llenos} max={BLOCKS.length} aria-label="Bloques escritos" />
            <div className="ca-campos">
              {BLOCKS.map((b) => (
                <label key={b.id}>
                  {b.titulo}
                  <small>{b.pregunta}</small>
                  <textarea value={canvas[b.id]} onChange={(e) => setBlock(b.id, e.target.value)} rows={3} placeholder={b.ph} />
                </label>
              ))}
            </div>
            <div className="ca-pitch">
              <h3>Tu pitch de 30 segundos</h3>
              <p>{pitch}</p>
              <button type="button" className="ca-copiar" onClick={() => copiar(pitch, 'pitch')}>
                {copiado === 'pitch' ? <><Check aria-hidden="true" />Copiado</> : <><Copy aria-hidden="true" />Copiar pitch</>}
              </button>
            </div>
            <div className="ca-botones">
              <button type="button" className="ca-copiar" onClick={() => copiar(canvasTexto, 'canvas')}>
                {copiado === 'canvas' ? <><Check aria-hidden="true" />Copiado</> : <><Copy aria-hidden="true" />Copiar todo</>}
              </button>
              <button type="button" className="ca-copiar" onClick={descargar}><Download aria-hidden="true" />Descargar .txt</button>
              <button type="button" className="ca-copiar" onClick={imprimir}><Printer aria-hidden="true" />Imprimir o guardar PDF</button>
              <button type="button" className="ca-copiar" onClick={reiniciar}><RotateCcw aria-hidden="true" />Empezar de nuevo</button>
            </div>
          </CajaFormulario>
        </div>
      </section>

      <Pg>
        <section className="s2 ca-corta">
          <div className="wrap ca-dos">
            <div>
              <h2>Para trabajar fuera del canvas</h2>
              <dl className="ca-dat">
                {plantillasEmprendimiento.map((pl) => <div key={pl.nombre}><dt>{pl.nombre}</dt><dd>{pl.archivo}</dd></div>)}
              </dl>
            </div>
            <div className="ca-caja">
              <h2>¿Quieres una opinión?</h2>
              <p>Envíanos tu idea y tu pitch por WhatsApp para compartirlos en la comunidad.</p>
              <div className="act"><Boton onClick={proponerIdea}>Proponer mi idea</Boton></div>
            </div>
          </div>
        </section>

        <section id="probar" className="s2 ca-corta pl">
          <div className="wrap">
            <Encabezado titulo="Descubre, prueba y valida emprendimientos colombianos" desc="Puedes registrar un producto para que otros lo prueben, o entrar a revisar novedades." />
            <div className="ca-dos">
              <div>
                <h3 className="ca-h3">¿Tienes un producto o herramienta?</h3>
                <p>Regístralo para que la comunidad lo pruebe y te cuente qué le pareció.</p>
                <Lista items={pruebasProducto.comoFunciona.slice(0, 2)} />
                <div className="act"><Boton onClick={registrarProducto}>Quiero que prueben mi producto</Boton></div>
              </div>
              <div>
                <h3 className="ca-h3">¿Solo quieres ver novedades?</h3>
                <p>Revisa los emprendimientos de la comunidad, pruébalos y deja tu opinión.</p>
                <Lista items={pruebasProducto.comoFunciona.slice(2)} />
                <div className="act"><Boton tono="s" externo href={EDVANTA_COMMUNITY_URL}>Ver novedades en la comunidad</Boton></div>
              </div>
            </div>
          </div>
        </section>

        <section className="s2 ca-corta">
          <div className="wrap ca-dos">
            <div id="profesor">
              <h2>¿Te gusta enseñar?</h2>
              <p>Crea tu propio curso o grupo de estudio. Usa la comunidad para convocar a tus primeros estudiantes.</p>
              <Lista items={PROFESOR} />
              <div className="act"><Boton externo href={EDVANTA_COMMUNITY_URL}>Crear mi curso o grupo</Boton></div>
            </div>
            <div id="investigador">
              <h2>¿Investigas y buscas coautores?</h2>
              <p>Encuentra profesionales con intereses similares y escriban artículos en equipo.</p>
              <Lista items={INVESTIGADOR} />
              <div className="act">
                <Boton onClick={() => window.open(waLink('Hola, soy investigador y quiero crear artículos en equipo. Mi línea es: '), '_blank', 'noopener')}>Buscar coautores</Boton>
              </div>
            </div>
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
