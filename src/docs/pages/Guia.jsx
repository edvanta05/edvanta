/**
 * Guía de redacción: cómo se escribe una clase de Edvanta, de la
 * estructura a las referencias, y cómo se trabaja en el estudio. Es fija
 * (no depende de la API) para que se pueda leer sin conexión al servidor.
 */
import {
  BookOpenCheck, CheckCircle2, FileUp, Image, Keyboard, ListChecks, MessageSquare, PenLine, Quote, Send,
} from 'lucide-react';
import { Link } from '../../aula/navegacion';
import { PageHeader } from '../../aula/ui/Page';
import { ruta } from '../base';
import { useTitulo } from '../piezas';

const ESTRUCTURA = [
  ['Bienvenida y «En esta clase»', 'De qué trata la clase y qué conviene tener a mano, en dos o tres frases.'],
  ['Objetivo', 'Para qué sirve en el trabajo real y qué podrá hacer la persona al terminar, con verbos que se puedan observar: identificar, explicar, calcular, decidir.'],
  ['Un caso para empezar', 'Una situación verosímil y anónima: quién, dónde y qué problema aparece. Termina con la pregunta que la clase responde.'],
  ['Conceptos clave', 'Tres a cinco definiciones breves, cada una con su fuente.'],
  ['La clase en texto', 'La lectura, por secciones con subtítulo: una idea por sección, párrafos cortos que se entiendan también al escucharlos.'],
  ['Ejemplo resuelto y puntos clave', 'El razonamiento paso a paso hasta la decisión, y lo que hay que llevarse.'],
  ['Errores frecuentes', 'Lo que suele hacerse mal y cómo corregirlo.'],
  ['Resumen', 'Tres ideas, o la idea principal y el siguiente paso para practicar.'],
  ['Para profundizar y Referencias', 'Documentos oficiales enlazados y la lista numerada de fuentes, en el orden en que se citan.'],
];

const ESTILO = [
  'Escribe de tú, en español de Colombia, con frases de una sola idea.',
  'Explica antes de nombrar: primero qué es y para qué sirve; después, la sigla o el término técnico.',
  'Cada dato, cifra o recomendación clínica o regulatoria lleva su fuente con un número entre corchetes [1].',
  'Usa fuentes vigentes y oficiales: normas del Invima y del Ministerio de Salud, guías de práctica clínica, OMS, OPS, fichas técnicas.',
  'Nada de datos inventados ni de casos con personas reales identificables.',
  'Tablas para comparar; listas para pasos y criterios; recuadros solo para lo que nadie debe olvidar.',
  'Imágenes con texto alternativo que describa lo que muestran y, si no son propias, con su fuente y licencia.',
  'Sin emojis, sin mayúsculas sostenidas, sin signos de exclamación repetidos.',
];

const FLUJO = [
  { icon: PenLine, titulo: 'Escribe', texto: 'Abre la clase desde el curso. El editor guarda solo, cada pocos segundos; arriba ves si quedó guardado.' },
  { icon: FileUp, titulo: 'O súbela desde Word', texto: 'En el curso, «Subir clases desde Word» convierte cada .docx en una clase, con su texto, tablas e imágenes. Revísala después en el editor.' },
  { icon: Image, titulo: 'Agrega medios', texto: 'Imágenes, video, audio, PDF y archivos se suben desde el editor. Usa archivos propios o con licencia.' },
  { icon: Send, titulo: 'Envía a revisión', texto: 'Cuando la clase esté completa, envíala. Puedes enviar una o todas las del curso a la vez.' },
  { icon: MessageSquare, titulo: 'Atiende los comentarios', texto: 'Si vuelve con cambios, la nota de quien revisó aparece en la clase. Corrige, responde y vuelve a enviarla.' },
  { icon: CheckCircle2, titulo: 'Aprobada y publicada', texto: 'Cuando todas las clases están aprobadas, la administración publica el curso: en ese momento queda en vivo en el Aula.' },
];

const ATAJOS = [
  ['Buscar en el estudio', '/  o  Ctrl + K'],
  ['Negrita, cursiva, subrayado', 'Ctrl + B, Ctrl + I, Ctrl + U'],
  ['Deshacer y rehacer', 'Ctrl + Z, Ctrl + Mayús + Z'],
  ['Guardar una versión con nombre', 'Desde el historial de la clase'],
];

function Seccion({ id, icon: Icon, titulo, children }) {
  return (
    <section aria-labelledby={id} className="rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-5 sm:p-6">
      <h2 id={id} className="mb-4 flex items-center gap-2.5 text-lg font-bold">
        <Icon className="h-5 w-5 text-[var(--aula-primary)]" aria-hidden="true" />{titulo}
      </h2>
      {children}
    </section>
  );
}

export default function Guia() {
  useTitulo('Guía de redacción');
  return (
    <>
      <PageHeader
        title="Guía de redacción"
        description="Cómo se escribe una clase de Edvanta y cómo se trabaja en el estudio. Tenla a mano mientras escribes."
      />
      <nav aria-label="En esta guía" className="mb-6 flex flex-wrap gap-2 text-sm">
        {[['g-estructura', 'Estructura de una clase'], ['g-estilo', 'Estilo'], ['g-flujo', 'Del borrador al Aula'], ['g-atajos', 'Atajos']].map(([id, l]) => (
          <a key={id} href={`#${id}`} className="rounded-full bg-[var(--aula-neutral-soft)] px-3.5 py-1.5 font-semibold text-[var(--aula-muted)] hover:bg-[var(--aula-primary-soft)] hover:text-[var(--aula-primary)]">{l}</a>
        ))}
      </nav>
      <div className="flex flex-col gap-6">
        <Seccion id="g-estructura" icon={ListChecks} titulo="Estructura de una clase">
          <p className="mb-4 text-sm leading-relaxed text-[var(--aula-muted)]">
            Es la de los cursos de referencia del Aula. La plantilla «Clase Edvanta» ya la trae armada con indicaciones: reemplázalas por tu contenido.
            {' '}<Link to={ruta('/plantillas')} className="font-semibold text-[var(--aula-primary)] hover:underline">Ver las plantillas</Link>.
          </p>
          <ol className="grid gap-3 md:grid-cols-2">
            {ESTRUCTURA.map(([t, d], i) => (
              <li key={t} className="flex gap-3 rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] p-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--aula-primary)] text-xs font-bold text-white" aria-hidden="true">{i + 1}</span>
                <span>
                  <span className="block text-sm font-bold">{t}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-[var(--aula-muted)]">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </Seccion>

        <Seccion id="g-estilo" icon={Quote} titulo="Estilo">
          <ul className="grid gap-2.5 md:grid-cols-2">
            {ESTILO.map((e) => (
              <li key={e} className="flex gap-2.5 text-sm leading-relaxed">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--aula-success)]" aria-hidden="true" />{e}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-[var(--aula-radius)] border-l-4 border-[#9FC1F0] bg-[#EEF4FD] p-4 text-sm leading-relaxed">
            <p className="font-bold">Cómo citar</p>
            <p className="mt-1">En el texto: «La cadena de frío va de 2 °C a 8 °C [1].» En Referencias, la lista numerada en estilo Vancouver:</p>
            <p className="mt-1 font-mono text-xs">1. Organización Mundial de la Salud. Título del documento. Ginebra: OMS; 2023. Disponible en: https://…</p>
          </div>
        </Seccion>

        <Seccion id="g-flujo" icon={BookOpenCheck} titulo="Del borrador al Aula">
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FLUJO.map(({ icon: Icon, titulo, texto }, i) => (
              <li key={titulo} className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-4">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <Icon className="h-4 w-4 text-[var(--aula-primary)]" aria-hidden="true" /><span className="text-[var(--aula-subtle)]">{i + 1}.</span> {titulo}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--aula-muted)]">{texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-[var(--aula-muted)]">
            Si editas una clase que ya estaba aprobada o en revisión, vuelve a borrador: así nada llega al Aula sin revisarse. Lo publicado no cambia hasta que se publique una versión nueva.
          </p>
        </Seccion>

        <Seccion id="g-atajos" icon={Keyboard} titulo="Atajos">
          <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[max-content_1fr]">
            {ATAJOS.map(([a, k]) => (
              <div key={a} className="contents">
                <dt className="text-[var(--aula-muted)]">{a}</dt>
                <dd className="font-mono text-xs font-semibold leading-6">{k}</dd>
              </div>
            ))}
          </dl>
        </Seccion>
      </div>
    </>
  );
}
