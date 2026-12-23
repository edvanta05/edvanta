/**
 * Unidad 3, clase 1. Preparar la visita: objetivo, perfil y mensaje clave.
 *
 * Fuentes leídas en esta tarea: Rome y otros, 2025, revisión sistemática de
 * 118 estudios de visita académica; Domlyn y otros, 2025, componentes de la
 * visita académica y modelo de proceso; Bruyndonckx y otros, 2018, ensayo
 * belga con mensajes clave ligados a resultados, con su figura 2; Langaas y
 * otros, 2024, ensayo noruego de visita individual frente a grupal, con su
 * figura 2; Anthierens y otros, 2017, evaluación de proceso del ensayo belga.
 *
 * Villegas y la médica de familia son personajes ficticios.
 */
import { BRUYNDONCKX, DOMLYN, LANGAAS, ROME, ANTHIERENS } from './fuentes.mjs';

export default {
  titulo: 'Preparar la visita: objetivo, perfil y mensaje clave',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 3 del Curso de Visita Médica y Comunicación Basada en Evidencia. Una buena visita se decide antes de tocar la puerta del consultorio. En esta clase vas a aprender a llegar con un objetivo que se pueda medir, con el perfil de quien vas a visitar y con un mensaje clave respaldado.',
  },
  objetivo: 'Al terminar vas a poder preparar una visita con un objetivo medible, el perfil del profesional y un mensaje clave respaldado.',
  gancho: {
    titulo: 'Doce minutos en Popayán',
    texto: 'Villegas es visitadora médica en Popayán. Mañana tiene doce minutos con una médica de familia que atiende muchos pacientes con diabetes tipo 2. Su gerente le pregunta cuál es el objetivo de la visita. Ella responde: «que me reciba y que formule». El gerente le pide que lo piense otra vez.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/mensajes-clave-y-resultados-de-una-visita-academica.webp', ancho: 473, alto: 347,
      credito: { fuente: 'Bruyndonckx R, Verhoeven V, Anthierens S, et al. Implement Sci. 2018;13:6, figura 2', url: 'https://doi.org/10.1186/s13012-017-0703-8', licencia: 'CC BY 4.0' },
      alt: 'Cuatro recuadros en inglés con los mensajes clave de una visita académica sobre analgésicos en artrosis, cada uno con los resultados de prescripción que se usaron para medirlo.',
      pie: 'Cada mensaje clave, key message o KM, lleva debajo su resultado medible: primary outcome o PO y secondary outcome o SO. Por ejemplo, el mensaje 2 pide paracetamol a dosis baja y se mide con la dosis diaria por paciente al mes [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/metformina-tras-visita-individual-o-en-grupo.webp', ancho: 749, alto: 547,
      credito: { fuente: 'Langaas HC, Salvesen Ø, Dyrkorn R, et al. J Gen Intern Med. 2024;39(16):3243–52, figura 2', url: 'https://doi.org/10.1007/s11606-024-09014-z', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de líneas en inglés con el cambio porcentual en la dispensación de metformina durante el año siguiente a la visita, en tres grupos de médicos generales.',
      pie: 'El eje horizontal cuenta los días desde la visita, days since intervention. La línea verde es la visita individual, one-on-one; la roja, la visita en grupo, group visit; la azul, el grupo control. Al año, la metformina subió 5,9 % y 4,9 % con las visitas, y no cambió en el control [3].',
    },
  ],
  activacion: [
    { pregunta: 'Antes de una visita, ¿qué escribes primero: lo que vas a decir o lo que quieres que cambie después?', respuesta: 'Los programas de visita académica empiezan por el cambio que buscan y lo ligan a un resultado de prescripción que se pueda medir; el mensaje se escribe después, al servicio de ese cambio.' },
  ],
  objetivos: [
    'Formular el objetivo de una visita como un cambio medible en la práctica.',
    'Construir el perfil del profesional a partir de su práctica, sus conocimientos y sus creencias.',
    'Redactar mensajes clave cortos, ordenados y respaldados por evidencia.',
    'Elegir entre una visita individual y una en grupo según lo que muestran los ensayos.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Objetivo medible', definicion: 'Cambio concreto en la práctica que se puede comprobar con datos de prescripción, como la proporción de pacientes con el medicamento recomendado [1].' },
    { icono: 'UserCheck', termino: 'Evaluación de necesidades', definicion: 'Fase de la visita en la que se averigua qué sabe, qué cree y qué hace el profesional antes de dar los mensajes [2].' },
    { icono: 'Lightbulb', termino: 'Mensaje clave', definicion: 'Recomendación breve y respaldada por evidencia que resume lo que se espera que cambie en la práctica [1].' },
    { icono: 'Users', termino: 'Visita en grupo', definicion: 'Encuentro con varios profesionales a la vez que transmite el mismo contenido que una visita individual [3].' },
  ],
  mapa: {
    centro: 'Preparar la visita',
    ramas: [
      { titulo: 'Objetivo', icono: 'Target', nodos: ['Cambio en la práctica', 'Resultado medible', 'Plazo'] },
      { titulo: 'Perfil', icono: 'UserCheck', nodos: ['Práctica actual', 'Conocimientos', 'Creencias'] },
      { titulo: 'Mensaje clave', icono: 'Lightbulb', nodos: ['Pocos', 'Ordenados', 'Respaldados'] },
      { titulo: 'Formato', icono: 'Users', nodos: ['Individual', 'En grupo', 'Material de apoyo'] },
    ],
  },
  secciones: [
    {
      titulo: 'La visita empieza antes de llegar',
      parrafos: [
        'Los programas de visita académica describen cuatro etapas. Primero se revisa la literatura y se evalúa la evidencia. Luego se condensa en un formato breve y fácil de consultar [3]. Después se eligen y entrenan quienes visitan. Solo al final se visita a los prescriptores [3].',
        'Tres de esas cuatro etapas ocurren antes de entrar al consultorio. La conversación es la parte visible de un trabajo que empezó mucho antes.',
        'Un análisis de estos programas identificó 18 componentes comunes [2]. Entre ellos están fijar la meta de mejorar el apego a la práctica basada en evidencia y desarrollar mensajes clave a partir de la evidencia del tema [2]. En un programa del sistema de salud para veteranos de Estados Unidos se mantuvieron los 18 componentes. Seis se ajustaron y siete se agregaron [2]. Los cambios buscaban que la visita fuera más apropiada, aceptable y adoptada [2].',
        'Ese mismo análisis describe la visita en seis fases: introducción, evaluación de necesidades, mensajes clave, manejo de objeciones, resumen y cierre [2]. También pide registrar qué profesionales se visitaron, cuánto duró cada visita y qué barreras mencionaron [2]. Otros componentes son usar un lenguaje motivador para superar barreras y dejar materiales como folletos, resúmenes de una página o tarjetas de bolsillo [2].',
      ],
    },
    {
      titulo: 'El objetivo: un cambio que se pueda medir',
      parrafos: [
        '«Que me reciba» no es un objetivo. Es una condición para empezar. Un objetivo describe qué debería cambiar en la práctica del profesional y cómo se sabría que cambió.',
        'Un ensayo en Bélgica muestra cómo se hace. Un centro independiente de información de medicamentos visitó médicos generales para mejorar la prescripción de analgésicos en artrosis [1]. La visita gratuita duraba de 15 a 20 minutos y llevaba cuatro mensajes clave [1]. Según los autores, estudios previos ya mostraban que este tipo de visita mejoraba la prescripción entre 3 y 6,5 %, más que otras estrategias [1].',
        'La figura de portada muestra la idea central. Cada mensaje se ligó a un resultado medible con datos de reembolso [1]. Por ejemplo, el mensaje sobre los antiinflamatorios preferidos se midió como la proporción de pacientes que recibió uno recomendado [1].',
        'El ensayo incluyó 3529 consultorios con 4530 médicos generales, asignados al azar [1]. La visita aumentó en 19 % las probabilidades de que el antiinflamatorio prescrito fuera uno de los recomendados [1]. En los demás resultados no se vio un efecto claro [1]. Los médicos no sabían que estaban en un estudio, para obtener evidencia del mundo real [1]. Medir permite saber qué mensaje funcionó y cuál no.',
      ],
    },
    {
      titulo: 'El perfil: a quién le hablas',
      parrafos: [
        'La visita académica parte de una idea sencilla. Es más probable cambiar la conducta si la presentación se basa en los conocimientos, las creencias y la práctica de ese profesional en particular [4].',
        'Por eso la segunda fase de la visita es evaluar las necesidades [2]. En una conversación interactiva, quien visita conoce lo que el profesional necesita, lo que entiende y cómo piensa. Con eso puede ajustar su presentación [4].',
        'El perfil se prepara antes y se confirma en la visita. Algunos programas ajustan la presentación según entrevistas previas o lo que ya saben del lugar de trabajo [2].',
        'Quien visita también cuenta. En el ensayo belga, los autores encontraron que las características de los visitadores podían influir en el efecto de la visita [1]. En la evaluación de ese mismo programa, los visitadores se veían como expertos en contenido y no ponían el énfasis en el cambio de conducta [5]. Los autores concluyen que les faltaba saber comunicar de una forma que promoviera ese cambio [5].',
      ],
    },
    {
      titulo: 'El mensaje clave: pocos, ordenados y respaldados',
      parrafos: [
        'Los cuatro mensajes del ensayo belga seguían un orden lógico [1]. Primero, preferir un abordaje sin medicamentos. Segundo, si hace falta un medicamento, paracetamol como primera opción y sin pasar de 2,5 gramos al día [1].',
        'Tercero, si eso no basta, un antiinflamatorio, de preferencia naproxeno o ibuprofeno. Cuarto, si se usa un antiinflamatorio en pacientes con riesgo, agregar un protector gástrico [1]. Entre esos pacientes estaban los de 65 años o más y los que tenían antecedente de úlcera [1].',
        'Los mensajes no se improvisaron. Expertos externos evaluaron el contenido y un comité científico revisó los mensajes [5]. Después se convirtieron en una presentación y un folleto que servía como resumen durante la visita y como recordatorio después [5].',
        'Los médicos generales valoraron estas visitas como una forma creíble e interesante de educación continua [5]. Según ellos, la visita aclaró ideas erróneas. Los hizo más conscientes de las desventajas de algunos antiinflamatorios y de las dosis más bajas de paracetamol para uso crónico [5]. Pero también dijeron que llevar el conocimiento a la práctica no era tan directo [5].',
      ],
    },
    {
      titulo: 'Individual o en grupo',
      parrafos: [
        'Un ensayo en Noruega comparó dos formatos con el mismo contenido sobre diabetes tipo 2 [3]. La campaña buscaba mantener la metformina como primer medicamento, según la guía nacional [3].',
        'Se invitó a 210 médicos generales a una visita individual de 20 minutos y a 293 a una reunión en grupo de 30 a 45 minutos [3]. Otros 167 quedaron como control [3].',
        'Al año, el uso de metformina subió 5,9 % tras la visita individual y 4,9 % tras la reunión en grupo; en el control no cambió [3]. La diferencia entre los dos formatos no fue significativa [3]. Solo en las insulinas hubo una diferencia clara: subieron 3,2 % tras la visita individual y 19,1 % tras la reunión en grupo [3]. Las visitas las hicieron farmacéuticos y médicos entrenados, y los médicos no recibieron incentivos económicos por participar [3].',
        'Para la visita individual se preparó un folleto de cuatro páginas; para el grupo, una presentación estándar [3]. La reunión en grupo tomaba casi el doble de tiempo por médico, pero menos tiempo total a quien visitaba [3]. Aun así, seis de los ocho visitadores preferían la visita individual [3].',
      ],
    },
    {
      titulo: 'Cuánto cambia una visita bien preparada',
      parrafos: [
        'Una revisión sistemática reunió 118 estudios de visita académica [4]. La define como educación sobre medicamentos basada en evidencia, que se entrega de forma interactiva a prescriptores, uno a uno o en grupos pequeños [4]. Entre los 36 con menor riesgo de sesgo, 25 mejoraron al menos un resultado de prescripción [4]. De ellos, 18 mejoraron todos sus resultados [4]. La mediana del cambio absoluto fue de 4 % en la dirección buscada [4]. Los temas más estudiados fueron el exceso de antibióticos, en el 27 % de los estudios, y la prescripción de opioides, en el 20 % [4].',
        'Más de la mitad de los estudios combinaron la visita con otras intervenciones, como retroalimentación o recordatorios en la historia clínica [4]. Los que combinaban eran más propensos a mostrar mejoras significativas [4].',
        'La revisión advierte una diferencia importante. La industria usa la visita desde hace mucho, pero su interés financiero se alinea con aumentar el uso de medicamentos nuevos y costosos [4]. Por eso el método se puede aprender, pero el objetivo debe ser una prescripción apropiada para el paciente correcto.',
        'Villegas reescribe su plan. Su objetivo ya no es «que formule», sino que la médica use el medicamento en los pacientes para los que la evidencia lo respalda.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Las seis fases de la visita y qué preparar para cada una',
      alt: 'Tabla con las seis fases de una visita académica y lo que conviene preparar antes para cada una.',
      columnas: ['Fase', 'Qué preparar antes'],
      filas: [
        ['Introducción', 'El motivo de la visita en una frase'],
        ['Evaluación de necesidades', 'Preguntas sobre la práctica, los conocimientos y las creencias'],
        ['Mensajes clave', 'Pocos mensajes, en orden, con su fuente'],
        ['Manejo de objeciones', 'Las dudas más probables y la evidencia para responderlas'],
        ['Resumen', 'Los mensajes en pocas palabras'],
        ['Cierre', 'Un compromiso concreto y cómo medirlo'],
      ],
      fuente: 'Fases según Domlyn y otros, 2025 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Cambio en el uso de metformina un año después',
      alt: 'Barras con el cambio en la dispensación de metformina: 5,9 % tras la visita individual, 4,9 % tras la visita en grupo y 0 % en el grupo control.',
      eje: 'Cambio en el uso de metformina, en %',
      barras: [
        { etiqueta: 'Visita individual', valor: 5.9, rotulo: '5,9 %', tono: 'normal' },
        { etiqueta: 'Visita en grupo', valor: 4.9, rotulo: '4,9 %', tono: 'normal' },
        { etiqueta: 'Control', valor: 0, rotulo: '0 %', tono: 'alerta' },
      ],
      nota: 'Médicos generales de Noruega visitados entre septiembre y noviembre de 2018.',
      fuente: 'Langaas y otros, 2024 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 2, titulo: '¿Tu objetivo está listo?',
      alt: 'Flujo de dos preguntas para comprobar si el objetivo de una visita describe un cambio en la práctica y se puede medir.',
      preguntas: [
        {
          pregunta: '¿Describe un cambio en lo que hace el profesional con sus pacientes?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Reescríbelo: «que me reciba» es una condición, no un objetivo.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Puedes decir con qué dato sabrías que el cambio ocurrió?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Listo: liga cada mensaje clave a ese dato [1].', tono: 'bien' },
            { cuando: 'No', hacer: 'Define el dato antes de escribir los mensajes.', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'info',
      titulo: 'Primero el cambio, después el mensaje',
      texto: 'Decide qué debería cambiar en la práctica y cómo lo medirías. Luego escribe pocos mensajes, en orden y con su fuente. El perfil del profesional te dice por cuál empezar.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estos es un objetivo medible para una visita?',
      opciones: [
        { texto: 'Lograr que la médica reciba al visitador cada mes sin falta.', correcta: false, retro: 'Es una condición para la visita, no un cambio en la práctica.' },
        { texto: 'Aumentar los pacientes que inician con el medicamento de primera línea.', correcta: true, retro: 'Correcto: es un cambio en la práctica que se puede medir con datos de prescripción.' },
        { texto: 'Dejar una buena impresión del laboratorio en el consultorio.', correcta: false, retro: 'No dice qué cambia ni cómo se mediría.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Según la visita académica, ¿en qué se basa una presentación que busca cambiar la conducta?',
      opciones: [
        { texto: 'En los conocimientos, creencias y práctica de ese profesional.', correcta: true, retro: 'Exacto [4].' },
        { texto: 'En la misma presentación estándar para todos los profesionales.', correcta: false, retro: 'La visita académica busca ajustar la presentación a cada profesional.' },
        { texto: 'En los atributos de la marca que el laboratorio quiere destacar.', correcta: false, retro: 'El punto de partida es el profesional, no la marca.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'En el ensayo noruego, ¿qué pasó con la metformina tras la visita individual y la reunión en grupo?',
      opciones: [
        { texto: 'Solo aumentó con la visita individual de veinte minutos.', correcta: false, retro: 'Aumentó con los dos formatos.' },
        { texto: 'Aumentó con ambas, sin diferencia significativa entre ellas.', correcta: true, retro: 'Correcto: 5,9 % y 4,9 % frente a 0 % en el control [3].' },
        { texto: 'No cambió con ninguno de los dos formatos de la visita.', correcta: false, retro: 'Ambos formatos aumentaron su uso frente al control.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Prepara un mensaje clave', texto: 'Abre la ficha de la metformina y escribe un mensaje clave de una línea sobre su lugar en la diabetes tipo 2, con la fuente que lo respalda.', boton: 'Ver la metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa la farmacología', texto: 'Un mensaje clave bien respaldado exige dominar la farmacología del producto. El examen de farmacología general te ayuda a repasarla.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Villegas prepara su visita',
    enunciado: 'Villegas tiene doce minutos con una médica de familia que atiende muchos pacientes con diabetes tipo 2.',
    pasos: [
      { titulo: 'Objetivo', accion: 'Escribe: que la médica inicie la metformina como primer medicamento en los pacientes nuevos sin contraindicación.', porque: 'Es un cambio en la práctica que se puede medir, como en los ensayos de visita académica [3].' },
      { titulo: 'Perfil', accion: 'Prepara dos preguntas sobre qué usa hoy la médica y qué la hace dudar.', porque: 'La presentación funciona mejor si parte de la práctica y las creencias del profesional [4].' },
      { titulo: 'Mensajes', accion: 'Deja dos mensajes en orden, cada uno con su fuente.', porque: 'Los mensajes ligados a resultados medibles permiten saber cuál funcionó [1].' },
      { titulo: 'Cierre', accion: 'Planea un compromiso concreto y anota las barreras que la médica mencione.', porque: 'Registrar las barreras es parte de los componentes de la visita académica [2].' },
    ],
    conclusion: 'Villegas llega con un objetivo medible, dos preguntas para conocer a la médica y dos mensajes respaldados.',
  },
  practica: {
    titulo: 'Tu próxima visita',
    objetivo: [1, 2, 3],
    enunciado: 'Vas a visitar a un internista que trata adultos mayores con artrosis y usa con frecuencia antiinflamatorios.',
    preguntas: [
      '¿Cuál sería un objetivo medible?',
      '¿Qué preguntarías para conocer su perfil?',
      '¿Qué mensaje clave llevarías primero?',
    ],
    pistas: [
      'Piensa en un dato de prescripción.',
      'Busca su práctica, sus conocimientos y sus creencias.',
      'Recuerda el orden de los mensajes del ensayo belga.',
    ],
    solucion: [
      'Por ejemplo, aumentar los pacientes con antiinflamatorio que además reciben protector gástrico cuando tienen riesgo [1].',
      'Qué usa hoy, qué sabe sobre el riesgo gástrico y qué le preocupa de cambiar [4].',
      'Preferir primero un abordaje sin medicamentos y, si hace falta, paracetamol a dosis baja [1].',
    ],
  },
  caso: {
    titulo: 'Siete mensajes en doce minutos',
    objetivo: [3],
    contexto: 'Un compañero de Villegas preparó siete mensajes para una visita de doce minutos, sin fuente para ninguno.',
    pregunta: '¿Qué le recomienda Villegas?',
    opciones: [
      { texto: 'Hablar más rápido para alcanzar a decir los siete mensajes.', correcta: false, retro: 'Más mensajes no significa más cambio en la práctica.' },
      { texto: 'Dejar pocos mensajes en orden, cada uno con su fuente y su dato.', correcta: true, retro: 'Correcto: así se trabajaron los mensajes del ensayo belga [1,5].' },
      { texto: 'Entregar un folleto con los siete mensajes y no hablar de ellos.', correcta: false, retro: 'El folleto apoya la conversación, no la reemplaza.' },
    ],
  },
  errores: [
    { error: 'Confundir el objetivo con lograr la cita.', correccion: 'El objetivo es un cambio medible en la práctica [1].' },
    { error: 'Dar la misma presentación a todos los profesionales.', correccion: 'La presentación se ajusta a la práctica y las creencias de cada uno [4].' },
    { error: 'Llevar muchos mensajes sin fuente.', correccion: 'Pocos mensajes, ordenados y revisados por expertos [5].' },
    { error: 'Esperar grandes cambios de una sola visita.', correccion: 'La mediana del cambio fue de 4 % en la revisión sistemática [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Con qué se midió el efecto de cada mensaje clave en el ensayo belga?', respuesta: 'Con resultados de prescripción obtenidos de datos de reembolso.' },
    { objetivo: 2, pregunta: '¿Cuál es la segunda fase de la visita en el modelo de seis fases?', respuesta: 'La evaluación de necesidades del profesional.' },
    { objetivo: 3, pregunta: '¿Cuál era el primer mensaje clave de la visita sobre analgésicos en artrosis?', respuesta: 'Preferir un abordaje sin medicamentos.' },
    { objetivo: 4, pregunta: '¿Cuánto aumentó la metformina tras la visita individual en el ensayo noruego?', respuesta: 'Un 5,9 % al año, frente a 0 % en el control.' },
  ],
  resumen: [
    'La visita académica se prepara en etapas: evidencia, formato breve, entrenamiento y, al final, la visita [3].',
    'Cada mensaje clave se liga a un resultado que se puede medir [1].',
    'La presentación se ajusta a lo que el profesional sabe, cree y hace [4].',
    'Las visitas individuales y en grupo cambiaron la prescripción de forma similar [3].',
  ],
  referencias: [BRUYNDONCKX, DOMLYN, LANGAAS, ROME, ANTHIERENS],
  keywords: ['preparar la visita médica', 'visita académica', 'mensaje clave', 'objetivo medible', 'perfil del médico', 'visitador médico'],
};
