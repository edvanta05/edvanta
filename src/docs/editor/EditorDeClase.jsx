/**
 * Editor de clases de Edvanta Docs (ruta `cursos/:courseId/clases/:lessonId`).
 *
 * Este archivo es liviano a propósito: el editor (TipTap, mammoth, la
 * cinta y los paneles) se descarga aparte, solo cuando se abre una clase.
 * Contrato: docs/docs-edvanta/CONTRATO.md, puntos 3, 4.4, 6 y 6 bis.
 */
import { lazy, Suspense } from 'react';

const PaginaDelEditor = lazy(() => import('./PaginaDelEditor'));

function CargandoEditor() {
  return (
    <div className="aula-root flex min-h-screen flex-col bg-[#EEF1F6]" role="status" aria-label="Abriendo el editor">
      <div className="h-14 border-b border-[var(--aula-border)] bg-white" />
      <div className="h-[106px] border-b border-[var(--aula-border)] bg-[#FBFCFE]" />
      <div className="mx-auto mt-8 w-full max-w-[816px] flex-1 rounded-t-md bg-white p-16 shadow-sm">
        <div className="h-9 w-2/3 animate-pulse rounded bg-[var(--aula-neutral-soft)]" />
        <div className="mt-4 h-5 w-1/2 animate-pulse rounded bg-[var(--aula-neutral-soft)]" />
        <div className="mt-10 flex flex-col gap-3">
          {[92, 100, 96, 84, 98, 60].map((w) => (
            <div key={w} className="h-4 animate-pulse rounded bg-[var(--aula-neutral-soft)]" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      <span className="sr-only">Abriendo el editor…</span>
    </div>
  );
}

export default function EditorDeClase() {
  return (
    <Suspense fallback={<CargandoEditor />}>
      <PaginaDelEditor />
    </Suspense>
  );
}
