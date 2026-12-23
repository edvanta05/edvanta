/**
 * El caso de Ercilia y los del ejemplo y la práctica son ficticios. Los lotes y
 * resultados de laboratorio del ejemplo y la práctica son inventados.
 *
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo: Ruepp 2021 (respuesta de la Unión Europea) y Sedlo 2021
 *     (agencia de medicamentos de Croacia).
 *   Partes clave del texto completo: Wichitnithad 2023, Pottegård 2018, Ahn 2026,
 *     Devine 2024, Prieto 2021 y George 2019 (imágenes).
 *   Solo el resumen: Gomm 2021, Chourasiya 2024, Backer 2024.
 *
 * NO se pudieron abrir las páginas de la EMA, la FDA, Health Canada ni el INVIMA. Los
 * límites y retiros se dan como los cuentan esos artículos, con su autoridad y su
 * fecha. No hay alertas ni lotes de Colombia. No se da un límite para los azidos.
 *
 * Diferencias entre fuentes: Pottegård (Dinamarca) y Gomm (Alemania) no vieron más
 * cáncer en general; Gomm sí un poco más de hígado. Ahn (Corea) vio 6,9 % más antes de
 * emparejar y 17,2 % después; sus autores piden leerlo como hipótesis. Sedlo llama
 * «posible» al grupo 2A de la IARC; el nombre correcto es «probable».
 *
 * Cálculos propios: 22 / 100.000 = 1 de cada 4.545. 1 ppm = 1 ng por mg.
 * 96 / 320 = 0,3 ppm. 0,5 × 320 = 160 ng; 0,5 × 160 = 80 ng. 0,6 × 100 = 60 ng;
 * 0,2 × 100 = 20 ng; suma 80 ng.
 */
import { AHN, BACKER, CHOURASIYA, DEVINE, GEORGE, GOMM, POTTEGARD, PRIETO, RUEPP, SEDLO, WICHITNITHAD } from './fuentes.mjs';

export default {
  titulo: 'Farmacovigilancia de los sartanes: impurezas tipo nitrosamina y azido',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a una clase incómoda y muy necesaria del Curso de Farmacoterapia de la Hipertensión Arterial. Hay videos que dicen que la pastilla de la presión da cáncer. Detrás hay una historia real, con fechas, con errores y con cifras. Vas a poder contarla completa, sin asustar y sin esconder nada.' },
  objetivo: 'El objetivo de esta clase es que entiendas de dónde salieron las impurezas de los sartanes, qué tan grande es el riesgo y qué hacer cuando alguien quiere dejar su tratamiento por una noticia.',
  gancho: {
    titulo: 'Nueve días sin pastilla',
    texto: 'Ercilia teje sombreros de iraca en Linares, Nariño. Hace nueve días le llegó un video al celular: «El losartán da cáncer. Bótelo ya». Lo botó. No le contó a nadie. Hoy viene por acetaminofén, porque le duele la nuca, y tú le tomas la presión: 176 sobre 98. «Yo prefiero la presión alta que un cáncer», te dice. Y te muestra el video. Sale un hombre con bata blanca, música de suspenso y ninguna fecha.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan y registran cajas de medicamentos que acaban de llegar.',
      pie: 'Un retiro sanitario se resuelve con el número de lote. Si nadie lo registró al recibir, no hay cómo saber qué caja tiene cada paciente.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/polvo-de-valsartan-al-microscopio.webp', ancho: 750, alto: 280,
      credito: { fuente: 'Prieto C, Evtoski Z, Pardo-Figuerez M, et al. Mol Pharm. 2021;18(8):2947–58, figura 2', url: 'https://doi.org/10.1021/acs.molpharmaceut.1c00098', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
      alt: 'Valsartán al microscopio electrónico: a la izquierda, cristales como agujas; a la derecha, bolitas lisas.',
      pie: 'Polvo de valsartán muy ampliado. En A, el comercial, con cristales como agujas. En B, el mismo fármaco convertido en bolitas por un proceso experimental. Fíjate en lo que no se ve: ninguna imagen así dice si hay una impureza. Para encontrarla hace falta un análisis químico muy sensible [5].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/higado-de-rata-con-dosis-altas-de-ndma.webp', ancho: 657, alto: 478,
      credito: { fuente: 'George J, Tsutsumi M, Tsuchishima M. Sci Rep. 2019;9:708, figura 2', url: 'https://doi.org/10.1038/s41598-018-37516-4', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuatro cortes de hígado de rata: el primero es normal y en los otros aparecen franjas azules de cicatriz.',
      pie: 'Hígado de ratas. En A, sano. En B, C y D, después de recibir NDMA durante una, dos y tres semanas: lo azul es cicatriz. Les dieron diez miligramos por cada kilo de peso, millones de veces más de lo que permite el límite de una tableta. Muestra por qué se vigila esta sustancia. No muestra lo que pasa en quien toma un sartán [7].',
    },
  ],
  activacion: [
    { pregunta: 'Si un lote de pan sale quemado, ¿la culpa es del trigo, de la receta o del horno?', respuesta: 'Depende, y esa es la pregunta correcta. Con los sartanes pasó igual: el fármaco no era el problema. Lo que falló fue un paso de la receta en algunas fábricas.' },
    { pregunta: '¿Qué puede hacerle más daño a una persona esta semana: una traza de impureza o dejar la pastilla de la presión?', respuesta: 'Dejar la pastilla. La impureza se piensa en años y en riesgos muy pequeños. Una presión sin control puede causar un derrame en cualquier momento.' },
  ],
  objetivos: [
    'Contar en qué paso de la fabricación aparecieron las nitrosaminas y por qué algunos sartanes no las tienen.',
    'Interpretar un límite diario y calcular si un resultado de laboratorio lo pasa.',
    'Explicar el riesgo con números que una persona entienda, incluidas las dudas que quedan.',
    'Actuar ante un retiro o una noticia: verificar el lote, reemplazar y no dejar a nadie sin tratamiento.',
  ],
  conceptos: [
    { icono: 'Bug', termino: 'Impureza', definicion: 'Cualquier cosa en la tableta que no es el fármaco ni sus ingredientes. Todas las tabletas tienen algunas; lo que importa es cuál y cuánta.' },
    { icono: 'FlaskConical', termino: 'Nitrosamina', definicion: 'Grupo de sustancias que pueden dañar el ADN. La más nombrada es la NDMA. También hay en el agua, algunos alimentos y el humo del cigarrillo [1].' },
    { icono: 'Atom', termino: 'Tetrazol', definicion: 'Un anillo que llevan el valsartán, el losartán y otros sartanes. Al construirlo pueden aparecer estas impurezas [2].' },
    { icono: 'Zap', termino: 'Impureza azido', definicion: 'Resto que queda cuando sobra azida, el reactivo con el que se arma ese anillo. También puede reaccionar con el ADN [3].' },
    { icono: 'Ruler', termino: 'Ingesta aceptable', definicion: 'Cantidad diaria que, tomada toda la vida, sumaría como máximo un caso de cáncer por cada cien mil personas, en teoría [4].' },
  ],
  mapa: {
    centro: 'Impurezas de los sartanes',
    ramas: [
      { titulo: 'De dónde salen', icono: 'FlaskConical', nodos: ['Anillo tetrazol', 'Azida que sobra', 'Nitrito'] },
      { titulo: 'Cuáles', icono: 'Atom', nodos: ['NDMA y NDEA', 'Azidos'] },
      { titulo: 'Cuánto es mucho', icono: 'Ruler', nodos: ['96 ng al día de NDMA', '26,5 ng al día de NDEA'] },
      { titulo: 'Qué se sabe del riesgo', icono: 'LineChart', nodos: ['Pequeño', 'Con dudas abiertas'] },
      { titulo: 'Qué hacer', icono: 'ClipboardCheck', nodos: ['Mirar el lote', 'Reemplazar', 'No suspender'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una receta que cambió',
      parrafos: [
        'Para teñir la paja de sus sombreros, Ercilia tiene una receta. Un año cambió el fijador, porque el nuevo rendía más. El color quedó precioso. Seis meses después supo que ese fijador dejaba un residuo. ¿Eso condena la iraca? No. ¿Condena todos los sombreros? Tampoco. Condena los de esa receta.',
        'Con el valsartán pasó algo muy parecido. Después de julio de 2012, un fabricante de la materia prima cambió un paso para producir más y botar menos. Usó otra azida para armar un anillo de la molécula. Al final había que eliminar la que sobraba, y para eso echó nitrito. El nitrito encontró restos de un solvente y formó **NDMA**, una nitrosamina [1].',
        'Nadie la buscaba, porque nadie esperaba que se formara ahí. Pasaron casi seis años. En junio de 2018 se detectó, y los países de Europa retiraron los productos hechos con esa materia prima [1].',
        'Un detalle te ayuda a responder preguntas. El problema está en el anillo, que se llama tetrazol. Lo tienen el losartán, el valsartán, el irbesartán, el candesartán y el olmesartán. **El telmisartán no lo tiene**, y es poco probable que forme esta impureza por ese camino [2].',
      ],
    },
    {
      titulo: 'Una segunda impureza',
      parrafos: [
        'La historia no terminó ahí. Si quitas el nitrito, evitas la nitrosamina. Pero si la azida que sobra no se elimina bien, puede quedar pegada a los restos de la fabricación. Así nacen las **impurezas azido**.',
        'Una de ellas se forma con el propio losartán. En Canadá hubo retiros voluntarios de varios lotes de irbesartán, losartán y valsartán por azidos, según una alerta consultada en mayo de 2021 [2]. Un laboratorio universitario compró losartán en farmacias de Alemania en 2018 y en 2022. Encontró el azido del losartán en algunos productos, y notó que las impurezas cambiaban de un año a otro [6].',
        '¿Qué tan peligrosas son? Se sabe que pueden reaccionar con el ADN. No tenemos estudios que muestren daño en personas. Tampoco vas a encontrar aquí un límite en cifras para los azidos, porque no pudimos comprobarlo en un documento oficial. Prefiero decírtelo así.',
        'La enseñanza es de calidad. **Corregir un paso puede abrir otro problema.** Por eso no basta con analizar el producto final. Hay que entender cada reacción de la receta. La revisión tampoco se quedó en los sartanes. En 2019 llegó a la ranitidina, que en Europa terminó suspendida, y después a los medicamentos de todas las familias [4].',
      ],
    },
    {
      titulo: 'Cuánto es demasiado',
      parrafos: [
        'Un nanogramo es la milmillonésima parte de un gramo. En esas cantidades se mide esto. La autoridad europea fijó límites temporales en 2019: **96 nanogramos al día de NDMA** y 26,5 de NDEA, su pariente más potente [1]. En Estados Unidos se usan las mismas cifras. Y si hay varias juntas, la suma no debe pasar de 26,5 [2].',
        '¿De dónde sale el 96? De estudios en animales con dosis enormes. A partir de ahí se traza una línea hasta un riesgo diminuto: un caso más por cada cien mil personas que tomen esa cantidad todos los días, toda la vida [4]. Es un cálculo prudente a propósito. **No es una frontera entre lo sano y lo venenoso.**',
        'Falta un giro importante. El límite es por día, no por tableta. Un mismo polvo puede cumplir en una dosis baja y pasarse en una alta. Quien toma 320 miligramos de valsartán recibe cuatro veces más de cualquier impureza que quien toma 80.',
        'Estas cifras han cambiado con los años y pueden volver a cambiar. Cuando no hay datos de una nitrosamina nueva, Europa aplicó en 2020 un límite general más bajo, de 18 nanogramos al día [4]. Antes de usar un número, mira de qué autoridad es y de qué fecha.',
      ],
    },
    {
      titulo: 'El riesgo, contado completo',
      parrafos: [
        'La autoridad europea calculó el peor caso posible. Cien mil personas tomando la dosis máxima del valsartán más contaminado, todos los días, durante seis años. El resultado: **veintidós casos más de cáncer a lo largo de la vida** [1]. Eso es una persona entre unas cuatro mil quinientas. En el mismo informe se recuerda que, en Europa, una de cada dos personas tendrá un cáncer en su vida por cualquier causa.',
        'Eso es un cálculo. ¿Y qué ha pasado de verdad? Un estudio de Dinamarca siguió a unas cinco mil personas y no encontró una diferencia clara, aunque el seguimiento fue corto [8]. Otro de Alemania, con casi ochocientas mil, tampoco lo vio en general. Sí encontró un poco más de cáncer de hígado [9].',
        'En 2026 apareció uno de Corea, con más de tres millones. Vio un aumento pequeño: siete por ciento más, o diecisiete según la forma de comparar. Sus autores piden cautela, porque los grupos podían ser distintos en cosas que no se midieron [10]. O sea: **el riesgo parece pequeño, y todavía no se puede decir que sea cero**.',
        'Ahora mira el otro lado. En Estados Unidos compararon a quienes tomaban valsartán el día del retiro con quienes tomaban otro medicamento parecido. En los seis meses que siguieron, los primeros tuvieron alrededor de una quinta parte más de urgencias y hospitalizaciones por infarto, derrame, falla del corazón o presión alta [11]. El estudio no prueba la causa. Pero quedarse sin tratamiento, o cambiarlo a las carreras, también tiene un costo. Y ese llega en meses, no en décadas.',
      ],
    },
    {
      titulo: 'Lo que se hace con un video',
      parrafos: [
        'Ercilia sigue frente a ti, con 176 sobre 98 y dolor en la nuca. Lo primero no es el video. Le preguntas por visión borrosa, dolor en el pecho, ahogo, debilidad en un lado, dificultad para hablar. No tiene nada de eso. Si lo tuviera, iría a urgencias ya.',
        'Después sí, el video. No empieces con «eso es mentira», porque no lo es del todo. Empieza por lo cierto. «Hubo un problema real, en algunos lotes, por un paso de la fabricación. Se detectó y se retiraron. No es el losartán el que hace el daño». Y le cuentas algo que casi nadie dice: cuando se revisaron los demás sartanes, la gran mayoría no tenía la impureza, o tenía muy poca [1].',
        'Luego la llevas a lo que puede comprobar. El **número de lote**. Buscas con ella la alerta en la página del INVIMA y miras la fecha. Un retiro sanitario nombra el producto y los lotes. Un video sin fecha y sin lote no te dice qué hacer.',
        'Si el lote sí aparece, se cambia la caja el mismo día y se avisa. No se devuelve a la persona a la casa con las manos vacías. En ninguno de los dos caminos se deja el tratamiento.',
        'Llamaste a su médico. Autorizó reiniciar el losartán ese día y un control en una semana. Le sugeriste a Ercilia anotar el lote de cada caja en la puerta de la nevera. A los quince días tenía 138 sobre 84. Trajo un sombrero para la vitrina, con una etiqueta escrita a mano por dentro: fecha, tinte y número. «Para que sepan de qué lote salió», dijo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'De la receta nueva a los límites',
      alt: 'El cambio de receta fue en 2012, el hallazgo en 2018 y los límites europeos en 2019; los azidos llegaron después.',
      hitos: [
        { cuando: 'Julio de 2012', titulo: 'Cambia un paso', texto: 'Un fabricante de valsartán usa otra azida y elimina la que sobra con nitrito.', tono: 'normal' },
        { cuando: 'Junio de 2018', titulo: 'Aparece la NDMA', texto: 'Se detecta en la materia prima. Europa retira los productos.', tono: 'alto' },
        { cuando: 'Enero de 2019', titulo: 'Se calcula el riesgo', texto: 'Peor caso: 22 cánceres más por cada 100.000 personas.', tono: 'alerta' },
        { cuando: 'Abril de 2019', titulo: 'Hay límites', texto: 'La Comisión Europea los adopta, con dos años para corregir procesos.', tono: 'bien' },
        { cuando: 'Mayo de 2021', titulo: 'Alerta por azidos', texto: 'Canadá informa retiros de lotes de tres sartanes. Es la fecha en que se consultó la alerta.', tono: 'alerta' },
      ],
      nota: 'Son fechas de Europa y Canadá. Para Colombia se consulta el INVIMA.',
      fuente: 'referencias 1 y 2.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'De nanogramos al día a partes por millón',
      alt: 'El límite diario es el mismo, pero la concentración permitida en el polvo baja cuando la dosis diaria sube.',
      columnas: ['Sartán', 'Dosis máxima al día', 'NDMA permitida'],
      filas: [
        ['Valsartán', '320 mg', '0,3 ppm'],
        ['Irbesartán', '300 mg', '0,32 ppm'],
        ['Losartán, Europa', '150 mg', '0,64 ppm'],
        ['Losartán, Estados Unidos', '100 mg', '0,96 ppm'],
      ],
      nota: 'Una parte por millón, ppm, es un nanogramo de impureza en un miligramo de fármaco. Límites provisionales publicados hasta 2022.',
      fuente: 'referencia 2.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '«Vi que mi pastilla da cáncer»',
      alt: 'Primero se descarta una urgencia, luego se busca el lote en la alerta oficial y en ningún caso se deja a la persona sin tratamiento.',
      preguntas: [
        { pregunta: '¿Tiene síntomas de alarma o la presión muy alta con malestar?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias. El video se conversa después.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue con la caja en la mano.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay una alerta oficial con ese producto y ese lote?', respuestas: [
          { cuando: 'Sí', hacer: 'Cambias la caja hoy, separas el lote y reportas.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Se la sigue tomando. Muestras la fecha y la fuente.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Ya la había dejado?', respuestas: [
          { cuando: 'Sí', hacer: 'Mides la presión y llamas al médico para reiniciar.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Anotas el lote y agendas un control.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración propia con las referencias 4 y 11.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Nadie deja la pastilla por una noticia',
      texto: 'El riesgo de la impureza, en el peor cálculo, es de una persona entre miles, a lo largo de la vida. El de dejar la presión sin tratamiento llega mucho antes. Primero se consigue el reemplazo y después se retira la caja.',
      dato: '1 en 4.500',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una colega dice que el telmisartán es «más limpio» porque su fabricante es mejor. ¿Qué le aclaras?',
      opciones: [
        { texto: 'Que no tiene el anillo tetrazol, así que no pasa por ese paso.', correcta: true, retro: 'Correcto. La diferencia está en la molécula y en su receta, no en la fama de una fábrica [2].' },
        { texto: 'Que tiene razón, porque los sartanes nuevos se hacen con más cuidado.', correcta: false, retro: 'No depende de la edad del medicamento. El olmesartán también tiene el anillo.' },
        { texto: 'Que ningún sartán tuvo problema y todo fue un rumor de internet.', correcta: false, retro: 'Hubo un problema real, con retiros desde 2018 [1]. Negarlo te quita credibilidad.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [2,3],
      pregunta: 'Alguien te pregunta si pasarse del límite de 96 nanogramos un día significa que ya le va a dar cáncer. ¿Qué respondes?',
      opciones: [
        { texto: 'Que sí, porque el límite separa la cantidad segura de la peligrosa.', correcta: false, retro: 'El límite no es una frontera. Supone tomar esa cantidad todos los días, toda la vida.' },
        { texto: 'Que no importa, porque esas impurezas nunca le han hecho daño a nadie.', correcta: false, retro: 'Eso tampoco se puede afirmar. Un estudio vio algo más de cáncer de hígado [9] y se sigue investigando.' },
        { texto: 'Que no: se calculó para una exposición diaria de toda la vida.', correcta: true, retro: 'Así es. Es una cifra prudente para fabricar y vigilar. Un día por encima no cambia de forma apreciable el riesgo de una persona.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Refuerza la parte de calidad', texto: 'Impurezas, límites y lotes también se preguntan en control de calidad. Mira cuánto recuerdas.', boton: 'Practicar calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Entrena una alerta sanitaria', texto: 'Del aviso al reemplazo: practica el orden de los pasos con preguntas de asuntos regulatorios.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: '¿Este lote pasa?',
    enunciado: 'Un laboratorio informa que un lote de valsartán tiene 0,5 partes por millón de NDMA y ninguna otra nitrosamina. Hay personas que toman 320 miligramos al día y otras que toman 160. ¿Cumple el límite de 96 nanogramos?',
    pasos: [
      { titulo: 'Traduce la unidad', accion: 'Una parte por millón es un nanogramo por cada miligramo. El lote tiene 0,5 nanogramos por miligramo.', porque: 'Así puedes multiplicar por los miligramos que toma la persona.' },
      { titulo: 'Calcula la dosis alta', accion: '0,5 por 320 da 160 nanogramos al día.', porque: 'Es lo que recibe quien toma la dosis máxima.' },
      { titulo: 'Calcula la dosis media', accion: '0,5 por 160 da 80 nanogramos al día.', porque: 'El mismo polvo entrega la mitad si la dosis es la mitad.' },
      { titulo: 'Compara', accion: '160 pasa de 96. 80 no pasa.', porque: 'El límite es por día, no por tableta.' },
      { titulo: 'Decide sobre el lote', accion: 'El lote no cumple. Para valsartán el tope es 0,3 partes por millón, y este tiene 0,5.', porque: 'Un lote se juzga con la dosis máxima autorizada, porque no se sabe quién lo va a tomar [2].' },
    ],
    conclusion: 'El lote se rechaza, aunque una parte de los pacientes quedara por debajo del límite.',
  },
  practica: {
    titulo: 'Dos impurezas pequeñas',
    objetivo: 2,
    enunciado: 'Un lote de losartán trae dos resultados: 0,6 partes por millón de NDMA y 0,2 de NDEA. La dosis máxima es de 100 miligramos al día. Quien preparó el informe concluyó: «Cada una está por debajo de su límite. Aprobado».',
    preguntas: ['¿Cuántos nanogramos al día aporta cada una?', '¿Es cierto que cada una, sola, cumple?', '¿Estás de acuerdo con aprobar el lote?'],
    pistas: ['Multiplica las partes por millón por los miligramos del día.', 'Los límites son 96 para NDMA y 26,5 para NDEA.', '¿Qué dice la regla de Estados Unidos cuando hay más de una?'],
    solucion: [
      'NDMA: 0,6 por 100 da 60 nanogramos. NDEA: 0,2 por 100 da 20 nanogramos.',
      'Sí. 60 es menos que 96, y 20 es menos que 26,5.',
      'No se aprueba. Con varias nitrosaminas, la suma no debe pasar de 26,5. Aquí suma 80 [2].',
      'El error fue mirar cada impureza por separado. La regla es de la autoridad de Estados Unidos, de 2021. Antes de aplicarla se confirma la que rige en tu país y hoy.',
    ],
  },
  caso: {
    titulo: 'El lote sí estaba en la lista',
    objetivo: [3,4],
    contexto: 'Es viernes, cinco de la tarde. Sale una alerta que nombra un lote de irbesartán que tu farmacia entregó. Encuentras a once personas en el registro. No tienes otra marca de irbesartán. La primera en llegar es un hombre con insuficiencia renal que toma 300 miligramos y pregunta si lo bota.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le recibes la caja y le pides que vuelva el lunes, cuando llegue otra marca.', correcta: false, retro: 'Lo dejas tres días sin tratamiento. El riesgo de la impureza es de años; el de la presión y su riñón es de ahora.' },
      { texto: 'Llamas a su médico para una alternativa hoy y separas el lote.', correcta: true, retro: 'Correcto. Sale con un reemplazo, y si hoy no se consigue, el médico decide cómo cubrir esos días. Luego llamas a las otras diez, separas las existencias y reportas.' },
      { texto: 'Le cambias por tu cuenta a losartán de 50, porque son de la misma familia.', correcta: false, retro: 'El reemplazo y la dosis los define el médico. Los miligramos de un sartán no equivalen a los de otro.' },
      { texto: 'Le dices que siga tranquilo, porque esas alertas exageran y nunca pasa nada.', correcta: false, retro: 'Un retiro se cumple. Es la diferencia entre una noticia sin lote y una alerta que nombra la caja que tiene en la mano.' },
    ],
  },
  errores: [
    { error: 'Decir que el losartán «da cáncer», o decir que todo fue mentira.', correccion: 'Hubo una impureza en algunos lotes. Se cuenta completo: qué fue, cuándo, qué se hizo y qué duda queda.' },
    { error: 'Recoger la caja sin entregar un reemplazo.', correccion: 'Primero la alternativa, luego el retiro. Nadie se va sin saber qué toma esta noche.' },
    { error: 'Usar un límite sin autoridad ni fecha.', correccion: 'Las cifras cambian. Se escribe de dónde salió el número y de qué año es [4].' },
    { error: 'Mirar cada nitrosamina por separado.', correccion: 'Si hay varias, se suman y se compara con el límite de la más potente [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo llegó la NDMA al valsartán?', respuesta: 'Por un cambio en la fabricación. Se usó otra azida para formar el anillo y nitrito para eliminar la que sobraba. El nitrito reaccionó con restos del solvente.' },
    { objetivo: 1, pregunta: '¿Qué es una impureza azido?', respuesta: 'Un resto que queda cuando la azida que sobra se une a otras piezas de la fabricación, o al propio losartán. Puede reaccionar con el ADN.' },
    { objetivo: 2, pregunta: 'Un lote tiene 0,4 partes por millón de NDMA. ¿Cuánto recibe quien toma 100 miligramos?', respuesta: 'Cuarenta nanogramos al día, porque una parte por millón es un nanogramo por miligramo. Está por debajo de 96, si no hay otra nitrosamina.' },
    { objetivo: 3, pregunta: '¿Cómo explicas el riesgo del peor lote en palabras sencillas?', respuesta: 'Si cien mil personas tomaran la dosis más alta todos los días por seis años, habría unas veintidós con un cáncer de más en toda la vida. Es pequeño, y no es cero.' },
    { objetivo: 4, pregunta: '¿Qué dos cosas pides antes de creerle a una noticia sobre un medicamento?', respuesta: 'El lote y la fecha, en la página de la autoridad sanitaria. Mientras se verifica, la persona sigue con su tratamiento.' },
  ],
  resumen: [
    'La impureza vino de un paso de la fabricación. El sartán no era el problema.',
    'El límite es por día: 96 nanogramos de NDMA y 26,5 de NDEA. Si hay varias, se suman.',
    'El riesgo calculado es pequeño. Los estudios en personas no coinciden del todo.',
    'Se verifica el lote en la fuente oficial y se reemplaza el mismo día.',
    'Dejar la pastilla por miedo es el riesgo más cercano.',
  ],
  referencias: [SEDLO, WICHITNITHAD, CHOURASIYA, RUEPP, PRIETO, BACKER, GEORGE, POTTEGARD, GOMM, AHN, DEVINE],
  keywords: ['nitrosaminas', 'NDMA', 'NDEA', 'impurezas azido', 'valsartán', 'losartán', 'retiro de lotes', 'farmacovigilancia', 'ingesta aceptable', 'partes por millón'],
};
