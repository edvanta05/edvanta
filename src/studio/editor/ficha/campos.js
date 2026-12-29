/** De la página original a los campos del formulario: qué se edita, con qué nombre y bajo qué límites. */
import { enlaceSeguro } from '../../../../api/lib/estudio/documento.js';
import { claseDeClave } from '../../../../api/lib/estudio/ficha.js';
import { leerRuta } from '../../../../api/lib/estudio/rutas.js';

const NOMBRES = {
  h1: 'Título de la página', h: 'Título', p: 'Texto', r: 'Respuesta', q: 'Pregunta', a: 'Respuesta', title: 'Título', titulo: 'Título', subtitulo: 'Subtítulo', antetitulo: 'Texto sobre el título', bajada: 'Texto bajo el título', heroTitle: 'Título de la página',
  heroText: 'Texto de presentación', heroLead: 'Texto de presentación', lead: 'Texto de presentación', intro: 'Introducción', desc: 'Descripción', descripcion: 'Descripción', text: 'Texto', texto: 'Texto', name: 'Nombre', nombre: 'Nombre', tagline: 'Frase bajo el nombre', lema: 'Lema',
  nav: 'Nombre en el menú', label: 'Nombre', url: 'Enlace', to: 'Enlace', cta: 'Botón', nota: 'Nota', aviso: 'Aviso', imagenAlt: 'Texto alternativo de la imagen', fotoAlt: 'Texto alternativo de la foto', faq: 'Preguntas frecuentes', faqs: 'Preguntas frecuentes', preguntas: 'Preguntas',
  opciones: 'Opciones', respuestas: 'Respuestas', enunciado: 'Enunciado', explicacion: 'Explicación', pista: 'Pista', objetivos: 'Objetivos', claves: 'Ideas clave', datos: 'Datos', pares: 'Parejas', para: 'Para qué', paraQuien: 'Para quién', publico: 'Público', dirigidoA: 'Dirigido a',
  audience: 'Para quién', canDo: 'Qué se puede hacer', what: 'Qué es', symptoms: 'Síntomas', causes: 'Causas', diagnosis: 'Diagnóstico', treatment: 'Tratamiento', followUp: 'Seguimiento', patientRole: 'Lo que hace el paciente', commonMistakes: 'Errores frecuentes', summary: 'Resumen', resumen: 'Resumen',
  outcomes: 'Lo que se logra', outcome: 'Lo que se logra', steps: 'Pasos', pasos: 'Pasos', description: 'Descripción', organizaciones: 'Organizaciones', retos: 'Retos', ejes: 'Ejes', competencias: 'Competencias', entregables: 'Entregables', incluye: 'Qué incluye', dolores: 'Dificultades', logros: 'Logros',
  queEncuentras: 'Qué se encuentra', reglas: 'Reglas', apoyo: 'Apoyo', noEs: 'Lo que no es', urgente: 'Señales de urgencia', evitar: 'Qué evitar', tomar: 'Cómo tomarlo', olvido: 'Si se olvida una dosis', guardar: 'Cómo guardarlo', embarazo: 'Embarazo y lactancia', controles: 'Controles',
  interacciones: 'Interacciones', frecuentes: 'Efectos frecuentes', efectos: 'Efectos', cuidados: 'Cuidados', precauciones: 'Precauciones', usos: 'Usos', que: 'Qué es', clase: 'Clase', presentacion: 'Presentación', evidencia: 'Evidencia', enfermedad: 'Enfermedad', informacion: 'Información',
  resultados: 'Resultados', resultado: 'Resultado', necesidad: 'Necesidad', destinatarios: 'Destinatarios', temario: 'Temario', proceso: 'Proceso', alarmas: 'Señales de alarma', secciones: 'Secciones', areas: 'Áreas', recorridos: 'Recorridos', lista: 'Lista', fuente: 'Fuente', corto: 'Nombre corto',
  metodologia: 'Metodología', modalidad: 'Modalidad', promesa: 'Promesa', promesas: 'Promesas', limites: 'Límites', formacion: 'Formación', seguimiento: 'Seguimiento', decideElTitular: 'Lo que decide el titular', aclaracion: 'Aclaración', ampliada: 'Ficha ampliada', imagen: 'Imagen', prueba: 'Prueba', dice: 'Qué dice',
};
export const nombreDe = (k) => NOMBRES[k] || (/^\d+$/.test(k) ? `${Number(k) + 1}` : k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ').toLowerCase().replace(/^./, (c) => c.toUpperCase()));
const corto = (t) => (typeof t === 'string' ? t.replace(/<[^>]+>/g, '').slice(0, 70) : '');
/** Con qué se reconoce un elemento de una lista: su nombre o su pregunta. */
const seña = (o) => corto(o?.titulo || o?.nombre || o?.title || o?.name || o?.h || o?.q || o?.enunciado || o?.label || (Array.isArray(o) ? o[0] : ''));

/** [{ ruta, clase: 'texto'|'enlace'|'comercial', forma: 'uno'|'lista'|'numero', fija, etiqueta, grupo }] sobre el original. */
export function camposDeFicha(base) {
  const salida = [];
  const ver = (v, camino, clave, comercial, fija) => {
    const clase = comercial ? 'comercial' : claseDeClave(clave, v);
    const deVenta = clase === 'comercial' && camino.length > 0;
    const dato = { ruta: camino.join('.'), clase };
    if (Array.isArray(v)) {
      if (v.length && v.every((x) => typeof x === 'string') && !fija && clave !== 'opciones') { if (clase) salida.push({ ...dato, forma: 'lista' }); return; }
      const pares = v.every(Array.isArray);
      v.forEach((x, i) => ver(x, [...camino, String(i)], clave, deVenta, typeof x === 'string' || pares));
    } else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => ver(x, [...camino, k], k, deVenta, false));
    else if (clase && ((typeof v === 'string') || (clase === 'comercial' && typeof v === 'number'))) salida.push({ ...dato, forma: typeof v === 'number' ? 'numero' : 'uno', fija });
  };
  ver(base, [], '', false, false);
  return salida.map((c) => {
    const p = c.ruta.split('.');
    // «Pasos 2 · Recolección»: el recorrido hasta el campo, con el nombre de cada elemento.
    const medio = [];
    for (let i = 1; i < p.length; i += 1) {
      if (/^\d+$/.test(p[i])) { const s = i < p.length - 1 ? seña(leerRuta(base, p.slice(0, i + 1).join('.'))) : ''; medio.push(`${nombreDe(p[i])}${s ? `. ${s}` : ''}`); } else if (i < p.length - 1) medio.push(nombreDe(p[i]));
    }
    const ultima = p[p.length - 1];
    const esIndice = /^\d+$/.test(ultima);
    const enPar = esIndice && /^\d+$/.test(p[p.length - 2] || '');
    if (esIndice) medio.pop();
    return { ...c, grupo: p.length > 1 || c.forma === 'lista' ? p[0] : '', etiqueta: enPar ? (ultima === '0' ? 'Dato' : 'Texto') : esIndice ? `${p.length > 2 ? nombreDe(p[p.length - 2]) : 'Texto'} ${Number(ultima) + 1}` : nombreDe(ultima), dentroDe: medio.join(' · ') };
  });
}

/** Por qué no se puede guardar un valor, antes de enviarlo. */
export function reparo(campo, valor, original) {
  if (campo.forma === 'numero') return valor === '' || !Number.isFinite(Number(valor)) || Number(valor) < 0 ? 'Escribe un número.' : null;
  if (valor === original) return null;
  if (campo.clase === 'enlace') return enlaceSeguro(valor) ? null : 'Escribe una dirección completa (https://…) o una ruta del sitio (/vademecum/…).';
  if (campo.fija && !valor.trim()) return 'La página necesita este texto. Escríbelo o vuelve al original.';
  if (/<[a-z!/]/i.test(valor) && !/<[a-z!/]/i.test(original || '')) return 'Este texto no admite etiquetas HTML. Escribe solo el texto.';
  return null;
}
export const igual = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
