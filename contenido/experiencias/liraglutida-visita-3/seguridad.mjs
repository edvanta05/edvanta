/**
 * Unidad 3, clase 9. Seguridad, contraindicaciones y farmacovigilancia.
 *
 * Leídas completas en CIMA: las secciones 4.3, 4.4, 4.6 y 4.8 de las dos
 * fichas técnicas europeas de la liraglutida. En PMC: Ueda, 2026, con su
 * figura 2; Wen y otros, 2025, resumen y resultados de pancreatitis; Anatriello
 * y otros, 2026, resumen, resultados descriptivos, límites y figura 3. La
 * Resolución INVIMA 2024015321 de 2024 (artículos 2, 3, 6, 8 y 23) se leyó
 * para el Curso de Visita Médica y se usa la misma referencia.
 *
 * Las contraindicaciones son las de la ficha europea. La de Estados Unidos
 * añade la del carcinoma medular de tiroides: el dato sale de Ueda, no se
 * abrió la ficha estadounidense. La clase pide confirmar el registro
 * sanitario colombiano de cada producto antes de hablar.
 *
 * Los números de la figura 2 de Ueda suponen que el riesgo es causal; el autor
 * lo advierte y la clase también.
 *
 * Liliana y el médico de esta clase son ficticios.
 */
import { ANATRIELLO, UEDA, FICHA_DIABETES, FICHA_PESO, WEN, RES15321 } from './fuentes.mjs';

export default {
  titulo: 'Seguridad, contraindicaciones y farmacovigilancia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la novena clase del Curso de liraglutida para visitadores médicos. Con ella cierras la unidad de evidencia. Vas a aprender a hablar de los riesgos con el mismo orden que usas para los beneficios. También vas a saber qué hacer cuando un médico te cuenta un evento adverso.',
  },
  objetivo: 'Al terminar vas a poder explicar las contraindicaciones y advertencias de la liraglutida y canalizar un evento adverso según la norma colombiana.',
  gancho: {
    titulo: 'Un dolor que no era del estómago',
    texto: 'Liliana es visitadora en Ibagué. Al despedirse, un internista le comenta algo de pasada. Una paciente que usa liraglutida ingresó anoche con dolor fuerte en el abdomen y vómito. Los médicos sospechan una pancreatitis. Él dice que seguro fue la comida. Liliana tiene dos segundos para decidir. Si sonríe y se va, el caso se pierde.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/glp1-reportes-tiroideos-eudravigilance.webp', ancho: 1400, alto: 724,
      credito: { fuente: 'Anatriello A, Liguori V, Pentella C, et al. Pharmacol Rep. 2026;78(5):1653–66, figura 3', url: 'https://doi.org/10.1007/s43440-026-00864-4', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico de barras horizontales en inglés con el número de eventos reportados por sistema del cuerpo. Los gastrointestinales llegan a cerca de 28 000. Siguen los generales y del sitio de administración, con unos 11 000, y las lesiones y complicaciones de procedimientos, con unos 9000.',
      pie: 'Eventos reportados en Europa con los agonistas de GLP-1, agrupados por sistema del cuerpo. Los digestivos superan con claridad a los demás. El gráfico cuenta reportes, no mide qué tan probable es cada evento [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/glp1-riesgos-serios-certeza.webp', ancho: 760, alto: 477,
      credito: { fuente: 'Ueda P. J Intern Med. 2026;300(6):758–78, figura 2', url: 'https://doi.org/10.1111/joim.70170', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tabla en inglés con siete eventos serios, el riesgo relativo usado y el número de personas tratadas por año para que ocurra un caso más, si la relación fuera causal. Vesícula y vías biliares: 160 en diabetes tipo 2 y 300 en obesidad. Pancreatitis aguda: 700 y 3000. Cáncer de tiroides: 12 000 y 15 000.',
      pie: 'Cuántas personas habría que tratar durante un año para ver un caso más de cada evento, si el medicamento fuera la causa. El autor lo presenta como ejercicio: para la mayoría, esa causa no está demostrada [5].',
    },
  ],
  activacion: [
    { pregunta: 'Si un medicamento tiene pocas contraindicaciones, ¿es seguro para todos?', respuesta: 'No. Además de las contraindicaciones hay advertencias, poblaciones sin datos y situaciones en las que no se recomienda.' },
    { pregunta: '¿Hay que estar seguro de la causa para reportar un evento adverso?', respuesta: 'No. Basta la sospecha. Evaluar la causa es trabajo del programa de farmacovigilancia.' },
  ],
  objetivos: [
    'Enumerar la contraindicación, las advertencias y las poblaciones en las que no se recomienda la liraglutida.',
    'Describir las reacciones adversas más frecuentes y cuándo aparecen.',
    'Diferenciar un riesgo establecido de una señal que todavía es incierta.',
    'Canalizar un evento adverso según la norma colombiana y sus plazos.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Contraindicación', definicion: 'Situación en la que el medicamento no debe usarse. En la ficha europea de la liraglutida es la hipersensibilidad al principio activo o a sus excipientes [2].' },
    { icono: 'Flag', termino: 'Advertencia', definicion: 'Riesgo que exige vigilar, informar o suspender. No siempre impide el uso.' },
    { icono: 'Activity', termino: 'Señal', definicion: 'Información sobre una posible relación entre un evento y un medicamento, desconocida o mal documentada antes [3].' },
    { icono: 'ClipboardCheck', termino: 'Trazabilidad', definicion: 'Registrar el nombre y el número de lote del medicamento administrado. La ficha lo pide por ser un producto biológico [2].' },
  ],
  mapa: {
    centro: 'Seguridad de la liraglutida',
    ramas: [
      { titulo: 'No usar', icono: 'AlertTriangle', nodos: ['Hipersensibilidad', 'Diabetes tipo 1', 'Embarazo y lactancia'] },
      { titulo: 'Vigilar', icono: 'Activity', nodos: ['Pancreatitis', 'Vesícula', 'Deshidratación', 'Hipoglucemia con otros'] },
      { titulo: 'Lo frecuente', icono: 'Users', nodos: ['Náuseas', 'Diarrea', 'Primeras semanas'] },
      { titulo: 'Lo incierto', icono: 'Scale', nodos: ['Tiroides', 'Pancreatitis en conjunto', 'Nervio óptico'] },
      { titulo: 'Reportar', icono: 'ClipboardCheck', nodos: ['Basta la sospecha', 'Serio: 15 días', 'No serio: 90 días'] },
    ],
  },
  secciones: [
    {
      titulo: 'Quién no debe usarla',
      parrafos: [
        'La ficha europea tiene una sola contraindicación: la hipersensibilidad al principio activo o a los excipientes [2]. Eso no significa que sirva para todos. Las demás restricciones están en las advertencias, y hay que leerlas completas.',
        'La liraglutida no se usa en la diabetes tipo 1 ni para tratar la cetoacidosis. Tampoco reemplaza a la insulina [2]. Se ha reportado cetoacidosis en personas que dependen de la insulina y la redujeron o suspendieron de golpe [2].',
        'No se recomienda en la insuficiencia cardiaca de clase IV, porque no hay experiencia. Tampoco en la enfermedad inflamatoria intestinal ni en la gastroparesia diabética, porque la experiencia es limitada [2].',
        'No se debe usar en el embarazo. Se suspende si la persona desea quedar embarazada o si ya lo está [4]. En la lactancia tampoco se usa, por falta de experiencia [4].',
        'En Estados Unidos la ficha añade otra contraindicación. Es el antecedente personal o familiar de carcinoma medular de tiroides, o de neoplasia endocrina múltiple tipo 2 [5]. Las fichas cambian entre países. En Colombia manda la información del registro sanitario de cada producto.',
      ],
    },
    {
      titulo: 'Lo que se vigila durante el tratamiento',
      parrafos: [
        'La pancreatitis aguda encabeza la lista. El paciente debe conocer sus síntomas. Ante la sospecha se interrumpe la liraglutida, y no se reinicia si el diagnóstico se confirma [2].',
        'Le sigue la vesícula. En los ensayos de peso hubo más cálculos y colecistitis que con placebo, y la pérdida de peso explicó solo una parte [4]. El paciente debe saber cuándo consultar por dolor abdominal.',
        'El vómito y la diarrea pueden deshidratar. Se han reportado casos de falla renal aguda, así que hay que cuidar la hidratación [2]. Con una sulfonilurea o con insulina, además, aumenta el riesgo de hipoglucemia. Reducir la dosis de esos medicamentos lo disminuye [2].',
        'Hay una advertencia que interesa a cirujanos y anestesiólogos. Se han notificado casos de aspiración pulmonar en personas sometidas a anestesia general o sedación profunda. Por eso, antes del procedimiento se considera que el estómago puede conservar contenido [2].',
        'También se usa con precaución en la enfermedad tiroidea [2]. Y en el manejo del peso se controla la frecuencia cardiaca [4]. Ninguna de estas advertencias es letra pequeña. Es la parte de la ficha que evita daños, y merece el mismo tiempo que la eficacia.',
      ],
    },
    {
      titulo: 'Las reacciones que el médico verá más',
      parrafos: [
        'Las náuseas y la diarrea son muy frecuentes en la ficha de diabetes. El vómito, el estreñimiento, el dolor abdominal y la dispepsia son frecuentes [2]. En la de manejo del peso, el vómito, el estreñimiento y el dolor de cabeza también son muy frecuentes [4].',
        'En los ensayos de peso, el 67,9 % de los participantes tuvo alguna reacción gastrointestinal [4]. La mayoría fue leve o moderada, y no llevó a suspender. Se concentraron en las primeras semanas y luego bajaron [4].',
        'Eso no quiere decir que nadie abandone. En los ensayos largos de diabetes suspendió por reacciones adversas el 7,8 % con liraglutida, frente al 3,4 % con el comparador [2]. Es un dato que ayuda al médico a preparar el seguimiento.',
        'En LEADER hubo cálculos en la vesícula en el 1,5 % con liraglutida y en el 1,1 % con placebo. La pancreatitis confirmada fue del 0,4 % y del 0,5 % [2]. El segundo dato tranquiliza, pero no elimina la advertencia.',
      ],
    },
    {
      titulo: 'Lo establecido y lo incierto',
      parrafos: [
        'No todos los riesgos tienen la misma certeza. Una revisión de 2026 examinó siete eventos serios discutidos con los agonistas de GLP-1 [5]. Solo uno tuvo pruebas consistentes de relación causal: la enfermedad de la vesícula y las vías biliares [5].',
        'En los ensayos, su riesgo relativo fue de 1,37 [5]. Fue mayor con dosis más altas, con tratamientos más largos y en los estudios de peso [5]. Ese patrón, donde más dosis trae más eventos, refuerza la idea de causa.',
        'Con la pancreatitis los datos no coinciden. Un metaanálisis de 62 estudios encontró un riesgo relativo de 1,44 [6]. Pero al separar los ensayos según el tratamiento de base, la diferencia dejó de ser significativa en los dos grupos [6]. La causalidad sigue incierta, y la precaución se mantiene [5].',
        'El cáncer de tiroides es la pregunta que más llega. Los roedores desarrollaron tumores de las células C [5]. En humanos esas células tienen muchos menos receptores, y los estudios grandes en general no mostraron más riesgo [5]. Aun así, la revisión considera incierta la causalidad [5]. La respuesta honesta no es sí ni no.',
        'Las cifras absolutas ponen proporción. Si la relación fuera causal, en diabetes tipo 2 habría un caso biliar más por cada 160 personas tratadas durante un año. Para la tiroides, uno por cada 12 000 [5]. Son cálculos ilustrativos, no una medida del riesgo de cada paciente.',
      ],
    },
    {
      titulo: 'Qué dice y qué no dice un reporte',
      parrafos: [
        'La figura de apertura viene de una base europea. Reunió 34 956 casos con agonistas de GLP-1 entre enero de 2022 y septiembre de 2024 [1]. El 55 % lo reportó un profesional de la salud [1].',
        'Esos números cuentan reportes. No dicen cuántas personas usaron el medicamento ni si el medicamento fue la causa. Por eso no se puede calcular con ellos la frecuencia de un evento, ni decir que un producto es más seguro que otro.',
        'Tienen además un problema conocido: se reporta mucho menos de lo que ocurre, tanto lo serio como lo no serio [1]. Cuando faltan reportes, las señales tardan más en aparecer [1].',
        'Entonces, ¿para qué sirven? Para detectar lo que los ensayos no alcanzan a ver, porque un evento raro no aparece en unos miles de participantes. El reporte abre la pregunta. Otros estudios la responden. Por eso un caso bien contado, con fechas, dosis y otros medicamentos, vale más que diez casos incompletos.',
      ],
    },
    {
      titulo: 'Cómo se reporta en Colombia',
      parrafos: [
        'La norma define el evento adverso como cualquier suceso médico desafortunado durante un tratamiento. No exige que el medicamento lo haya causado [3]. Una hospitalización lo convierte en serio [3]. La paciente de Liliana cumple las dos condiciones.',
        'Los titulares del registro y los fabricantes deben tener un programa de farmacovigilancia [3]. Ese programa comunica los eventos serios al INVIMA dentro de los 15 días calendario siguientes a conocerlos. Los no serios, dentro de los 90 días [3]. Incluye los fallos terapéuticos [3].',
        'Tu tarea es corta y tiene afán. Escuchas, anotas lo que el médico quiera contar y pasas el caso ese mismo día al programa de tu empresa. No investigas la causa. No opinas sobre el diagnóstico. La edad y el sexo ayudan; el nombre y la cédula no se piden en la visita.',
        'Con la liraglutida hay un dato que se olvida: el número de lote. La ficha pide registrar el nombre y el lote porque es un medicamento biológico [2]. Sin él, es difícil saber si varios casos comparten el mismo producto.',
        'El médico también puede reportar por su cuenta. Ofrécele el canal de su institución y el del programa de tu empresa. Un caso reportado dos veces se depura. Un caso que nadie reporta se pierde.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'De la ficha a la conversación',
      alt: 'Tabla con seis advertencias de la liraglutida, lo que pide la ficha y la pregunta que ayuda al médico.',
      columnas: ['Situación', 'Lo que pide la ficha', 'A quién le interesa más'],
      filas: [
        ['Dolor abdominal intenso', 'Interrumpir ante la sospecha de pancreatitis y no reiniciar si se confirma', 'Urgencias y medicina interna'],
        ['Cálculos o colecistitis', 'Informar los síntomas al paciente', 'Medicina general y cirugía'],
        ['Vómito o diarrea', 'Prevenir la deshidratación', 'Nefrología y medicina familiar'],
        ['Insulina o sulfonilurea', 'Considerar reducir la dosis de ese medicamento', 'Endocrinología'],
        ['Anestesia o sedación profunda', 'Considerar contenido gástrico residual', 'Anestesiología'],
        ['Deseo de embarazo', 'Suspender', 'Ginecología'],
      ],
      fuente: 'Fichas técnicas de la liraglutida para diabetes [2] y para manejo del peso [4], secciones 4.4 y 4.6. La última columna es una orientación de Edvanta.',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Qué tan firme es cada riesgo',
      alt: 'Esquema con cuatro riesgos ordenados por la certeza de la evidencia: vesícula, retinopatía, pancreatitis y cáncer de tiroides.',
      nodos: [
        { icono: 'ShieldCheck', titulo: 'Vesícula y vías biliares', efecto: 'Evidencia consistente', texto: 'Más casos en los ensayos, sobre todo con dosis altas y tratamientos largos.', tono: 'alerta' },
        { icono: 'Activity', titulo: 'Retinopatía diabética', efecto: 'Empeoramiento temprano', texto: 'Parece ligado a la mejoría rápida de la glucosa en quien ya tenía retinopatía.', tono: 'normal' },
        { icono: 'Scale', titulo: 'Pancreatitis aguda', efecto: 'Causalidad incierta', texto: 'Resultados distintos entre análisis. La advertencia se mantiene.', tono: 'normal' },
        { icono: 'Atom', titulo: 'Cáncer de tiroides', efecto: 'Causalidad incierta', texto: 'Señal en roedores. Los estudios grandes en humanos en general no la confirman.', tono: 'normal' },
      ],
      resultado: 'Incierto no significa descartado. Significa que hay que decirlo así.',
      fuente: 'Ueda, 2026 [5].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Contar reportes no es medir riesgo',
      texto: 'Un gráfico de reportes no dice cuántas personas usaron el medicamento. No lo uses para comparar la seguridad de dos productos.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Un médico te cuenta un evento con liraglutida',
      alt: 'Flujo de tres preguntas para canalizar un evento adverso: si es serio, si se conoce el lote y si el médico quiere reportar.',
      preguntas: [
        {
          pregunta: '¿Hubo hospitalización, riesgo para la vida, discapacidad o muerte?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es serio. Pásalo hoy al programa: el INVIMA debe conocerlo en 15 días calendario [3].', tono: 'alerta', sigue: true },
            { cuando: 'No, o no lo sabes', hacer: 'Pásalo también hoy. El programa lo clasifica; el plazo del no serio es de 90 días [3].', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El médico conoce el producto y el lote?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Anótalos. Ayudan a encontrar casos del mismo producto.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Reporta sin esperar el dato y pide que lo busquen en la pluma o en la farmacia.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El médico quiere reportarlo también?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Facilítale el canal de su institución.', tono: 'bien' },
            { cuando: 'No', hacer: 'Confírmale que tu empresa hará la notificación.', tono: 'normal' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una persona con diabetes tipo 1 pregunta si puede cambiar su insulina por liraglutida. ¿Qué dice la ficha?',
      opciones: [
        { texto: 'Que puede hacerlo si baja la insulina poco a poco.', correcta: false, retro: 'La liraglutida no reemplaza a la insulina a ningún ritmo.' },
        { texto: 'Que no se usa en diabetes tipo 1 ni la sustituye.', correcta: true, retro: 'Correcto. Se han reportado casos de cetoacidosis [2].' },
        { texto: 'Que puede hacerlo si su peso es mayor de lo esperado.', correcta: false, retro: 'El peso no cambia esa restricción.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Cuándo se concentran las reacciones gastrointestinales?',
      opciones: [
        { texto: 'En las primeras semanas, y luego disminuyen.', correcta: true, retro: 'Correcto. La mayoría es leve o moderada [4].' },
        { texto: 'Después del primer año de uso continuo.', correcta: false, retro: 'Los ensayos las muestran sobre todo al inicio.' },
        { texto: 'Solo cuando la persona no cumple la dieta.', correcta: false, retro: 'Son una reacción al medicamento, no una falla del paciente.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Para cuál evento encontró la revisión pruebas consistentes de causalidad?',
      opciones: [
        { texto: 'Para el cáncer de tiroides en humanos.', correcta: false, retro: 'La evidencia en humanos es incierta.' },
        { texto: 'Para la enfermedad de la vesícula biliar.', correcta: true, retro: 'Exacto, con un riesgo relativo de 1,37 [5].' },
        { texto: 'Para la conducta suicida y la autolesión.', correcta: false, retro: 'La revisión la deja entre los eventos de causalidad incierta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa las definiciones', texto: 'Resuelve el examen de farmacovigilancia y comprueba que distingues un evento, una reacción y una señal sin mirar la clase.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Busca las advertencias', texto: 'Abre la ficha de la liraglutida en el Vademécum y localiza las advertencias que viste hoy. Practica decir cada una en una sola frase.', boton: 'Ver la ficha', ruta: '/vademecum/liraglutida' },
  ],
  ejemploResuelto: {
    titulo: 'Liliana no deja ir el caso',
    enunciado: 'El internista dice que fue la comida. Liliana tiene pocos minutos antes de que entre el siguiente paciente.',
    pasos: [
      { titulo: 'Reconocer el evento', accion: 'Identifica que hubo una hospitalización durante el tratamiento.', porque: 'Eso basta para que sea un evento adverso serio, aunque la causa no se conozca [3].' },
      { titulo: 'Recordar la advertencia', accion: 'Menciona que la ficha pide interrumpir la liraglutida ante la sospecha de pancreatitis.', porque: 'Es información de la ficha que el médico debe tener a la mano [2].' },
      { titulo: 'Anotar lo mínimo', accion: 'Registra el evento, la fecha en que lo supo, el producto y el lote si lo conocen.', porque: 'El plazo se cuenta desde que la empresa conoce el caso [3].' },
      { titulo: 'Pasarlo el mismo día', accion: 'Envía el caso al programa de farmacovigilancia antes de terminar la jornada.', porque: 'El programa tiene 15 días calendario para comunicarlo al INVIMA [3].' },
      { titulo: 'No opinar sobre la causa', accion: 'Evita decir que fue o que no fue el medicamento.', porque: 'La evidencia sobre pancreatitis es incierta y el caso debe evaluarse [5].' },
    ],
    conclusion: 'Liliana no contradijo al internista ni defendió el producto. Hizo que una sospecha llegara a quien puede evaluarla.',
  },
  practica: {
    titulo: 'La tarjeta de seguridad',
    objetivo: [1, 2, 3],
    enunciado: 'Tu equipo quiere imprimir una tarjeta que dice: «Liraglutida: solo una contraindicación. Sin riesgo de cáncer de tiroides. Molestias digestivas ocasionales».',
    preguntas: [
      '¿Qué oculta la frase «solo una contraindicación»?',
      '¿Se puede afirmar que no hay riesgo tiroideo?',
      '¿Es correcto decir «ocasionales»?',
    ],
    pistas: [
      'Repasa las advertencias y las poblaciones en las que no se recomienda.',
      'Recuerda la diferencia entre incierto y descartado.',
      'Busca el porcentaje de los ensayos de peso.',
    ],
    solucion: [
      'Oculta la diabetes tipo 1, el embarazo, la lactancia y las demás advertencias [2,4].',
      'No. La causalidad es incierta y la ficha pide precaución en la enfermedad tiroidea [2,5].',
      'No. El 67,9 % tuvo alguna reacción gastrointestinal en los ensayos de peso [4].',
    ],
  },
  caso: {
    titulo: 'La pluma que no hizo efecto',
    objetivo: [4],
    contexto: 'Una médica te cuenta que a un paciente le dejó de funcionar la liraglutida después de abrir una pluma nueva. La glucosa subió varios días. No hubo hospitalización.',
    pregunta: '¿Qué haces con esa información?',
    opciones: [
      { texto: 'La dejas pasar, porque una falta de efecto no es un evento adverso.', correcta: false, retro: 'Los fallos terapéuticos también se notifican.' },
      { texto: 'La pasas al programa como posible fallo terapéutico, con el lote.', correcta: true, retro: 'Correcto. El programa la clasifica y la notifica [3].' },
      { texto: 'Le pides a la médica que espere un mes antes de contarlo de nuevo.', correcta: false, retro: 'El plazo empieza cuando la empresa conoce el caso.' },
    ],
  },
  errores: [
    { error: 'Decir que la liraglutida es segura porque tiene una sola contraindicación.', correccion: 'Las restricciones de las advertencias también pesan: diabetes tipo 1, embarazo o gastroparesia [2,4].' },
    { error: 'Descartar un caso porque el médico cree que fue otra cosa.', correccion: 'El evento adverso no exige causa probada [3].' },
    { error: 'Comparar productos con el número de reportes.', correccion: 'Los reportes no dicen cuántas personas usaron cada uno, y hay subregistro [1].' },
    { error: 'Asegurar que un riesgo incierto no existe.', correccion: 'Di que la causalidad no está demostrada y qué precaución pide la ficha [2,5].' },
    { error: 'Olvidar el número de lote.', correccion: 'La ficha pide registrarlo por ser un medicamento biológico [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es la contraindicación de la ficha europea?', respuesta: 'La hipersensibilidad al principio activo o a los excipientes.' },
    { objetivo: 1, pregunta: '¿Qué se hace ante la sospecha de pancreatitis?', respuesta: 'Interrumpir la liraglutida, y no reiniciarla si se confirma.' },
    { objetivo: 2, pregunta: '¿Cuáles son las reacciones más frecuentes?', respuesta: 'Las gastrointestinales, sobre todo náuseas y diarrea, en las primeras semanas.' },
    { objetivo: 3, pregunta: '¿Qué dice la evidencia sobre el cáncer de tiroides?', respuesta: 'Hubo tumores en roedores. En humanos la causalidad es incierta y los estudios grandes en general no mostraron más riesgo.' },
    { objetivo: 4, pregunta: '¿En qué plazo se comunica al INVIMA un evento serio?', respuesta: 'Dentro de los 15 días calendario siguientes a conocerlo.' },
  ],
  resumen: [
    'La ficha europea tiene una contraindicación, pero hay advertencias y poblaciones en las que no se recomienda [2,4].',
    'Las reacciones digestivas son las más frecuentes y se concentran en las primeras semanas [4].',
    'La enfermedad de la vesícula tiene evidencia consistente. La de pancreatitis y tiroides es incierta [5].',
    'Todo evento adverso va al programa de la empresa el mismo día. El plazo ante el INVIMA es de 15 o 90 días [3].',
  ],
  referencias: [ANATRIELLO, FICHA_DIABETES, RES15321, FICHA_PESO, UEDA, WEN],
  keywords: ['liraglutida', 'seguridad', 'contraindicaciones', 'farmacovigilancia', 'evento adverso', 'pancreatitis', 'INVIMA'],
};
