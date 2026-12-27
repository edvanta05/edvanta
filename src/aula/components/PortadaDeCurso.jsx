/**
 * La portada de un curso en las tarjetas del aula.
 *
 * Con portada (archivo subido o enlace), la imagen. Sin ella, o si no
 * carga, una portada de texto con el estilo de las editoriales
 * (public/img/cursos/portadas-2026/): fondo claro del color de su área,
 * «Curso de» pequeño y el nombre en negrilla. Antes salía la misma foto
 * de relleno en todos esos cursos y Mi aula mostraba tres tarjetas iguales.
 */
import { useState } from 'react';
import {
  BookOpen, ClipboardCheck, HeartPulse, Megaphone, MessagesSquare, Pill, ShieldCheck, Stethoscope,
} from 'lucide-react';
import { fileUrl } from '../api';
import { partirComoPortada } from '../../lib/textosDeFicha';

/** Del nombre de la categoría al color y al ícono de la portada. */
const TEMAS = [
  [/visita m[eé]dica/i, Stethoscope, '#e2f1f3', '#c9e5e9'],
  [/^marketing/i, Megaphone, '#f1ebf8', '#e2d7f0'],
  [/^asuntos regulatorios|registro sanitario/i, ShieldCheck, '#e7eefa', '#d2dff3'],
  [/^(calidad|gesti[oó]n|iso|auditor[ií]a|mejora|bpm|buenas pr[aá]cticas)/i, ClipboardCheck, '#e3f3ed', '#cce8df'],
  [/^(farmaco|farmacolog|servicio farmac|atenci[oó]n farmac)/i, Pill, '#e8eefb', '#d5e2f6'],
  [/^(comunicaci[oó]n|liderazgo|oratoria|habilidades|servicio al paciente)/i, MessagesSquare, '#eeeafa', '#ddd6f2'],
  [/^(mi tratamiento|mi condici[oó]n|pacientes|autocuidado|cuidadores)/i, HeartPulse, '#fbefe8', '#f3ddd1'],
];
const GENERAL = [null, BookOpen, '#ecebf6', '#dbd9ee'];

export function temaDePortada(categoria) {
  const texto = String(categoria || '');
  return TEMAS.find(([re]) => re.test(texto)) || GENERAL;
}

const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/**
 * «Curso de metoprolol para visitadores médicos» →
 * { entrada: 'Curso de', nombre: 'Metoprolol', para: 'para visitadores médicos' }.
 */
export function textoDePortada(titulo) {
  const [entrada, resto] = partirComoPortada(titulo);
  const m = /^(.+?)\s+(para\s+(?:visitadores m[eé]dicos|pacientes|cuidadores|familias)(?:\s.*)?)$/i.exec(resto);
  return {
    entrada: entrada ? mayuscula(entrada.toLowerCase()) : null,
    nombre: mayuscula(m ? m[1] : resto),
    para: m ? m[2] : null,
  };
}

export default function PortadaDeCurso({ curso, diferida = true }) {
  const src = curso.coverFileId ? fileUrl(curso.coverFileId) : curso.coverUrl;
  const [falla, setFalla] = useState(null);
  if (src && falla !== src) {
    return <img src={src} onError={() => setFalla(src)} width="640" height="360" loading={diferida ? 'lazy' : undefined} alt="" />;
  }
  const [, Icono, a, b] = temaDePortada(curso.category);
  const { entrada, nombre, para } = textoDePortada(curso.title);
  return (
    <span className="pt" style={{ '--pt-a': a, '--pt-b': b }} aria-hidden="true">
      <Icono className="i pt-f" />
      <span className="pt-t">
        {entrada && <small><Icono className="i" />{entrada}</small>}
        <b>{nombre}</b>
        {para && <small className="pt-p">{para}</small>}
      </span>
    </span>
  );
}
