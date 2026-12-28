/**
 * Marcador del editor de clases de Edvanta Docs.
 *
 * Lo reemplaza el agente del editor (.claude/agents/agente-docs-editor.md).
 * Existe para que el estudio compile y enlace la ruta mientras tanto.
 * Contrato: docs/docs-edvanta/CONTRATO.md, puntos 3 y 4.4.
 *
 * Props: ninguna. Lee :courseId y :lessonId de la ruta
 * `cursos/:courseId/clases/:lessonId` (relativa a DOCS_BASE).
 */
import { useParams } from 'react-router-dom';

export default function EditorDeClase() {
  const { courseId, lessonId } = useParams();
  return (
    <main className="p-8">
      <p>Editor de la clase {lessonId} del curso {courseId}: en construcción.</p>
    </main>
  );
}
