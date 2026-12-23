/**
 * El caso de Liboria es ficticio, construido para estudiar. También los de la práctica, el ejemplo y el caso corto.
 *
 * Fuentes abiertas el 22-dic-2026 desde PubMed Central.
 * Texto completo: Wiesner 2021 y Liu 2023 (revisiones sistemáticas de interacciones), Biondi 2026, Sachmechi 2023,
 *   Duntas 2019, Chiovato 2019, Vacante 2019, Singh 2025 y Valladales-Restrepo 2026 (Colombia).
 * Solo resumen: guía de la ATA de 2014. Su recomendación de los 60 minutos se toma de Biondi 2026, que la cita.
 *
 * Diferencias entre fuentes que la clase muestra:
 *   Calcio y hierro: Wiesner aconseja separar de 2 a 4 horas; Liu recoge estudios con separaciones de 2 a 8. El sitio
 *     usa 4 horas y la clase también, porque es el extremo que cubre a las dos y no cuesta más.
 *   Omeprazol y similares: hay estudios a favor y en contra de que suban la TSH.
 *   TSH tras un cambio: Duntas habla de 6 semanas; Chiovato, de 4 a 6.
 *   Desayuno: Wiesner da 30 a 60 minutos como mínimo; la ATA, al menos 60.
 *
 * Patrocinio: Duntas, Chiovato (Merck) y Sachmechi (fabricante de cápsulas) recibieron apoyo de la industria.
 *
 * Cálculos propios:
 *   1,6 µg × 62 kg = 99,2 µg. 7 tabletas a la semana + 2 = 9; 9 ÷ 7 = 1,286, un 29 % más. 100 µg × 9 = 900 µg.
 */
import { ata14, duntas, liuH, biondi, wiesner, sachmechi, vacante, valladales, singh, chiovato } from './fuentes.mjs';

export default {
  titulo: 'Levotiroxina: absorción, interacciones y monitorización',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy madrugamos. Son las tres y media de la mañana en San Gil, huele a café recién colado y una tableta diminuta está a punto de perder la mitad de su trabajo sin que se note.' },
  objetivo: 'El objetivo de esta clase es que puedas acomodar la levotiroxina en la vida real de una persona, separar lo que la atrapa en el intestino, reconocer quién necesita empezar con poco o ajustar rápido, y saber cuándo una TSH ya dice la verdad.',
  gancho: {
    titulo: 'El tinto de prueba',
    texto: 'Liboria vende café y almojábanas en la terminal de transportes de San Gil, en Santander. Tiene cincuenta y ocho años y seis tomando levotiroxina de 100 microgramos. No falla un día. La acaba de ver el médico: la TSH volvió a salir alta, en 9. «Si sigue así, le subimos la dosis», le dijo. Ella está desconcertada. «Yo me la tomo apenas me levanto, en ayunas, como dice la caja», insiste. Y para que le creas, te cuenta su mañana paso a paso. En el segundo paso aparece una taza. «Con el tinto de prueba», dice. «Uno no puede vender café sin probarlo».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y una mujer joven revisan una tableta en la mesa de la casa, junto a un pastillero.',
      pie: 'Pedir que alguien cuente su mañana, minuto a minuto, suele revelar más que preguntar si se toma bien el medicamento.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/tiroides-invadida-por-linfocitos.webp', ancho: 800, alto: 318, credito: { fuente: 'Cassar N, Milic M. Cureus. 2026;18(8):e114471, figura 2', url: 'https://doi.org/10.7759/cureus.114471', licencia: 'CC BY 4.0', cambios: 'Recorte: panel E.' },
      alt: 'Corte de tiroides al microscopio. Grandes manchas moradas y redondas, formadas por muchas células pequeñas, ocupan casi todo el espacio; entre ellas quedan pocos folículos rosados.',
      pie: 'Tiroides con enfermedad de Hashimoto. Las manchas moradas son grupos de linfocitos, células de defensa que han ocupado el lugar de los folículos donde se fabrica la hormona. Cuando queda poco tejido útil, la tableta hace su trabajo.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tsh-antes-y-despues-de-tratar-helicobacter.webp', ancho: 750, alto: 439, credito: { fuente: 'Mirgoli OJ, Ramjas V, Munugoti S, et al. Cureus. 2022;14(3):e23522, figura 1', url: 'https://doi.org/10.7759/cureus.23522', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Gráfico de línea con la TSH de una persona en cinco visitas: cerca de 7 y 9 en 2019, más de 60 y 55 en octubre de 2021, y unos 4 en diciembre de 2021.',
      pie: 'La TSH de un hombre de 40 años que no mejoraba con levotiroxina. Tenía una infección del estómago por Helicobacter pylori. El 31 de octubre de 2021 empezó a tratarla, y ese mismo día le subieron la dosis. Seis semanas después, la TSH era normal. Como cambiaron dos cosas, el caso sugiere la causa, pero no la prueba.',
    },
  ],
  activacion: [
    {
      pregunta: 'De la clase anterior: Liboria toma hormona y su TSH sigue en 9. ¿Qué está diciendo su hipófisis?',
      respuesta: 'Que a la sangre no llega suficiente hormona. Puede faltar dosis, o puede que la dosis no esté entrando.',
    },
    {
      pregunta: 'Si riegas una planta con una manguera pisada, ¿abres más la llave o levantas el pie?',
      respuesta: 'Primero levantas el pie. Si abres más la llave y después alguien se quita, vas a inundar la mata.',
    },
  ],
  objetivos: [
    'Explicar dónde se absorbe la levotiroxina y qué necesita para lograrlo.',
    'Organizar los horarios con café, comida, calcio, hierro y antiácidos.',
    'Reconocer a quién se le empieza con dosis bajas y quién requiere un ajuste rápido.',
    'Decidir cuándo medir la TSH y qué revisar si sale fuera de rango.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Levotiroxina', definicion: 'Es T4 fabricada, igual a la del cuerpo. Es el tratamiento estándar del hipotiroidismo [1].' },
    { icono: 'Filter', termino: 'Absorción', definicion: 'La parte de la tableta que llega a la sangre. En ayunas es cerca del 75 % [2].' },
    { icono: 'Puzzle', termino: 'Quelación', definicion: 'Un mineral se pega al medicamento y forman un bloque que no atraviesa el intestino. Lo hacen el calcio y el hierro [3].' },
    { icono: 'Timer', termino: 'Semivida', definicion: 'Tiempo que tarda en bajar a la mitad en la sangre. La de la T4 es de una semana [2].' },
    { icono: 'LineChart', termino: 'Estado estable', definicion: 'El punto en que lo que entra y lo que sale se igualan. Con levotiroxina llega hacia la sexta semana [2].' },
  ],
  mapa: {
    centro: 'Levotiroxina bien tomada',
    ramas: [
      { titulo: 'Entra', icono: 'Filter', nodos: ['Con agua y estómago vacío', 'Se absorbe en hora y media'] },
      { titulo: 'La frenan', icono: 'AlertTriangle', nodos: ['Café y desayuno: una hora', 'Calcio, hierro, aluminio: 4 horas', 'Omeprazol: vigilar TSH'] },
      { titulo: 'Con cuidado', icono: 'Users', nodos: ['Mayores y coronarios: empezar bajo', 'Embarazo: avisar el mismo día'] },
      { titulo: 'Se mide', icono: 'CalendarClock', nodos: ['TSH a las 6 semanas del cambio', 'Estable: una vez al año'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una tableta que viaja sola',
      parrafos: [
        'Para saber si el tinto importa, hay que seguir la tableta. Es pequeña y trae microgramos, es decir, millonésimas de gramo. Con tan poca cantidad, perder un tercio en el camino se nota.',
        'Lo primero es deshacerse. Eso pasa en el estómago, y el ácido ayuda [3]. Después llega al intestino delgado, que es donde se absorbe. Lo que va a entrar entra casi todo en la **primera hora y media** [4]. En ayunas pasa cerca de tres cuartas partes de la dosis [2].',
        'Una vez en la sangre, no tiene afán. Tarda una semana en bajar a la mitad [2]. Por eso basta una toma al día. Y por eso un olvido aislado no se siente, pero muchos olvidos pequeños sí terminan apareciendo en la TSH.',
        'Quédate con esta imagen: la levotiroxina necesita noventa minutos de carretera despejada. Casi todo lo que vas a ver en esta clase es algo que se atraviesa en esa carretera.',
      ],
    },
    {
      titulo: 'La taza y el desayuno',
      parrafos: [
        'Ahora sí, el café. En un estudio, quince mujeres tomaron la hormona con agua, con un espresso o con agua y el espresso una hora después. Con la taza al lado, la T4 en la sangre subió **un tercio menos** en las que tenían hipotiroidismo. Cuando el café esperó una hora, no pasó nada [5].',
        'Fíjate en eso, porque es una buena noticia para Liboria. No tiene que dejar el tinto. Tiene que darle una hora de ventaja a la tableta.',
        'Con el desayuno ocurre algo parecido. Tomarla con la comida deja la TSH más alta que tomarla en ayunas [5]. ¿Cuánto hay que esperar? Las fuentes no dicen exactamente lo mismo. Unas aceptan media hora como mínimo [5]. La Asociación Americana de Tiroides pide al menos **sesenta minutos** [4]. Si la persona puede con una hora, mejor una hora. Si solo consigue media, que sea la misma media hora todos los días, y que lo sepa su médico.',
        '¿Y si la mañana es imposible? Queda la noche. Varios estudios encontraron que tomarla al acostarse funciona igual de bien, siempre que hayan pasado más de dos horas desde la comida [5]. Para quien trabaja de madrugada o reparte niños al colegio, puede ser la salida. El cambio se conversa antes con quien la formuló.',
      ],
    },
    {
      titulo: 'Lo que se le pega',
      parrafos: [
        'Liboria toma algo más con la almojábana de las seis: una tableta de calcio que le mandaron para los huesos. El calcio no compite con la hormona. **Se le pega**. Juntos forman un bloque que el intestino no deja pasar [3].',
        'En veinte personas que venían estables, sumar calcio casi duplicó la TSH. Con el hierro fue peor: en catorce, la TSH pasó de menos de dos a más de cinco en doce semanas [3]. Y los antiácidos con aluminio hacen lo mismo.',
        'La solución es darles distancia. Una revisión aconseja entre dos y cuatro horas [5]. Aquí usamos **cuatro**, que cubre las dos cifras. La hormona al despertar, y el calcio o el hierro con el almuerzo. Las gomitas, los polvos y los multivitamínicos también cuentan: mira la etiqueta.',
        'Con el omeprazol y sus parientes la cosa cambia. No se pegan a nada. Le quitan ácido al estómago, y la tableta se deshace peor. Separar las horas no lo arregla, porque el efecto dura todo el día. Tampoco le pasa a todo el mundo: hay estudios que lo ven y otros que no [3]. En uno con treinta y siete personas que tomaban lansoprazol, una de cada cinco necesitó más hormona [6].',
        'Entonces, ¿qué se hace con el omeprazol? Avisar cuando empieza y cuando termina, y **medir la TSH** unas semanas después. Si se altera, el médico decide entre ajustar la dosis, cambiar la presentación o revisar si el protector todavía hace falta. Hay cápsulas blandas y soluciones que se deshacen sin ayuda del ácido [4].',
      ],
    },
    {
      titulo: 'No todos arrancan igual',
      parrafos: [
        'Para una persona adulta sin otra enfermedad, el reemplazo completo ronda 1,6 microgramos por cada kilo [2]. Liboria pesa sesenta y dos. La cuenta da noventa y nueve. Sus 100 microgramos parecen una dosis pensada para ella. Eso hace más sospechoso el camino que la cantidad.',
        'Con una persona mayor, o con alguien que tiene **enfermedad de las coronarias**, no se empieza por ahí. La hormona hace trabajar más al corazón. Si las arterias están estrechas, un arranque fuerte puede provocar una angina [2,7]. Se comienza con 25 microgramos al día y se sube despacio, cada dos a seis semanas [7]. En Colombia se ha propuesto incluso empezar entre 12,5 y 25 en mayores de sesenta y en quienes tienen enfermedad cardiovascular [8].',
        'Además, a esa edad la meta puede ser otra. Entre los setenta y los ochenta años se acepta una TSH algo más alta, de cuatro a seis [7]. Un cinco que a los treinta preocuparía, a los setenta y ocho puede estar bien.',
        'En el **embarazo** el reloj corre al revés. El bebé depende de la hormona de la mamá durante los primeros meses, y la necesidad sube pronto. Entre la mitad y más de las tres cuartas partes de las mujeres que ya tomaban levotiroxina requieren un aumento [2]. Lo habitual es subir entre un veinticinco y un treinta por ciento apenas se confirma la prueba [9]. Por eso la frase para el mostrador es corta: «¿Prueba positiva? Llame a su médico **hoy**, no en el próximo control».',
      ],
    },
    {
      titulo: 'Seis semanas de paciencia',
      parrafos: [
        'Hay un error que parece diligencia: repetir la TSH a los diez días para ver cómo va. Ese número todavía mezcla la dosis vieja con la nueva. La hormona necesita unas seis semanas para asentarse, y ahí la TSH dice la verdad [2]. Otros autores aceptan desde la cuarta [10]. Entre cuatro y seis, entonces. Antes, no.',
        'Cuando ya está en meta, se vuelve a confirmar a los tres o seis meses y después una vez al año [2]. En el embarazo es más seguido: cada cuatro semanas hasta la mitad, y luego al menos una vez por trimestre [9].',
        'Las citas se pierden, y aquí también. En un estudio colombiano con casi cuatrocientas personas que empezaban el tratamiento, la mitad seguía fuera de meta en el primer control. Apenas una de cada tres llegó a un segundo [8]. Tú ves a esa persona cada mes, cuando recoge la caja. Preguntarle la fecha de su última TSH toma cinco segundos.',
        'Y ojo con el otro lado. Hormona de más también enferma: acelera el corazón, puede desordenar su ritmo y le quita calcio al hueso [2]. Si alguien que toma levotiroxina siente **dolor en el pecho, ahogo o el corazón desbocado**, va a urgencias. No espera a la TSH.',
      ],
    },
    {
      titulo: 'La mesa de noche',
      parrafos: [
        'Volvamos a la terminal. Liboria tiene dos obstáculos en la carretera: el tinto en el minuto uno y el calcio dos horas después. Subirle la dosis ahora sería abrir más la llave con el pie todavía en la manguera. Si algún día deja el tinto en ayunas, le sobraría hormona.',
        'Le escribes una nota al médico con la mañana completa. Él responde esa tarde: «Dejemos la dosis quieta. Corrijan eso y repetimos la TSH». La fecha ya la sabes: en seis semanas [2].',
        'Falta lo difícil, que es cambiar una costumbre de treinta años. Hacen un trato. La tableta y un vaso de agua duermen en la mesa de noche. Se la toma cuando suena la primera alarma, a las tres y veinte. Se baña, se viste, prende la greca. El tinto de prueba cae a las cuatro y veinte. El calcio se muda al almuerzo.',
        '«¿Y si se me olvida?», pregunta. Que la tome cuando se acuerde, si sigue en ayunas, y que nunca doble la del día siguiente sin preguntar.',
        'Seis semanas después la TSH estaba en 2,4, con los mismos 100 microgramos. Te mandó una bolsa de almojábanas con una nota amarrada: «El café sabe mejor cuando uno lo espera».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Cuánta distancia pide cada cosa',
      alt: 'Tabla con lo que interfiere con la levotiroxina, qué le hace y cuánto tiempo separarlo.',
      columnas: ['Qué se atraviesa', 'Qué hace', 'Qué se aconseja'],
      filas: [
        ['Café', 'Entra menos hormona', 'Esperar 60 minutos'],
        ['Desayuno', 'Entra menos hormona', 'Esperar 60 minutos; 30 como mínimo'],
        ['Calcio, hierro', 'Se le pegan', 'Separar 4 horas'],
        ['Antiácido con aluminio', 'Se le pega', 'Separar 4 horas'],
        ['Omeprazol y similares', 'La tableta se deshace peor', 'La hora no lo corrige: medir TSH'],
      ],
      nota: 'Para calcio y hierro las revisiones hablan de 2 a 4 horas; usamos el extremo más prudente. Para el aluminio aplicamos la misma distancia, porque el mecanismo es el mismo.',
      fuente: 'Wiesner et al., 2021 [5]; Liu et al., 2023 [3]; ATA, citada por Biondi et al., 2026 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'La TSH, antes y después de sumar un mineral',
      alt: 'Gráfico de barras con la TSH antes y después: con calcio pasa de 1,4 a 2,7; con hierro, de 1,6 a 5,4; con hidróxido de aluminio, de 2,6 a 7,2.',
      eje: 'TSH promedio, en mUI/L, con la misma dosis de levotiroxina',
      barras: [
        { etiqueta: 'Antes del calcio', valor: 1.44, rotulo: '1,4', tono: 'normal' },
        { etiqueta: 'Con calcio', valor: 2.71, rotulo: '2,7', tono: 'alerta' },
        { etiqueta: 'Antes del hierro', valor: 1.6, rotulo: '1,6', tono: 'normal' },
        { etiqueta: 'Con hierro', valor: 5.4, rotulo: '5,4', tono: 'alto' },
        { etiqueta: 'Antes del aluminio', valor: 2.62, rotulo: '2,6', tono: 'normal' },
        { etiqueta: 'Con aluminio', valor: 7.19, rotulo: '7,2', tono: 'alto' },
      ],
      nota: 'Son estudios pequeños: 20 personas con calcio, 14 con hierro y 5 con aluminio. Muestran la dirección del efecto. No permiten decir cuál es peor.',
      fuente: 'Estudios reunidos por Liu et al., 2023 [3].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'De la dosis nueva a la TSH que sirve',
      alt: 'Línea de tiempo desde el día del cambio de dosis hasta el control anual, con lo que se espera en cada momento.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Cambia la dosis', texto: 'Se revisa cómo la toma y con qué la acompaña.', tono: 'normal' },
        { cuando: 'Semana 1', titulo: 'Todavía es mezcla', texto: 'Medir la TSH ahora confunde.', tono: 'alerta' },
        { cuando: 'Semanas 4 a 6', titulo: 'La TSH ya habla', texto: 'La sexta es la fecha más segura.', tono: 'bien' },
        { cuando: 'Meses 3 a 6', titulo: 'Confirmar', texto: 'Una TSH más, si va en meta.', tono: 'normal' },
        { cuando: 'Cada año', titulo: 'Control', texto: 'Antes si hay embarazo, un medicamento nuevo o síntomas.', tono: 'normal' },
      ],
      fuente: 'Duntas y Jonklaas, 2019 [2]; Chiovato et al., 2019 [10].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'TSH alta en alguien que ya toma levotiroxina',
      alt: 'Flujo con tres preguntas antes de pensar en subir la dosis: si la toma todos los días, con qué la toma, y si hay algo nuevo.',
      preguntas: [
        {
          pregunta: '¿La toma todos los días?',
          respuestas: [
            { cuando: 'No', hacer: 'Busca por qué falla y acuerda un truco. Cuéntaselo al médico.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Pide que te cuente la mañana completa.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Hay café, comida, calcio o hierro muy cerca?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Se corrige el horario y se mide la TSH en 6 semanas.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Revisa qué cambió en los últimos meses.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Hay un medicamento nuevo, embarazo o un problema digestivo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Avisa al médico: puede necesitar estudio o ajuste.', tono: 'alto' },
            { cuando: 'No', hacer: 'Puede faltar dosis. La decide el médico.', tono: 'normal' },
          ],
        },
      ],
      nota: 'Subir la dosis de alguien que no la toma, o que la toma con café, puede dejarlo después con hormona de más.',
      fuente: 'Construido con Duntas y Jonklaas, 2019 [2] y Liu et al., 2023 [3].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '60 minutos', titulo: 'La ventaja de la tableta',
      texto: 'Una hora entre la levotiroxina y el café. Con esa espera, en el estudio del espresso no cambió nada.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Prueba positiva, llamada hoy',
      texto: 'Quien toma levotiroxina y queda en embarazo suele necesitar más hormona en las primeras semanas. No se espera al control del mes siguiente.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un conductor sale a las 4 de la mañana y desayuna en la carretera a horas distintas. Le cuesta dejar una hora libre. ¿Qué opción tiene respaldo?',
      opciones: [
        { texto: 'Tomarla con el desayuno, pero doblando la cantidad', correcta: false, retro: 'La absorción con comida es variable. Doblar por su cuenta puede dejarlo unos días corto y otros pasado.' },
        { texto: 'Tomarla al acostarse, dos horas después de comer', correcta: true, retro: 'Sí. En los estudios funciona igual que en la mañana. Lo acuerda con su médico y mide la TSH después del cambio.' },
        { texto: 'Tomarla solo los días que descansa en la casa', correcta: false, retro: 'Quedaría con menos de la mitad de la dosis semanal.' },
      ],
    },
    {
      despuesDe: 3, objetivo: [1, 2],
      pregunta: 'Una mujer toma levotiroxina a las 5 y omeprazol a las 9, «para que no choquen». ¿Qué le dices?',
      opciones: [
        { texto: 'Que así está protegida y no hace falta otro control', correcta: false, retro: 'Las horas no arreglan esta interacción. El omeprazol baja el ácido todo el día.' },
        { texto: 'Que las tome juntas, porque el horario no importa', correcta: false, retro: 'El horario sí importa para la hormona: necesita el estómago vacío.' },
        { texto: 'Que el horario no lo corrige y conviene medir la TSH', correcta: true, retro: 'Eso es. Lo que falta es ácido para deshacer la tableta. Se vigila la TSH y, si se altera, el médico ajusta.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'A un hombre le subieron la dosis hace doce días. Trae una TSH que se hizo por su cuenta: 7,8. «No me sirvió», dice. ¿Qué respondes?',
      opciones: [
        { texto: 'Que es muy pronto: esa TSH aún mezcla las dos dosis', correcta: true, retro: 'Correcto. Se repite entre la semana cuatro y la seis. Mientras tanto, la toma igual todos los días.' },
        { texto: 'Que suba otra vez, porque ese número sigue alto', correcta: false, retro: 'Subiría encima de un aumento que todavía no se ha terminado de sentir.' },
        { texto: 'Que vuelva a la dosis de antes, que era más conocida', correcta: false, retro: 'Se devolvería sin haber sabido si la nueva funcionaba.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'La lista completa',
      texto: 'Hay más interacciones que las de esta clase. Mira en la monografía cuáles piden separar horas y cuáles, medir la TSH.',
      boton: 'Abrir la monografía', ruta: '/vademecum/levotiroxina',
    },
    {
      titulo: 'Para entregarle a alguien como Liboria',
      texto: 'Este artículo explica lo del café en palabras de paciente. Léelo y decide qué parte le contarías tú.',
      boton: 'Leer el artículo del café', ruta: '/articulos/levotiroxina-y-cafe',
    },
  ],
  ejemploResuelto: {
    titulo: 'Dos tabletas más a la semana',
    enunciado: 'Una mujer de 31 años toma levotiroxina de 100 µg, una tableta al día. Hoy le salió positiva la prueba de embarazo. Llama a la farmacia: su cita es en cinco semanas. Su médico, por teléfono, le indica tomar dos tabletas dos días de la semana y una los demás. Te pide que se lo expliques.',
    pasos: [
      { titulo: 'Cuenta la semana de antes', accion: '7 tabletas × 100 µg = 700 µg.', porque: 'La levotiroxina dura tanto que tiene sentido pensar por semanas.' },
      { titulo: 'Cuenta la nueva', accion: 'Dos días con 2 y cinco días con 1: 4 + 5 = 9 tabletas, 900 µg.', porque: 'No tiene que comprar otra presentación para empezar.' },
      { titulo: 'Mira cuánto subió', accion: '900 ÷ 700 = 1,29. Es un 29 % más.', porque: 'Está en el rango de 25 a 30 % que se recomienda al confirmar el embarazo.' },
      { titulo: 'Reparte los días', accion: 'Lunes y jueves, dos. Lo escribes en la caja.', porque: 'Separarlos evita la confusión y los olvidos.' },
      { titulo: 'Cuida la carretera', accion: 'Las vitaminas del embarazo traen hierro y calcio: van 4 horas después.', porque: 'Si van juntas, se come el aumento.' },
      { titulo: 'Pon la fecha', accion: 'Función tiroidea en 4 semanas, no en la cita de siempre.', porque: 'Se controla cada cuatro semanas hasta la 20.' },
    ],
    conclusion: 'La cuenta la decidió el médico el mismo día. Tu parte fue que se pudiera cumplir sin confundirse.',
  },
  practica: {
    titulo: 'La agenda de una profesora', objetivo: [2, 3, 4],
    enunciado: 'Una profesora de 66 años, con un infarto hace dos años, acaba de recibir su primera fórmula de levotiroxina: 100 µg al día. Toma además sulfato ferroso y carbonato de calcio, los dos con el desayuno de las 6:30, y omeprazol desde hace un mes. Se levanta a las 5:00 y toma café al llegar al colegio, a las 7:00.',
    preguntas: [
      '¿Qué te llama la atención de la dosis, y qué haces?',
      'Si el médico confirma el tratamiento, ¿a qué hora va cada cosa?',
      '¿Cuándo se mide la TSH y qué síntomas obligan a no esperarla?',
    ],
    pistas: [
      'Busca en su historia el dato que cambia la forma de empezar.',
      'Desde las 5:00, cuenta una hora para el desayuno y cuatro para los minerales.',
      'El omeprazol no se arregla con el reloj.',
    ],
    solucion: [
      'Tiene enfermedad coronaria y 66 años. En ella se suele empezar con 12,5 a 25 µg, no con 100. Llamas al médico antes de entregar y le cuentas del infarto.',
      'Levotiroxina a las 5:00, con agua. Desayuno a las 6:30 y café a las 7:00: los dos ya cumplen la hora. Calcio y hierro, desde las 9:00: por ejemplo, uno con el almuerzo y otro con la comida.',
      'TSH entre la semana cuatro y la seis después de cada cambio. El médico debe saber que toma omeprazol.',
      'Dolor en el pecho, ahogo, palpitaciones fuertes o desmayo: urgencias, el mismo día. En ella una dosis alta puede precipitar una angina.',
    ],
  },
  caso: {
    titulo: 'Tres subidas en un año', objetivo: 4,
    contexto: 'Un hombre de 49 años tenía la TSH alta y le subieron la levotiroxina tres veces en un año. Ahora, con 175 µg, tiene temblor, duerme mal y la TSH salió en 0,05. Cuenta que hace cuatro meses compró un pastillero y «por fin» dejó de saltarse días.',
    pregunta: '¿Qué explica mejor lo que pasó?',
    opciones: [
      { texto: 'Su tiroides despertó y ahora fabrica demasiada hormona', correcta: false, retro: 'No hay ningún dato que lo indique. Sí hay uno que cuadra con las fechas: el pastillero.' },
      { texto: 'La caja nueva trae más hormona de la que anuncia', correcta: false, retro: 'Es fácil culpar a la caja. Antes hay que mirar cuántas tabletas se tomaba de verdad.' },
      { texto: 'Le subieron la dosis por los olvidos, y ahora la toma toda', correcta: true, retro: 'Eso es. Nadie supo que faltaban días, y se corrigió con más dosis. Al cumplirla, sobra. Va al médico esta semana; si hay palpitaciones o dolor en el pecho, hoy.' },
    ],
  },
  errores: [
    { error: 'Dar por bueno «la tomo en ayunas» sin preguntar por el café.', correccion: 'Mucha gente no cuenta el tinto como desayuno. Con café al lado entra un tercio menos [5].' },
    { error: 'Separar el omeprazol y creer que con eso basta.', correccion: 'El efecto es sobre el ácido y dura todo el día. Se vigila la TSH [3].' },
    { error: 'Repetir la TSH a los pocos días de un cambio.', correccion: 'Antes de cuatro a seis semanas mezcla la dosis vieja con la nueva [2,10].' },
    { error: 'Entregar una dosis plena de inicio a alguien con enfermedad coronaria.', correccion: 'En esas personas se empieza bajo y se sube despacio [7]. Llama antes de entregar.' },
    { error: 'Decirle a una embarazada que espere a su control.', correccion: 'La necesidad sube desde las primeras semanas [9]. El médico debe saberlo ese día.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En cuánto tiempo se absorbe casi toda la levotiroxina que va a entrar?', respuesta: 'En la primera hora y media, en el intestino delgado y con el estómago vacío.' },
    { objetivo: 2, pregunta: 'Levotiroxina a las 6:00. ¿Desde qué hora pueden ir el café y el hierro?', respuesta: 'El café desde las 7:00. El hierro desde las 10:00.' },
    { objetivo: 3, pregunta: '¿Por qué se empieza con poco en alguien con enfermedad coronaria?', respuesta: 'Porque la hormona hace trabajar más al corazón y puede provocar una angina si las arterias están estrechas.' },
    { objetivo: 3, pregunta: '¿Qué debe hacer el mismo día quien toma levotiroxina y confirma un embarazo?', respuesta: 'Llamar a su médico, porque suele necesitar un aumento desde las primeras semanas.' },
    { objetivo: 4, pregunta: 'TSH alta en alguien que ya toma levotiroxina. ¿Qué tres cosas revisas antes de pensar en la dosis?', respuesta: 'Si la toma todos los días, con qué la acompaña y qué ha cambiado en los últimos meses.' },
  ],
  resumen: [
    'La levotiroxina necesita agua, estómago vacío y una hora de ventaja sobre el café y el desayuno.',
    'Calcio, hierro y aluminio se le pegan: cuatro horas de distancia. Con el omeprazol se vigila la TSH.',
    'Personas mayores o con enfermedad coronaria empiezan con poco. En el embarazo se avisa el mismo día.',
    'La TSH sirve entre cuatro y seis semanas después de un cambio. Antes confunde.',
    'Primero se despeja el camino; después se piensa en la dosis.',
  ],
  referencias: [ata14, duntas, liuH, biondi, wiesner, sachmechi, vacante, valladales, singh, chiovato],
  keywords: ['levotiroxina', 'absorción de levotiroxina', 'levotiroxina y café', 'levotiroxina y calcio', 'levotiroxina y hierro', 'omeprazol y levotiroxina', 'levotiroxina en el embarazo', 'TSH a las seis semanas'],
};
