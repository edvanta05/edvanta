/**
 * Melquisedec y las demás personas de los ejercicios son ficticios.
 *
 * Fuentes comprobadas en PubMed el 22-dic-2026.
 *   texto completo: Lee 2024 (cuándo y cómo usar MAPA y AMPA), Omboni 2024 (sociedad italiana,
 *     MAPA), Cepeda 2023, Zeniodi 2026, Giacona 2026, ERBP 2026.
 *   partes: guía brasileña de medición 2023 (Feitosa 2024) y posición europea sobre presión
 *     nocturna (Parati 2025).
 *   solo resumen: Kallioinen 2017, ARMS (Liu 2024), Cuff(SZ) (Ishigami 2023).
 *
 * Donde las fuentes no coinciden:
 *   - Límites fuera del consultorio: 135/85, 130/80 y 120/70 (Omboni, Lee) frente a 130/80,
 *     125/75 y 110/65 (equivalentes de AHA/ACC en Cepeda y ERBP). Se muestran los dos.
 *   - Diferencia entre brazos: ESC más de 10; ESH más de 15 a 20 (Zeniodi).
 *   - En Brasil, AMPA es la medición casual y MRPA la protocolizada. Aquí AMPA es la protocolizada.
 *   - Reloj sin brazalete: AHA/ACC no lo admite para diagnosticar; Corea 2026 ya usa un anillo
 *     validado. La clase se queda con no usarlo para diagnosticar.
 *
 * Cálculos propios. Melquisedec: MAPA de día 126/77 (16 h) y de noche 108/62 (8 h): 24 h =
 *   120/72; descenso nocturno (126-108)/126 = 14 %.
 * Ejemplo resuelto: 24 tomas, suma 3.408/24 = 142; diastólica 2.088/24 = 87.
 */
import { arms, cepeda, erbp, feitosa, giacona, kallioinen, lee, manguito, omboni, parati, zeniodi } from './fuentes.mjs';

export default {
  titulo: 'Medición correcta de la presión arterial: consultorio, MAPA y AMPA',
  estiloCitas: 'vancouver',
  duracion: 29,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy la lección la da un fotógrafo de parque. Si alguna vez saliste con los ojos cerrados en una foto y nadie pensó que vives dormido, vas a entender muy bien por qué una sola toma de presión engaña.' },
  objetivo: 'El objetivo de esta clase es que tomes la presión sin fabricar hipertensos, que enseñes a medirla en la casa y que sepas cuándo hace falta un registro de veinticuatro horas y cómo se leen sus números.',
  gancho: {
    titulo: 'Una foto con los ojos cerrados',
    texto: 'Melquisedec lleva cuarenta años tomando fotos en el parque de Zapatoca. Llega a la farmacia subiendo la loma, con la cámara al cuello y hablando. Alguien le pone el brazalete por encima de la chaqueta, con el brazo colgando. Sale 156 sobre 92. «Hipertenso», le dicen. Él se queda mirando la pantalla como mira una mala foto. «Esa me la tomaron moviéndome. ¿La puedo repetir?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicion-correcta.webp', ancho: 1200, alto: 800,
      alt: 'Una mujer sentada con la espalda apoyada, los pies en el piso y el brazo sobre la mesa mientras se mide la presión.',
      pie: 'Espalda contra la silla, pies planos, brazo apoyado a la altura del corazón y manguito sobre la piel. Lo que no se ve es lo más difícil: cinco minutos en silencio.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/registro-de-24-horas-con-noche-alta.webp', ancho: 800, alto: 434,
      alt: 'Registro de presión de 24 horas en el que los valores de la noche suben por encima del límite.',
      pie: 'Un registro real de una persona con apnea del sueño. De día la presión está bien. De noche, cuando debería bajar, sube [9]. En el consultorio nadie lo habría sospechado, y en la casa, midiendo mañana y noche, tampoco.',
      credito: { fuente: 'Parati G, Pengo MF, Avolio A, et al. J Hypertens. 2025;43(8):1296–318, figura 3', url: 'https://doi.org/10.1097/HJH.0000000000004053', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/reloj-sin-brazalete-frente-a-brazalete.webp', ancho: 633, alto: 303,
      alt: 'Dos curvas de presión de una misma persona durante un día: una de un brazalete tradicional y otra de un dispositivo de muñeca sin brazalete.',
      pie: 'La misma persona con un brazalete y con un dispositivo de muñeca. De día se parecen. Durante el sueño, el brazalete marcó 91 y el de la muñeca 107. El aparato no vio cuánto bajó la presión. Es una sola persona, así que sirve como advertencia y no como prueba.',
      credito: { fuente: 'Schutte AE. J Hum Hypertens. 2024;38(9):669–72, figura 1', url: 'https://doi.org/10.1038/s41371-024-00932-3', licencia: 'CC BY 4.0', cambios: 'Se recortó el panel B; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Te toman una foto justo cuando estornudas. ¿Es falsa?',
      respuesta: 'Es cierta, pero no te representa. Una presión tomada después de subir una loma tampoco es mentira. Solo que no cuenta cómo vive esa persona.',
    },
    {
      pregunta: '¿Cuántos errores alcanzas a ver en la toma de Melquisedec?',
      respuesta: 'Al menos cuatro: llegó de subir una loma, hablaba, el brazo colgaba y el manguito iba sobre la chaqueta. También faltó escoger la talla del manguito. Vas a ver cuánto puede pesar cada uno.',
    },
  ],
  objetivos: [
    'Tomar la presión en consultorio o farmacia con la técnica correcta y elegir el manguito.',
    'Explicar cuánto altera la lectura cada error frecuente.',
    'Enseñar a una persona a medirse en la casa durante siete días.',
    'Interpretar una AMPA y una MAPA con los límites de cada guía.',
    'Decidir cuándo conviene cada método.',
  ],
  conceptos: [
    { icono: 'Timer', termino: 'AMPA', definicion: 'Automedida de la presión arterial: la persona se mide en la casa, con un horario y por varios días. En inglés, HBPM [1].' },
    { icono: 'CalendarClock', termino: 'MAPA', definicion: 'Monitoreo ambulatorio de la presión arterial: un aparato la toma solo, cada veinte o treinta minutos, durante veinticuatro horas. Es el único que muestra bien la noche. En inglés, ABPM [2].' },
    { icono: 'Ruler', termino: 'Manguito', definicion: 'La banda que se infla en el brazo. Si es angosto para ese brazo, la presión sale falsamente alta. Si es ancho, falsamente baja [2].' },
    { icono: 'Waves', termino: 'Descenso nocturno', definicion: 'Lo que baja la presión al dormir. Lo esperado es una décima parte o más [2].' },
  ],
  mapa: {
    centro: 'Medir la presión',
    ramas: [
      { titulo: 'Consultorio: la foto', icono: 'Building2', nodos: ['Cinco minutos quieto', 'Brazo apoyado', 'Manguito de su talla', 'Tres tomas'] },
      { titulo: 'AMPA: el álbum', icono: 'CalendarClock', nodos: ['Siete días', 'Dos en la mañana', 'Dos en la noche', 'Promedio'] },
      { titulo: 'MAPA: la película', icono: 'Activity', nodos: ['Día y noche', 'Diario de actividades', 'Descenso al dormir'] },
      { titulo: 'Lo que encuentras', icono: 'Search', nodos: ['Bata blanca', 'Enmascarada', 'Noche alta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Repetir la toma',
      parrafos: [
        'Claro que la puede repetir. Le pides a Melquisedec que se quite la chaqueta y deje la cámara sobre la mesa. Lo sientas con la espalda apoyada y los pies en el piso. Y le pides lo que más le cuesta: que no hable.',
        'Pasan cinco minutos. Mides tres veces, con un minuto entre una y otra. Las dos guías europeas piden justo eso, con un aparato de brazo validado y un manguito de la talla correcta [3]. Promedias, y te da 144 sobre 88.',
        '**Doce milímetros menos sin una sola pastilla.** Nada cambió en sus arterias. Cambió la toma.',
        'Él lo entiende antes de que se lo expliques. «A mí me pasa con los novios. Si disparo apenas se paran, salen tiesos. Toca esperar a que se les olvide la cámara». Los cinco minutos son para eso.',
        'La primera vez se mide en los dos brazos. Desde ahí se usa el que marque más alto. Si la diferencia pasa de diez, la guía ESC pide averiguar por qué. La otra sociedad europea se preocupa más allá de quince o veinte [3].',
      ],
    },
    {
      titulo: 'Cuánto pesa cada descuido',
      parrafos: [
        'Es fácil pensar que un detalle no importa. Una revisión reunió decenas de estudios y le puso precio a cada uno [4].',
        'Hablar mientras se infla sube la sistólica entre cuatro y diecinueve milímetros. La vejiga llena, desde cuatro hasta más de treinta. Cruzar las piernas, entre dos y quince. Un café reciente, entre tres y catorce. El cigarrillo, todavía más. No todos los estudios encontraron lo mismo, por eso hay un rango y no un número fijo.',
        'Lo del brazo se midió hace poco, y con cuidado. A ciento treinta y tres personas les tomaron la presión en tres posiciones. Con el brazo en el regazo, la sistólica salió casi **cuatro milímetros** más alta que sobre la mesa. Con el brazo colgando, más de **seis** [5].',
        '¿Y la chaqueta? Aquí va una sorpresa. En esa revisión, medir sobre la ropa no cambió mucho el resultado [4]. Aun así, la guía brasileña pide la piel descubierta [6]. Una manga gruesa o enrollada estorba, y no te deja ver si el manguito quedó bien puesto.',
        'Fíjate en la dirección de los errores. Casi todos suben la lectura. Por eso, medir mal **fabrica hipertensos**. Esa persona sale con un diagnóstico y a veces con una pastilla que no necesitaba.',
      ],
    },
    {
      titulo: 'Un manguito no le sirve a todo el mundo',
      parrafos: [
        'El error más caro de todos cuelga de la pared: un solo manguito para cualquier brazo.',
        'En un ensayo le midieron la presión a la misma gente con el manguito común y con el de su talla. A quienes necesitaban uno grande, el común les marcó casi cinco milímetros de más. A quienes necesitaban uno extragrande, **casi veinte de más**. Y a quienes necesitaban uno pequeño les marcó de menos [7].',
        'Piensa en lo que hacen veinte milímetros. Convierten un 128 en un 148.',
        'Así que primero va la cinta métrica. Mides el contorno del brazo, a mitad de camino entre el hombro y el codo. Luego buscas ese número en la caja o en el mismo manguito. El adulto común cubre brazos de veintisiete a treinta y cuatro centímetros. El siguiente, de treinta y cinco a cuarenta y cuatro [6]. Si no tienes el grande, dilo por escrito. Es mejor una frase honesta que un número falso.',
      ],
    },
    {
      titulo: 'El álbum de siete días',
      parrafos: [
        'Melquisedec sigue en 144 sobre 88, bien tomada. ¿Es hipertenso? Puede ser. También puede que se le suba al ver el tensiómetro. Cerca de una de cada tres personas queda mal clasificada si solo se mira el consultorio [1].',
        'Le propones un álbum: la **AMPA**. Siete días seguidos, dos tomas en la mañana y dos en la noche, con un minuto entre ellas. En la mañana, después de orinar y antes del desayuno y de las pastillas. Si no logra los siete días, tres completos son el mínimo [8].',
        'Le das tres reglas que se le quedan. **Silencio, silla y mesa.** Media hora antes, nada de café, cigarrillo ni aguardiente [1]. Y anota todo, también lo que no le guste. Mucha gente borra la toma alta y repite hasta que sale bonita. Un fotógrafo sabe lo que es escoger.',
        'El aparato tiene que ser de brazo. Los de muñeca no se recomiendan, porque muy pocos están validados [8]. Hay listas públicas en internet para revisar si un modelo está validado [3]. Búscalo ahí antes de comprarlo.',
        'A la semana trae el cuaderno, con letra de telegrama. Sumas las veintiocho tomas y divides: **128 sobre 78**.',
      ],
    },
    {
      titulo: 'La película entera',
      parrafos: [
        'El álbum tiene un hueco: nadie se mide dormido. Para eso está la **MAPA**. Es un aparato pequeño en la cintura, con un manguito que se infla solo cada veinte minutos, de día y de noche.',
        'Se pone en el brazo que menos se usa y en un día corriente, no en uno de descanso. La persona hace su vida, pero deja el brazo quieto cuando siente que infla. No se baña con él. Y lleva un diario: a qué hora comió, se acostó, tomó la pastilla o tuvo un disgusto [2].',
        'Al otro día revisas si la película sirve. Hacen falta al menos **veinte tomas buenas de día y siete de noche** [2]. Con menos, se repite.',
        'Lo que más interesa es la noche. Durante el sueño la presión debe caer una décima parte o más. Hay quien no baja, y hay quien incluso sube. En esas personas el riesgo es mayor, aunque el día se vea tranquilo. Eso sí, una sola noche no condena a nadie. El patrón cambia de una vez a otra [9].',
        'A Melquisedec se la pidió su médica, porque quería estar segura. De día marcó 126 sobre 77 y de noche 108 sobre 62. Bajó catorce por ciento al dormir. En las veinticuatro horas, 120 sobre 72.',
      ],
    },
    {
      titulo: 'Los que nadie había visto bien',
      parrafos: [
        'Para leer esos números necesitas otra regla, porque fuera del consultorio los límites son más bajos. El más usado en el mundo es 135 sobre 85 en la casa o de día. Para las veinticuatro horas, 130 sobre 80. Para la noche, 120 sobre 70 [2].',
        'Estados Unidos bajó también esos: 130 sobre 80 en la casa y de día, 125 sobre 75 en las veinticuatro horas y 110 sobre 65 de noche [8]. Melquisedec queda por debajo en las dos listas.',
        'Lo suyo tiene nombre: **hipertensión de bata blanca**. Se le sube en consulta y vive con la presión normal. Con lo que se sabe, su riesgo se parece al de alguien sin hipertensión [10]. Por eso no se le formula. Pero tampoco se le olvida, porque con los años puede dejar de ser solo la bata. Se repite la medición de vez en cuando.',
        'El caso contrario da más miedo. Bien en la consulta, alta en la casa. Esa **hipertensión enmascarada** se comporta como la de verdad [10]. ¿A quién buscársela? A quien tiene diabetes, daño del riñón o apnea, y a quien «en el consultorio siempre sale perfecto» y en la casa no.',
        'Te queda una pregunta de mostrador que se repite todas las semanas: ¿y el reloj inteligente? Por ahora no sirve para diagnosticar ni para ajustar tratamientos. La guía estadounidense lo dice sin rodeos [11].',
        'Melquisedec se cuelga la cámara. Antes de salir te toma una foto junto al tensiómetro, y te hace esperar. «Quieto ahí. Que se le olvide que lo estoy mirando».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'Silencio, silla y mesa',
      texto: 'Cinco minutos sin hablar. Espalda apoyada y pies en el piso. Brazo descubierto sobre la mesa, a la altura del corazón. Después, tres tomas separadas por uno o dos minutos [3].',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Lo que un descuido le hace a la sistólica',
      alt: 'Tabla de errores al medir la presión con el rango de milímetros que alteran la sistólica y cómo evitar cada uno.',
      columnas: ['Descuido', 'Cambio en la sistólica', 'Qué haces'],
      filas: [
        ['Hablar', '+4 a +19', 'Pide silencio antes de inflar'],
        ['Vejiga llena', '+4 a +33', 'Ofrece el baño primero'],
        ['Café reciente', '+3 a +14', 'Espera 30 minutos'],
        ['Fumar', '+3 a +25', 'Espera 30 minutos'],
        ['Sin reposo', '+4 a +12', 'Cinco minutos en la silla'],
        ['Piernas cruzadas', '+3 a +15', 'Pies planos en el piso'],
        ['Brazo por debajo del corazón', '+4 a +23', 'Apóyalo en la mesa'],
      ],
      nota: 'Cada rango viene de estudios pequeños y distintos. No se suman como en una factura: tres descuidos juntos no dan el total exacto. Sirven para saber cuáles cuidar primero.',
      fuente: 'Kallioinen et al., 2017, valores redondeados [4].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánto se infla la sistólica con el manguito o el brazo equivocado',
      alt: 'Barras: brazo en el regazo 3,9; manguito una talla menor 4,8; brazo colgando 6,5; manguito dos tallas menor 19,5 milímetros de más.',
      eje: 'Milímetros de más en la sistólica',
      barras: [
        { etiqueta: 'Brazo en el regazo', valor: 3.9, rotulo: '+3,9', tono: 'normal' },
        { etiqueta: 'Manguito una talla menor', valor: 4.8, rotulo: '+4,8', tono: 'normal' },
        { etiqueta: 'Brazo colgando', valor: 6.5, rotulo: '+6,5', tono: 'alerta' },
        { etiqueta: 'Manguito dos tallas menor', valor: 19.5, rotulo: '+19,5', tono: 'alto' },
      ],
      nota: 'Al contrario, un manguito una talla más grande marcó 3,6 de menos. Son promedios de grupo: en una persona puede ser más o menos.',
      fuente: 'Brazo: ensayo ARMS, 133 personas [5]. Manguito: ensayo Cuff(SZ), 195 personas [7].',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Desde dónde se considera alta',
      alt: 'Tabla con los límites de presión en consultorio, casa, día, 24 horas y noche según el criterio europeo e internacional y según la AHA/ACC.',
      columnas: ['Dónde', 'Europeo e internacional', 'AHA/ACC'],
      filas: [
        ['Consultorio', '140/90', '130/80'],
        ['En casa (AMPA)', '135/85', '130/80'],
        ['MAPA de día', '135/85', '130/80'],
        ['MAPA de 24 horas', '130/80', '125/75'],
        ['MAPA de noche', '120/70', '110/65'],
      ],
      nota: 'Basta con que uno de los dos números llegue al límite. Escoge una guía y no las mezcles: comparar la casa de una guía con el consultorio de otra lleva a conclusiones falsas.',
      fuente: 'Omboni et al., 2024 [2]; Cepeda et al., 2023 [8].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: '¿Foto, álbum o película?',
      alt: 'Con presión alta en consulta se confirma por fuera; si hay sospecha de problema nocturno se prefiere la MAPA; para seguimiento se prefiere la AMPA.',
      preguntas: [
        {
          pregunta: '¿Para qué necesitas medir?',
          respuestas: [
            { cuando: 'Para buscar hipertensión en alguien nuevo', hacer: 'Consultorio o farmacia, con buena técnica. Si sale alta, confirma por fuera.', tono: 'normal' },
            { cuando: 'Para confirmar un diagnóstico', hacer: 'MAPA si la hay. Si no, AMPA de siete días.', tono: 'bien' },
            { cuando: 'Para seguir un tratamiento', hacer: 'AMPA: se repite fácil y la persona participa.', tono: 'bien' },
            { cuando: 'Sospechas de la noche: apnea, daño de riñón', hacer: 'MAPA. La AMPA no ve el sueño.', tono: 'alerta' },
          ],
        },
      ],
      nota: 'Con el pulso muy irregular, como en la fibrilación auricular, los aparatos automáticos fallan más. Repite varias veces y avisa. Para saber si un tensiómetro está validado: stridebp.org y validatebp.org.',
      fuente: 'Lee, 2024 [1]; ERBP, 2026 [10].',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: [1, 2],
      pregunta: 'Una mujer tiene un brazo de 39 centímetros. El manguito de tu farmacia llega hasta 34. Marca 146 sobre 90. ¿Qué piensas?',
      opciones: [
        { texto: 'Que la presión real puede ser más baja, y buscas un manguito grande.', correcta: true, retro: 'Un manguito angosto marca de más. En el ensayo, una talla menos sumó casi cinco milímetros y dos tallas menos, casi veinte.' },
        { texto: 'Que la presión real puede ser más alta, y la remites de urgencia.', correcta: false, retro: 'Es al revés. El manguito que marca de menos es el que queda grande.' },
        { texto: 'Que da igual, porque el aparato es digital y corrige la talla.', correcta: false, retro: 'Ningún aparato corrige una banda que no le da la vuelta bien al brazo.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: 'En consulta marca 132 sobre 82. En la AMPA, 142 sobre 88. No toma nada. ¿Qué tiene?',
      opciones: [
        { texto: 'Hipertensión de bata blanca, porque los números no coinciden.', correcta: false, retro: 'En la bata blanca lo alto es la consulta. Aquí lo alto está en la casa.' },
        { texto: 'Nada, porque lo que vale es la medida del consultorio.', correcta: false, retro: 'Lo de afuera muestra mejor cómo vive. Y 142 sobre 88 pasa de 135 sobre 85.' },
        { texto: 'Probable hipertensión enmascarada, según el criterio europeo.', correcta: true, retro: 'No llega a 140 sobre 90 en consulta y pasa de 135 sobre 85 en la casa. Con la tabla de Estados Unidos ya estaba alta en los dos lugares.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Lleva la técnica a un caso', texto: 'Resuelve una historia de hipertensión y revisa cómo se tomó cada presión antes de opinar sobre el tratamiento.', boton: 'Abrir el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Mide lo que sabes', texto: 'Una ronda de preguntas de cardiovascular para comprobar que los límites se te quedaron.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'El cuaderno de Marcelino',
    enunciado: 'Marcelino, de 62 años, toma tratamiento. En la consulta le salió 138/84 y le dijeron «va bien». Trae un cuaderno de AMPA de seis días, con 24 tomas. Las sistólicas suman 3.408 y las diastólicas 2.088. Hay dos tomas más, tachadas, de 168/100 y 166/98. ¿Va bien?',
    pasos: [
      { titulo: 'Mira si alcanza', accion: 'Seis días con cuatro tomas diarias dan 24.', porque: 'Tres días completos son el mínimo y siete lo deseable. Con seis se puede leer.' },
      { titulo: 'Pregunta por lo tachado', accion: 'Dice que esas dos fueron «después de cargar un bulto».', porque: 'Tachar no es mentir, pero hay que saber por qué. Aquí hay un motivo: no hubo reposo. Se dejan por fuera y se anota la razón.' },
      { titulo: 'Promedia', accion: '3.408 entre 24 da 142. 2.088 entre 24 da 87.', porque: 'En la AMPA se decide con el promedio de todas las tomas válidas, no con la peor ni con la mejor.' },
      { titulo: 'Compara con la regla de la casa', accion: '142/87 pasa de 135/85 y también de 130/80.', porque: 'No se usa el 140/90 del consultorio. Por fuera el límite es más bajo.' },
      { titulo: 'Busca una explicación', accion: 'Preguntas a qué hora se mide y a qué hora toma la tableta.', porque: 'Puede que el efecto se le acabe antes de la siguiente dosis, que se le olvide o que falte tratamiento. Eso decide el paso que sigue.' },
    ],
    conclusion: 'No va tan bien. En consulta parecía controlado y en la casa no lo está. Le envías al equipo el promedio, el número de tomas y los horarios. Con esas tres cosas pueden decidir.',
  },
  practica: {
    titulo: 'Instrucciones que se entiendan',
    objetivo: [3, 5],
    enunciado: 'Ermelinda, de 70 años, va a hacer su primera AMPA. Compró un aparato de muñeca «porque es más cómodo». Se levanta a las cinco, toma tinto y sale a caminar. Se toma la pastilla con el tinto. Vive sola y no ve bien de cerca.',
    preguntas: [
      '¿Qué le dices del aparato?',
      'Escribe su rutina de la mañana, en orden.',
      '¿Cómo resuelves lo de la vista?',
      'Trae cinco días de datos. ¿Los usas?',
    ],
    pistas: [
      'El tinto, la caminata y la pastilla van después de medir.',
      'Muchos aparatos guardan las lecturas en la memoria.',
    ],
    solucion: [
      'Que el de muñeca no sirve bien para esto y que conviene uno de brazo, validado y con el manguito de su talla. Si puede cambiarlo, la ayudas a escoger. Si no, traen el suyo a la farmacia y lo comparan con el de brazo.',
      'Se levanta, va al baño, se sienta cinco minutos con la espalda y el brazo apoyados, mide, espera un minuto y vuelve a medir. Después, la pastilla, el tinto y la caminata.',
      'Un aparato con pantalla grande y memoria. Le pides que no borre nada y que lo traiga: tú copias los números. También puedes leerlos con ella por teléfono.',
      'Sí. Cinco días completos superan el mínimo de tres. Anotas que fueron cinco y no siete.',
      'Le aclaras cuándo llamar: si marca más de 180 o de 120, se sienta y repite. Con dolor de pecho, ahogo, debilidad o visión borrosa, va a urgencias.',
    ],
  },
  caso: {
    titulo: 'Froilán duerme mal',
    objetivo: [4, 5],
    contexto: 'Froilán, de 55 años, ronca fuerte y su esposa dice que a veces deja de respirar. En consulta marca 128/78 y en la AMPA, 126/76. En los exámenes apareció albúmina en la orina, que se repitió. Nadie se explica por qué.',
    pregunta: '¿Qué propones medir?',
    opciones: [
      { texto: 'Otra AMPA, de catorce días y con más tomas por la mañana.', correcta: false, retro: 'Más de lo mismo. La AMPA no mide mientras duerme, y ahí está la sospecha.' },
      { texto: 'Una MAPA de veinticuatro horas, y contarle al médico lo de los ronquidos.', correcta: true, retro: 'La apnea puede subir la presión justo de noche. Solo la MAPA lo muestra. Y el dato de los ronquidos orienta el estudio del sueño.' },
      { texto: 'Nada más, porque salió normal en los dos lugares donde se midió.', correcta: false, retro: 'Hay un daño sin explicar y unas ocho horas sin mirar. Ese silencio merece una medición.' },
      { texto: 'Un reloj inteligente, que mide toda la noche sin despertarlo.', correcta: false, retro: 'Estos aparatos no se aceptan para diagnosticar, y el sueño es donde más se pueden equivocar.' },
    ],
  },
  errores: [
    { error: 'Medir apenas la persona llega y anotar ese número.', correccion: 'Cinco minutos sentada y en silencio. Luego tres tomas y un promedio.' },
    { error: 'Usar el mismo manguito para todos los brazos.', correccion: 'Mide el contorno del brazo. Un manguito dos tallas menor puede sumar casi veinte milímetros [7].' },
    { error: 'Leer la presión de la casa con el límite de 140 sobre 90.', correccion: 'En la casa el límite es 135 sobre 85, o 130 sobre 80 para la guía de Estados Unidos.' },
    { error: 'Decirle a alguien con bata blanca que «ya no tiene nada» y despedirlo.', correccion: 'No necesita pastilla, pero sí volver a medirse. Puede volverse hipertensión con el tiempo.' },
    { error: 'Creer que AMPA significa lo mismo en todas partes.', correccion: 'En Brasil la medición con protocolo se llama MRPA, y AMPA es la toma casual [6]. Revisa cómo se midió, no solo la sigla.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué revisas antes de inflar?', respuesta: 'Que haya descansado cinco minutos y no hable, que la espalda, los pies y el brazo estén apoyados, que la piel esté descubierta y que el manguito sea de su talla.' },
    { objetivo: 2, pregunta: '¿Qué error sube más la presión en el ensayo de manguitos?', respuesta: 'Usar el manguito común en quien necesita el extragrande: casi veinte milímetros de más.' },
    { objetivo: 3, pregunta: 'Dicta el horario de una AMPA en una frase.', respuesta: 'Siete días, dos tomas en la mañana antes del desayuno y de la pastilla, dos en la noche, con un minuto entre cada par, y todo anotado.' },
    { objetivo: 4, pregunta: '¿Cuándo sirve una MAPA y cuándo se repite?', respuesta: 'Sirve con al menos veinte tomas válidas de día y siete de noche. Con menos, se repite.' },
    { objetivo: 4, pregunta: 'De día 130 y de noche 126 de sistólica. ¿Qué notas?', respuesta: 'Que baja apenas un tres por ciento. Se espera un diez o más. Además, 126 de noche pasa del límite en las dos guías.' },
    { objetivo: 5, pregunta: '¿Qué método eliges para seguir a alguien durante meses?', respuesta: 'La AMPA, porque se repite con facilidad. La MAPA se guarda para confirmar o para mirar la noche.' },
  ],
  resumen: [
    'Casi todos los errores al medir suben la presión. Medir mal fabrica hipertensos.',
    'El manguito se escoge con cinta métrica. Uno muy angosto puede sumar casi veinte milímetros.',
    'La AMPA dura siete días, con dos tomas en la mañana y dos en la noche. La MAPA muestra además el sueño.',
    'Fuera del consultorio los límites bajan: 135 sobre 85 en la casa para Europa, 130 sobre 80 para Estados Unidos.',
    'Bata blanca es alta solo en consulta. Enmascarada es alta solo por fuera, y es la que más preocupa.',
  ],
  referencias: [lee, omboni, zeniodi, kallioinen, arms, feitosa, manguito, cepeda, parati, erbp, giacona],
  keywords: ['medición de la presión arterial', 'AMPA', 'MAPA', 'tamaño del manguito', 'hipertensión de bata blanca', 'hipertensión enmascarada', 'presión nocturna'],
};
