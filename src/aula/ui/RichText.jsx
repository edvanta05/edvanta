import { useMemo } from 'react';
import { cleanHtml } from './limpiarHtml';
import './prose-docs.css';

export { cleanHtml };

/** Muestra HTML del aula con el estilo de lectura de las clases. */
export function RichText({ html, className = '' }) {
  const clean = useMemo(() => cleanHtml(html), [html]);
  if (!clean) return null;
  // eslint-disable-next-line react/no-danger
  return <div className={`aula-prose ${className}`} dangerouslySetInnerHTML={{ __html: clean }} />;
}
