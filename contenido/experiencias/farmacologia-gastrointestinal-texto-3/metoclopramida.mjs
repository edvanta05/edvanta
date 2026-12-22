/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: guía ACG de gastroparesia 2022, Citrome
 *     2021 (discinesia tardía), Fink 2023 y Chaudhary 2021 (distonía aguda),
 *     Junqueira 2023, Criterios de Beers 2023, Yamanishi 2026 y Oh 2022 (los
 *     dos últimos, para las imágenes).
 *   solo resumen en PubMed: Tsai 2018, Al-Saffar 2019 y Lau Moon Lin 2016.
 *
 * No se pudieron abrir los documentos de la EMA, la FDA, Health Canada ni el
 * INVIMA. Lo que se atribuye a cada agencia sale del artículo que se cita.
 * No se afirma nada sobre la norma colombiana.
 *
 * Las fuentes no coinciden en la frecuencia de la discinesia tardía: 1 a 10 %
 * en guías anteriores, menos de 1 % según la ACG y 0,1 % por 1.000
 * pacientes-año según Al-Saffar. Se muestran las tres.
 *
 * Cálculos propios: 3 tabletas de 10 mg = 30 mg al día. De marzo a octubre,
 * unos 210 días; 210 ÷ 5 = 42 veces el límite europeo. 10 mg cada 6 horas = 40
 * mg al día. Tsai: 6 y 3 casos por cada 10.000 personas son el 0,06 % y el
 * 0,03 %; 4 y 12 por cada 10.000, el 0,04 % y el 0,12 %.
 */
import { ALSAFFAR, CITROME, CHAUDHARY, FINK, JUNQUEIRA, OH, TSAI, ACGGP, BEERS, LAU, YAMANISHI } from './fuentes.mjs';

export default {
  titulo: 'Metoclopramida: advertencias de seguridad (máximo 5 días, discinesia tardía)',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. La clase de hoy trata de un medicamento que casi todo el mundo ha tomado y casi nadie respeta: la metoclopramida. Es barata, funciona y se consigue fácil. También puede dejar movimientos que no se van. Vas a conocer a una maestra que lo aprendió tarde, y a salir con un número en la cabeza: cinco.' },
  objetivo: 'El objetivo de esta clase es que reconozcas los movimientos anormales que causa la metoclopramida y que sepas cuántos días, en qué dosis y en qué personas se vuelve peligrosa.',
  gancho: {
    titulo: 'La abuela que mastica sin comer',
    texto: 'Blanca Nubia tiene setenta y cuatro años y fue maestra de primaria en Sincelejo. Llega con su nieto, que cuenta la historia a media voz: la abuela mastica todo el día, aunque no tenga nada en la boca. Saca un poco la lengua y la vuelve a guardar. El odontólogo le ajustó la caja de dientes dos veces y no sirvió. Ella se tapa la boca con un pañuelo y ya no va a misa. Mientras hablan, te entrega una fórmula vieja: metoclopramida de diez miligramos, tres veces al día. «Es que me asienta el estómago», dice. La toma desde marzo. Estamos en octubre. ¿Quién tenía que haber dicho algo, y cuándo?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/cuidadores-hija-y-mama.webp', ancho: 440, alto: 440,
      alt: 'Una mujer joven muestra la pantalla de un celular a una mujer mayor; las dos sonríen, sentadas en un sofá.',
      pie: 'Muchas veces el primero en notar un movimiento raro es alguien de la casa. Un video corto ayuda a describirlo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/parkinsonismo-por-farmacos-talamo.webp', ancho: 796, alto: 340,
      alt: 'Dos cortes del cerebro en gris con una zona roja y amarilla en el centro, a ambos lados de la línea media.',
      pie: 'No es el cerebro de una persona, sino la comparación entre un grupo con parkinsonismo por fármacos y otro sano. En color, el tálamo, donde los pacientes tenían menos señal del marcador. Entre los responsables había antipsicóticos y procinéticos. A los doce meses de suspender el fármaco, todos se habían recuperado [6]. Que se recuperen no se puede prometer en la discinesia tardía, que es otra cosa.',
      credito: { fuente: 'Oh YS, Yoo SW, Lyoo CH, et al. Sci Rep. 2022;12:3749, figura 1', url: 'https://doi.org/10.1038/s41598-022-07773-5', licencia: 'CC BY 4.0', cambios: 'Recorte: cortes sagital y coronal.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/feocromocitoma-en-tomografia-coronal.webp', ancho: 551, alto: 350,
      alt: 'Tomografía del abdomen vista de frente: una flecha blanca señala una masa redonda sobre el riñón, junto a la columna.',
      pie: 'Una mujer de 41 años consultó por palpitaciones y vómito. Recibió diez miligramos de metoclopramida en la vena y a los diez minutos empezó a empeorar; murió días después. La flecha señala lo que nadie sabía: un feocromocitoma, un tumor que libera adrenalina, de 45 milímetros. Es muy raro, y en estas personas la metoclopramida está contraindicada [11].',
      credito: { fuente: 'Yamanishi Y, Iio K, Shimizu K, et al. Clin Case Rep. 2026;14(3):e72144, figura 1', url: 'https://doi.org/10.1002/ccr3.72144', licencia: 'CC BY 4.0', cambios: 'Recorte: región abdominal.' },
    },
  ],
  activacion: [
    {
      pregunta: 'La metoclopramida se toma para el estómago. ¿Por qué podría mover la lengua?',
      respuesta: 'Porque bloquea la dopamina en todas partes, también en las zonas del cerebro que afinan los movimientos. El receptor es el mismo; cambia el lugar.',
    },
    {
      pregunta: 'Si alguien lleva siete meses con un medicamento y «le asienta», ¿eso demuestra que es seguro para esa persona?',
      respuesta: 'No. Algunos daños dependen del tiempo acumulado y aparecen cuando la persona ya se siente en confianza. Sentirse bien no reemplaza la fecha de fin.',
    },
  ],
  objetivos: [
    'Explicar por qué un fármaco para el estómago causa movimientos anormales.',
    'Distinguir la distonía aguda, la acatisia, el parkinsonismo y la discinesia tardía.',
    'Aplicar los límites de dosis y de días, y decir qué agencia pide cada uno.',
    'Reconocer a las personas en las que la metoclopramida se evita o está contraindicada.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Distonía aguda', definicion: 'Contracción que tuerce el cuello, la mandíbula, la lengua o los ojos. Aparece en las primeras horas o días.' },
    { icono: 'Activity', termino: 'Acatisia', definicion: 'Inquietud que no deja estar sentado. Suele confundirse con ansiedad.' },
    { icono: 'Hand', termino: 'Parkinsonismo por fármacos', definicion: 'Lentitud, rigidez y temblor que se parecen a la enfermedad de Parkinson, pero empiezan con un medicamento.' },
    { icono: 'Repeat', termino: 'Discinesia tardía', definicion: 'Movimientos repetidos e involuntarios, casi siempre de la boca y la lengua, después de semanas o meses de uso. Muchas veces no se quita.' },
    { icono: 'AlertTriangle', termino: 'Advertencia de recuadro', definicion: 'El aviso más fuerte que la FDA pone en la etiqueta de un medicamento.' },
  ],
  mapa: {
    centro: 'Metoclopramida segura',
    ramas: [
      { titulo: 'El riesgo', icono: 'AlertTriangle', nodos: ['Horas o días: distonía', 'Días: inquietud', 'Semanas: rigidez y lentitud', 'Meses: discinesia tardía'] },
      { titulo: 'El límite', icono: 'Timer', nodos: ['Europa: 5 días y 30 mg al día', 'Estados Unidos: 12 semanas, para la gastroparesia', 'Cuenta los días, también los de fórmulas anteriores'] },
      { titulo: 'Las personas', icono: 'Users', nodos: ['Menores de 1 año: contraindicada', 'Parkinson y feocromocitoma: no', 'Mayores, con diabetes o con daño renal: más riesgo'] },
      { titulo: 'La conversación', icono: 'ClipboardList', nodos: ['«¿Desde cuándo la toma?»', '«¿Ha notado movimientos que no controla?»', 'Fecha de fin escrita en la caja'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un freno que también frena donde no queremos',
      parrafos: [
        'La metoclopramida bloquea receptores de dopamina. En la central del vómito eso apaga las náuseas. En el estómago ayuda a que la comida avance, y ahí colabora además un efecto sobre los receptores de serotonina [1]. Hasta aquí, todo es ganancia.',
        'El problema es que la metoclopramida entra al cerebro, y allí la dopamina tiene otro oficio. Afina los movimientos, como la mano que gira la perilla de un radio viejo hasta que la emisora entra limpia. Si le quitas esa mano, entra ruido. El cuerpo se tuerce, se inquieta o se pone lento.',
        '**No es una alergia ni una rareza del paciente.** Es el mismo mecanismo que quita las náuseas, actuando en otro barrio. Los antipsicóticos hacen algo parecido, y por eso comparten estos daños [2]. Una persona que toma las dos cosas recibe el golpe dos veces.',
        'Blanca Nubia no sabía nada de esto. Le dijeron «es para el estómago», y ella buscó la causa de su boca en la boca.',
      ],
    },
    {
      titulo: 'Cuatro movimientos con cuatro relojes',
      parrafos: [
        'La pregunta que ordena todo es cuánto tiempo pasó. Cada trastorno tiene su hora.',
        '**La distonía aguda llega pronto.** A veces con la primera dosis, y se han descrito casos hasta treinta y seis horas después [3]. El cuello se tuerce, la mandíbula se traba, los ojos se van hacia el techo. Asusta mucho, y es más común en niños y en gente joven [4]. Rara vez cierra la garganta [4]. Es una urgencia, se trata con un medicamento inyectado y suele ceder en minutos [3].',
        '**La acatisia** se nota en las piernas. La persona camina, se sienta, se vuelve a parar y dice que tiene «los nervios de punta». En estudios de personas con gastroparesia apareció en unas quince de cada cien que recibieron metoclopramida [5]. Muchas terminan con una fórmula para dormir.',
        '**El parkinsonismo** es más callado. El paso se acorta, la cara se queda quieta, la letra se encoge. En la mayoría se va al suspender el fármaco, aunque puede tardar meses [6].',
        '**La discinesia tardía es la última y la más terca.** Toma semanas o meses en aparecer: masticar en vacío, chupar, sacar la lengua, parpadear sin parar. Con frecuencia no se quita, ni siquiera cuando se deja el medicamento [2]. En las personas mayores puede llegar antes y con dosis menores. Y tiene un disfraz que ahora te va a sonar: en quienes usan dentadura postiza, el movimiento se confunde con una prótesis mal ajustada, o se suma a ella [2].',
      ],
    },
    {
      titulo: 'Cinco días, y quién lo dice',
      parrafos: [
        'El número de esta clase viene de Europa. La agencia europea, la EMA, revisó el medicamento en 2013 y lo limitó a **un máximo de cinco días y treinta miligramos al día** en adultos [7]. La razón fue esta: los daños en el movimiento [4].',
        'En Estados Unidos la regla es distinta. La FDA le puso su aviso más fuerte por la discinesia tardía, y aun así es el único fármaco que tiene aprobado para la gastroparesia. Allá el límite son doce semanas [8]. Los geriatras de ese mismo país recomiendan evitarlo en mayores. Hacen una excepción: la gastroparesia, y sin pasar de doce semanas salvo casos raros [9].',
        'Cinco días y doce semanas parecen contradecirse, pero responden a preguntas diferentes. Europa habla de usarla para náuseas y vómitos. Estados Unidos habla de una enfermedad crónica con pocas salidas. **En lo que las dos coinciden es en que no es para quedarse.** Antes de dispensar, revisa qué dice el registro del producto en tu país.',
        '¿Sirve de algo respetar los cinco días? En Taiwán siguieron a más de doscientos mil usuarios nuevos. En un año, seis de cada diez mil presentaron parkinsonismo, el doble que entre quienes no la usaron. Entre los que se pasaron del límite fueron doce de cada diez mil; entre los que lo respetaron, cuatro [7]. Son números pequeños y dicen algo claro: el tiempo pesa. Casi todos los que se pasaron lo hicieron por los días, no por la dosis.',
      ],
    },
    {
      titulo: 'Qué tan frecuente es lo que no se quita',
      parrafos: [
        'Con la discinesia tardía, los expertos no han logrado ponerse de acuerdo. Algunas guías de años atrás hablaban de uno a diez por ciento de los usuarios. Una revisión de 2019 calcula muchísimo menos, cerca de 0,1 % por cada mil pacientes en un año [1]. La guía estadounidense de gastroparesia la sitúa por debajo del uno por ciento [8].',
        '¿Con cuál te quedas? Con las dos ideas que no cambian. **Es poco frecuente, y a quien le toca puede durarle toda la vida.** Un riesgo pequeño se acepta cuando el beneficio es claro. Por una pesadez después del almuerzo no vale la pena.',
        'Además, el riesgo no se reparte por igual. Se concentra en mujeres mayores, en personas con diabetes, en quienes tienen dañados el riñón o el hígado y en quienes toman antipsicóticos [1]. Fíjate en la trampa: la diabetes es una de las causas más conocidas de gastroparesia. Quien más podría necesitar el fármaco es también quien más se expone.',
      ],
    },
    {
      titulo: 'A quién no, aunque la pida',
      parrafos: [
        'Los niños son el primer grupo. Las agencias de Canadá y de la Unión Europea la contraindican antes del año. También piden cautela en menores de cinco y no pasar de cinco días [10]. Los movimientos anormales aparecieron en unos nueve de cada cien niños tratados, casi siempre reversibles [10]. Las gotas que sobraron del hermano mayor no son para el bebé.',
        'El segundo es la enfermedad de Parkinson. A esas personas les falta dopamina, y este fármaco bloquea la poca que tienen. En mayores con Parkinson se debe evitar [9].',
        'El tercero no se ve venir: el feocromocitoma, un tumor de la glándula suprarrenal que suelta adrenalina. La metoclopramida puede desatar una crisis mortal [11]. Casi nadie sabe que lo tiene. Por eso, ante alguien con vómito, dolor de cabeza, sudor frío y palpitaciones que le dan por ratos, se remite antes de pensar en tabletas.',
        'Y hay quienes la eliminan despacio, por la genética de una enzima del hígado llamada CYP2D6. La etiqueta de la FDA pide bajarles la dosis y no combinarla con inhibidores fuertes de esa enzima [4]. La fluoxetina y la paroxetina son dos muy comunes. Pregunta por ellas.',
      ],
    },
    {
      titulo: 'Siete meses en una caja',
      parrafos: [
        'De vuelta con la maestra. De marzo a octubre van cerca de doscientos diez días. Son cuarenta y dos veces el límite europeo, en una mujer de setenta y cuatro años. La dosis era correcta. Lo que nunca hubo fue una fecha de fin.',
        'No le dices «usted tiene discinesia tardía». Eso lo confirma su médico. Le explicas que hay un medicamento que puede causar esos movimientos y que no es culpa de la caja de dientes ni de los nervios. Llamas al consultorio ese mismo día, con cuatro datos: edad, dosis, tiempo de uso y desde cuándo mastica. El médico la suspende y la cita con neurología.',
        'Él te pregunta por un anticolinérgico «para esos temblores». Es una buena duda, y tienes la respuesta: ayuda en el parkinsonismo por fármacos, pero puede empeorar la discinesia tardía [2]. Mejor esperar a neurología.',
        'Al nieto le pides dos cosas: que grabe un video corto y que reporte contigo la reacción al programa de farmacovigilancia. Blanca Nubia pregunta si se le va a quitar. Le dices la verdad, que nadie se lo puede prometer, y que haberlo visto hoy es mejor que en diciembre. ¿Quién tenía que haber dicho algo? Cualquiera de las siete personas que le entregaron una caja nueva. **La próxima vez puedes ser tú, en la segunda.**',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'Cuándo aparece cada movimiento',
      alt: 'Línea de tiempo: la distonía en horas o días, la acatisia en días, el parkinsonismo en semanas y la discinesia tardía en meses.',
      hitos: [
        { cuando: 'Horas a 2 días', titulo: 'Distonía aguda', texto: 'Cuello, mandíbula o mirada torcidos. Urgencias.', tono: 'alto' },
        { cuando: 'Primeros días', titulo: 'Acatisia', texto: 'No puede quedarse quieto. No es ansiedad.', tono: 'alerta' },
        { cuando: 'Semanas', titulo: 'Parkinsonismo', texto: 'Lentitud, rigidez, temblor. Suele irse al suspender.', tono: 'alerta' },
        { cuando: 'Semanas a meses', titulo: 'Discinesia tardía', texto: 'Mastica, chupa o saca la lengua. Puede quedarse.', tono: 'alto' },
      ],
      nota: 'Los tiempos son orientativos. En personas mayores la discinesia tardía puede llegar antes.',
      fuente: 'Elaborado con Chaudhary et al., 2021, y Citrome et al., 2021.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Qué dice cada quien sobre el límite',
      alt: 'Tabla que compara lo que piden Europa, Estados Unidos, los Criterios de Beers y Canadá sobre dosis, días y personas.',
      columnas: ['Quién', 'Límite', 'Para quién'],
      filas: [
        ['EMA, Europa', '5 días y 30 mg al día', 'Adultos con náuseas y vómitos; no en menores de 1 año'],
        ['FDA, Estados Unidos', '12 semanas, con advertencia de recuadro', 'Adultos con gastroparesia'],
        ['Criterios de Beers', 'Evitar; en gastroparesia, hasta 12 semanas', 'Personas de 65 años o más'],
        ['Canadá', 'Cautela después de 5 días', 'Niños; contraindicada en menores de 1 año'],
      ],
      nota: 'Cada fila sale de un artículo que describe la decisión, no del documento original. Confirma siempre el registro vigente en tu país.',
      fuente: 'Tsai et al., 2018; Fink et al., 2023; guía ACG de 2022; Beers de 2023, y Lau Moon Lin et al., 2016.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Parkinsonismo en el primer año, por cada 10.000 personas',
      alt: 'Gráfico de barras: 3 casos sin metoclopramida, 4 con uso dentro del límite y 12 cuando se pasó de 5 días o de 30 miligramos.',
      eje: 'Casos por cada 10.000 personas en un año',
      barras: [
        { etiqueta: 'Sin metoclopramida', valor: 3, rotulo: '3', tono: 'normal' },
        { etiqueta: 'Hasta 5 días y hasta 30 mg al día', valor: 4, rotulo: '4', tono: 'bien' },
        { etiqueta: 'Más de 5 días o más de 30 mg al día', valor: 12, rotulo: '12', tono: 'alto' },
      ],
      nota: 'Es un estudio de observación: muestra una relación y no prueba por sí solo la causa. Los porcentajes publicados son 0,03, 0,04 y 0,12 %.',
      fuente: 'Tsai et al., 2018.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Cuello torcido después de una tableta',
      texto: 'Si alguien que tomó metoclopramida tiene el cuello, la mandíbula o los ojos trabados, va a urgencias ya. Mándalo con el nombre del medicamento y la hora de la última dosis escritos: ahorra exámenes y miedo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un muchacho tomó su primera tableta anoche y amaneció con el cuello torcido y la mirada fija en el techo. ¿Qué es lo más probable?',
      opciones: [
        { texto: 'Una discinesia tardía que empieza por el cuello', correcta: false, retro: 'La tardía necesita semanas o meses. Aquí van unas horas.' },
        { texto: 'Una acatisia intensa por la falta de sueño', correcta: false, retro: 'La acatisia es no poder quedarse quieto. Él está trabado, que es casi lo contrario.' },
        { texto: 'Una distonía aguda por la metoclopramida', correcta: true, retro: 'Correcto: joven, primera dosis, pocas horas y músculos contraídos. Va a urgencias.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una fórmula dice: metoclopramida 10 mg cada 8 horas por 15 días, para náuseas. ¿Qué observas?',
      opciones: [
        { texto: 'La dosis diaria está en el tope y los días se pasan del límite europeo', correcta: true, retro: 'Eso es. Son 30 mg al día, justo el máximo, pero 15 días triplican los 5. Se llama a quien formula.' },
        { texto: 'La dosis diaria está pasada y los días están dentro del límite', correcta: false, retro: 'Es al revés. Tres por diez son 30 mg, que es el máximo permitido. Lo que sobra son días.' },
        { texto: 'Las dos cosas están bien, porque es un antiemético conocido', correcta: false, retro: 'Conocido no quiere decir libre de límite. A los pasados de 5 días les fue peor en el estudio de Taiwán.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Los límites, con la ficha abierta',
      texto: 'Dosis máxima, ajuste en enfermedad renal y contraindicaciones de la metoclopramida, para cuando tengas la fórmula en la mano.',
      boton: 'Abrir la ficha', ruta: '/vademecum/metoclopramida',
    },
    {
      titulo: 'Un caso de Parkinson para seguir',
      texto: 'Revisa una medicación completa y descubre qué fármacos empeoran el movimiento en una persona que ya vive con lentitud y rigidez.',
      boton: 'Entrar al caso', ruta: '/casos-clinicos/parkinson',
    },
  ],
  ejemploResuelto: {
    titulo: 'Juntar las piezas de una distonía',
    enunciado: 'Julio César, de 19 años, toca la caja en un conjunto vallenato. Su mamá te llama a las nueve de la noche: tiene la mandíbula trabada y el cuello hacia un lado, está consciente y respira bien. Ella cree que es un derrame. Ayer por la tarde le vendieron «unas pastillas para el vómito» y ha tomado tres.',
    pasos: [
      { titulo: 'Descarta lo que no espera', accion: 'Preguntas si respira sin dificultad y si puede tragar. Sí puede.', porque: 'La distonía rara vez compromete la garganta, pero si pasa, cada minuto cuenta. Con cualquier duda, ambulancia.' },
      { titulo: 'Pide el nombre', accion: 'Le pides que lea la caja: metoclopramida, 10 mg.', porque: 'La familia dice «pastillas para el vómito». Sin el nombre, en urgencias empiezan de cero.' },
      { titulo: 'Compara con el reloj', accion: 'Empezó ayer por la tarde y los síntomas son de hoy: unas 28 horas.', porque: 'Se han descrito casos hasta 36 horas después de la toma [3]. El tiempo cuadra.' },
      { titulo: 'Compara con la persona', accion: 'Tiene 19 años.', porque: 'La distonía aguda es más común en niños y jóvenes. En un derrame, a esa edad y con ese cuadro, se piensa mucho después.' },
      { titulo: 'Actúa', accion: 'Lo mandas a urgencias, con la caja en la mano, y le dices a la mamá que no le dé la siguiente dosis.', porque: 'El tratamiento es inyectado y lo pone el equipo médico. Tu aporte es que lleguen con el diagnóstico medio hecho.' },
    ],
    conclusion: 'En urgencias le pusieron un anticolinérgico y a la media hora estaba hablando. En su ficha quedó escrito que no debe volver a recibir metoclopramida.',
  },
  practica: {
    titulo: 'La fórmula de don Ramiro', objetivo: [1, 3, 4],
    enunciado: 'Don Ramiro tiene 69 años y vive en Montelíbano. Usa levodopa desde hace cuatro años por enfermedad de Parkinson. La levodopa le da náuseas, y hoy trae una fórmula de urgencias: metoclopramida de 10 mg cada seis horas durante diez días.',
    preguntas: [
      '¿Qué dosis recibiría al día y cómo queda frente a los límites europeos?',
      '¿Por qué este fármaco choca con su enfermedad, aunque la dosis fuera menor?',
      'Escribe lo que le dirías a quien formuló.',
    ],
    pistas: [
      'Un día tiene cuatro tomas cada seis horas.',
      'Piensa qué sustancia le falta a una persona con Parkinson y qué bloquea la metoclopramida.',
      'Di el problema en una frase y pide una alternativa. No hace falta que la elijas tú.',
    ],
    solucion: [
      'Son 4 × 10 = 40 mg al día. Pasa de 30 mg y, con diez días, duplica el máximo de cinco.',
      'A don Ramiro le falta dopamina. La metoclopramida bloquea sus receptores en el cerebro, así que empeora el movimiento y le quita efecto a la levodopa. Corregir la dosis no lo arregla.',
      '«Don Ramiro tiene Parkinson y usa levodopa. La metoclopramida bloquea dopamina y puede empeorarlo. ¿Podemos buscar otra opción y revisar cómo está tomando la levodopa?».',
      'Mientras responden, no se entrega. A él le explicas por qué, con la misma frase y sin asustarlo.',
    ],
  },
  caso: {
    titulo: 'Las gotas que sobraron', objetivo: [3, 4],
    contexto: 'Dayana cría sola a dos hijos. El menor tiene nueve meses y lleva desde ayer con vómito y diarrea. Está decaído y hoy ha mojado un solo pañal. En la casa quedaron unas gotas de metoclopramida que le formularon hace un año al mayor, de seis. Quiere saber cuántas darle al bebé.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que le dé la mitad de lo que tomaba el hermano', correcta: false, retro: 'La mitad de un fármaco contraindicado sigue siendo un fármaco contraindicado. Antes del año no se usa.' },
      { texto: 'Que no se las dé y lo lleve hoy a urgencias', correcta: true, retro: 'Correcto. Es menor de un año, y un solo pañal mojado con decaimiento sugiere deshidratación. Eso es lo urgente.' },
      { texto: 'Que se las dé una sola vez para cortar el vómito', correcta: false, retro: 'La distonía puede aparecer con la primera dosis, y el bebé seguiría deshidratado.' },
      { texto: 'Que le compre unas nuevas, porque esas ya vencieron', correcta: false, retro: 'La fecha no es el problema. El problema es la edad del niño y su estado.' },
    ],
  },
  errores: [
    { error: 'Renovar la fórmula porque «le asienta el estómago».', correccion: 'Antes de entregar otra caja, cuenta los días que lleva. Después de cinco, alguien tiene que revisar por qué sigue.' },
    { error: 'Tomar la inquietud de las piernas por ansiedad y buscar algo para dormir.', correccion: 'Si empezó después de la metoclopramida, puede ser acatisia. Se avisa y se revisa el fármaco.' },
    { error: 'Creer que una dosis baja protege de la discinesia tardía.', correccion: 'El tiempo pesa mucho, sobre todo en mayores. Una dosis correcta durante meses también es un riesgo.' },
    { error: 'Dar metoclopramida a alguien con Parkinson para las náuseas de la levodopa.', correccion: 'Bloquea la dopamina que esa persona necesita. Se busca otra opción con quien formula.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la metoclopramida causa movimientos anormales?', respuesta: 'Porque bloquea la dopamina también en las zonas del cerebro que afinan el movimiento.' },
    { objetivo: 2, pregunta: '¿Cómo distingues una distonía aguda de una discinesia tardía?', respuesta: 'Por el reloj. La distonía aparece en horas o pocos días y traba los músculos. La tardía llega tras semanas o meses, y es un movimiento repetido, casi siempre de la boca.' },
    { objetivo: 3, pregunta: '¿Cuál es el límite europeo de dosis y de duración en adultos?', respuesta: 'Treinta miligramos al día y cinco días.' },
    { objetivo: 3, pregunta: '¿Por qué la FDA acepta hasta doce semanas?', respuesta: 'Porque habla de la gastroparesia, una enfermedad crónica para la que es el único fármaco que ha aprobado. Aun así lleva su advertencia más fuerte.' },
    { objetivo: 4, pregunta: 'Nombra tres situaciones en las que no se usa o se evita.', respuesta: 'Menores de un año, enfermedad de Parkinson y feocromocitoma. En mayores se evita, salvo por gastroparesia y con fecha de fin.' },
  ],
  resumen: [
    'La metoclopramida quita náuseas y mueve el estómago, pero entra al cerebro y altera el movimiento.',
    'Distonía en horas o días, inquietud en días, rigidez en semanas y discinesia tardía en meses.',
    'En Europa el máximo es de 30 mg al día durante 5 días; en Estados Unidos, 12 semanas y solo para la gastroparesia.',
    'La discinesia tardía es poco frecuente, pero puede no quitarse. El riesgo sube con la edad, la diabetes y los antipsicóticos.',
    'Toda caja debe salir con una fecha de fin, y toda renovación empieza con «¿desde cuándo la toma?».',
  ],
  referencias: [ALSAFFAR, CITROME, CHAUDHARY, FINK, JUNQUEIRA, OH, TSAI, ACGGP, BEERS, LAU, YAMANISHI],
  keywords: ['metoclopramida', 'discinesia tardía', 'distonía aguda', 'acatisia', 'parkinsonismo por fármacos', 'metoclopramida cinco días', 'síntomas extrapiramidales', 'metoclopramida en niños'],
};
