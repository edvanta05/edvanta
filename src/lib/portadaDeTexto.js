/**
 * La portada de texto de un curso que todavía no tiene imagen: el color y el
 * ícono de su tema, y el nombre partido como en las portadas editoriales.
 * La usan el aula (aula/components/PortadaDeCurso.jsx) y las filas de cursos
 * del sitio (components/edvanta/FilasDeCursos.jsx).
 */
import {
  BookOpen, ClipboardCheck, HeartPulse, Megaphone, MessagesSquare, Pill, ShieldCheck, Stethoscope,
} from 'lucide-react';
import { partirComoPortada } from './textosDeFicha.js';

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
