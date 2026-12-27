const T = '/curso-de-terapias-dirigidas-en-oncologia/clase/';
const M = '/curso-de-inmunoterapia-oncologica/clase/';

export default {
  lema: 'Acompañar un tratamiento complejo con precisión y con humanidad.',
  temas: [
    { id: 'familias', titulo: 'Las familias de tratamiento', que: 'Citotóxicos, terapia dirigida e inmunoterapia: tres lógicas distintas.', piensa: 'Explica por qué la inmunoterapia no «mata» el tumor directamente.', enlaces: [['Clase: citotóxicos', '/curso-de-farmacologia-oncologica/clase/clasificacion-general-de-los-antineoplasicos-citotoxicos'], ['Clase: terapia dirigida', `${T}introduccion-al-curso-de-la-quimioterapia-a-la-terapia`]] },
    { id: 'inmunoterapia', titulo: 'Inmunoterapia', que: 'Cómo escapa el tumor del sistema inmune y qué hacen los inhibidores de puntos de control.', piensa: 'El tumor creció en la primera imagen. ¿Es siempre un fracaso?', enlaces: [['Clase: evasión inmune', `${M}inmunoedicion-y-mecanismos-de-evasion-inmune`], ['Clase: pseudoprogresión', `${M}pseudoprogresion-hiperprogresion-y-criterios-irecist`]] },
    { id: 'manejo-seguro', titulo: 'Manejo seguro', que: 'Medicamentos peligrosos: a quién protegen los controles y en qué momento del proceso.', piensa: 'Recorre el camino de una mezcla desde que llega hasta que se desecha. ¿Dónde hay exposición?', enlaces: [['Clase: NIOSH y USP 800', '/curso-de-farmacologia-oncologica/clase/medicamentos-peligrosos-lista-niosh-2024-y-estandar-usp-800']] },
    { id: 'soporte', titulo: 'Tratamiento de soporte', que: 'Náuseas, dolor y neutropenia: lo que decide si la persona puede seguir.', piensa: '¿Qué preguntas harías por teléfono tres días después del primer ciclo?', enlaces: [['Caso: náuseas y vómito', '/casos-clinicos/nauseas-y-vomito'], ['Caso: dolor oncológico', '/curso-de-farmacologia-del-sistema-nervioso-central/clase/caso-clinico-dolor-oncologico-rotacion-de-opioides']] },
    { id: 'validacion', titulo: 'Validación farmacéutica', que: 'Protocolo, laboratorio, interacciones y seguimiento de cada ciclo.', piensa: 'Ordena los cinco datos que revisas antes de liberar una mezcla.', enlaces: [['Clase: validación y seguimiento', `${M}validacion-farmaceutica-y-seguimiento-farmacoterapeutico`]] },
    { id: 'acceso', titulo: 'Acceso en Colombia', que: 'MIPRES, presupuestos máximos y la Cuenta de Alto Costo.', piensa: 'Dibuja en un esquema el camino desde la fórmula hasta la entrega.', enlaces: [['Clase: acceso y alto costo', `${T}pbs-mipres-presupuestos-maximos-y-cuenta-de-alto-costo`], ['Examen de oncología', '/examenes/examen-avanzado-de-farmacologia-oncologica']] },
  ],
  papers: [
    [38368123, 'Revisión sistemática y metaanálisis de ensayos', 'Si el farmacéutico reduce los problemas con medicamentos en personas con cáncer. También mejoró la adherencia.', 'El intervalo de los eventos adversos queda muy cerca de cero. ¿Qué tan seguro estás de ese resultado?'],
    [41159575, 'Revisión sistemática y metaanálisis', 'Qué efecto tiene en los efectos adversos, el dolor y la calidad de vida. Hubo menos vómito (OR 0,45) y mejor cumplimiento.', 'Haz una lista de las intervenciones incluidas y marca cuáles existen en tu institución.'],
    [39404080, 'Revisión de alcance', 'Qué hace el farmacéutico con pacientes en inmunoterapia. Solo nueve estudios cumplieron los criterios.', 'Nueve estudios son muy pocos: es un campo abierto para escribir.'],
    [42093875, 'Revisión sistemática', 'Qué se sabe en hematología. Mejoran los procesos, pero la evidencia clínica y económica es limitada.', 'Los autores piden medidas estandarizadas. Anota qué desenlaces faltan.'],
    [39696667, 'Revisión de estudios propios', 'Cómo se relacionan algunos efectos adversos con la respuesta al tratamiento.', 'Resume trabajos del mismo autor. Tenlo en cuenta al valorar qué tan general es la conclusión.'],
  ],
  ideas: [
    ['Inmunoterapia y farmacéutico, lo nuevo', 'Qué estudios han aparecido desde la revisión de alcance de esta sala.', 'Actualización de una revisión de alcance', 'Repite su estrategia de búsqueda desde la última fecha que cubrieron.'],
    ['Quimioterapia oral en casa', 'Qué programas de seguimiento a la quimioterapia oral se han descrito en América Latina.', 'Revisión de alcance', 'Anota quién hace el seguimiento, por qué medio y cada cuánto.'],
    ['Exposición invisible', 'Qué se ha medido sobre contaminación de superficies con citotóxicos en hospitales de la región.', 'Revisión sistemática', 'Decide qué fármacos marcadores incluirás.'],
    ['Lo que se pregunta en una llamada', 'Qué preguntas usan los programas de seguimiento telefónico en oncología.', 'Revisión de instrumentos', 'Reúne los cuestionarios y compara los síntomas que cubren.'],
    ['Biosimilares y confianza', 'Qué piensan profesionales y pacientes latinoamericanos sobre los biosimilares en cáncer.', 'Revisión de la literatura', 'Separa las respuestas de médicos, farmacéuticos y pacientes.'],
  ],
  busquedas: [
    ['Farmacéutico en oncología', '"Neoplasms"[Mesh] AND "Pharmacists"[Mesh] AND "Medication Adherence"[Mesh]', 'farmacéutico oncología'],
    ['Inmunoterapia', '"Immune Checkpoint Inhibitors"[Mesh] AND (pharmacist*[tiab] OR "pharmaceutical care"[tiab])', 'inmunoterapia cáncer eventos adversos'],
    ['Exposición ocupacional', '"Antineoplastic Agents"[Mesh] AND "Occupational Exposure"[Mesh] AND "surface contamination"[tiab]', 'exposición ocupacional citostáticos'],
  ],
};
