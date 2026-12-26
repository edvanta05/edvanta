/**
 * Unidad 3, clase 8. La evidencia en el manejo del peso.
 *
 * Leída completa: la ficha técnica europea de la liraglutida para manejo del
 * peso, en CIMA, con las tablas 5 a 9 de la sección 5.1. De ella salen las
 * cifras de los cuatro ensayos. No se abrieron los artículos originales del
 * programa SCALE.
 *
 * Leídos en PMC: Budini y otros, 2026, con su figura 2, y Quarenghi y otros,
 * 2025. Del ensayo STRIVE (Papamargaritis y otros, 2024): el resumen, la
 * financiación y el papel del financiador. De Popoviciu y otros, 2023, la
 * figura 2.
 *
 * Las restas y el ejemplo en kilos son cálculos de Edvanta. Liraglutida para
 * manejo del peso no se compara aquí con otros agonistas: no hay en la clase
 * un ensayo directo leído que lo permita.
 *
 * Paola, don Hernán y los médicos de esta clase son ficticios.
 */
import { POPOVICIU, FICHA_PESO, STRIVE, BUDINI, QUARENGHI } from './fuentes.mjs';

export default {
  titulo: 'La evidencia en el manejo del peso',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la octava clase del Curso de liraglutida para visitadores médicos. Hoy vas a leer los ensayos de la liraglutida en el manejo del peso. Vas a ver cuánto peso se pierde en promedio, quién responde y qué ocurre al suspender. Son las preguntas que un médico necesita resolver antes de empezar.',
  },
  objetivo: 'Al terminar vas a poder interpretar los resultados de pérdida de peso con liraglutida y explicar el criterio para continuar o suspender el tratamiento.',
  gancho: {
    titulo: 'La semana dieciséis',
    texto: 'Paola visita a un endocrinólogo en Bucaramanga. El médico le habla de don Hernán, que lleva cuatro meses con liraglutida para manejo del peso. Bajó tres kilos de cien. Se siente bien y quiere seguir. El médico pregunta si vale la pena continuar. Paola piensa en decir que hay que tener paciencia. La ficha técnica dice otra cosa.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/complicaciones-de-la-obesidad.webp', ancho: 739, alto: 767,
      credito: { fuente: 'Popoviciu MS, Păduraru L, Yahya G, et al. Int J Mol Sci. 2023;24(13):10449, figura 2', url: 'https://doi.org/10.3390/ijms241310449', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Silueta de una persona rodeada por doce íconos en inglés con complicaciones de la obesidad: infarto, accidente cerebrovascular, depresión, apnea del sueño, reflujo, lesiones en pliegues de la piel, falla renal, infertilidad, dolor articular, debilidad muscular y ósea, diabetes tipo 2, problemas de la vesícula, cáncer y enfermedad del hígado.',
      pie: 'Complicaciones asociadas a la obesidad. Por ellas el tratamiento se evalúa por salud y no por apariencia [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/recuperacion-de-peso-tras-suspender-glp1.webp', ancho: 777, alto: 586,
      credito: { fuente: 'Budini B, Luo S, Tam M, et al. eClinicalMedicine. 2026;93:103796, figura 2', url: 'https://doi.org/10.1016/j.eclinm.2026.103796', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico en inglés con el porcentaje del peso perdido que se recupera en las semanas posteriores a suspender. Seis curvas de ensayos suben rápido al inicio y luego se frenan. La curva negra conjunta llega cerca del 60 % a la semana 52.',
      pie: 'Peso recuperado tras suspender el tratamiento, como porcentaje del peso que se había perdido. La línea negra resume los ensayos. La curva verde punteada, SCALE Obesity, es la de la liraglutida [3].',
    },
  ],
  activacion: [
    { pregunta: 'Un grupo bajó en promedio 8 % de su peso. ¿Todos bajaron 8 %?', respuesta: 'No. El promedio mezcla a quienes bajaron mucho con quienes casi no cambiaron. Por eso también se mira cuántos llegaron al 5 %.' },
    { pregunta: '¿Por qué un tratamiento para el peso necesita una regla para suspender?', respuesta: 'Porque quien no responde pronto suele no responder después, y sigue expuesto a los riesgos y al costo.' },
  ],
  objetivos: [
    'Interpretar la pérdida de peso con liraglutida frente a placebo y separar el efecto del medicamento.',
    'Explicar por qué el resultado cambia en personas con diabetes tipo 2.',
    'Aplicar el criterio de la ficha para continuar o suspender a las doce semanas de la dosis de tratamiento.',
    'Describir qué ocurre con el peso cuando se suspende el tratamiento.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Pérdida media', definicion: 'El promedio del cambio de peso de todo el grupo. No dice cómo le fue a cada persona.' },
    { icono: 'Users', termino: 'Proporción de respondedores', definicion: 'El porcentaje de personas que alcanza una meta, como perder el 5 % del peso inicial.' },
    { icono: 'Flag', termino: 'Regla de suspensión', definicion: 'Suspender si tras 12 semanas con 3,0 mg al día no se perdió al menos el 5 % del peso inicial [2].' },
    { icono: 'Timer', termino: 'Recuperación de peso', definicion: 'El peso que vuelve al suspender. Se expresa como parte del peso perdido.' },
  ],
  mapa: {
    centro: 'Liraglutida y peso',
    ramas: [
      { titulo: 'Cuánto', icono: 'Scale', nodos: ['8,0 % frente a 2,6 %', 'Diferencia de 5,4 puntos', 'Con dieta y ejercicio'] },
      { titulo: 'En quién', icono: 'Users', nodos: ['Menos con diabetes tipo 2', 'Apnea del sueño', 'Tras perder peso con dieta'] },
      { titulo: 'Hasta cuándo', icono: 'Flag', nodos: ['12 semanas con 3,0 mg', 'Meta del 5 %', 'Decide el médico'] },
      { titulo: 'Al suspender', icono: 'Timer', nodos: ['60 % vuelve al año', 'Enfermedad crónica', 'Plan de seguimiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Para quién es y qué se probó',
      parrafos: [
        'La liraglutida de 3,0 mg al día acompaña a una dieta baja en calorías y al aumento de la actividad física [2]. En adultos, la ficha europea la indica con un índice de masa corporal de 30 o más. También desde 27, si hay al menos una comorbilidad relacionada con el peso [2].',
        'Entre esas comorbilidades están la prediabetes, la diabetes tipo 2, la hipertensión, la dislipidemia y la apnea obstructiva del sueño [2]. Son enfermedades. Por eso la conversación con el médico trata de salud y no de tallas.',
        'El programa de adultos tuvo cuatro ensayos de fase 3, con 5358 participantes [2]. Cada uno respondió una pregunta distinta. El primero evaluó a personas sin diabetes. El segundo, a personas con diabetes tipo 2. El tercero, a personas con apnea del sueño. Y el cuarto evaluó si se mantiene el peso ya perdido.',
        'En todos, los dos grupos recibieron consejo de alimentación y ejercicio [2]. Ese diseño explica un detalle que verás enseguida. El grupo de placebo también baja de peso.',
      ],
    },
    {
      titulo: 'Cuánto peso se pierde',
      parrafos: [
        'En el primer ensayo participaron 3731 personas sin diabetes [2]. A las 56 semanas, el grupo de liraglutida perdió en promedio el 8,0 % de su peso. El de placebo perdió el 2,6 % [2].',
        'La diferencia entre los dos es de 5,4 puntos [2]. Esa es la parte que se atribuye al medicamento. El resto corresponde a la dieta, el ejercicio y el seguimiento. Decir solo «ocho por ciento» le regala a la molécula un mérito que no es suyo.',
        'Ahora mira a las personas y no al promedio. Perdió al menos el 5 % del peso el 63,5 % del grupo de liraglutida, frente al 26,6 % del placebo. Perdió más del 10 % el 32,8 %, frente al 10,1 % [2]. Dicho de otro modo, más de un tercio no llegó al 5 %.',
        'Quienes tenían prediabetes siguieron hasta la semana 160. La pérdida media fue del 6,2 %, frente al 1,8 % del placebo [2]. El efecto se sostuvo, aunque fue menor que al año. En ese tiempo se diagnosticó diabetes tipo 2 en el 3 % y el 11 % [2].',
        'Hay un límite que conviene decir. De las 2254 personas con prediabetes, solo 1128 completaron las 160 semanas [2]. Cuando la mitad se retira antes de tiempo, la cifra final es menos segura.',
      ],
    },
    {
      titulo: 'El resultado cambia según el paciente',
      parrafos: [
        'En personas con diabetes tipo 2 se pierde menos peso. El segundo ensayo incluyó a 846 [2]. A las 56 semanas la pérdida fue del 5,9 % con liraglutida y del 2,0 % con placebo [2]. La diferencia bajó a 4,0 puntos.',
        'También hubo menos respondedores. Llegó al 5 % el 49,8 %, frente al 13,5 % del placebo [2]. Si un médico atiende sobre todo a pacientes con diabetes, esta es la cifra que le sirve. La del primer ensayo le crearía una expectativa equivocada.',
        'En el ensayo de apnea del sueño, los episodios por hora bajaron 12,2 con liraglutida y 6,1 con placebo, en 32 semanas [2]. El punto de partida era de 49 episodios. La mejoría existe, pero la apnea no desaparece.',
        'El cuarto ensayo incluyó a personas que ya habían perdido peso con dieta [2]. En las 56 semanas siguientes, el grupo de liraglutida perdió otro 6,3 % y el de placebo se quedó casi igual, con 0,2 % [2]. Mantuvo el peso perdido el 81,4 %, frente al 48,9 % [2].',
      ],
    },
    {
      titulo: 'La regla de las doce semanas',
      parrafos: [
        'La ficha pone un punto de control. Hay que suspender si, tras 12 semanas con 3,0 mg al día, la persona no ha perdido al menos el 5 % de su peso inicial [2]. Con cuatro semanas de escalada, eso cae en la semana 16.',
        '¿De dónde sale? De observar a quienes responden pronto. En el primer ensayo, el 67,5 % alcanzó el 5 % en ese plazo. En el de diabetes tipo 2, el 50,4 % [2].',
        'Quien responde pronto suele seguir bien. Se predice que esas personas pierdan en promedio un 11,2 % al año de tratamiento [2]. En cambio, de quienes no llegan a la meta, el 93,4 % no alcanzaría una pérdida del 10 % al año [2].',
        'La regla protege al paciente. Evita seguir con un medicamento que tiene efectos adversos y costo cuando es poco probable que ayude. No es un castigo ni una falla de voluntad.',
        'La decisión es del médico tratante con su paciente. Tu papel es que el médico conozca el criterio desde el primer día. En adolescentes la ficha fija otra meta, medida sobre el índice de masa corporal [2]. No uses con ellos el 5 % de los adultos.',
      ],
    },
    {
      titulo: 'Qué ocurre al suspender',
      parrafos: [
        'Un análisis reunió seis ensayos con 3236 participantes que suspendieron un agonista de GLP-1 [3]. Al año habían recuperado cerca del 60 % del peso perdido [3]. La recuperación es rápida al principio y luego se frena.',
        'El modelo calcula que se estabilizaría cerca del 75 % [3]. Las curvas fueron parecidas con liraglutida, semaglutida y tirzepatida [3]. Parece un comportamiento de la enfermedad, más que de una molécula en particular.',
        'En el ensayo de liraglutida, una parte del grupo pasó a placebo después de 56 semanas. En las 12 semanas siguientes recuperó un 2,91 % del peso. Quienes siguieron con el medicamento bajaron otro 0,69 % [4].',
        'Este dato se comunica con cuidado. No significa que el tratamiento fracasó. Significa que la obesidad se comporta como una enfermedad crónica y que suspender exige un plan. El médico debe poder hablarlo con el paciente antes de empezar. También explica por qué una promesa de resultados permanentes no tiene respaldo.',
      ],
    },
    {
      titulo: 'De los ensayos a la consulta',
      parrafos: [
        '¿Funciona una ruta con reglas de suspensión en la práctica? Un ensayo abierto lo probó en Reino Unido e Irlanda. Incluyó a 392 adultos con índice de masa corporal de 35 o más y complicaciones [5].',
        'La ruta tenía tres controles: 5 % a las 16 semanas, 10 % a las 32 y 15 % a las 52 [5]. Al año, perdió el 15 % o más el 25,4 % del grupo con la ruta, frente al 6,5 % del cuidado habitual [5].',
        'Lee también sus límites. El análisis principal incluyó a 294 personas que tenían el dato a las 52 semanas [5]. No fue ciego y lo financió el fabricante, sin participar en el análisis [5]. Hubo más eventos adversos con la ruta: 91,5 % frente a 67,4 % [5].',
        'Esas reglas más exigentes son de un estudio. La de la ficha es una sola: 5 % tras 12 semanas con la dosis de tratamiento [2]. No las mezcles en la visita.',
        'La frase completa queda así. En adultos sin diabetes, con dieta y ejercicio, la liraglutida de 3,0 mg redujo el peso un 8,0 %, frente a un 2,6 % con placebo, a las 56 semanas [2]. Y a las 12 semanas con la dosis completa se decide si continúa.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Personas que perdieron al menos el 5 % del peso',
      alt: 'Barras con el porcentaje de personas que perdió al menos 5 % del peso a las 56 semanas. Sin diabetes: 63,5 % con liraglutida y 26,6 % con placebo. Con diabetes tipo 2: 49,8 % y 13,5 %.',
      eje: 'Porcentaje de participantes a las 56 semanas',
      barras: [
        { etiqueta: 'Sin diabetes, liraglutida', valor: 63.5, rotulo: '63,5 %', tono: 'bien' },
        { etiqueta: 'Sin diabetes, placebo', valor: 26.6, rotulo: '26,6 %', tono: 'normal' },
        { etiqueta: 'Con diabetes tipo 2, liraglutida', valor: 49.8, rotulo: '49,8 %', tono: 'bien' },
        { etiqueta: 'Con diabetes tipo 2, placebo', valor: 13.5, rotulo: '13,5 %', tono: 'normal' },
      ],
      nota: 'Todos los grupos recibieron consejo de alimentación y actividad física.',
      fuente: 'Ficha técnica, tablas 5 y 7 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Cuatro ensayos, cuatro preguntas',
      alt: 'Tabla con los cuatro ensayos de adultos, la población, la duración, la pérdida media de peso con liraglutida y con placebo, y la diferencia.',
      columnas: ['Población', 'Duración', 'Pérdida con liraglutida y placebo', 'Diferencia'],
      filas: [
        ['Sin diabetes', '56 semanas', '8,0 % y 2,6 %', '5,4 puntos'],
        ['Con diabetes tipo 2', '56 semanas', '5,9 % y 2,0 %', '4,0 puntos'],
        ['Con apnea del sueño', '32 semanas', '5,7 % y 1,6 %', '4,2 puntos'],
        ['Tras perder peso con dieta', '56 semanas', '6,3 % y 0,2 %', '6,1 puntos'],
      ],
      fuente: 'Ficha técnica, tablas 5, 7, 8 y 9 [2]. La diferencia es la estimada en el análisis y puede no coincidir con la resta exacta.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'El punto de control',
      texto: 'Tras 12 semanas con 3,0 mg al día, sin una pérdida de al menos el 5 % del peso inicial, la ficha indica suspender.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'Cuándo se decide',
      alt: 'Línea de tiempo con cuatro momentos: inicio y escalada, dosis de 3,0 mg, control de la semana 16 y seguimiento al año.',
      hitos: [
        { cuando: 'Semanas 1 a 4', titulo: 'Escalada', texto: 'La dosis sube 0,6 mg cada semana. El peso inicial queda anotado.', tono: 'normal' },
        { cuando: 'Semana 5', titulo: 'Dosis de tratamiento', texto: 'Empieza a contar el plazo con 3,0 mg al día.', tono: 'normal' },
        { cuando: 'Semana 16', titulo: 'Control del 5 %', texto: 'Si no se alcanzó la meta, la ficha indica suspender.', tono: 'alerta' },
        { cuando: 'Semana 56', titulo: 'Medición de los ensayos', texto: 'Es el momento en que los ensayos midieron la pérdida del 8,0 % en personas sin diabetes.', tono: 'bien' },
      ],
      nota: 'Si la escalada se alarga por tolerancia, el control se corre con ella: las 12 semanas se cuentan desde los 3,0 mg.',
      fuente: 'Ficha técnica, secciones 4.1, 4.2 y 5.1 [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Con liraglutida se perdió el 8,0 % y con placebo el 2,6 %. ¿Qué parte se atribuye al medicamento?',
      opciones: [
        { texto: 'El 8,0 %, porque es lo que marca la báscula.', correcta: false, retro: 'Ahí también están la dieta, el ejercicio y el seguimiento.' },
        { texto: 'Los 5,4 puntos de diferencia frente al placebo.', correcta: true, retro: 'Correcto. Es el efecto estimado del medicamento [2].' },
        { texto: 'El 2,6 %, porque es lo que logró el placebo.', correcta: false, retro: 'Esa es la parte que se logró sin el medicamento.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un médico atiende sobre todo personas con diabetes tipo 2. ¿Qué cifra le sirve?',
      opciones: [
        { texto: 'La pérdida media del 8,0 % del primer ensayo.', correcta: false, retro: 'Ese ensayo no incluyó personas con diabetes tipo 2.' },
        { texto: 'La pérdida media del 5,9 % del segundo ensayo.', correcta: true, retro: 'Exacto. Es la población que atiende [2].' },
        { texto: 'El promedio simple de los cuatro ensayos juntos.', correcta: false, retro: 'Mezclaría poblaciones, preguntas y duraciones distintas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué se espera al año de suspender un agonista de GLP-1?',
      opciones: [
        { texto: 'Que se conserve casi todo el peso perdido.', correcta: false, retro: 'Los ensayos muestran lo contrario.' },
        { texto: 'Que vuelva cerca del 60 % del peso perdido.', correcta: true, retro: 'Correcto. Es la estimación conjunta de seis ensayos [3].' },
        { texto: 'Que el peso supere siempre el valor inicial.', correcta: false, retro: 'El modelo calcula una estabilización cerca del 75 % de lo perdido.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Un caso con diabetes tipo 2', texto: 'Resuelve el caso clínico de diabetes tipo 2 y piensa qué lugar ocupa el peso en la decisión del tratamiento.', boton: 'Resolver el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
    { titulo: 'Repasa la liraglutida', texto: 'Abre la ficha de la liraglutida en el Vademécum. Revisa la escalada de dosis y ubica la semana en que se cumple el control del 5 %.', boton: 'Ver la ficha', ruta: '/vademecum/liraglutida' },
  ],
  ejemploResuelto: {
    titulo: 'Los números de don Hernán',
    enunciado: 'Don Hernán pesaba 100 kg al empezar. Hizo la escalada en cuatro semanas y completó doce con 3,0 mg al día. Hoy pesa 97 kg.',
    pasos: [
      { titulo: 'Comprobar el plazo', accion: 'Cuenta las semanas con 3,0 mg: son doce.', porque: 'El plazo corre desde la dosis de tratamiento, no desde la primera inyección [2].' },
      { titulo: 'Calcular la pérdida', accion: 'Resta 97 de 100 y divide por el peso inicial: 3 %.', porque: 'La meta se mide sobre el peso inicial [2].' },
      { titulo: 'Comparar con la meta', accion: 'Confirma que 3 % es menos que el 5 %.', porque: 'Con esos datos la ficha indica suspender [2].' },
      { titulo: 'Explicar la razón', accion: 'Muestra que, sin respuesta temprana, es muy poco probable llegar a una pérdida del 10 %.', porque: 'El 93,4 % de quienes no responden pronto no la alcanzaría al año [2].' },
      { titulo: 'Dejar la decisión en su lugar', accion: 'Paola entrega el criterio y su fuente. El médico decide con don Hernán qué sigue.', porque: 'La visita informa; el tratamiento lo define el médico.' },
    ],
    conclusion: 'Don Hernán debía haber bajado al menos 5 kg. La respuesta para el endocrinólogo no era paciencia, era el criterio de la ficha.',
  },
  practica: {
    titulo: 'La presentación de ventas',
    objetivo: [1, 3, 4],
    enunciado: 'En una reunión proyectan esta diapositiva: «Baje 8 % de peso con liraglutida. Resultados para siempre. Si a los cuatro meses no funciona, siga insistiendo».',
    preguntas: [
      '¿Qué le falta a la cifra del 8 %?',
      '¿Qué dice la evidencia sobre «para siempre»?',
      '¿Qué hay que corregir en la última frase?',
    ],
    pistas: [
      'Busca el dato del grupo de placebo y la población.',
      'Piensa en lo que pasa al suspender.',
      'Recuerda el control de las doce semanas.',
    ],
    solucion: [
      'Falta el 2,6 % del placebo, la dieta y el ejercicio, las 56 semanas y que eran personas sin diabetes [2].',
      'Al año de suspender se recupera cerca del 60 % del peso perdido [3].',
      'Tras 12 semanas con 3,0 mg y menos del 5 % de pérdida, la ficha indica suspender [2].',
    ],
  },
  caso: {
    titulo: 'Escalada lenta',
    objetivo: [3],
    contexto: 'Una paciente tuvo náuseas y su médica alargó la escalada a ocho semanas. En la semana 16 lleva ocho semanas con 3,0 mg y ha perdido el 4 % de su peso.',
    pregunta: '¿Qué dice el criterio de la ficha en este momento?',
    opciones: [
      { texto: 'Que debe suspender hoy, porque ya llegó a la semana 16.', correcta: false, retro: 'El plazo cuenta desde los 3,0 mg, y solo lleva ocho semanas.' },
      { texto: 'Que el control se hace al completar 12 semanas con 3,0 mg.', correcta: true, retro: 'Correcto. Faltan cuatro semanas para evaluar la meta [2].' },
      { texto: 'Que puede seguir sin control, porque tuvo efectos adversos.', correcta: false, retro: 'La regla se aplica igual; solo se corre la fecha.' },
    ],
  },
  errores: [
    { error: 'Dar la pérdida de peso sin el placebo.', correccion: 'La diferencia de 5,4 puntos es la parte atribuible al medicamento [2].' },
    { error: 'Usar el mismo dato para quien tiene diabetes tipo 2.', correccion: 'En esa población la pérdida media fue del 5,9 % [2].' },
    { error: 'Contar las doce semanas desde la primera inyección.', correccion: 'Se cuentan desde que la persona usa 3,0 mg al día [2].' },
    { error: 'Callar lo que pasa al suspender.', correccion: 'Cerca del 60 % del peso perdido se recupera al año, y el paciente debe saberlo [3].' },
    { error: 'Presentar las reglas de un estudio como si fueran de la ficha.', correccion: 'Las metas del 10 % y el 15 % son del ensayo STRIVE [5]. La ficha solo fija el 5 % [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuánto fue la diferencia frente a placebo en personas sin diabetes?', respuesta: '5,4 puntos a las 56 semanas: 8,0 % frente a 2,6 %.' },
    { objetivo: 2, pregunta: '¿Se pierde más o menos peso con diabetes tipo 2?', respuesta: 'Menos: 5,9 % con liraglutida y 2,0 % con placebo.' },
    { objetivo: 3, pregunta: '¿Cuál es el criterio para suspender?', respuesta: 'No haber perdido al menos el 5 % del peso inicial tras 12 semanas con 3,0 mg al día.' },
    { objetivo: 3, pregunta: '¿Desde cuándo se cuentan las doce semanas?', respuesta: 'Desde que la persona usa 3,0 mg al día, no desde la primera inyección.' },
    { objetivo: 4, pregunta: '¿Cuánto peso se recupera al año de suspender?', respuesta: 'Cerca del 60 % de lo que se había perdido.' },
  ],
  resumen: [
    'Con dieta y ejercicio, la liraglutida de 3,0 mg logró una pérdida del 8,0 %, frente al 2,6 % con placebo, en personas sin diabetes [2].',
    'Con diabetes tipo 2 la pérdida es menor: 5,9 % frente a 2,0 % [2].',
    'Si tras 12 semanas con 3,0 mg no se pierde el 5 %, la ficha indica suspender [2].',
    'Al año de suspender se recupera cerca del 60 % del peso perdido [3].',
  ],
  referencias: [POPOVICIU, FICHA_PESO, BUDINI, QUARENGHI, STRIVE],
  keywords: ['liraglutida', 'manejo del peso', 'obesidad', 'pérdida de peso', 'regla de suspensión', 'recuperación de peso'],
};
