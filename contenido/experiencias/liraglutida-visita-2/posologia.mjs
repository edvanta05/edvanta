/**
 * Unidad 2, clase 5. Dos indicaciones, dos esquemas: posología y titulación.
 *
 * Leídos completos: las fichas técnicas europeas de la liraglutida 6 mg/mL
 * para diabetes tipo 2 y para manejo del peso, secciones 4.1, 4.2, 4.9 y 6.5,
 * y el prospecto de la de diabetes para la dosis olvidada. En PMC: Gorgojo-
 * Martínez y otros, 2022, con su figura 4; Gaw y otros, 2024, con su figura 2
 * y sus tablas 1 y 2.
 *
 * La semana 16 de la línea de tiempo sale de la sección 5.1 de la ficha de
 * manejo del peso: cuatro semanas de escalada y doce en la dosis de
 * tratamiento. Los frascos de dosis múltiples de los que habla Gaw son de
 * semaglutida magistral; la clase lo dice así.
 *
 * Las fichas son las europeas. Lo aprobado en Colombia sale de dos conceptos
 * del INVIMA, de 2025 y 2026: la dosis de 3,0 mg es solo para mayores de 18
 * años, y en niños con diabetes la liraglutida va con metformina.
 *
 * Lucía y los profesionales de esta clase son ficticios.
 */
import { GAW, EMA_DIABETES, EMA_PESO, INVIMA_DIABETES_2026, INVIMA_PESO_2025, GORGOJO } from './fuentes.mjs';
import { POSOLOGIA } from './presentaciones.mjs';

export default {
  titulo: 'Dos indicaciones, dos esquemas: posología y titulación',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la quinta clase del Curso de liraglutida para visitadores médicos. Hoy pasas de la molécula a la dosis. La misma liraglutida tiene dos fichas técnicas, con dos indicaciones y dos esquemas distintos. Confundirlos es uno de los errores de medicación más fáciles de cometer. Al final de la clase vas a poder explicar cada esquema sin mezclarlos.',
  },
  objetivo: 'Al terminar vas a poder diferenciar los esquemas de dosis de la liraglutida para diabetes tipo 2 y para manejo del peso, y explicar cómo se previenen los errores de medicación.',
  gancho: {
    titulo: 'La fórmula que no cuadraba',
    texto: 'Una química farmacéutica de una droguería de Barranquilla llama a Lucía, la visitadora de la zona. Le llegó una fórmula de liraglutida de 3 mg al día para un paciente con diabetes tipo 2. El paciente ya tenía en casa una pluma que solo marca hasta 1,8 mg. La farmacéutica pregunta si la fórmula está mal. Lucía sabe que la respuesta no es un sí ni un no. Depende de la indicación, y hoy vas a aprender por qué.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/casos-por-agonistas-de-glp-1-en-centros-toxicologicos.webp', ancho: 762, alto: 587,
      credito: { fuente: 'Gaw CE, Hays HL, Kemp CA, et al. J Med Toxicol. 2024;20(2):193–204, figura 2', url: 'https://doi.org/10.1007/s13181-024-00999-x', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico de líneas de 2017 a 2022 con la tasa de casos por millón de habitantes. La línea del total sube de cerca de 1,2 a 6,3. La de semaglutida sube de cero a cerca de 4. La de liraglutida se mantiene entre 0,6 y 0,8 todo el periodo. La de otros agonistas sube a cerca de 1,6.',
      pie: 'Casos por agonistas del receptor de GLP-1 reportados a los centros toxicológicos de Estados Unidos, por millón de habitantes. Cuatro de cada cinco fueron errores terapéuticos [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/ajustes-de-la-titulacion-ante-efectos-gastrointestinales.webp', ancho: 786, alto: 278,
      credito: { fuente: 'Gorgojo-Martínez JJ, Mezquita-Raya P, Carretero-Gómez J, et al. J Clin Med. 2022;12(1):145, figura 4', url: 'https://doi.org/10.3390/jcm12010145', licencia: 'CC BY 4.0', cambios: 'Recorte: recuadro 2, escalada de dosis.' },
      alt: 'Recuadro de escalada de dosis con cuatro viñetas: alargar la fase actual de 2 a 4 semanas, suspender por un tiempo, volver unos días a la dosis previa y mantener una dosis menor que la máxima si el problema persiste. Un círculo a la derecha dice: si aparecen efectos gastrointestinales, ir más despacio.',
      pie: 'Opciones del consenso de expertos cuando aparecen efectos gastrointestinales durante la escalada de dosis. La decisión es siempre del médico tratante [6].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que la dosis máxima de liraglutida es la misma en diabetes tipo 2 y en manejo del peso?', respuesta: 'No. En diabetes no se recomienda pasar de 1,8 mg al día; en manejo del peso, la dosis de mantenimiento es 3,0 mg [2,3].' },
    { pregunta: 'Si un paciente olvida su dosis diaria, ¿debería aplicarse el doble al día siguiente?', respuesta: 'No. La ficha dice que no se aplica una dosis extra ni se aumenta la dosis para compensar [3].' },
  ],
  objetivos: [
    'Diferenciar la indicación y la población de cada ficha técnica de la liraglutida.',
    'Describir la titulación y la dosis de mantenimiento en diabetes tipo 2 y en manejo del peso.',
    'Aplicar las reglas de dosis olvidada, de suspensión y de poblaciones especiales.',
    'Reconocer los errores de medicación más frecuentes con estos medicamentos y cómo prevenirlos.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Titulación', definicion: 'Aumento gradual de la dosis hasta la de mantenimiento. En la liraglutida se hace para mejorar la tolerancia digestiva [2].' },
    { icono: 'Target', termino: 'Dosis de mantenimiento', definicion: 'La dosis diaria que se sostiene al terminar la titulación: hasta 1,8 mg en diabetes tipo 2 y 3,0 mg en manejo del peso [2,3].' },
    { icono: 'Flag', termino: 'Regla de suspensión', definicion: 'Criterio de la ficha para retirar el tratamiento si no hay respuesta. En adultos con manejo del peso: menos del 5 % de pérdida tras 12 semanas en 3,0 mg [3].' },
    { icono: 'AlertTriangle', termino: 'Error terapéutico', definicion: 'Exposición no intencional por una dosis equivocada, repetida o demasiado seguida. Fue la causa del 79,9 % de los casos reportados a centros toxicológicos [1].' },
    { icono: 'Ruler', termino: 'Índice de masa corporal', definicion: 'Peso en kilogramos dividido por la talla en metros al cuadrado. Define quién entra en la indicación de manejo del peso [3].' },
  ],
  mapa: {
    centro: 'Posología de la liraglutida',
    ramas: [
      { titulo: 'Diabetes tipo 2', icono: 'Activity', nodos: ['Inicio en 0,6 mg', '1,2 mg tras una semana', 'Hasta 1,8 mg según respuesta'] },
      { titulo: 'Manejo del peso', icono: 'Gauge', nodos: ['Escalones de 0,6 mg', 'Mantenimiento en 3,0 mg', 'Evaluar a las 12 semanas'] },
      { titulo: 'Reglas comunes', icono: 'ClipboardCheck', nodos: ['Una vez al día', 'Sin relación con las comidas', 'Sin dosis doble tras un olvido'] },
      { titulo: 'Poblaciones especiales', icono: 'Users', nodos: ['Riñón', 'Hígado', 'Edad avanzada'] },
      { titulo: 'Errores', icono: 'AlertTriangle', nodos: ['Dosis repetida', 'Dosis incorrecta', 'Dosis muy seguidas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una molécula, dos fichas técnicas',
      parrafos: [
        'La liraglutida se presenta en solución de 6 mg por mililitro. Cada pluma precargada contiene 18 mg en 3 mililitros. Esa concentración es la misma en la ficha de diabetes tipo 2 y en la de manejo del peso [2,3]. Lo que cambia es la indicación, la dosis máxima y lo que puede entregar cada pluma.',
        'La ficha europea de diabetes la indica en adultos, adolescentes y niños desde los 10 años con diabetes tipo 2 mal controlada. Siempre se usa junto con dieta y ejercicio. Puede ir sola, cuando la metformina no se tolera o está contraindicada, o sumada a otros medicamentos para la diabetes [2]. En Colombia, el INVIMA también la aprobó desde los 10 años. En los niños va con metformina, cuando la metformina sola no bastó [4].',
        'La ficha de manejo del peso la indica en adultos junto con una dieta baja en calorías y más actividad física. Exige un índice de masa corporal de 30 o más. También sirve con un índice entre 27 y 30 si hay al menos una comorbilidad ligada al peso. Por ejemplo: prediabetes o diabetes tipo 2, hipertensión, dislipidemia o apnea obstructiva del sueño [3].',
        'En Colombia, el INVIMA limitó la dosis de 3,0 mg a mayores de 18 años. Dijo que no hay información suficiente de eficacia y seguridad en menores [5]. La ficha europea sí incluye menores, con criterios de obesidad y de peso [3], pero aquí ese uso no está aprobado: no lo ofrezcas. Fíjate en otro detalle: una persona con diabetes tipo 2 puede entrar en la indicación de manejo del peso. Esa es la primera pista para la farmacéutica de Barranquilla.',
      ],
    },
    {
      titulo: 'Diabetes tipo 2: de 0,6 a 1,8 mg',
      parrafos: [
        'En diabetes, la dosis inicial es de 0,6 mg al día, para mejorar la tolerancia digestiva. Después de al menos una semana se sube a 1,2 mg. Algunos pacientes se benefician de 1,8 mg. Según la respuesta clínica, y tras al menos otra semana, se puede subir a esa dosis [2].',
        'La ficha no recomienda dosis diarias mayores de 1,8 mg en este esquema [2]. Por eso la pluma de diabetes entrega solo tres dosis: 30 dosis de 0,6 mg, 15 de 1,2 mg o 10 de 1,8 mg [2].',
        'Cuando la liraglutida se suma a una sulfonilurea o a insulina, la ficha pide considerar bajar la dosis de esos medicamentos. Así se reduce el riesgo de hipoglucemia. La combinación con sulfonilurea solo está aprobada en adultos [2].',
        'En adolescentes y niños desde los 10 años no se ajusta la dosis, y no hay datos en menores de esa edad. Tampoco se ajusta por edad en mayores de 65 años [2]. La regla de la ficha es la misma para todos: empezar bajo, subir por semanas y no pasar de 1,8 mg.',
        'Hay otra regla que confunde a muchos. Para ajustar la liraglutida no se necesita el automonitoreo de la glucosa. Sí se necesita para ajustar la sulfonilurea o la insulina, sobre todo al iniciar y cuando se reduce la insulina [2]. La dosis de liraglutida no se mueve con cada glucometría.',
      ],
    },
    {
      titulo: 'Manejo del peso: cinco escalones hasta 3,0 mg',
      parrafos: [
        'En manejo del peso también se empieza con 0,6 mg al día. La dosis sube de 0,6 en 0,6 mg, con al menos una semana entre un escalón y otro. Son cuatro semanas de escalada: 0,6, 1,2, 1,8 y 2,4 mg. Después llega la dosis de mantenimiento de 3,0 mg [3].',
        'La ficha no recomienda pasar de 3,0 mg al día. Y añade una regla de tolerancia. Si un paciente no tolera el siguiente escalón durante dos semanas seguidas, se debe considerar suspender el tratamiento [3].',
        'La regla de suspensión es la parte que más se olvida. En adultos, el tratamiento se suspende tras 12 semanas en 3,0 mg si la persona no perdió al menos el 5 % de su peso inicial. Lo dicen igual la ficha europea y el INVIMA [3,5]. El plazo empieza a contar cuando la persona llega a 3,0 mg, no desde la primera inyección.',
        'En personas con diabetes tipo 2, la liraglutida para el peso no se combina con otro agonista del receptor de GLP-1. Además, se considera bajar la insulina o la sulfonilurea al iniciar [3].',
      ],
    },
    {
      titulo: 'Cuando la titulación no sale como se planeó',
      parrafos: [
        'Los efectos adversos más frecuentes de estos medicamentos son digestivos, y la náusea es el más común en todos los ensayos. Son algo más frecuentes en los estudios de obesidad, probablemente porque las dosis son más altas [6].',
        'El consenso de expertos resume la regla en una frase: empezar bajo e ir despacio. Si aparecen síntomas durante la escalada, el médico puede alargar la fase actual de 2 a 4 semanas. También puede suspender por un tiempo, o volver a la dosis anterior unos días antes de subir otra vez [6].',
        'El mismo consenso propone, si la intolerancia persiste, mantener una dosis menor que la máxima de la ficha [6]. Aquí debes ser preciso. En adultos con manejo del peso, la regla de las 12 semanas se cuenta en 3,0 mg [3]. Cómo combinar ambas cosas es una decisión clínica, no un mensaje de visita.',
        'La hora de la dosis es flexible. La liraglutida se aplica una vez al día, a cualquier hora y sin relación con las comidas. Se prefiere aplicarla más o menos a la misma hora cada día. El sitio y la hora se pueden cambiar sin ajustar la dosis [2].',
        '¿Y si el paciente olvida una dosis? Si han pasado menos de 12 horas desde la hora habitual, la aplica apenas se acuerde. Si faltan menos de 12 horas para la siguiente, omite la olvidada y sigue con su horario. Nunca se aplica una dosis extra ni se sube la dosis para compensar [3]. El prospecto de diabetes da la misma regla de las 12 horas [2].',
      ],
    },
    {
      titulo: 'Poblaciones especiales y errores de medicación',
      parrafos: [
        'Las dos fichas coinciden en casi todo, pero no en todo. En diabetes no se ajusta la dosis por insuficiencia renal leve, moderada ni grave. Solo no se recomienda en la enfermedad renal terminal [2]. En manejo del peso, no se recomienda con una depuración de creatinina menor de 30 mililitros por minuto [3].',
        'En insuficiencia hepática grave, ninguna de las dos se recomienda [2,3]. En manejo del peso, además, la experiencia desde los 75 años es limitada: la ficha europea no la recomienda y el INVIMA pide precaución [3,5].',
        'Ahora los errores. Entre 2017 y 2022, los centros toxicológicos de Estados Unidos recibieron 5713 casos con un solo agonista del receptor de GLP-1. El 79,9 % fueron errores terapéuticos. En los casos de liraglutida, la cifra llegó al 85,6 % [1].',
        'Los errores más comunes fueron sencillos. Aplicar la dosis dos veces por descuido explicó el 29,8 %. Otra dosis incorrecta, el 21,9 %. Dosis demasiado seguidas, el 17,7 % [1]. Con liraglutida se han reportado sobredosis de hasta 72 mg, con náusea y vómito intensos e hipoglucemia grave [3].',
        'El mismo estudio advierte otro riesgo con la semaglutida de preparación magistral, que viene en frascos de dosis múltiples. La confusión entre mililitros, miligramos y unidades podría llevar a sobredosis de hasta 10 o 20 veces [1]. Por eso, cuando hables de dosis, hazlo siempre en miligramos y nombrando la indicación. Vuelve a la farmacéutica: una dosis de 3 mg en diabetes tipo 2 puede ser correcta si la indicación es el manejo del peso. Debe confirmarla con el médico.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Las dos fichas técnicas, lado a lado',
      alt: 'Tabla que compara la ficha de diabetes tipo 2 y la de manejo del peso en seis aspectos: indicación, edad, dosis inicial, escalones, dosis máxima y regla de suspensión.',
      columnas: ['Aspecto', 'Diabetes tipo 2', 'Manejo del peso'],
      filas: [
        ['Indicación', 'Diabetes tipo 2 mal controlada, con dieta y ejercicio [2]', 'Índice de masa corporal de 30 o más, o de 27 a 30 con comorbilidad [3]'],
        ['Edad', 'Desde los 10 años; en Colombia, los niños la usan con metformina [2,4]', 'En Colombia, solo mayores de 18 años [5]. La ficha europea incluye menores [3]'],
        ['Dosis inicial', '0,6 mg al día [2]', '0,6 mg al día [3]'],
        ['Escalones', '1,2 mg y luego 1,8 mg, con al menos una semana entre ellos [2]', 'De 0,6 en 0,6 mg cada semana [3]'],
        ['Dosis máxima', '1,8 mg al día [2]', '3,0 mg al día [3]'],
        ['Regla de suspensión', 'La ficha no fija una regla por respuesta [2]', 'Adultos: menos del 5 % del peso tras 12 semanas en 3,0 mg [3]'],
      ],
      fuente: 'Fichas técnicas europeas de la liraglutida y conceptos del INVIMA, 2025 y 2026.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'Dos techos distintos',
      texto: 'En diabetes tipo 2 no se recomiendan dosis mayores de 1,8 mg al día. En manejo del peso, el techo es 3,0 mg [2,3].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'La escalada para manejo del peso, semana a semana',
      alt: 'Línea de tiempo: semana 1, 0,6 mg; semana 2, 1,2 mg; semana 3, 1,8 mg; semana 4, 2,4 mg; semana 5, 3,0 mg de mantenimiento; semana 16, evaluación de la respuesta en adultos.',
      hitos: [
        { cuando: 'Semana 1', titulo: '0,6 mg', texto: 'Dosis inicial, una vez al día [3].' },
        { cuando: 'Semana 2', titulo: '1,2 mg', texto: 'Primer escalón de 0,6 mg [3].' },
        { cuando: 'Semana 3', titulo: '1,8 mg', texto: 'Segundo escalón [3].' },
        { cuando: 'Semana 4', titulo: '2,4 mg', texto: 'Último escalón de la escalada [3].' },
        { cuando: 'Semana 5', titulo: '3,0 mg', texto: 'Dosis de mantenimiento. Desde aquí se cuentan las 12 semanas [3].', tono: 'bien' },
        { cuando: 'Semana 16', titulo: 'Evaluar', texto: 'En adultos, si la pérdida es menor del 5 % del peso inicial, se suspende [3].', tono: 'alerta' },
      ],
      nota: 'La ficha cuenta cuatro semanas de escalada y doce en la dosis de tratamiento. Si la escalada se alarga, las 12 semanas empiezan a contar al llegar a 3,0 mg.',
      fuente: 'Ficha técnica europea de manejo del peso, 2025.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Los tres errores terapéuticos más comunes',
      alt: 'Barras horizontales: dosis aplicada dos veces por descuido, 29,8 %; otra dosis incorrecta, 21,9 %; dosis demasiado seguidas, 17,7 %.',
      eje: 'Porcentaje de los casos por error terapéutico',
      barras: [
        { etiqueta: 'Dosis aplicada dos veces por descuido', valor: 29.8, rotulo: '29,8 %', tono: 'alto' },
        { etiqueta: 'Otra dosis incorrecta', valor: 21.9, rotulo: '21,9 %', tono: 'alerta' },
        { etiqueta: 'Dosis demasiado seguidas', valor: 17.7, rotulo: '17,7 %', tono: 'alerta' },
      ],
      nota: 'Son 4551 casos de errores terapéuticos con agonistas del receptor de GLP-1 en Estados Unidos, de 2017 a 2022. Los reportes son voluntarios y subestiman el total.',
      fuente: 'Gaw y otros, 2024 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Antes de responder una pregunta de dosis',
      alt: 'Flujo de tres preguntas: para qué indicación se formuló, si el paciente usa insulina o sulfonilurea, y si usa otro agonista del receptor de GLP-1.',
      preguntas: [
        {
          pregunta: '¿Para qué indicación se formuló la liraglutida?',
          respuestas: [
            { cuando: 'Diabetes tipo 2', hacer: 'El esquema va de 0,6 a 1,8 mg al día [2].', tono: 'normal' },
            { cuando: 'Manejo del peso', hacer: 'El esquema va de 0,6 a 3,0 mg al día [3].', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿El paciente usa insulina o una sulfonilurea?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Las fichas piden considerar bajar esa dosis; lo decide el médico [2,3].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Usa otro agonista del receptor de GLP-1?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No se combinan: remítelo al médico tratante [3].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Responde con el esquema de la ficha y en miligramos.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Para un adulto sin comorbilidades, ¿qué índice de masa corporal exige la ficha de manejo del peso?',
      opciones: [
        { texto: 'Un índice de masa corporal de 27 o más.', correcta: false, retro: 'El índice de 27 a 30 solo entra si hay al menos una comorbilidad ligada al peso [3].' },
        { texto: 'Un índice de masa corporal de 30 o más.', correcta: true, retro: 'Correcto. Es el criterio de obesidad de la ficha [3].' },
        { texto: 'Un índice de masa corporal de 25 o más.', correcta: false, retro: 'No. Sin comorbilidades, la ficha exige un índice de 30 o más [3].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Cuál es la dosis de mantenimiento en el manejo del peso?',
      opciones: [
        { texto: '1,8 mg una vez al día.', correcta: false, retro: 'Ese es el techo del esquema de diabetes tipo 2 [2].' },
        { texto: '3,0 mg una vez por semana.', correcta: false, retro: 'La liraglutida es de aplicación diaria, no semanal [3].' },
        { texto: '3,0 mg una vez al día.', correcta: true, retro: 'Exacto. Se llega a ella tras cuatro semanas de escalada [3].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un paciente olvidó su dosis y faltan 8 horas para la siguiente. ¿Qué dice la ficha?',
      opciones: [
        { texto: 'Omitir la dosis olvidada y seguir con la siguiente.', correcta: true, retro: 'Correcto. Faltan menos de 12 horas para la siguiente dosis [3].' },
        { texto: 'Aplicarla ya y la siguiente a la hora habitual.', correcta: false, retro: 'Eso solo aplica si han pasado menos de 12 horas desde la hora habitual [3].' },
        { texto: 'Aplicar el doble en la siguiente aplicación.', correcta: false, retro: 'Nunca se duplica la dosis para compensar un olvido [3].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Repasa la primera línea', texto: 'Abre la monografía de la metformina y revisa por qué la liraglutida sola se reserva para cuando la metformina no se tolera o está contraindicada.', boton: 'Ver metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Practica con un caso', texto: 'Resuelve el caso clínico de diabetes tipo 2 y fíjate en qué medicamentos obligarían a revisar el riesgo de hipoglucemia.', boton: 'Ir al caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'Lucía explica la regla de las 12 semanas',
    enunciado: 'Un médico general le pregunta a Lucía cuándo debe decidir si continúa la liraglutida en una paciente adulta que la usa para manejo del peso.',
    pasos: [
      { titulo: 'Ubicar la indicación', accion: 'Confirma que es el esquema de manejo del peso, no el de diabetes.', porque: 'Solo esa ficha tiene regla de suspensión por respuesta [3].' },
      { titulo: 'Contar la escalada', accion: 'Explica que son cuatro semanas de 0,6 a 2,4 mg antes de llegar a 3,0 mg.', porque: 'La dosis sube 0,6 mg cada semana [3].' },
      { titulo: 'Contar el plazo', accion: 'Señala que las 12 semanas se cuentan desde que la paciente está en 3,0 mg.', porque: 'Así lo define la ficha [3].' },
      { titulo: 'Dar el criterio', accion: 'Indica que se suspende si no perdió al menos el 5 % de su peso inicial.', porque: 'Es el umbral para adultos [3].' },
    ],
    conclusion: 'El médico recibe la regla completa: cuándo se cuenta y qué umbral aplica. La decisión de continuar o suspender sigue siendo suya.',
  },
  practica: {
    titulo: 'La agenda de la paciente',
    objetivo: [2, 3],
    enunciado: 'Una endocrinóloga le pide a Lucía que le ayude a explicar a su equipo de enfermería el calendario de una paciente adulta que empieza liraglutida para manejo del peso el 1 de febrero.',
    preguntas: [
      '¿Qué dosis usa la paciente en su segunda semana?',
      '¿En qué semana llega a la dosis de mantenimiento si no hay retrasos?',
      'Si en la semana 3 tiene náusea intensa, ¿quién decide alargar el escalón?',
    ],
    pistas: [
      'La dosis sube 0,6 mg cada semana.',
      'Son cuatro semanas de escalada antes de la dosis de mantenimiento.',
      'Revisa la figura del consenso de expertos.',
    ],
    solucion: [
      '1,2 mg una vez al día [3].',
      'En la semana 5, cuando empieza con 3,0 mg al día [3].',
      'El médico tratante: el consenso permite alargar el escalón de 2 a 4 semanas, pero es una decisión clínica [6].',
    ],
  },
  caso: {
    titulo: 'La respuesta a la farmacéutica',
    objetivo: [1, 4],
    contexto: 'La química farmacéutica de Barranquilla insiste: la fórmula dice liraglutida de 3 mg al día para un paciente con diabetes tipo 2 que ya tiene una pluma que marca hasta 1,8 mg.',
    pregunta: '¿Qué respuesta de Lucía es la correcta?',
    opciones: [
      { texto: 'Es un error seguro: en diabetes tipo 2 nunca se usan más de 1,8 mg.', correcta: false, retro: 'Una persona con diabetes tipo 2 puede entrar en la indicación de manejo del peso [3].' },
      { texto: 'Puede ser para el peso; confírmelo con el médico y descarte otro agonista.', correcta: true, retro: 'Correcto. Lucía explica las fichas; confirmar la fórmula le corresponde a la farmacéutica con el médico [3].' },
      { texto: 'Que el paciente use la pluma de diabetes y se aplique 1,8 mg más 1,2 mg.', correcta: false, retro: 'Eso sería sumar dosis por su cuenta y es un riesgo de error. La dosis la define el médico [1].' },
    ],
  },
  errores: [
    { error: 'Decir que la dosis máxima es la misma en diabetes y en manejo del peso.', correccion: 'En diabetes no se recomienda pasar de 1,8 mg; en manejo del peso, el mantenimiento es 3,0 mg [2,3].' },
    { error: 'Sugerir subir la dosis cada pocos días para llegar antes.', correccion: 'Cada escalón dura al menos una semana, para mejorar la tolerancia digestiva [2,3].' },
    { error: 'Aconsejar una dosis doble después de un olvido.', correccion: 'La ficha lo prohíbe: se aplica o se omite según la regla de las 12 horas [3].' },
    { error: 'Afirmar que la dosis de liraglutida se ajusta con la glucometría.', correccion: 'El automonitoreo sirve para ajustar la sulfonilurea o la insulina, no la liraglutida [2].' },
    { error: 'Pensar que puede combinarse con otro agonista del receptor de GLP-1.', correccion: 'La ficha de manejo del peso indica que no se combina [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué concentración tiene la solución de liraglutida?', respuesta: '6 mg por mililitro; 18 mg en una pluma de 3 mililitros.' },
    { objetivo: 1, pregunta: '¿Desde qué edad indica la ficha de diabetes la liraglutida?', respuesta: 'Desde los 10 años. La dosis de 3,0 mg para el peso, en Colombia, es solo para mayores de 18.' },
    { objetivo: 2, pregunta: '¿Cuántas semanas dura la escalada en manejo del peso?', respuesta: 'Cuatro semanas: 0,6, 1,2, 1,8 y 2,4 mg, antes de 3,0 mg.' },
    { objetivo: 2, pregunta: '¿Qué dosis se pueden aplicar con la pluma de diabetes?', respuesta: '0,6, 1,2 y 1,8 mg.' },
    { objetivo: 3, pregunta: '¿Cuál es la regla de suspensión en adultos con manejo del peso?', respuesta: 'Suspender si no pierden al menos el 5 % del peso inicial tras 12 semanas en 3,0 mg.' },
    { objetivo: 3, pregunta: '¿Desde qué depuración de creatinina no se recomienda la liraglutida para el peso?', respuesta: 'Por debajo de 30 mililitros por minuto.' },
    { objetivo: 4, pregunta: '¿Qué proporción de los casos reportados fueron errores terapéuticos?', respuesta: 'El 79,9 % en general y el 85,6 % en los casos de liraglutida.' },
    { objetivo: 4, pregunta: '¿Cuál fue el error más común?', respuesta: 'Aplicar la dosis dos veces por descuido.' },
  ],
  resumen: [
    'La misma liraglutida de 6 mg por mililitro tiene dos fichas: diabetes tipo 2, desde los 10 años, y manejo del peso, que en Colombia es solo para mayores de 18 años [2,3,5].',
    'En diabetes se empieza en 0,6 mg y se sube semanalmente a 1,2 y hasta 1,8 mg; en peso se sube de 0,6 en 0,6 mg hasta 3,0 mg [2,3].',
    'En adultos con manejo del peso se suspende si no hay al menos 5 % de pérdida tras 12 semanas en 3,0 mg [3].',
    'Una dosis olvidada se aplica o se omite según la regla de las 12 horas, y nunca se duplica [3].',
    'Cuatro de cada cinco casos reportados a centros toxicológicos fueron errores terapéuticos: hay que hablar en miligramos y por indicación [1].',
  ],
  presentaciones: POSOLOGIA,
  referencias: [GAW, EMA_DIABETES, EMA_PESO, INVIMA_DIABETES_2026, INVIMA_PESO_2025, GORGOJO],
  keywords: ['posología de la liraglutida', 'dosis de liraglutida', 'titulación de liraglutida', 'liraglutida 3 mg', 'liraglutida 1,8 mg', 'liraglutida para bajar de peso', 'liraglutida en diabetes tipo 2', 'dosis olvidada de liraglutida', 'errores de medicación', 'regla de suspensión', 'agonistas del receptor de GLP-1'],
};
