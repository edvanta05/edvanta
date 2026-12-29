/**
 * Orden de lectura de una monografía. Los datos conservan el orden de
 * SECCIONES_DE_MONOGRAFIA; la página y el HTML para buscadores muestran
 * primero lo que se consulta con el paciente al frente.
 */
export const PARTES = [
  { titulo: 'Uso y seguridad', ids: ['indicaciones', 'posologia', 'contraindicaciones-y-advertencias', 'interacciones', 'reacciones-adversas', 'embarazo-y-lactancia', 'uso-pediatrico-y-geriatrico', 'insuficiencia-renal-y-hepatica', 'monitorizacion'] },
  { titulo: 'Atención farmacéutica', ids: ['atencion-farmaceutica', 'prm', 'experiencia-farmacoterapeutica', 'educacion-del-paciente', 'para-pacientes'] },
  { titulo: 'Farmacología y evidencia', ids: ['farmacodinamia', 'farmacocinetica', 'farmacoquimica', 'evidencia', 'regulacion'] },
];

/** Las secciones agrupadas; los grupos terapéuticos van en una sola parte, en su orden. */
export function partesDe(pagina) {
  const secciones = pagina.secciones || [];
  if (pagina.tipo !== 'medicamento') return [{ titulo: 'Contenido', secciones }];
  const conocidas = new Set(PARTES.flatMap((p) => p.ids));
  const partes = PARTES.map((p) => ({ titulo: p.titulo, secciones: p.ids.map((id) => secciones.find((s) => s.id === id)).filter(Boolean) }));
  const otras = secciones.filter((s) => !conocidas.has(s.id));
  if (otras.length) partes.push({ titulo: 'Más información', secciones: otras });
  return partes.filter((p) => p.secciones.length);
}
