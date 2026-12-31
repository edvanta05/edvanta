/**
 * Lo que cambia en las fichas de los cursos de producto frente a su siembra
 * (277, scripts/datos/cursos-de-producto.mjs, que ya se aplicó y no se
 * edita). La migración 342 cambia un campo solo si conserva el texto de la
 * siembra; lo que Karla haya escrito en el panel se respeta.
 *
 * Aquí van solo las de visitadores.
 *
 *   · Bexaroteno: no hallamos registro sanitario ni está en el listado de
 *     vitales no disponibles del INVIMA del 12 de noviembre de 2026; llegó
 *     con autorizaciones por paciente. La siembra lo llamaba «vital no
 *     disponible».
 *   · Pidotimod: tiene registro sanitario y tampoco está en ese listado. Lo
 *     aprobado es coadyuvancia en infecciones respiratorias superiores
 *     recurrentes: la infección urinaria no es un uso aprobado y los 60 días
 *     salen de fichas de otros países.
 *
 * Fuentes: contenido/visitadores/fuentes/bexaroteno.mjs y pidotimod.mjs.
 */
export const FICHAS = {
  bexaroteno: {
    short: 'Formación científica para responder preguntas sobre el bexaroteno oral en el linfoma cutáneo de células T: la enfermedad y sus estadios, el tratamiento según las guías, la farmacología de los retinoides, la dosis por superficie corporal, los controles de laboratorio, la evidencia, la seguridad y cómo ha llegado a Colombia: con autorizaciones por paciente, sin que hayamos encontrado un registro sanitario.',
    objective: 'Que el visitador médico responda con evidencia actual lo que le pregunten sobre el bexaroteno: en qué pacientes lo aprueban España y Estados Unidos, cómo actúa, cómo se dosifica y se vigila, qué muestran los estudios y qué riesgos tiene, sin promocionarlo y diciendo qué no se encontró en Colombia.',
    outcomes: [
      'Describir el linfoma cutáneo de células T, sus estadios y su tratamiento por etapas.',
      'Explicar la farmacología del bexaroteno y su dosis por superficie corporal.',
      'Explicar los controles de lípidos, tiroides, hemograma y función hepática.',
      'Interpretar la evidencia clínica y reconocer los efectos adversos y las contraindicaciones.',
      'Explicar qué es un medicamento vital no disponible, por qué el bexaroteno no figura en ese listado y cómo revisa el INVIMA cada solicitud por paciente.',
    ],
  },
  pidotimod: {
    short: 'Formación científica sobre el pidotimod: las infecciones respiratorias superiores recurrentes, cómo se defiende el sistema inmune, la farmacología de un inmunomodulador, las pautas de otros países y lo que falta confirmar en el inserto colombiano, la evidencia y su baja calidad, la seguridad y su situación regulatoria en Colombia.',
    objective: 'Que el visitador médico explique el pidotimod con evidencia actual: a quién está indicado en Colombia, qué se sabe de cómo actúa, cómo se toma según el inserto vigente, qué muestran los estudios y con qué calidad, y qué precauciones tiene, sin salir de la indicación aprobada.',
    outcomes: [
      'Describir las infecciones respiratorias recurrentes en niños y los límites de su definición.',
      'Explicar qué se sabe y qué no del mecanismo del pidotimod.',
      'Explicar cómo se toma y distinguir las pautas de otros países de lo aprobado en Colombia.',
      'Interpretar la evidencia y su baja calidad, incluido el análisis económico colombiano.',
      'Preparar una visita con mensajes sostenidos en evidencia y dentro del registro sanitario.',
    ],
    clases: {
      'Posología: fase aguda y profilaxis': 'Posología: pautas de otros países y el inserto colombiano',
      'La evidencia en otras poblaciones y en infección urinaria recidivante': 'La evidencia donde no alcanzó: otras poblaciones y usos no aprobados',
      'Medicamentos vitales no disponibles: acceso y reglas en Colombia': 'Registro sanitario o vital no disponible: cómo comprobarlo',
    },
  },
};
