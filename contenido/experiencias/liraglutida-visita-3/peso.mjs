/**
 * Unidad 3, clase 8. La evidencia en el manejo del peso.
 *
 * Leídos completos: la ficha técnica europea de la liraglutida para manejo
 * del peso, secciones 4.1 y 5.1, con las tablas 5, 6, 10 y 11; el comunicado
 * de la OMS del 1 de diciembre de 2025. En PMC: Yin y otros, 2025, con su
 * figura 5; Budini y otros, 2026, con su figura 2; West y otros, 2026.
 * Resúmenes completos de STEP 8, del metaanálisis en red de Shi y otros y de
 * SCALE Kids en PubMed.
 *
 * La búsqueda de Shi y otros llega a marzo de 2021: se republicó en 2024 tras
 * una retractación por errores de datos. La clase lo usa para la clase de
 * medicamentos y para la semaglutida, que es lo que su resumen sostiene.
 *
 * Lo aprobado en Colombia sale del concepto del INVIMA de 2025: la dosis de
 * 3,0 mg es solo para mayores de 18 años. La evidencia en menores se cuenta
 * como lo que es: un uso de la ficha europea que aquí no está aprobado.
 *
 * Daniela y los profesionales de esta clase son ficticios.
 */
import { YIN, EMA_PESO, INVIMA_PESO_2025, FOX, RUBINO_STEP8, SHI, OMS_GLP1, CELLETTI, WEST, BUDINI } from './fuentes.mjs';
import { PESO } from './presentaciones.mjs';

export default {
  titulo: 'La evidencia en el manejo del peso',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la octava clase del Curso de liraglutida para visitadores médicos. Hoy lees los estudios de la liraglutida de 3,0 mg para el manejo del peso. Vas a conocer cuánto peso se pierde, en quién y en cuánto tiempo. Vas a aprender la regla de las 12 semanas, que decide si el tratamiento sigue. Y vas a ver, con datos, qué pasa cuando se suspende.',
  },
  objetivo: 'Al terminar vas a poder interpretar los resultados de pérdida de peso de la liraglutida y explicar el criterio para continuar o suspender el tratamiento.',
  gancho: {
    titulo: 'El médico que ya no cree',
    texto: 'Daniela visita a un médico de una clínica de obesidad en Cali. Él la recibe con una queja. Dice que sus pacientes bajan con la liraglutida, la dejan y en pocos meses vuelven a su peso. Pregunta para qué sirve entonces. Daniela podría defender el producto con frases generales. Pero el médico tiene razón en una parte, y los estudios lo muestran. La respuesta útil empieza por aceptarlo.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/efectos-cardiometabolicos-de-terapias-basadas-en-glp-1.webp', ancho: 709, alto: 668,
      credito: { fuente: 'Yin Y, Zhang M, Cao Q, et al. J Diabetes. 2025;17(4):e70082, figura 5', url: 'https://doi.org/10.1111/1753-0407.70082', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Siete gráficos de bosque con la diferencia frente a placebo de varias terapias basadas en GLP-1 en adultos con obesidad sin diabetes. En el de índice de masa corporal, la tirzepatida marca menos 6,50, la semaglutida menos 4,20 y la liraglutida menos 2,00, con un intervalo de menos 3,00 a menos 1,10.',
      pie: 'Efecto de las terapias basadas en GLP-1 frente a placebo en adultos con obesidad o sobrepeso sin diabetes. En índice de masa corporal, la liraglutida marca menos 2,00 puntos; la semaglutida y la tirzepatida, más [1].',
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/recuperacion-de-peso-al-suspender-agonistas-de-glp-1.webp', ancho: 777, alto: 586,
      credito: { fuente: 'Budini B, Luo S, Tam M, et al. eClinicalMedicine. 2026;93:103796, figura 2', url: 'https://doi.org/10.1016/j.eclinm.2026.103796', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Curvas de seis estudios con el porcentaje del peso perdido que se recupera en las 60 semanas después de suspender. Todas suben rápido al inicio y luego se aplanan. La de SCALE Obesity, de liraglutida, pasa por cerca del 26 % a las 12 semanas. La curva negra del modelo llega a cerca del 63 % a las 60 semanas.',
      pie: 'Peso recuperado después de suspender agonistas del receptor de GLP-1, en seis ensayos. Al año se recupera el 60 % de lo perdido, y la trayectoria es parecida con liraglutida, semaglutida y tirzepatida [10].',
    },
  ],
  activacion: [
    { pregunta: 'En el estudio principal de la liraglutida para el peso, ¿cuántas personas crees que bajaron más del 10 %?', respuesta: 'Una de cada tres: el 32,8 %, frente al 10,1 % con placebo [2].' },
    { pregunta: 'Si un paciente no responde a las 12 semanas con 3,0 mg, ¿se le debe subir la dosis?', respuesta: 'No. La dosis de 3,0 mg es el techo; la ficha indica suspender si no perdió al menos el 5 % del peso [2].' },
  ],
  objetivos: [
    'Describir los resultados de pérdida de peso del programa SCALE en adultos.',
    'Aplicar el criterio de las 12 semanas para continuar o suspender el tratamiento.',
    'Explicar por qué la dosis de 3,0 mg no se ofrece para menores de edad en Colombia y cómo se compara con otras opciones.',
    'Explicar qué ocurre con el peso cuando el tratamiento se suspende.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Pérdida de peso clínicamente relevante', definicion: 'Bajar al menos el 5 % del peso inicial. Es el umbral que usan los estudios y la regla de suspensión de la ficha [2].' },
    { icono: 'Timer', termino: 'Respondedor temprano', definicion: 'Persona que pierde el 5 % o más de su peso tras 12 semanas en la dosis de 3,0 mg [2].' },
    { icono: 'Flag', termino: 'Regla de suspensión', definicion: 'Criterio de la ficha para retirar el tratamiento cuando no hay respuesta a las 12 semanas en 3,0 mg [2].' },
    { icono: 'Ruler', termino: 'Puntaje z del índice de masa corporal', definicion: 'Distancia del índice de un niño frente al promedio de su edad y sexo. Se usa en niños y adolescentes porque siguen creciendo [2].' },
    { icono: 'RefreshCw', termino: 'Recuperación de peso', definicion: 'Peso que se vuelve a ganar después de suspender. Se mide en kilos por mes o como porcentaje de lo perdido [2].' },
  ],
  mapa: {
    centro: 'Evidencia de la liraglutida en el peso',
    ramas: [
      { titulo: 'Adultos', icono: 'Users', nodos: ['Menos 8,0 % frente a menos 2,6 %', '63,5 % bajó 5 % o más', 'Menos diabetes en prediabetes'] },
      { titulo: 'Regla de las 12 semanas', icono: 'Timer', nodos: ['Menos del 5 %: suspender', 'Respondedores: 11,2 % al año', 'Igual en la ficha y en el INVIMA'] },
      { titulo: 'Menores de edad', icono: 'GraduationCap', nodos: ['En Colombia: no aprobada', 'Ficha europea: sí los incluye', 'Recuperan al suspender'] },
      { titulo: 'Comparación', icono: 'BarChart3', nodos: ['Semaglutida: menos 15,8 %', 'Liraglutida: menos 6,4 %', 'Guía de la OMS'] },
      { titulo: 'Al suspender', icono: 'RefreshCw', nodos: ['0,4 kilos al mes', '60 % recuperado al año', 'Tratamiento a largo plazo'] },
    ],
  },
  secciones: [
    {
      titulo: 'El programa SCALE en adultos',
      parrafos: [
        'La liraglutida de 3,0 mg se estudió en cuatro ensayos de fase 3, doble ciego y contra placebo. Sumaron 5358 adultos. En todos, el medicamento iba junto a una dieta baja en calorías y más actividad física [2].',
        'El estudio principal incluyó 3731 personas con obesidad, o con sobrepeso más dislipidemia o hipertensión. A las 56 semanas, el peso bajó un 8,0 % con liraglutida y un 2,6 % con placebo. En kilos, fueron 8,4 frente a 2,8 [2].',
        'La proporción de respondedores dice más que el promedio. El 63,5 % perdió al menos el 5 % de su peso, frente al 26,6 % con placebo. El 32,8 % perdió más del 10 %, frente al 10,1 % [2]. Es decir, una de cada tres personas superó el 10 %, y dos de cada tres no lo lograron.',
        'Los otros tres ensayos miraron poblaciones distintas. En 846 personas con diabetes tipo 2, el peso bajó 5,9 % frente a 2,0 %. En 359 personas con apnea del sueño moderada o grave, bajó 5,7 % frente a 1,6 % en 32 semanas. Y el índice de apneas cayó 12,2 eventos por hora frente a 6,1 [2].',
        'El cuarto ensayo probó otra pregunta: mantener lo ya perdido. Entraron 422 personas que habían bajado al menos un 5 % con una dieta baja en calorías. Con liraglutida, el 81,4 % mantuvo esa pérdida; con placebo, el 48,9 % [2].',
      ],
    },
    {
      titulo: 'Más allá de la báscula',
      parrafos: [
        'En el estudio principal había personas con prediabetes. A las 56 semanas, el 69,2 % de ellas volvió a una glucosa normal con liraglutida, frente al 32,7 % con placebo [2].',
        'Las 2254 personas con prediabetes siguieron 160 semanas. Al final, el 3 % del grupo con liraglutida tenía diabetes tipo 2, frente al 11 % con placebo. El tiempo hasta el diagnóstico fue 2,7 veces más largo [2]. La pérdida de peso ocurrió sobre todo el primer año y se sostuvo: 6,2 % frente a 1,8 % a las 160 semanas [2].',
        'También mejoraron otros factores. A las 56 semanas, la presión sistólica bajó 4,3 milímetros de mercurio con liraglutida y 1,5 con placebo. La cintura bajó 8,2 centímetros frente a 4,0 [2].',
        'Un detalle para no confundir clases. Estos estudios no se diseñaron para medir infartos ni muertes. Lo que la liraglutida mostró en desenlaces cardiovasculares viene de LEADER, en diabetes tipo 2 y con hasta 1,8 mg. Eso lo viste en la clase anterior.',
      ],
    },
    {
      titulo: 'La regla de las 12 semanas',
      parrafos: [
        'La ficha define a los respondedores tempranos con un plazo preciso. Son quienes pierden el 5 % o más tras 12 semanas en la dosis de 3,0 mg. Antes vienen cuatro semanas de escalada [2].',
        'En el estudio principal, el 67,5 % fue respondedor temprano. En el de diabetes tipo 2, el 50,4 % [2]. Es coherente con lo visto: en el ensayo de diabetes también se perdió menos peso.',
        'Lo que pasa después explica la regla. De los respondedores tempranos, se estima que el 86,2 % llega al 5 % al año, y el 51 % al 10 %. Su pérdida media prevista al año es del 11,2 % [2]. En cambio, entre quienes no llegaron al 5 % a las 12 semanas, el 93,4 % no alcanza el 10 % al año [2].',
        'Por eso la ficha dice que en adultos se suspende si no hay al menos un 5 % de pérdida a las 12 semanas en 3,0 mg [2]. El INVIMA fija la misma regla en Colombia [3]. La regla protege al paciente de seguir un tratamiento que no le está sirviendo.',
        'El papel del visitador es dar la regla completa, no aplicarla. Dice cuándo se cuenta, qué umbral corresponde y qué predice. La decisión de seguir o suspender es del médico tratante.',
      ],
    },
    {
      titulo: 'Menores de edad: estudiada, pero no aprobada en Colombia',
      parrafos: [
        'Empieza por lo aprobado. En Colombia, el INVIMA limitó la dosis de 3,0 mg a mayores de 18 años. En 2025 revisó de nuevo la petición de incluir adolescentes y mantuvo la negativa. Dijo que persiste un margen importante de incertidumbre sobre la eficacia a largo plazo y la seguridad en una población especialmente vulnerable [3]. La ficha europea sí incluye menores [2]. Lo que sigue te sirve para entender la pregunta de un médico, no para ofrecer ese uso.',
        'En adolescentes de 12 a 17 años con obesidad, un ensayo de 56 semanas incluyó 251 participantes. El puntaje z del índice de masa corporal bajó 0,22 más que con placebo. El 43,25 % redujo su índice al menos un 5 %, frente al 18,73 % con placebo [2].',
        'En peso, el grupo con liraglutida bajó 2,65 % y el grupo con placebo subió 2,37 %. No se vieron efectos sobre el crecimiento ni sobre la pubertad [2]. Pero al suspender, durante 26 semanas, el puntaje z volvió a subir más que en el grupo de placebo [2].',
        'En niños de 6 a 11 años, el ensayo SCALE Kids asignó 82 participantes en proporción de dos a uno. A las 56 semanas, el índice de masa corporal bajó 5,8 % con liraglutida y subió 1,6 % con placebo [4].',
        'El peso subió en los dos grupos, porque los niños crecen. Subió 1,6 % con liraglutida y 10,0 % con placebo. El 46 % redujo su índice al menos un 5 %, frente al 9 % [4]. Los efectos digestivos fueron más frecuentes: 80 % frente a 54 %. Los eventos adversos serios fueron 12 % frente a 8 % [4].',
      ],
    },
    {
      titulo: 'Dónde queda frente a otras opciones',
      parrafos: [
        'El ensayo STEP 8 comparó cara a cara dos medicamentos en 338 adultos sin diabetes. A las 68 semanas, el peso bajó 15,8 % con semaglutida semanal de 2,4 mg y 6,4 % con liraglutida diaria de 3,0 mg [5]. El 70,9 % perdió el 10 % o más con semaglutida, frente al 25,6 % con liraglutida.',
        'En ese mismo estudio, los efectos digestivos fueron parecidos: 84,1 % con semaglutida y 82,7 % con liraglutida. Abandonaron el tratamiento por cualquier causa el 13,5 % con semaglutida y el 27,6 % con liraglutida [5].',
        'Un metaanálisis en red reunió 132 ensayos con 48 209 adultos. Frente a solo cambios de estilo de vida, los agonistas del receptor de GLP-1 tuvieron una razón de momios de 6,33 para bajar el 5 % o más. La razón de momios de abandonar por efectos adversos fue de 2,22. Dentro de la clase, la semaglutida mostró el mayor beneficio [6]. Su búsqueda llega a marzo de 2021.',
        'Otro metaanálisis en adultos sin diabetes da el mismo orden. Frente a placebo, la liraglutida bajó 2,00 puntos de índice de masa corporal; la semaglutida, 4,20, y la tirzepatida, 6,50 [1].',
        'La OMS publicó en diciembre de 2025 su primera guía sobre estos medicamentos. Recomienda, de forma condicional, que los adultos los usen a largo plazo para tratar la obesidad, excepto en el embarazo. Y sugiere sumarlos a intervenciones conductuales intensivas [7]. La guía incluye la liraglutida, la semaglutida y la tirzepatida [8]. Un visitador que reconoce el lugar real de la liraglutida gana algo que ningún folleto da: credibilidad.',
      ],
    },
    {
      titulo: 'Qué pasa cuando se suspende',
      parrafos: [
        'Una revisión de 2026 reunió 37 estudios con 9341 participantes que dejaron un medicamento para el peso. En promedio, recuperaron 0,4 kilos al mes. Los marcadores cardiometabólicos volverían a su valor inicial en unos 1,4 años [9].',
        'La recuperación fue más rápida que tras dejar un programa conductual: 0,3 kilos más al mes, sin importar cuánto se había perdido [9]. Ese dato no dice que el medicamento falle. Dice que su efecto depende de seguir usándolo.',
        'Otra revisión de 2026 modeló la curva con seis ensayos y 3236 participantes. Al año de suspender se recupera el 60 % del peso perdido. La curva se va aplanando y se estima que se estabiliza en el 75,3 %. La mitad de esa recuperación ocurre en unas 23 semanas [10].',
        'La curva fue parecida con liraglutida, semaglutida y tirzepatida [10]. Vuelve a Cali: el médico tiene razón en que el peso vuelve. Daniela responde que pasa con toda la clase, porque la obesidad es crónica. Por eso la OMS habla de tratamiento a largo plazo [7].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Los cuatro ensayos SCALE en adultos',
      alt: 'Tabla con los cuatro ensayos: población, duración, cambio de peso con liraglutida y con placebo, y proporción que perdió el 5 % o más cuando la ficha la da.',
      columnas: ['Ensayo', 'Población', 'Duración', 'Peso con liraglutida', 'Peso con placebo'],
      filas: [
        ['Obesidad y prediabetes', '3731 adultos con obesidad, o sobrepeso con dislipidemia o hipertensión', '56 semanas', 'Menos 8,0 %', 'Menos 2,6 %'],
        ['Diabetes', '846 adultos con diabetes tipo 2', '56 semanas', 'Menos 5,9 %', 'Menos 2,0 %'],
        ['Apnea del sueño', '359 adultos con apnea moderada o grave', '32 semanas', 'Menos 5,7 %', 'Menos 1,6 %'],
        ['Mantenimiento', '422 adultos que ya habían bajado 5 % o más', '56 semanas', 'Menos 6,3 % adicional', 'Menos 0,2 %'],
      ],
      fuente: 'Ficha técnica europea de la liraglutida para manejo del peso, sección 5.1 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'La decisión a las 12 semanas en 3,0 mg',
      alt: 'Flujo de dos preguntas: si el paciente es adulto o menor de edad, y si alcanzó el umbral. En menores de edad, la dosis de 3,0 mg no está aprobada en Colombia. Si un adulto no lo alcanzó, la ficha y el INVIMA indican suspender.',
      preguntas: [
        {
          pregunta: '¿El paciente es adulto o menor de edad?',
          respuestas: [
            { cuando: 'Adulto', hacer: 'El umbral es perder al menos el 5 % del peso inicial [2].', tono: 'normal' },
            { cuando: 'Menor de 18 años', hacer: 'La dosis de 3,0 mg no está aprobada en Colombia a esa edad [3].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿El adulto alcanzó el umbral tras 12 semanas en 3,0 mg?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Respondedor temprano: el médico puede continuar [2].', tono: 'bien' },
            { cuando: 'No', hacer: 'La ficha y el INVIMA indican suspender [2,3].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Pérdida de peso a las 68 semanas en STEP 8',
      alt: 'Barras horizontales: semaglutida de 2,4 mg semanal, 15,8 %; liraglutida de 3,0 mg diaria, 6,4 %; placebo, 1,9 %.',
      eje: 'Porcentaje de peso perdido desde el inicio',
      barras: [
        { etiqueta: 'Semaglutida 2,4 mg semanal', valor: 15.8, rotulo: '15,8 %', tono: 'normal' },
        { etiqueta: 'Liraglutida 3,0 mg diaria', valor: 6.4, rotulo: '6,4 %', tono: 'normal' },
        { etiqueta: 'Placebo', valor: 1.9, rotulo: '1,9 %', tono: 'alerta' },
      ],
      nota: 'Adultos sin diabetes, todos con consejería de dieta y actividad física. El placebo es el de los dos grupos juntos.',
      fuente: 'Rubino y otros, 2022 [5].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'El efecto dura mientras dura el tratamiento',
      texto: 'Al suspender, el peso vuelve: unos 0,4 kilos al mes y el 60 % de lo perdido al año. Pasa con toda la clase de agonistas del receptor de GLP-1 [9,10].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En el estudio principal, ¿qué proporción perdió al menos el 5 % del peso con liraglutida?',
      opciones: [
        { texto: 'El 32,8 %.', correcta: false, retro: 'Esa es la proporción que perdió más del 10 % [2].' },
        { texto: 'El 63,5 %.', correcta: true, retro: 'Correcto, frente al 26,6 % con placebo [2].' },
        { texto: 'El 86,2 %.', correcta: false, retro: 'Ese porcentaje es la predicción al año solo para los respondedores tempranos [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una adulta perdió el 3 % de su peso tras 12 semanas en 3,0 mg. ¿Qué dice la ficha?',
      opciones: [
        { texto: 'Subir a una dosis mayor de 3,0 mg.', correcta: false, retro: 'La ficha no recomienda pasar de 3,0 mg al día [2].' },
        { texto: 'Esperar otras 12 semanas y volver a medir.', correcta: false, retro: 'La ficha fija el punto de decisión a las 12 semanas en 3,0 mg [2].' },
        { texto: 'Suspender el tratamiento.', correcta: true, retro: 'Correcto. No llegó al 5 %, y la decisión final es del médico [2].' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: 'Según la revisión que modeló seis ensayos, ¿cuánto del peso perdido se recupera al año de suspender?',
      opciones: [
        { texto: 'Cerca del 10 %.', correcta: false, retro: 'La recuperación es mucho mayor: el 60 % al año [10].' },
        { texto: 'El 60 %.', correcta: true, retro: 'Correcto. Y se estima que se estabiliza en el 75,3 % [10].' },
        { texto: 'Todo, en los primeros tres meses.', correcta: false, retro: 'La curva sube rápido al inicio y luego se aplana; al año va en el 60 % [10].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Compara con otra molécula', texto: 'Abre la monografía de la tirzepatida y fíjate en qué la diferencia de los agonistas del receptor de GLP-1 como la liraglutida.', boton: 'Ver tirzepatida', ruta: '/vademecum/tirzepatida' },
    { titulo: 'Practica con un caso', texto: 'Resuelve el caso clínico de obesidad y aplica lo que viste sobre el tratamiento a largo plazo.', boton: 'Ir al caso', ruta: '/casos-clinicos/obesidad' },
  ],
  ejemploResuelto: {
    titulo: 'Daniela explica la evaluación de las 12 semanas',
    enunciado: 'Una médica le cuenta a Daniela que su paciente adulta pesaba 100 kilos al llegar a 3,0 mg y hoy, 12 semanas después, pesa 97. Pregunta qué dice la evidencia.',
    pasos: [
      { titulo: 'Calcular la pérdida', accion: 'Resta 100 menos 97 y divide por 100: 3 % del peso.', porque: 'La regla se mide en porcentaje del peso inicial [2].' },
      { titulo: 'Comparar con el umbral', accion: 'Señala que en adultos el umbral es el 5 %.', porque: 'Es el criterio de la ficha para seguir [2].' },
      { titulo: 'Dar la predicción', accion: 'Explica que el 93,4 % de quienes no llegan al 5 % a las 12 semanas no alcanza el 10 % al año.', porque: 'Es lo que muestra el análisis de respondedores de la ficha [2].' },
      { titulo: 'Devolver la decisión', accion: 'Indica que la ficha dice suspender y que la decisión es de la médica.', porque: 'El visitador informa la regla; no la aplica.' },
    ],
    conclusion: 'La médica recibe el cálculo, el umbral y lo que predice. Daniela no promete que la paciente vaya a responder si sigue.',
  },
  practica: {
    titulo: 'Tres casos sobre la dosis de 3,0 mg',
    objetivo: [2, 3],
    enunciado: 'Un endocrinólogo le muestra a Daniela tres casos: dos adultos que llevan 12 semanas en 3,0 mg y un adolescente que no la usa. Le pide que le recuerde qué está aprobado en cada uno.',
    preguntas: [
      'Adulto que pasó de 120 a 112 kilos.',
      'Adulta que pasó de 90 a 87 kilos.',
      'Adolescente de 15 años con obesidad: el médico pregunta si puede usar 3,0 mg.',
    ],
    pistas: [
      'Calcula el porcentaje frente al valor inicial.',
      'En adultos el umbral es el 5 % del peso.',
      'En menores de edad, empieza por lo que aprobó el INVIMA.',
    ],
    solucion: [
      'Perdió 8 kilos, el 6,7 %: es respondedor temprano y el médico puede continuar [2].',
      'Perdió 3 kilos, el 3,3 %: la ficha indica suspender [2].',
      'En Colombia no está aprobada en menores de 18 años. Daniela lo dice así y tramita la pregunta por el canal científico de su empresa [3].',
    ],
  },
  caso: {
    titulo: 'La respuesta al médico de Cali',
    objetivo: [3, 4],
    contexto: 'El médico de la clínica de obesidad insiste: si el peso vuelve al suspender, la liraglutida no sirve. Daniela tiene que responder.',
    pregunta: '¿Qué respuesta es la más sólida?',
    opciones: [
      { texto: 'Con liraglutida el peso no vuelve si el paciente sigue la dieta.', correcta: false, retro: 'La evidencia muestra recuperación al suspender con toda la clase, también con dieta [9,10].' },
      { texto: 'Pasa con toda la clase: el efecto depende de seguirla, como dice la OMS.', correcta: true, retro: 'Correcto. Acepta el dato y lo explica: la obesidad es crónica y la OMS habla de uso a largo plazo [7,10].' },
      { texto: 'Mejor cambie a semaglutida, que no tiene ese problema.', correcta: false, retro: 'La recuperación fue parecida con liraglutida, semaglutida y tirzepatida [10].' },
    ],
  },
  errores: [
    { error: 'Decir que con liraglutida todos bajan más del 10 %.', correccion: 'En el estudio principal, el 32,8 % bajó más del 10 %. Dos de cada tres no lo lograron [2].' },
    { error: 'Sugerir subir la dosis si no hay respuesta a las 12 semanas.', correccion: 'El techo es 3,0 mg. Sin el 5 % de pérdida, la ficha indica suspender [2].' },
    { error: 'Ofrecer la dosis de 3,0 mg para adolescentes.', correccion: 'El INVIMA la limitó a mayores de 18 años. La ficha europea sí incluye menores, pero ese uso no está aprobado en Colombia [2,3].' },
    { error: 'Presentar la liraglutida como igual de potente que la semaglutida.', correccion: 'En STEP 8, la semaglutida bajó 15,8 % y la liraglutida 6,4 % a las 68 semanas [5].' },
    { error: 'Prometer que el peso perdido se mantiene al suspender.', correccion: 'Se recuperan unos 0,4 kilos al mes y el 60 % de lo perdido al año [9,10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuánto bajó el peso a las 56 semanas en el estudio principal?', respuesta: '8,0 % con liraglutida y 2,6 % con placebo.' },
    { objetivo: 1, pregunta: '¿Qué pasó con la diabetes en personas con prediabetes a las 160 semanas?', respuesta: 'La tuvo el 3 % con liraglutida y el 11 % con placebo.' },
    { objetivo: 2, pregunta: '¿Qué es un respondedor temprano?', respuesta: 'Quien pierde el 5 % o más del peso tras 12 semanas en 3,0 mg.' },
    { objetivo: 2, pregunta: '¿Qué pérdida media se predice al año en los respondedores tempranos?', respuesta: 'El 11,2 % del peso inicial.' },
    { objetivo: 3, pregunta: '¿A qué edades limitó el INVIMA la dosis de 3,0 mg?', respuesta: 'A mayores de 18 años, aunque la ficha europea incluya menores.' },
    { objetivo: 3, pregunta: '¿Qué medicamento bajó más de peso en STEP 8?', respuesta: 'La semaglutida semanal de 2,4 mg: 15,8 % frente a 6,4 % con liraglutida.' },
    { objetivo: 4, pregunta: '¿Cuántos kilos al mes se recuperan en promedio al suspender?', respuesta: 'Unos 0,4 kilos al mes.' },
    { objetivo: 4, pregunta: '¿En qué valor se estima que se estabiliza la recuperación?', respuesta: 'En el 75,3 % del peso perdido.' },
  ],
  resumen: [
    'En el estudio principal, la liraglutida de 3,0 mg bajó el peso 8,0 % frente a 2,6 % con placebo a las 56 semanas; el 63,5 % perdió al menos el 5 % [2].',
    'En adultos se suspende si no hay al menos 5 % de pérdida tras 12 semanas en 3,0 mg: lo dicen la ficha europea y el INVIMA [2,3].',
    'En Colombia, la dosis de 3,0 mg es solo para mayores de 18 años. La ficha europea incluye menores, pero aquí ese uso no está aprobado ni se ofrece [2,3].',
    'La semaglutida y la tirzepatida bajan más peso; reconocerlo da credibilidad, y la OMS respalda el uso a largo plazo de estas terapias [1,5,7].',
    'Al suspender se recupera el 60 % del peso perdido al año, con toda la clase de agonistas [10].',
  ],
  presentaciones: PESO,
  referencias: [YIN, EMA_PESO, INVIMA_PESO_2025, FOX, RUBINO_STEP8, SHI, OMS_GLP1, CELLETTI, WEST, BUDINI],
  keywords: ['liraglutida para bajar de peso', 'liraglutida 3 mg', 'estudios SCALE', 'regla de las 12 semanas', 'respondedor temprano', 'liraglutida frente a semaglutida', 'STEP 8', 'recuperación de peso al suspender', 'guía de la OMS sobre GLP-1', 'manejo del peso'],
};
