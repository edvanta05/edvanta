/** Piezas comunes de las referencias: estado, ficha en Vancouver y sus datos de origen. */
import { AlertTriangle, CheckCircle2, CircleDashed, ExternalLink, XCircle } from 'lucide-react';
import { fmtDate } from '../../aula/labels';

const ESTADO = {
  verificada: [CheckCircle2, 'text-[var(--aula-success)]'], pendiente: [CircleDashed, 'text-[var(--aula-warning)]'],
  no_encontrada: [XCircle, 'text-[var(--aula-danger)]'], retractada: [AlertTriangle, 'text-[var(--aula-danger)]'],
};
export function EstadoRef({ refe }) {
  const [Icono, color] = ESTADO[refe.estado] || ESTADO.pendiente;
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap text-xs font-bold ${color}`}><Icono className="h-3.5 w-3.5" aria-hidden="true" />{refe.estadoNombre}</span>;
}

export const FUENTES = [
  { value: 'pubmed', label: 'PubMed' }, { value: 'europepmc', label: 'Europe PMC' }, { value: 'crossref', label: 'Crossref (DOI)' }, { value: 'clinicaltrials', label: 'ClinicalTrials.gov' },
];

export function EnlaceFuente({ url, children = 'Abrir la fuente' }) {
  if (!url) return null;
  return <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[var(--studio-morado,#5E51A8)] hover:underline">{children}<ExternalLink className="h-3 w-3" aria-hidden="true" /></a>;
}

/** La cita completa y, debajo, de dónde salió. */
export function FichaRef({ refe, numero, children }) {
  return (
    <div className="min-w-0">
      <p className="break-words text-sm leading-relaxed">{numero !== undefined && <strong className="mr-1.5 tabular-nums">{numero}.</strong>}{refe.cita}</p>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--aula-muted)]">
        <EstadoRef refe={refe} />
        <span>{refe.tipoNombre}</span>
        <span>{refe.fuenteNombre}{refe.fechaConsulta ? `, ${fmtDate(refe.fechaConsulta)}` : ''}</span>
        <EnlaceFuente url={refe.url} />
        {children}
      </p>
    </div>
  );
}

/** «Pérez Gómez J» o «Organización Mundial de la Salud», una por línea. */
export function leerAutores(texto) {
  return texto.split('\n').map((l) => l.trim().replace(/[;,.]+$/, '')).filter(Boolean).map((l) => {
    const m = /^(.+?)[\s,]+(\p{Lu}{1,4})$/u.exec(l);
    return m ? { apellido: m[1], iniciales: m[2] } : { grupo: l };
  });
}
export const escribirAutores = (autores) => (autores || []).map((a) => a.grupo || `${a.apellido} ${a.iniciales || ''}`.trim()).join('\n');
