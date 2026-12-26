/**
 * Cursos por producto: uno para visitadores médicos y uno para pacientes por
 * cada producto de la carpeta «Lanzamiento de productos» de Pharmarket.
 *
 * Diseño, reglas legales y fuentes: docs/cursos-de-producto/DISENO.md.
 *
 *   · Visitadores médicos: cuatro unidades de tres clases (doce clases, seis
 *     horas). Se dictan en el aula de instituciones: la institución asigna el
 *     curso a su fuerza de visita (aula_assignments, destino «empresa»).
 *   · Pacientes: tres unidades de tres clases (nueve clases de veinte
 *     minutos), gratis y conectados con Edvanta Contigo. Educación neutral,
 *     con denominación común y sin marcas (Decreto 334 de 2022, art. 11).
 *
 * Los cursos nombran la molécula, no la marca: el repositorio es público y el
 * contenido de marca de cada laboratorio va en cursos de empresa, dentro del
 * aula. Los datos de cada producto salen de su ficha técnica o de su
 * tríptico de información para prescribir, leídos en Drive el 26-dic-2026
 * (fuente en `ficha`).
 *
 * `objetivo` de cada clase es lo que la persona podrá hacer. Mientras la clase
 * no tenga su texto con la plantilla (docs/PLANTILLA-CLASE.md), el aula
 * muestra ese objetivo como adelanto; la experiencia lo reemplaza.
 *
 * Generar la migración: node scripts/generar-cursos-de-producto.mjs
 */

export const MIGRACION = '277_cursos_de_producto.sql';

export const AREA_VISITADORES = 'Visita Médica por Producto';
export const CATEGORIA_VISITADORES = 'Visita médica por producto';
export const AREA_PACIENTES = 'Mi Tratamiento';
export const CATEGORIA_PACIENTES = 'Mi tratamiento';
export const MINUTOS = { visitadores: 30, pacientes: 20 };

const visitadores = (molecula, area) => `Visitadores médicos y representantes de ventas farmacéuticas que presentan ${molecula} a ${area}, y los gerentes de producto, químicos farmacéuticos y regentes que los capacitan y acompañan.`;
const pacientes = (quien) => `${quien}, sus familiares y cuidadores. Es educación para pacientes: no reemplaza la consulta ni cambia el tratamiento.`;
const c = (titulo, objetivo) => ({ titulo, objetivo });

export const PRODUCTOS = [
  {
    clave: 'liraglutida',
    nombre: 'Liraglutida',
    carpeta: 'Liraglutida Pen',
    ficha: 'Resumen de las características del producto de la liraglutida 6 mg/mL en pluma precargada de 18 mg/3 mL.',
    visitadores: {
      title: 'Curso de liraglutida para visitadores médicos',
      short: 'Formación científica para presentar la liraglutida con rigor: diabetes tipo 2 y obesidad, el sistema de las incretinas, la farmacología de la molécula, sus dos esquemas de dosis, la evidencia cardiovascular y de peso, la seguridad y la comunicación responsable con el médico.',
      level: 'intermedio',
      tags: ['Liraglutida', 'Agonistas del receptor de GLP-1', 'Diabetes tipo 2', 'Obesidad', 'Visita médica'],
      objective: 'Que el visitador médico explique la liraglutida con evidencia actual: para qué está indicada, cómo actúa, cómo se dosifica en diabetes tipo 2 y en manejo del peso, qué muestran sus estudios y qué riesgos vigilar, sin salir de la indicación aprobada.',
      outcomes: [
        'Describir la carga de la diabetes tipo 2 y de la obesidad y el papel del receptor de GLP-1.',
        'Explicar la farmacología de la liraglutida y sus dos esquemas de dosis sin confundirlos.',
        'Interpretar la evidencia cardiovascular y de peso con sus alcances y límites.',
        'Reconocer contraindicaciones, advertencias y cómo se reporta un evento adverso.',
        'Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.',
      ],
      audience: visitadores('la liraglutida', 'endocrinólogos, internistas, médicos generales y químicos farmacéuticos'),
      unidades: [
        { titulo: 'Unidad 1. Diabetes tipo 2, obesidad y riesgo cardiovascular', clases: [
          c('Introducción al curso: por qué la liraglutida exige un visitador bien formado', 'Explicar qué problemas de salud trata la liraglutida y qué responsabilidad tiene quien la presenta a un profesional.'),
          c('Diabetes tipo 2 y obesidad: la carga que ve el médico', 'Describir con cifras recientes la carga de la diabetes tipo 2 y de la obesidad en Colombia y en las Américas.'),
          c('El efecto incretina y el receptor de GLP-1', 'Explicar el efecto incretina, por qué está disminuido en la diabetes tipo 2 y qué hace el GLP-1 en cada órgano.'),
        ] },
        { titulo: 'Unidad 2. La molécula y su uso', clases: [
          c('Farmacología de la liraglutida: de la molécula al efecto', 'Explicar la estructura, el mecanismo y la farmacocinética que permiten una sola inyección al día.'),
          c('Dos indicaciones, dos esquemas: posología y titulación', 'Diferenciar los esquemas de dosis para diabetes tipo 2 y para manejo del peso y prevenir errores de medicación.'),
          c('La pluma, la cadena de frío y la técnica de inyección', 'Explicar la conservación, la técnica de inyección y la rotación de sitios que el paciente debe seguir.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('La evidencia cardiovascular de la liraglutida', 'Interpretar los resultados cardiovasculares de la liraglutida y lo que permiten afirmar sobre la muerte cardiovascular.'),
          c('La evidencia en el manejo del peso', 'Interpretar los resultados de pérdida de peso y el criterio para continuar o suspender el tratamiento.'),
          c('Seguridad, contraindicaciones y farmacovigilancia', 'Reconocer contraindicaciones y advertencias y explicar cómo se reporta un evento adverso en Colombia.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('Biosimilares y comparabilidad: qué significa para la liraglutida', 'Explicar qué es un biosimilar, cómo se evalúa en Colombia y por qué importa la trazabilidad del lote.'),
          c('Lo que se puede decir: indicaciones aprobadas, preguntas frecuentes y límites', 'Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada ni prometer de más.'),
          c('Proyecto final: plan de visita basado en evidencia para la liraglutida', 'Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de liraglutida para pacientes',
      short: 'Para quienes empiezan o ya usan liraglutida: qué hace en el cuerpo, cómo inyectarla bien, cómo guardar la pluma, qué efectos pueden aparecer, cuándo consultar por urgencias y cómo acompañar el tratamiento con hábitos y controles.',
      tags: ['Liraglutida', 'Diabetes tipo 2', 'Control del peso', 'Educación para pacientes'],
      objective: 'Que la persona use la liraglutida con seguridad: entienda para qué se la formularon, aplique la dosis correcta, reconozca los efectos esperados y las señales de alarma y llegue preparada a sus controles.',
      outcomes: [
        'Explicar con palabras sencillas para qué sirve la liraglutida.',
        'Aplicar la inyección con la técnica correcta y rotar los sitios.',
        'Guardar la pluma en casa y de viaje.',
        'Reconocer los efectos frecuentes y las señales de alarma.',
        'Preparar la consulta de control con mediciones y preguntas.',
      ],
      audience: pacientes('Personas a quienes su médico les formuló liraglutida para la diabetes tipo 2 o para el manejo del peso'),
      unidades: [
        { titulo: 'Unidad 1. Entender tu tratamiento', clases: [
          c('Introducción al curso: para qué te formularon liraglutida', 'Entender qué hace la liraglutida y qué espera lograr tu médico con ella.'),
          c('Azúcar, apetito y peso: qué pasa en tu cuerpo', 'Explicar con palabras sencillas cómo se relacionan el azúcar en la sangre, el apetito y el peso.'),
          c('Cómo actúa la liraglutida', 'Entender cómo la liraglutida ayuda a controlar el azúcar y el apetito.'),
        ] },
        { titulo: 'Unidad 2. Usar bien la pluma', clases: [
          c('Tu pluma paso a paso: dosis, aguja e inyección', 'Aplicar la dosis que te formularon con la técnica de inyección correcta y rotando los sitios.'),
          c('Guardar y viajar con la pluma', 'Conservar la pluma en la nevera y en uso, y llevarla de viaje sin dañarla.'),
          c('Efectos que puedes sentir y señales de alarma', 'Reconocer los efectos frecuentes, cómo aliviarlos y cuándo consultar por urgencias.'),
        ] },
        { titulo: 'Unidad 3. Vivir con el tratamiento', clases: [
          c('Alimentación, actividad física e hidratación', 'Acompañar el tratamiento con hábitos que lo hacen funcionar mejor y evitan la deshidratación.'),
          c('Tus controles: qué medir y qué preguntar en la consulta', 'Preparar la consulta de control con tus mediciones y tus preguntas.'),
          c('Mi plan personal con la liraglutida', 'Armar tu plan de tratamiento y seguimiento para los próximos meses.'),
        ] },
      ],
    },
  },
  {
    clave: 'lidocaina-parche',
    nombre: 'Lidocaína en parche al 5 %',
    carpeta: 'Lidocaina Parches 5%',
    ficha: 'Resumen de las características del producto de la lidocaína 5 % en parche (700 mg), revisión de mayo de 2025.',
    visitadores: {
      title: 'Curso de lidocaína en parche para visitadores médicos',
      short: 'Formación científica sobre el parche de lidocaína al 5 % para el dolor neuropático localizado: cómo se produce ese dolor, cómo actúa la lidocaína tópica, cómo se aplica el parche, qué muestra la evidencia, qué riesgos vigilar y cómo comunicarlo con rigor.',
      level: 'intermedio',
      tags: ['Lidocaína', 'Dolor neuropático', 'Neuralgia posherpética', 'Analgesia tópica', 'Visita médica'],
      objective: 'Que el visitador médico explique el parche de lidocaína al 5 % con evidencia actual: en qué dolor está indicado, cómo actúa, cómo se usa, qué muestran los estudios y qué precauciones tiene, sin salir de la indicación aprobada.',
      outcomes: [
        'Explicar qué es el dolor neuropático localizado y cómo se diagnostica.',
        'Describir el mecanismo de la lidocaína tópica y su baja absorción sistémica.',
        'Explicar la forma correcta de aplicación, los tiempos y el número de parches.',
        'Interpretar la evidencia en neuralgia posherpética y en otros dolores neuropáticos.',
        'Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.',
      ],
      audience: visitadores('el parche de lidocaína al 5 %', 'médicos del dolor, neurólogos, médicos generales, geriatras y químicos farmacéuticos'),
      unidades: [
        { titulo: 'Unidad 1. El dolor neuropático localizado', clases: [
          c('Introducción al curso: el dolor neuropático localizado y su tratamiento tópico', 'Explicar qué distingue al dolor neuropático localizado y por qué tiene sentido tratarlo en la piel.'),
          c('Cómo se produce el dolor neuropático periférico', 'Describir los mecanismos de sensibilización periférica y el papel de los canales de sodio.'),
          c('Diagnóstico y guías de tratamiento del dolor neuropático', 'Ubicar el tratamiento tópico dentro de las guías actuales de dolor neuropático.'),
        ] },
        { titulo: 'Unidad 2. El parche de lidocaína al 5 %', clases: [
          c('Farmacología de la lidocaína tópica', 'Explicar cómo la lidocaína bloquea los canales de sodio y por qué su efecto queda en la zona tratada.'),
          c('Cómo se usa el parche: aplicación, tiempos y número de parches', 'Explicar la aplicación, el tiempo de uso, el intervalo sin parche y la reevaluación a las dos a cuatro semanas.'),
          c('Absorción sistémica, interacciones y poblaciones especiales', 'Explicar qué tan poca lidocaína llega a la sangre y en qué pacientes hay que tener precaución.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('La evidencia en neuralgia posherpética', 'Interpretar los estudios del parche de lidocaína en neuralgia posherpética y la calidad de esa evidencia.'),
          c('La evidencia en otros dolores neuropáticos localizados', 'Distinguir lo que está demostrado de lo que aún es incierto fuera de la neuralgia posherpética.'),
          c('Seguridad local y sistémica, contraindicaciones y farmacovigilancia', 'Reconocer las reacciones en el sitio de aplicación, las contraindicaciones y cómo se reporta un evento adverso.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('El lugar del parche frente a otros tratamientos del dolor neuropático', 'Comparar el parche con los tratamientos orales sin denigrar alternativas y con datos verificables.'),
          c('Preguntas frecuentes del médico y límites de la indicación', 'Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.'),
          c('Proyecto final: plan de visita para el parche de lidocaína', 'Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de lidocaína en parche para pacientes',
      short: 'Para quienes usan el parche de lidocaína al 5 %: qué es el dolor neuropático, cómo actúa el parche, cómo aplicarlo y retirarlo, cuántos usar, cómo desecharlo, qué reacciones vigilar en la piel y qué otras medidas ayudan con el dolor.',
      tags: ['Lidocaína', 'Dolor neuropático', 'Parche', 'Educación para pacientes'],
      objective: 'Que la persona use el parche de lidocaína con seguridad: lo aplique y lo retire a tiempo, no exceda el número indicado, cuide su piel y lleve a la consulta un registro de su dolor.',
      outcomes: [
        'Explicar con palabras sencillas qué es el dolor neuropático.',
        'Aplicar, retirar y desechar el parche de forma correcta.',
        'Reconocer las reacciones en la piel y las señales de alarma.',
        'Llevar un diario de dolor para la consulta de control.',
      ],
      audience: pacientes('Personas a quienes su médico les formuló el parche de lidocaína al 5 % para un dolor neuropático localizado'),
      unidades: [
        { titulo: 'Unidad 1. Entender tu dolor y tu parche', clases: [
          c('Introducción al curso: para qué sirve tu parche de lidocaína', 'Entender qué tipo de dolor trata el parche y qué puedes esperar de él.'),
          c('Por qué duele un nervio', 'Explicar con palabras sencillas qué pasa cuando un nervio lastimado produce dolor.'),
          c('Cómo actúa la lidocaína en la piel', 'Entender cómo el parche alivia el dolor en la zona donde se pone.'),
        ] },
        { titulo: 'Unidad 2. Usar bien el parche', clases: [
          c('Aplicar el parche paso a paso', 'Preparar la piel, aplicar el parche y retirarlo en el tiempo indicado.'),
          c('Cuántos parches, cuánto tiempo y cómo desecharlos', 'Respetar el número de parches y el tiempo de uso, y desecharlos doblados por la mitad, fuera del alcance de los niños.'),
          c('Reacciones en la piel y señales de alarma', 'Reconocer la irritación esperada y los signos que obligan a retirar el parche y consultar.'),
        ] },
        { titulo: 'Unidad 3. Vivir con el tratamiento', clases: [
          c('Otras medidas que ayudan con el dolor', 'Acompañar el parche con medidas que ayudan a manejar el dolor en el día a día.'),
          c('Tu diario de dolor y la consulta de control', 'Registrar tu dolor para que el médico decida si el parche te está sirviendo.'),
          c('Mi plan personal con el parche de lidocaína', 'Armar tu plan de uso y de seguimiento del parche.'),
        ] },
      ],
    },
  },
  {
    clave: 'metoprolol',
    nombre: 'Metoprolol succinato de liberación prolongada',
    carpeta: 'Metoprolol 25, 50, 100 y 200 mg ER',
    ficha: 'Tríptico de información para prescribir del metoprolol succinato en tabletas de liberación prolongada de 25, 50, 100 y 200 mg.',
    visitadores: {
      title: 'Curso de metoprolol para visitadores médicos',
      short: 'Formación científica sobre el metoprolol succinato de liberación prolongada: las enfermedades cardiovasculares que trata, la farmacología de los betabloqueadores, la titulación en falla cardiaca, la evidencia por indicación, la seguridad y la comunicación responsable con el médico.',
      level: 'intermedio',
      tags: ['Metoprolol', 'Betabloqueadores', 'Falla cardiaca', 'Hipertensión arterial', 'Visita médica'],
      objective: 'Que el visitador médico explique el metoprolol succinato de liberación prolongada con evidencia actual: indicaciones, mecanismo, diferencias con el tartrato, titulación por indicación, evidencia y seguridad, sin salir de la indicación aprobada.',
      outcomes: [
        'Describir las enfermedades cardiovasculares en las que se indica el metoprolol.',
        'Explicar la selectividad beta-1 y la farmacocinética de la liberación prolongada.',
        'Explicar la titulación en falla cardiaca y la dosis en hipertensión.',
        'Interpretar la evidencia por indicación y reconocer contraindicaciones e interacciones.',
        'Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.',
      ],
      audience: visitadores('el metoprolol', 'cardiólogos, internistas, médicos generales y químicos farmacéuticos'),
      unidades: [
        { titulo: 'Unidad 1. Las enfermedades cardiovasculares que trata', clases: [
          c('Introducción al curso: el metoprolol y la carga cardiovascular', 'Explicar en qué enfermedades se usa el metoprolol y por qué la enfermedad cardiovascular es la primera causa de muerte.'),
          c('Hipertensión, cardiopatía isquémica y arritmias: lo esencial', 'Describir lo que el visitador necesita saber de cada una de estas enfermedades.'),
          c('Falla cardiaca con fracción de eyección reducida', 'Explicar la fisiopatología de la falla cardiaca y el lugar de los betabloqueadores en su tratamiento.'),
        ] },
        { titulo: 'Unidad 2. La molécula', clases: [
          c('Farmacología de los betabloqueadores y selectividad beta-1', 'Explicar cómo actúa un betabloqueador y qué significa que sea selectivo beta-1.'),
          c('Succinato de liberación prolongada frente a tartrato', 'Explicar por qué la liberación prolongada permite una toma al día y en qué se diferencia del tartrato.'),
          c('Posología y titulación por indicación', 'Explicar la dosis por indicación y la titulación paso a paso en falla cardiaca.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('La evidencia en falla cardiaca', 'Interpretar la evidencia de mortalidad del metoprolol succinato en falla cardiaca.'),
          c('La evidencia en hipertensión, cardiopatía isquémica, arritmias y migraña', 'Distinguir el peso de la evidencia en cada una de las demás indicaciones.'),
          c('Seguridad, contraindicaciones e interacciones', 'Reconocer contraindicaciones, interacciones y el riesgo de suspender el medicamento de golpe.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('Medicamentos genéricos y equivalencia terapéutica', 'Explicar qué garantiza la bioequivalencia y cómo hablar de ella sin confundir.'),
          c('Preguntas frecuentes del médico y límites de la indicación', 'Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.'),
          c('Proyecto final: plan de visita para el metoprolol', 'Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de metoprolol para pacientes',
      short: 'Para quienes toman metoprolol: qué hace en el corazón y en la presión, cómo tomar la tableta de liberación prolongada, por qué no se suspende de golpe, qué efectos pueden aparecer, cuándo consultar por urgencias y cómo controlar el pulso y la presión en casa.',
      tags: ['Metoprolol', 'Corazón', 'Presión arterial', 'Educación para pacientes'],
      objective: 'Que la persona tome el metoprolol con seguridad: entienda para qué se lo formularon, lo tome entero y a diario, nunca lo suspenda de golpe, reconozca las señales de alarma y controle su pulso y su presión.',
      outcomes: [
        'Explicar con palabras sencillas para qué sirve el metoprolol.',
        'Tomar la tableta de forma correcta todos los días.',
        'Explicar por qué no se suspende de golpe.',
        'Reconocer los efectos frecuentes y las señales de alarma.',
        'Tomarse el pulso y la presión en casa y llevar el registro a la consulta.',
      ],
      audience: pacientes('Personas a quienes su médico les formuló metoprolol para la presión alta, el corazón o la prevención de la migraña'),
      unidades: [
        { titulo: 'Unidad 1. Entender tu tratamiento', clases: [
          c('Introducción al curso: para qué te formularon metoprolol', 'Entender en qué enfermedades ayuda el metoprolol y qué espera lograr tu médico.'),
          c('Presión, corazón y ritmo: lo que trata el metoprolol', 'Explicar con palabras sencillas qué pasa en el corazón en cada una de esas enfermedades.'),
          c('Cómo actúa el metoprolol', 'Entender cómo el metoprolol baja el trabajo del corazón.'),
        ] },
        { titulo: 'Unidad 2. Tomar bien el medicamento', clases: [
          c('La tableta de cada día: horario y forma de tomarla', 'Tomar la tableta de liberación prolongada todos los días como te la formularon, sin olvidos.'),
          c('Por qué no se suspende de golpe', 'Entender el riesgo de suspender el metoprolol sin indicación y qué hacer si se acaba.'),
          c('Efectos que puedes sentir y señales de alarma', 'Reconocer los efectos frecuentes y los signos que obligan a consultar por urgencias.'),
        ] },
        { titulo: 'Unidad 3. Vivir con el tratamiento', clases: [
          c('Tu pulso y tu presión en casa', 'Medir el pulso y la presión en casa y anotarlos para la consulta.'),
          c('Otros medicamentos, alcohol y cirugías', 'Saber qué avisar antes de tomar otro medicamento o de una cirugía.'),
          c('Mi plan personal con el metoprolol', 'Armar tu plan de tratamiento y seguimiento.'),
        ] },
      ],
    },
  },
  {
    clave: 'vitamina-d',
    nombre: 'Vitamina D3 (colecalciferol)',
    carpeta: 'Vitamina D',
    ficha: 'Tríptico de información para prescribir de la vitamina D3 5.000 UI en cápsula blanda (Reg. INVIMA 2024M-0021281), medicamento de venta con fórmula médica.',
    visitadores: {
      title: 'Curso de vitamina D para visitadores médicos',
      short: 'Formación científica sobre la vitamina D3: su metabolismo, la deficiencia y quién está en riesgo, cómo se diagnostica, cómo se trata según las guías actuales, qué muestran los grandes ensayos, la toxicidad y la comunicación responsable con el médico.',
      level: 'basico',
      tags: ['Vitamina D', 'Colecalciferol', 'Deficiencia de vitamina D', 'Metabolismo óseo', 'Visita médica'],
      objective: 'Que el visitador médico explique la vitamina D3 con evidencia actual: metabolismo, diagnóstico de la deficiencia, tratamiento, lo que muestran los ensayos y lo que no, y los riesgos del exceso, sin afirmar beneficios que la evidencia no sostiene.',
      outcomes: [
        'Explicar el metabolismo de la vitamina D y los factores de riesgo de deficiencia.',
        'Interpretar la 25-hidroxivitamina D y sus puntos de corte.',
        'Explicar el tratamiento de la deficiencia según las guías actuales.',
        'Distinguir lo que muestran los grandes ensayos de suplementación de lo que no muestran.',
        'Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.',
      ],
      audience: visitadores('la vitamina D3', 'endocrinólogos, internistas, ginecólogos, médicos generales y químicos farmacéuticos'),
      unidades: [
        { titulo: 'Unidad 1. La vitamina D y su deficiencia', clases: [
          c('Introducción al curso: la vitamina D y su deficiencia', 'Explicar qué es la vitamina D, para qué la necesita el cuerpo y por qué su deficiencia es frecuente.'),
          c('Metabolismo de la vitamina D: de la piel al riñón', 'Describir la síntesis, las dos hidroxilaciones y la acción de la vitamina D en el hueso y otros tejidos.'),
          c('La deficiencia de vitamina D en Colombia: quién está en riesgo', 'Identificar con cifras recientes a los grupos con más riesgo de deficiencia.'),
        ] },
        { titulo: 'Unidad 2. Diagnóstico y tratamiento', clases: [
          c('La 25-hidroxivitamina D y sus puntos de corte', 'Interpretar el resultado de la 25-hidroxivitamina D y explicar por qué no hay un solo punto de corte.'),
          c('El colecalciferol: farmacología, dosis y presentaciones', 'Explicar la farmacocinética del colecalciferol y cómo se expresan sus dosis.'),
          c('El tratamiento de la deficiencia según las guías actuales', 'Explicar a quién tratar, cuándo medir la vitamina D y cómo controlar el tratamiento según las guías.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('Lo que muestran los grandes ensayos de suplementación', 'Interpretar los grandes ensayos de vitamina D y lo que permiten y no permiten afirmar.'),
          c('Toxicidad, hipercalcemia y contraindicaciones', 'Reconocer los signos de exceso de vitamina D y las situaciones en que no debe usarse.'),
          c('Interacciones y poblaciones especiales', 'Reconocer interacciones y poblaciones que necesitan dosis o controles distintos.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('Medicamento o suplemento: lo que dice la regulación colombiana', 'Diferenciar un medicamento de un suplemento dietario y lo que cada uno puede afirmar.'),
          c('Preguntas frecuentes del médico y límites de lo que se puede afirmar', 'Responder las preguntas frecuentes de un médico sin prometer beneficios que la evidencia no sostiene.'),
          c('Proyecto final: plan de visita para la vitamina D3', 'Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de vitamina D para pacientes',
      short: 'Para quienes toman vitamina D formulada por su médico: para qué sirve, por qué puede faltar, cómo leer el examen, cómo tomarla, qué señales indican exceso, qué hábitos ayudan y qué controles hacer.',
      tags: ['Vitamina D', 'Huesos', 'Exámenes de laboratorio', 'Educación para pacientes'],
      objective: 'Que la persona tome la vitamina D como se la formularon, entienda su examen, reconozca las señales de exceso y sepa qué controles necesita.',
      outcomes: [
        'Explicar con palabras sencillas para qué sirve la vitamina D.',
        'Entender el resultado del examen de vitamina D.',
        'Tomar la dosis formulada sin duplicarla con otros productos.',
        'Reconocer las señales de exceso y cuándo consultar.',
      ],
      audience: pacientes('Personas a quienes su médico les formuló vitamina D para tratar una deficiencia'),
      unidades: [
        { titulo: 'Unidad 1. Entender la vitamina D', clases: [
          c('Introducción al curso: para qué sirve la vitamina D', 'Entender qué hace la vitamina D en tus huesos y en tu cuerpo.'),
          c('Por qué te puede faltar vitamina D', 'Reconocer las situaciones que bajan la vitamina D.'),
          c('Qué dice tu examen de vitamina D', 'Leer el resultado de tu examen y entender qué decidió tu médico con él.'),
        ] },
        { titulo: 'Unidad 2. Tomarla bien', clases: [
          c('Tomar la vitamina D como te la formularon', 'Seguir la dosis y la duración que te indicaron, sin duplicarla con otros productos.'),
          c('Cuando sobra: señales de exceso', 'Reconocer los síntomas de exceso de vitamina D y de calcio y cuándo consultar.'),
          c('Otros medicamentos y suplementos', 'Saber qué avisar al médico si tomas otros medicamentos o suplementos.'),
        ] },
        { titulo: 'Unidad 3. Vivir con el tratamiento', clases: [
          c('Sol, alimentación y movimiento', 'Conocer qué aportan el sol, la comida y la actividad física, y sus límites.'),
          c('Tus controles de laboratorio', 'Saber cuándo repetir el examen y qué preguntar en la consulta.'),
          c('Mi plan personal con la vitamina D', 'Armar tu plan de tratamiento y de controles.'),
        ] },
      ],
    },
  },
  {
    clave: 'dapoxetina',
    nombre: 'Dapoxetina',
    carpeta: 'Dapoxetina',
    ficha: 'Tríptico de información para prescribir de la dapoxetina 30 mg y 60 mg (registros sanitarios INVIMA 2019M-0019135 y 2019M-0019134).',
    visitadores: {
      title: 'Curso de dapoxetina para visitadores médicos',
      short: 'Formación científica sobre la dapoxetina para la eyaculación precoz: definición, prevalencia y diagnóstico, farmacología de un inhibidor selectivo de la recaptación de serotonina de acción corta, uso a demanda, evidencia, seguridad y cómo hablar de salud sexual con rigor y respeto.',
      level: 'intermedio',
      tags: ['Dapoxetina', 'Eyaculación precoz', 'Salud sexual masculina', 'Urología', 'Visita médica'],
      objective: 'Que el visitador médico explique la dapoxetina con evidencia actual: a quién está indicada, cómo actúa, cómo se usa a demanda, qué muestran los estudios, qué riesgos vigilar y cómo hablar de salud sexual con un profesional, sin salir de la indicación aprobada.',
      outcomes: [
        'Explicar la definición, la prevalencia y el diagnóstico de la eyaculación precoz.',
        'Describir la farmacología de la dapoxetina y su uso a demanda.',
        'Reconocer contraindicaciones, interacciones y la prueba ortostática previa.',
        'Interpretar la evidencia clínica y compararla con otras opciones.',
        'Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.',
      ],
      audience: visitadores('la dapoxetina', 'urólogos, andrólogos, sexólogos, médicos generales y químicos farmacéuticos'),
      unidades: [
        { titulo: 'Unidad 1. La eyaculación precoz', clases: [
          c('Introducción al curso: la eyaculación precoz como problema de salud', 'Explicar por qué la eyaculación precoz es un problema de salud que se consulta poco.'),
          c('Definiciones, prevalencia y fisiopatología', 'Describir las definiciones actuales, cuántos hombres la tienen y qué se sabe de sus causas.'),
          c('Diagnóstico y guías de tratamiento', 'Explicar los criterios diagnósticos y el orden de tratamiento de las guías actuales.'),
        ] },
        { titulo: 'Unidad 2. La molécula', clases: [
          c('Farmacología de la dapoxetina', 'Explicar por qué la dapoxetina, un inhibidor de la recaptación de serotonina de acción corta, sirve a demanda.'),
          c('Tratamiento a demanda: posología y ajuste', 'Explicar la dosis de inicio, el ajuste, el máximo diario y la reevaluación.'),
          c('Contraindicaciones, interacciones y prueba ortostática', 'Reconocer a quién no se le debe formular y por qué se hace una prueba ortostática antes de empezar.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('La evidencia clínica de la dapoxetina', 'Interpretar los estudios de la dapoxetina y lo que significan sus resultados para el paciente.'),
          c('Seguridad: síncope, efectos adversos y abandono', 'Reconocer los efectos adversos, el riesgo de síncope y las razones de abandono.'),
          c('La dapoxetina frente a otras opciones de tratamiento', 'Comparar la dapoxetina con otras opciones sin denigrar alternativas y con datos verificables.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('Hablar de salud sexual con el médico: lenguaje y confidencialidad', 'Usar un lenguaje clínico y respetuoso al hablar de salud sexual masculina.'),
          c('Preguntas frecuentes del médico y límites de la indicación', 'Responder las preguntas frecuentes de un médico sin salir de la indicación aprobada.'),
          c('Proyecto final: plan de visita para la dapoxetina', 'Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de dapoxetina para pacientes',
      short: 'Para hombres a quienes les formularon dapoxetina: qué es la eyaculación precoz y por qué ocurre, cómo actúa el medicamento, cómo y cuándo tomarlo, cómo prevenir el mareo y el desmayo, qué no se mezcla y qué otras estrategias ayudan.',
      tags: ['Dapoxetina', 'Eyaculación precoz', 'Salud sexual', 'Educación para pacientes'],
      objective: 'Que la persona use la dapoxetina con seguridad: la tome solo cuando la necesita y en la dosis indicada, prevenga el mareo, evite el alcohol y las mezclas peligrosas y converse con su médico en el control.',
      outcomes: [
        'Explicar con palabras sencillas qué es la eyaculación precoz.',
        'Tomar la tableta a demanda, sin pasar de una al día.',
        'Prevenir el mareo y saber qué hacer si aparece.',
        'Reconocer lo que no se mezcla con la dapoxetina.',
      ],
      audience: pacientes('Hombres a quienes su médico les formuló dapoxetina para la eyaculación precoz, y sus parejas'),
      unidades: [
        { titulo: 'Unidad 1. Entender lo que pasa', clases: [
          c('Introducción al curso: hablar de la eyaculación precoz sin vergüenza', 'Entender que la eyaculación precoz es frecuente, se trata y se puede hablar con el médico.'),
          c('Qué es la eyaculación precoz y por qué ocurre', 'Explicar con palabras sencillas qué es y qué se sabe de sus causas.'),
          c('Cómo actúa la dapoxetina', 'Entender cómo la dapoxetina ayuda a retrasar la eyaculación.'),
        ] },
        { titulo: 'Unidad 2. Usar bien el medicamento', clases: [
          c('Cómo y cuándo tomar la tableta', 'Tomar la dosis indicada entre una y tres horas antes, sin pasar de una al día.'),
          c('Mareo y desmayo: cómo prevenirlos', 'Reconocer los síntomas de aviso y qué hacer para no caerse.'),
          c('Alcohol, otros medicamentos y lo que no se mezcla', 'Saber qué sustancias y medicamentos no se deben combinar con la dapoxetina.'),
        ] },
        { titulo: 'Unidad 3. Vivir con el tratamiento', clases: [
          c('La pareja y otras estrategias que ayudan', 'Conocer las estrategias que acompañan al medicamento, incluida la conversación en pareja.'),
          c('La consulta de control: qué contarle al médico', 'Preparar la consulta de control con lo que notaste en las primeras semanas.'),
          c('Mi plan personal con la dapoxetina', 'Armar tu plan de uso seguro y de seguimiento.'),
        ] },
      ],
    },
  },
  {
    clave: 'bexaroteno',
    nombre: 'Bexaroteno',
    carpeta: 'Bexaroteno',
    ficha: 'Tríptico de información para prescribir del bexaroteno 75 mg en cápsulas blandas, medicamento vital no disponible (Decreto 481 de 2004).',
    visitadores: {
      title: 'Curso de bexaroteno para visitadores médicos',
      short: 'Formación científica sobre el bexaroteno oral para el linfoma cutáneo de células T: la enfermedad y sus estadios, el tratamiento según las guías, la farmacología de los retinoides, la dosis por superficie corporal, los controles de laboratorio, la evidencia, la seguridad y el acceso como medicamento vital no disponible.',
      level: 'avanzado',
      tags: ['Bexaroteno', 'Linfoma cutáneo de células T', 'Micosis fungoide', 'Oncología', 'Visita médica'],
      objective: 'Que el visitador médico explique el bexaroteno con evidencia actual: en qué estadio del linfoma cutáneo de células T está indicado, cómo actúa, cómo se dosifica y se vigila, qué muestran los estudios y qué riesgos tiene, dentro de las reglas de acceso de un medicamento vital no disponible.',
      outcomes: [
        'Describir el linfoma cutáneo de células T, sus estadios y su tratamiento por etapas.',
        'Explicar la farmacología del bexaroteno y su dosis por superficie corporal.',
        'Explicar los controles de lípidos, tiroides, hemograma y función hepática.',
        'Interpretar la evidencia clínica y reconocer los efectos adversos y las contraindicaciones.',
        'Explicar las reglas de acceso de un medicamento vital no disponible en Colombia.',
      ],
      audience: visitadores('el bexaroteno', 'dermatólogos, hematooncólogos, oncólogos y químicos farmacéuticos de servicios oncológicos'),
      unidades: [
        { titulo: 'Unidad 1. El linfoma cutáneo de células T', clases: [
          c('Introducción al curso: el linfoma cutáneo de células T', 'Explicar qué es el linfoma cutáneo de células T y por qué su tratamiento es de largo plazo.'),
          c('Micosis fungoide y síndrome de Sézary: clasificación y estadios', 'Describir la clasificación y la estadificación que usa el especialista.'),
          c('El tratamiento por estadios según las guías', 'Ubicar los tratamientos dirigidos a la piel y los sistémicos según el estadio.'),
        ] },
        { titulo: 'Unidad 2. La molécula', clases: [
          c('Farmacología de los retinoides y del bexaroteno', 'Explicar cómo actúa un rexinoide sobre los receptores X de retinoides.'),
          c('Dosis por superficie corporal y ajustes', 'Calcular la dosis por superficie corporal y explicar cuándo se reduce o se suspende.'),
          c('Controles de laboratorio antes y durante el tratamiento', 'Explicar qué exámenes se piden antes de empezar y con qué frecuencia durante el tratamiento.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('La evidencia clínica del bexaroteno oral', 'Interpretar los estudios del bexaroteno oral y la respuesta según el estadio.'),
          c('Hiperlipidemia, hipotiroidismo y otros efectos adversos', 'Reconocer los efectos adversos más frecuentes y cómo se previenen y manejan.'),
          c('Embarazo, anticoncepción e interacciones', 'Explicar las exigencias de anticoncepción y las interacciones que hay que evitar.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('Medicamentos vitales no disponibles: acceso y reglas en Colombia', 'Explicar cómo se accede a un medicamento vital no disponible y qué reglas tiene su comunicación.'),
          c('Preguntas frecuentes del dermatólogo y del hematooncólogo', 'Responder las preguntas frecuentes de los especialistas sin salir de la indicación.'),
          c('Proyecto final: plan de visita para el bexaroteno', 'Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de bexaroteno para pacientes',
      short: 'Para quienes reciben bexaroteno por un linfoma cutáneo de células T: qué es la enfermedad, cómo actúa el medicamento, cómo tomar las cápsulas, por qué importan los exámenes de sangre, qué efectos vigilar, cómo prevenir el embarazo y cómo cuidar la piel.',
      tags: ['Bexaroteno', 'Linfoma cutáneo', 'Exámenes de sangre', 'Educación para pacientes'],
      objective: 'Que la persona tome el bexaroteno con seguridad: siga la dosis con comida, asista a sus exámenes, reconozca los efectos que debe reportar, use anticoncepción eficaz cuando corresponda y cuide su piel.',
      outcomes: [
        'Explicar con palabras sencillas qué es el linfoma cutáneo de células T.',
        'Tomar las cápsulas de forma correcta.',
        'Entender para qué sirven los exámenes de sangre del tratamiento.',
        'Reconocer los efectos que hay que reportar y las señales de alarma.',
        'Aplicar las medidas de anticoncepción y de cuidado de la piel.',
      ],
      audience: pacientes('Personas a quienes su especialista les formuló bexaroteno para un linfoma cutáneo de células T'),
      unidades: [
        { titulo: 'Unidad 1. Entender tu enfermedad y tu tratamiento', clases: [
          c('Introducción al curso: qué es el linfoma cutáneo y para qué es tu tratamiento', 'Entender qué es la enfermedad y qué busca tu especialista con el bexaroteno.'),
          c('Cómo se mide la respuesta en la piel', 'Saber cómo se evalúa si el tratamiento está funcionando y por qué toma tiempo.'),
          c('Cómo actúa el bexaroteno', 'Entender cómo el bexaroteno actúa sobre las células del linfoma.'),
        ] },
        { titulo: 'Unidad 2. Tomarlo con seguridad', clases: [
          c('Tomar las cápsulas: cuántas, cuándo y con comida', 'Tomar la dosis indicada una vez al día con una comida.'),
          c('Tus exámenes de sangre y por qué importan', 'Entender qué miden los exámenes y por qué no se deben saltar.'),
          c('Efectos que puedes sentir y señales de alarma', 'Reconocer los efectos frecuentes y los signos que obligan a consultar por urgencias.'),
        ] },
        { titulo: 'Unidad 3. Vivir con el tratamiento', clases: [
          c('Embarazo y anticoncepción durante el tratamiento', 'Aplicar las medidas de anticoncepción que exige el tratamiento, en mujeres y en hombres.'),
          c('Cuidar la piel durante el tratamiento', 'Cuidar la piel durante el tratamiento siguiendo las indicaciones de tu especialista.'),
          c('Mi plan personal con el bexaroteno', 'Armar tu plan de tratamiento, exámenes y controles.'),
        ] },
      ],
    },
  },
  {
    clave: 'pidotimod',
    nombre: 'Pidotimod',
    carpeta: 'Adimod',
    ficha: 'Tríptico de información para prescribir del pidotimod 400 mg/7 mL en solución oral, medicamento vital no disponible (Decreto 481 de 2004).',
    visitadores: {
      title: 'Curso de pidotimod para visitadores médicos',
      short: 'Formación científica sobre el pidotimod: las infecciones respiratorias y urinarias recurrentes, cómo se defiende el sistema inmune, la farmacología de un inmunomodulador, la fase aguda y la profilaxis, la evidencia y su calidad, la seguridad y el acceso como medicamento vital no disponible.',
      level: 'intermedio',
      tags: ['Pidotimod', 'Infecciones respiratorias recurrentes', 'Inmunomoduladores', 'Pediatría', 'Visita médica'],
      objective: 'Que el visitador médico explique el pidotimod con evidencia actual: a quién está indicado, cómo actúa, cómo se dosifica en la fase aguda y en la profilaxis, qué muestran los estudios y con qué calidad, y qué precauciones tiene, sin salir de la indicación aprobada.',
      outcomes: [
        'Describir las infecciones respiratorias recurrentes y su carga en niños y adultos mayores.',
        'Explicar la farmacología del pidotimod como inmunomodulador.',
        'Explicar la posología de la fase aguda y de la profilaxis.',
        'Interpretar la evidencia y su calidad, incluido el análisis económico colombiano.',
        'Preparar una visita médica con mensajes sostenidos en evidencia y dentro de la norma.',
      ],
      audience: visitadores('el pidotimod', 'pediatras, neumólogos, otorrinolaringólogos, médicos generales y químicos farmacéuticos'),
      unidades: [
        { titulo: 'Unidad 1. Las infecciones que se repiten', clases: [
          c('Introducción al curso: las infecciones respiratorias recurrentes', 'Explicar qué son las infecciones respiratorias recurrentes y por qué preocupan a padres y médicos.'),
          c('Infecciones recurrentes en niños y adultos mayores: definición y carga', 'Describir las definiciones y la carga de las infecciones recurrentes con cifras recientes.'),
          c('El sistema inmune y por qué se repiten las infecciones', 'Explicar la inmunidad innata y adaptativa y por qué algunas personas se infectan más.'),
        ] },
        { titulo: 'Unidad 2. La molécula', clases: [
          c('Farmacología del pidotimod: un inmunomodulador', 'Explicar cómo el pidotimod estimula y regula la inmunidad sin acción antibacteriana directa.'),
          c('Posología: fase aguda y profilaxis', 'Explicar la dosis, la fase aguda de 15 días y la profilaxis de 60 días.'),
          c('Contraindicaciones, embarazo e interacciones', 'Reconocer a quién no se le debe formular y las precauciones en embarazo y lactancia.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('La evidencia en infecciones respiratorias recurrentes pediátricas', 'Interpretar los metaanálisis del pidotimod en niños y la certeza de sus resultados.'),
          c('La evidencia en otras poblaciones y en infección urinaria recidivante', 'Distinguir lo demostrado de lo incierto fuera de la población pediátrica.'),
          c('Calidad de la evidencia y análisis económico en Colombia', 'Leer con espíritu crítico la calidad de los estudios y un análisis de costo-efectividad.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('Medicamentos vitales no disponibles: acceso y reglas en Colombia', 'Explicar cómo se accede a un medicamento vital no disponible y qué reglas tiene su comunicación.'),
          c('Preguntas frecuentes del pediatra y límites de la indicación', 'Responder las preguntas frecuentes de un pediatra sin salir de la indicación aprobada.'),
          c('Proyecto final: plan de visita para el pidotimod', 'Preparar una visita completa con mensajes sostenidos en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de pidotimod para pacientes',
      short: 'Para familias y personas a quienes les formularon pidotimod: por qué se repiten las infecciones, cómo se defiende el cuerpo, cómo dar el frasco lejos de las comidas, por qué completar los 60 días, qué efectos vigilar y qué medidas previenen las infecciones.',
      tags: ['Pidotimod', 'Infecciones respiratorias', 'Defensas', 'Educación para pacientes'],
      objective: 'Que la persona o la familia use el pidotimod como se lo formularon: en la dosis y el horario correctos, lejos de las comidas, hasta completar el ciclo, junto con las medidas que previenen las infecciones y atenta a las señales de alarma.',
      outcomes: [
        'Explicar con palabras sencillas por qué se repiten las infecciones.',
        'Dar el medicamento en la dosis y el horario correctos.',
        'Completar el ciclo de tratamiento indicado.',
        'Reconocer las señales de alarma de una infección respiratoria.',
      ],
      audience: pacientes('Padres y cuidadores de niños, y adultos, a quienes el médico les formuló pidotimod por infecciones que se repiten'),
      unidades: [
        { titulo: 'Unidad 1. Entender las infecciones que se repiten', clases: [
          c('Introducción al curso: cuando las infecciones se repiten', 'Entender por qué el médico formuló pidotimod y qué se espera de él.'),
          c('Cómo se defiende el cuerpo de las infecciones', 'Explicar con palabras sencillas cómo funcionan las defensas.'),
          c('Cómo actúa el pidotimod', 'Entender cómo el pidotimod ayuda a las defensas y por qué no es un antibiótico.'),
        ] },
        { titulo: 'Unidad 2. Darlo bien', clases: [
          c('El frasco de cada día: dosis y horario lejos de las comidas', 'Dar la dosis indicada dos horas antes o dos horas después de comer.'),
          c('Completar el ciclo de tratamiento', 'Seguir la fase aguda y la profilaxis hasta el final, sin suspender antes.'),
          c('Efectos que puedes notar y cuándo consultar', 'Reconocer los efectos poco frecuentes y cuándo hablar con el médico.'),
        ] },
        { titulo: 'Unidad 3. Prevenir y estar atentos', clases: [
          c('Vacunas, lavado de manos y otras medidas que previenen', 'Aplicar las medidas que previenen las infecciones respiratorias en casa y en el colegio.'),
          c('Señales de alarma de una infección respiratoria', 'Reconocer los signos que obligan a consultar por urgencias.'),
          c('Mi plan personal con el pidotimod', 'Armar tu plan de tratamiento y de prevención.'),
        ] },
      ],
    },
  },
  {
    clave: 'interferon-colirio',
    nombre: 'Interferón alfa-2b en solución oftálmica',
    carpeta: 'Interferon Alfa 2B Magistral gotas',
    ficha: 'Ficha técnica de la preparación magistral de interferón alfa-2b 5 MUI/5 mL en solución oftálmica estéril (Central de Mezclas de la Universidad de Antioquia).',
    visitadores: {
      title: 'Curso de interferón alfa-2b en colirio para visitadores médicos',
      short: 'Formación científica sobre el interferón alfa-2b en colirio, una preparación magistral: la neoplasia escamosa de la superficie ocular, su diagnóstico y sus tratamientos, la farmacología del interferón, la elaboración y conservación de un magistral oftálmico, la evidencia, la seguridad y lo que permite la norma colombiana.',
      level: 'avanzado',
      tags: ['Interferón alfa-2b', 'Neoplasia escamosa de la superficie ocular', 'Oftalmología', 'Preparaciones magistrales', 'Visita médica'],
      objective: 'Que el visitador médico explique el interferón alfa-2b en colirio con evidencia actual: la enfermedad en que se usa según la literatura, cómo actúa, cómo se elabora y conserva una preparación magistral, qué muestran los estudios y qué reglas aplican a su comunicación.',
      outcomes: [
        'Describir la neoplasia escamosa de la superficie ocular, su diagnóstico y sus tratamientos.',
        'Explicar la farmacología del interferón alfa-2b tópico.',
        'Explicar la elaboración, la estabilidad y la conservación de un magistral oftálmico.',
        'Interpretar la evidencia frente a la mitomicina C y el 5-fluorouracilo.',
        'Explicar lo que la norma colombiana permite y prohíbe con las preparaciones magistrales.',
      ],
      audience: visitadores('el interferón alfa-2b en colirio', 'oftalmólogos, especialistas en córnea y superficie ocular y químicos farmacéuticos de centrales de mezclas'),
      unidades: [
        { titulo: 'Unidad 1. La neoplasia escamosa de la superficie ocular', clases: [
          c('Introducción al curso: la neoplasia escamosa de la superficie ocular', 'Explicar qué es la neoplasia escamosa de la superficie ocular y por qué se trata con medicamentos tópicos.'),
          c('Diagnóstico: clínica, citología y tomografía de coherencia óptica', 'Describir cómo confirma el oftalmólogo el diagnóstico y cómo sigue la respuesta.'),
          c('Opciones de tratamiento: cirugía y quimioterapia tópica', 'Comparar la cirugía con la quimioterapia e inmunoterapia tópicas.'),
        ] },
        { titulo: 'Unidad 2. El interferón alfa-2b en colirio', clases: [
          c('Farmacología del interferón alfa-2b', 'Explicar los efectos antiproliferativos, antivirales e inmunomoduladores del interferón alfa-2b.'),
          c('La preparación magistral oftálmica: elaboración, estabilidad y conservación', 'Explicar cómo se elabora un colirio magistral estéril y por qué tiene una fecha límite de uso corta.'),
          c('Esquemas de uso descritos en la literatura', 'Describir los esquemas de instilación y duración publicados.'),
        ] },
        { titulo: 'Unidad 3. Evidencia y seguridad', clases: [
          c('La evidencia clínica del interferón tópico', 'Interpretar los estudios de resolución y recurrencia con interferón tópico.'),
          c('Interferón frente a mitomicina C y 5-fluorouracilo', 'Comparar eficacia, tolerancia y costo de las tres opciones tópicas.'),
          c('Seguridad, tolerancia y farmacovigilancia', 'Reconocer las reacciones adversas oculares y cómo se reporta un evento adverso.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable con el profesional de la salud', clases: [
          c('Preparaciones magistrales: qué permite y qué prohíbe la norma colombiana', 'Explicar las reglas de prescripción, elaboración y comunicación de las preparaciones magistrales.'),
          c('Preguntas frecuentes del oftalmólogo', 'Responder las preguntas frecuentes de un oftalmólogo con evidencia y sin promesas.'),
          c('Proyecto final: plan de visita científica para el interferón en colirio', 'Preparar una visita de información científica sostenida en evidencia y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de interferón alfa-2b en colirio para pacientes',
      short: 'Para quienes usan gotas de interferón alfa-2b preparadas por una central de mezclas: qué es la lesión en la superficie del ojo, cómo actúan las gotas, cómo aplicarlas, cómo guardarlas en la nevera y hasta cuándo usarlas, qué molestias son esperables y cómo seguir los controles.',
      tags: ['Interferón alfa-2b', 'Gotas para los ojos', 'Superficie ocular', 'Educación para pacientes'],
      objective: 'Que la persona use sus gotas de interferón con seguridad: las aplique con buena técnica, las guarde en la nevera, respete la fecha límite de uso, reconozca las molestias esperables y las señales de alarma y asista a sus controles.',
      outcomes: [
        'Explicar con palabras sencillas para qué son las gotas de interferón.',
        'Aplicar las gotas con la técnica correcta.',
        'Guardar el frasco en la nevera y respetar la fecha límite de uso.',
        'Reconocer las molestias esperables y las señales de alarma.',
      ],
      audience: pacientes('Personas a quienes su oftalmólogo les formuló gotas de interferón alfa-2b preparadas en una central de mezclas'),
      unidades: [
        { titulo: 'Unidad 1. Entender tu tratamiento', clases: [
          c('Introducción al curso: para qué son tus gotas de interferón', 'Entender qué lesión trata tu oftalmólogo y qué busca con las gotas.'),
          c('Cómo se confirma el diagnóstico y cómo se sigue', 'Saber qué exámenes te hacen y cómo se mide la respuesta.'),
          c('Cómo actúa el interferón', 'Entender cómo las gotas de interferón actúan sobre la lesión.'),
        ] },
        { titulo: 'Unidad 2. Usar bien las gotas', clases: [
          c('Aplicar las gotas paso a paso', 'Aplicar las gotas con las manos limpias, sin tocar el ojo con el gotero.'),
          c('Nevera y fecha límite de uso', 'Guardar el frasco entre 2 y 8 °C y no usarlo después de su fecha límite de uso.'),
          c('Molestias frecuentes y señales de alarma', 'Reconocer las molestias esperables y los signos que obligan a consultar.'),
        ] },
        { titulo: 'Unidad 3. Vivir con el tratamiento', clases: [
          c('Proteger los ojos del sol', 'Proteger los ojos de la radiación ultravioleta durante y después del tratamiento.'),
          c('Tus controles con el oftalmólogo', 'Preparar los controles y saber qué contarle al oftalmólogo.'),
          c('Mi plan personal con las gotas de interferón', 'Armar tu plan de aplicación, conservación y controles.'),
        ] },
      ],
    },
  },
  {
    clave: 'cosmeticos',
    nombre: 'Cosméticos',
    carpeta: 'Cosmeticos y Relax Elixir',
    ficha: 'Ficha técnica del aceite relajante cosmético (NSO NSOC04479-21CO, Decisión 516 de la CAN): mentol, alcanfor, salicilato de metilo, aceites vegetales y aceite de semilla de Cannabis sativa al 3 %.',
    visitadores: {
      title: 'Curso de cosméticos para visitadores médicos',
      short: 'Formación científica y regulatoria para presentar productos cosméticos: qué es un cosmético y qué no, la piel como barrera, los ingredientes y la nomenclatura INCI, la notificación sanitaria obligatoria andina, la seguridad de ingredientes como el mentol, el alcanfor y el salicilato de metilo, la cosmetovigilancia y la frontera entre un claim cosmético y uno terapéutico.',
      level: 'basico',
      tags: ['Cosméticos', 'Notificación sanitaria obligatoria', 'Decisión 516', 'Cosmetovigilancia', 'Visita médica'],
      objective: 'Que el visitador médico presente un cosmético con rigor: lo distinga de un medicamento, explique sus ingredientes y su seguridad, conozca la notificación sanitaria obligatoria andina y nunca le atribuya beneficios terapéuticos.',
      outcomes: [
        'Distinguir un cosmético de un medicamento según la norma andina.',
        'Leer una fórmula en nomenclatura INCI y explicar la función de cada ingrediente.',
        'Explicar la notificación sanitaria obligatoria y el etiquetado cosmético.',
        'Reconocer los riesgos de ingredientes como el mentol, el alcanfor y el salicilato de metilo.',
        'Redactar mensajes cosméticos sin claims terapéuticos.',
      ],
      audience: visitadores('productos cosméticos', 'dermatólogos, médicos generales, químicos farmacéuticos y equipos de droguerías'),
      unidades: [
        { titulo: 'Unidad 1. Qué es un cosmético', clases: [
          c('Introducción al curso: qué es un cosmético y qué no', 'Distinguir un cosmético de un medicamento y de un producto fitoterapéutico según la norma.'),
          c('La piel como barrera: absorción y sensibilidad', 'Explicar cómo la barrera de la piel limita la absorción y qué la vuelve sensible.'),
          c('Ingredientes y nomenclatura INCI', 'Leer una fórmula en nomenclatura INCI y explicar la función de cada ingrediente.'),
        ] },
        { titulo: 'Unidad 2. Las reglas de los cosméticos', clases: [
          c('La notificación sanitaria obligatoria en la Comunidad Andina', 'Explicar qué es la notificación sanitaria obligatoria, quién la tiene y cuánto dura.'),
          c('Buenas prácticas de manufactura y calidad cosmética', 'Explicar qué garantizan las buenas prácticas de manufactura cosmética y los controles microbiológicos.'),
          c('Etiquetado y declaraciones permitidas', 'Revisar una etiqueta cosmética y reconocer lo que debe y lo que no puede decir.'),
        ] },
        { titulo: 'Unidad 3. Seguridad cosmética', clases: [
          c('Irritación, alergia y fotosensibilidad', 'Reconocer las reacciones adversas cutáneas más frecuentes y cómo se previenen.'),
          c('Mentol, alcanfor y salicilato de metilo: lo que hay que saber', 'Explicar el efecto y los riesgos de estos ingredientes, en especial en niños.'),
          c('Cosmetovigilancia: reportar un efecto indeseado', 'Explicar cómo se reporta un efecto indeseado por un cosmético en Colombia.'),
        ] },
        { titulo: 'Unidad 4. Comunicación responsable', clases: [
          c('Cosmético o medicamento: la frontera de los claims', 'Diferenciar un claim cosmético de uno terapéutico y reescribir los que cruzan la frontera.'),
          c('Preguntas frecuentes del médico, del químico farmacéutico y del consumidor', 'Responder las preguntas frecuentes sin atribuir al cosmético efectos que no tiene.'),
          c('Proyecto final: plan de visita para un cosmético', 'Preparar una visita completa con mensajes cosméticos y su revisión regulatoria.'),
        ] },
      ],
    },
    pacientes: {
      title: 'Curso de uso seguro de cosméticos para pacientes',
      short: 'Para quienes usan cosméticos en casa, como los aceites relajantes con mentol y alcanfor: qué puede y qué no puede hacer un cosmético, cómo leer la etiqueta, cómo hacer una prueba en la piel, cómo usarlos con seguridad cerca de los niños, cuándo un síntoma necesita un médico y cómo reportar una reacción.',
      tags: ['Cosméticos', 'Cuidado de la piel', 'Seguridad en casa', 'Educación para pacientes'],
      objective: 'Que la persona use los cosméticos con seguridad: lea su etiqueta, haga una prueba en la piel, los mantenga lejos de los niños y de la piel lesionada, sepa cuándo consultar y cómo reportar una reacción.',
      outcomes: [
        'Explicar con palabras sencillas qué puede y qué no puede hacer un cosmético.',
        'Leer la etiqueta y la lista de ingredientes.',
        'Usar aceites con mentol y alcanfor con seguridad, lejos de los niños.',
        'Reconocer cuándo un síntoma necesita un médico.',
        'Reportar una reacción a un cosmético.',
      ],
      audience: pacientes('Personas que usan cosméticos en casa, en especial aceites y productos con mentol, alcanfor o salicilato de metilo'),
      unidades: [
        { titulo: 'Unidad 1. Conocer lo que usas', clases: [
          c('Introducción al curso: qué puede y qué no puede hacer un cosmético', 'Entender la diferencia entre un cosmético y un medicamento.'),
          c('Leer la etiqueta y la lista de ingredientes', 'Encontrar en la etiqueta los ingredientes, las advertencias y el número de notificación sanitaria.'),
          c('La prueba en la piel y las alergias', 'Hacer una prueba en una zona pequeña de la piel antes de usar un producto nuevo.'),
        ] },
        { titulo: 'Unidad 2. Usarlos con seguridad', clases: [
          c('Aceites con mentol y alcanfor: uso seguro', 'Usar estos aceites solo sobre la piel sana y en la cantidad indicada.'),
          c('Niños, embarazo y piel lesionada', 'Mantener estos productos lejos de los niños y saber cuándo no usarlos.'),
          c('Guardar y desechar los cosméticos', 'Guardar los cosméticos en buenas condiciones y reconocer cuándo ya no sirven.'),
        ] },
        { titulo: 'Unidad 3. Cuándo consultar', clases: [
          c('Cuándo un síntoma necesita un médico y no un cosmético', 'Reconocer los dolores y síntomas que hay que consultar en lugar de tratarlos con un cosmético.'),
          c('Cómo reportar una reacción a un cosmético', 'Reportar una reacción al fabricante y a la autoridad sanitaria.'),
          c('Mi rutina segura de cuidado', 'Armar una rutina de cuidado segura para ti y tu familia.'),
        ] },
      ],
    },
  },
];
