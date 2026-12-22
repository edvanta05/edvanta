/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central.
 *
 * Texto completo (las partes que se citan): Davies 2027 (consenso ADA/EASD 2026,
 * incluidas sus metas de presión y de LDL) y Sabouret 2026 (metas de LDL de las
 * guías ACC/AHA 2026 y ESC/EAS 2025; es una revisión, no la guía).
 * Solo el resumen: Pop-Busui 2022, Bi 2025 (BPROAD), CTT 2008, Vaduganathan 2022,
 * Kosiborod 2024, Lincoff 2007, Holt 2023, Scirica 2014 y Page 2016.
 *
 * NO se pudieron abrir las guías ESC 2023 de diabetes y corazón, ni las secciones 9 y 10
 * de los Standards of Care de la ADA 2026. No se citan.
 *
 * Cálculos propios: BPROAD, 492 de 6.407 (7,7 %) frente a 393 de 6.414 (6,1 %):
 * 15,5 menos por cada 1.000 en una mediana de 4,2 años.
 * Pioglitazona (Lincoff): 2,3 % frente a 1,8 %, 5 más por cada 1.000.
 */
export default {
  titulo: 'Diabetes, enfermedad cardiovascular e insuficiencia cardiaca: manejo farmacológico integral',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Hoy vamos a hablar del corazón. Mejor dicho, de dos problemas distintos que solemos meter en la misma frase. «Enfermo del corazón» puede querer decir que las arterias están tapadas. También puede querer decir que el corazón ya no bombea con fuerza. El tratamiento de la diabetes cambia según cuál de los dos tengas enfrente.' },
  objetivo: 'El objetivo de esta clase es que distingas esos dos problemas y sepas qué medicamentos protegen, cuáles estorban y qué vigilar en el primer mes.',
  gancho: {
    titulo: 'Dos hermanas y una reclamación',
    texto: 'Consuelo y Amanda son hermanas y llegan juntas. Las dos tienen diabetes tipo 2 y las dos «sufren del corazón». A Consuelo, de 62 años, le pusieron un stent hace un año, y su médico le acaba de formular una inyección semanal. Amanda, de 67, tiene insuficiencia cardíaca, y a ella le formularon una tableta. Amanda no está contenta. «A mi hermana le dan lo bueno y a mí una pastilla que me pone a orinar», reclama. ¿Tiene razón?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Profesional de bata blanca toma la presión a un hombre mayor sentado en un consultorio.',
      pie: 'La presión, el peso y una pregunta sobre cómo duerme dicen mucho del corazón, y no cuestan nada.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/arterias-del-corazon-con-placa.webp', ancho: 750, alto: 382,
      alt: 'Tres imágenes de tomografía de las arterias del corazón, de lado a lado. Unas flechas señalan sitios donde el conducto se estrecha por la placa.',
      pie: 'Tres arterias del corazón vistas en tomografía, como tubos claros. Las flechas señalan dónde la placa las estrecha: la primera y la segunda en un punto, la tercera a lo largo. Son de un hombre de unos 50 años que usaba esteroides anabólicos, no de una persona con diabetes. La placa que se forma en la diabetes se ve igual.',
      credito: { fuente: 'Davies A. Cureus. 2026;18(1):e101364, figura 6', url: 'https://doi.org/10.7759/cureus.101364', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/pulmones-con-liquido-en-radiografia.webp', ancho: 750, alto: 730,
      alt: 'Radiografía del pecho con los dos pulmones manchados de blanco y un aparato metálico implantado bajo la piel, con cables que llegan al corazón.',
      pie: 'Los pulmones de un hombre de 59 años con insuficiencia cardíaca avanzada. Deberían verse negros, llenos de aire. Las manchas blancas son líquido. Llevaba tres semanas sin poder acostarse y tres días tosiendo una espuma rosada. El aparato con cables es un desfibrilador implantado.',
      credito: { fuente: 'Khan Z, Besis G, Tomson J. Cureus. 2022;14(9):e29096, figura 1', url: 'https://doi.org/10.7759/cureus.29096', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de seguir, piensa: si una tubería está tapada y una bomba está cansada, ¿se arreglan igual?',
      respuesta: 'No. En la tubería buscas que la placa no crezca ni se rompa. En la bomba buscas que no se llene de líquido. Algunos medicamentos sirven para las dos cosas, otros solo para una, y unos pocos ayudan a la primera mientras empeoran la segunda.',
    },
  ],
  objetivos: [
    'Diferenciar la enfermedad de las arterias de la insuficiencia cardíaca en una persona con diabetes.',
    'Reconocer las cuatro protecciones que necesita quien tuvo un infarto, un stent o un derrame.',
    'Explicar por qué el iSGLT2 es la primera elección en la insuficiencia cardíaca.',
    'Detectar los medicamentos que pueden empeorar una insuficiencia cardíaca.',
    'Decirle a la persona qué vigilar en el primer mes y cuándo avisar.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Enfermedad cardiovascular aterosclerótica', definicion: 'Arterias estrechas por **placa** de grasa. Incluye el infarto, la angina, el derrame por obstrucción y la mala circulación de las piernas.' },
    { icono: 'Activity', termino: 'Insuficiencia cardíaca', definicion: 'El corazón no logra mover la sangre que el cuerpo necesita, o lo hace a costa de **acumular líquido**. Aparece hasta en 22 de cada 100 personas con diabetes [1].' },
    { icono: 'Scale', termino: 'Fracción de expulsión', definicion: 'Porcentaje de sangre que sale del corazón en cada latido. Puede estar baja o conservada. **Conservada no significa sano**: el corazón bombea bien, pero se llena mal.' },
    { icono: 'Target', termino: 'Eventos cardiovasculares mayores', definicion: 'Suma de infartos, derrames y muertes por causa cardiovascular. Es la medida que usan los estudios para saber si un medicamento protege las arterias.' },
    { icono: 'Droplets', termino: 'Colesterol LDL', definicion: 'El que forma la placa. En quien ya tuvo un evento y tiene diabetes, la meta europea es menos de **55 mg/dL** [2].' },
  ],
  secciones: [
    {
      titulo: 'La tubería y la bomba',
      parrafos: [
        'Empecemos por ponerles nombre a las dos hermanas. Lo de Consuelo es de **tubería**. La placa tapó una arteria del corazón y le pusieron un stent para abrirla. Su peligro es otro infarto o un derrame. Entre un susto y otro puede sentirse perfectamente bien.',
        'Lo de Amanda es de **bomba**. Su corazón no mueve la sangre como antes, y el líquido se devuelve hacia los pulmones y las piernas. Ella sí lo nota: se cansa al subir escaleras, se le hinchan los pies y duerme con tres almohadas. Su peligro es terminar hospitalizada porque no puede respirar.',
        'Una cosa puede llevar a la otra, porque un infarto deja una cicatriz que ya no se contrae. Pero en la diabetes la bomba también puede fallar sola, sin infarto y sin presión alta. A veces es la **primera señal** de que el corazón está enfermo [1]. Por eso el cansancio nuevo de una persona con diabetes merece una pregunta más, y no un multivitamínico.',
      ],
    },
    {
      titulo: 'Cuatro protecciones para Consuelo',
      parrafos: [
        'La primera es la **presión**. La meta general es menos de 130 sobre 80. En quien tiene el corazón o el riñón en alto riesgo se anima a bajar la sistólica de 120, si lo tolera [2]. En un estudio chino con casi 13.000 personas con diabetes, buscar menos de 120 evitó unos 16 eventos por cada 1.000 personas en cuatro años. A cambio hubo más mareos por presión baja y más potasio alto [3].',
        'La segunda es la **estatina**. En las personas con diabetes, cinco años de estatina evitan 42 eventos de los vasos por cada 1.000 que la toman [4]. Consuelo ya tuvo su evento, así que la meta es exigente: un LDL por debajo de 55 mg/dL [2,5]. Si la dosis máxima no alcanza, se agrega ezetimiba. No se le dice que «ya está bien» porque salió en 90.',
        'La tercera es el **antiagregante**, casi siempre aspirina, que evita que se forme un coágulo sobre la placa. Con un stent reciente suele haber dos, y suspenderlos sin permiso del cardiólogo puede costar un infarto. Pregunta siempre si los toma los dos y hasta cuándo.',
        'La cuarta es un **antidiabético que cuide las arterias**. Los agonistas de GLP-1 reducen los eventos mayores en un 14 % en personas como ella, y eso vale para la semaglutida, la liraglutida y la dulaglutida [2]. También los reducen algunos de los iSGLT2. Se escogen por el corazón, no por la glucosa, de modo que una HbA1c en meta no es razón para dejarlos por fuera. Ahí está explicada la inyección de Consuelo.',
      ],
    },
    {
      titulo: 'La pastilla que pone a orinar a Amanda',
      parrafos: [
        'La tableta de Amanda es dapagliflozina. Pertenece a los iSGLT2, que hacen salir glucosa y sodio por la orina, y con ellos agua. A un corazón que se ahoga en líquido eso le alivia el trabajo. Pero el beneficio es mayor de lo que explica una ida extra al baño.',
        'Cinco estudios reunieron a casi 22.000 personas con insuficiencia cardíaca. Con un iSGLT2, las hospitalizaciones por esa causa bajaron un **28 %** y las muertes de origen cardiovascular, un 13 %. Funcionó con el corazón débil y también con el que se llena mal [6]. Por eso el consenso lo pide para toda persona con insuficiencia cardíaca, con cualquier fracción de expulsión [2].',
        'Entonces Amanda no tiene la versión barata del tratamiento de su hermana. Tiene la que a ella le corresponde. Díselo así: «La inyección de Consuelo cuida las arterias. La suya la aleja del hospital».',
        '¿Y podría necesitar la inyección más adelante? Sí. Si además hay obesidad y el corazón bombea bien pero se llena mal, la semaglutida y la tirzepatida **mejoran los síntomas** [2]. En un estudio de un año con personas así, la semaglutida duplicó la mejoría en el puntaje de síntomas frente al placebo [7]. Se suma al iSGLT2; no lo reemplaza.',
        'Queda una pregunta que te van a hacer: ¿y quien tiene las dos cosas, la arteria tapada y el corazón cansado? No hay que escoger. El consenso considera juntar un iSGLT2 y un agonista de GLP-1 en las personas de alto riesgo, sin importar la HbA1c, porque los beneficios pueden sumarse [2]. Lo que suele frenar esa combinación es el costo o la autorización. Por eso ayuda que en la solicitud quede escrito el diagnóstico del corazón, y no solo «diabetes».',
      ],
    },
    {
      titulo: 'Lo que un corazón cansado no perdona',
      parrafos: [
        'La **pioglitazona** muestra bien por qué hay que separar tubería y bomba. En 19 estudios bajó los infartos, los derrames y las muertes. Al mismo tiempo aumentó la insuficiencia cardíaca grave: 23 casos por cada 1.000 personas, frente a 18 sin ella [8]. Retiene sodio y agua. A Amanda le haría daño.',
        'Entre las gliptinas, la **saxagliptina** aumentó las hospitalizaciones por insuficiencia cardíaca, y conviene evitarla en alguien como ella [9]. El detalle está en la clase de los inhibidores de la DPP-4. La sitagliptina y la linagliptina no mostraron ese problema, pero tampoco protegen.',
        'El tercero no necesita fórmula y por eso es el más traicionero. En Dinamarca siguieron a 330.000 personas con diabetes tipo 2 que no tenían insuficiencia cardíaca. Después de tomar un **antiinflamatorio** por poco tiempo, el riesgo de una primera hospitalización por esa causa subió un 43 %. En los mayores de 80 años subió un 78 % [10]. Unos días de ibuprofeno para la rodilla no son un detalle. Cuando lo cuentas, Amanda baja la voz y saca del bolso una tira empezada que le regaló una vecina. Le agradeces la confianza, le explicas por qué no le conviene y le ofreces hablar con el médico sobre otra forma de tratar el dolor. Esa tira no iba a aparecer en ninguna historia clínica.',
        'La lista completa es más larga. La Asociación Americana del Corazón publicó un documento entero sobre medicamentos que causan o empeoran la insuficiencia cardíaca [11]. Quédate con el hábito: ante una descompensación, pregunta qué empezó a tomar en el último mes, con fórmula o sin ella.',
      ],
    },
    {
      titulo: 'El primer mes de Amanda',
      parrafos: [
        'Un iSGLT2 bien elegido puede fracasar por falta de una explicación. Amanda ya toma furosemida, y los dos sacan agua. Si se marea al levantarse, no debe dejar la dapagliflozina por su cuenta. Tiene que avisar, porque a menudo lo que sobra es **parte del diurético**, y eso lo ajusta el médico.',
        'Cuéntale tres cosas más. Que se lave y se seque bien los genitales, porque pueden aparecer hongos, que casi siempre son leves y tienen tratamiento. Que si va a pasar por una cirugía o deja de comer por una enfermedad, la tableta se suspende unos días con indicación médica. Y que náusea, vómito y dolor de barriga con esa tableta obligan a ir a urgencias, **aunque la glucosa salga normal**: puede ser una cetoacidosis, rara en la diabetes tipo 2 pero seria [2].',
        'Falta el instrumento más barato de todos: la **báscula**. Pesarse cada mañana, después de orinar y antes de desayunar, descubre el líquido antes de que falte el aire. Que anote el número y acuerde con su médico cuánto aumento lo obliga a llamar.',
        'Las hermanas se van. Consuelo pregunta si ella también debería pesarse. Le dices que a ella le toca anotar otra cosa: la presión. Cada una sale con su propia tarea, que es la mejor manera de que ninguna se compare con la otra.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Tubería y bomba: cómo distinguirlas',
      alt: 'Comparación entre la enfermedad de las arterias y la insuficiencia cardíaca: qué falla, qué siente la persona, qué se teme y qué antidiabético va primero.',
      columnas: ['Pregunta', 'Arterias con placa', 'Insuficiencia cardíaca'],
      filas: [
        ['Qué falla', 'La sangre no pasa bien', 'La sangre no se mueve bien'],
        ['Qué siente', 'A menudo nada; dolor en el pecho con el esfuerzo', 'Cansancio, ahogo al acostarse, pies hinchados'],
        ['Qué se teme', 'Infarto o derrame', 'Hospitalización por falta de aire'],
        ['Antidiabético primero', 'Agonista de GLP-1 o iSGLT2 con beneficio demostrado [2]', 'iSGLT2 [2]'],
        ['Qué se mide en casa', 'Presión', 'Peso y presión'],
      ],
      nota: 'Una misma persona puede tener las dos cosas. En ese caso se suman los tratamientos.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las metas de Consuelo, en una tarjeta',
      alt: 'Para la presión, el colesterol LDL, el antiagregante y el antidiabético: la meta o la acción, y lo que se revisa en la farmacia.',
      columnas: ['Protección', 'Meta o acción', 'Lo que revisas tú'],
      filas: [
        ['Presión', 'Menos de 130/80 mmHg; sistólica menos de 120 si el riesgo es alto y la tolera [2]', 'Mareo al levantarse, registro de la casa'],
        ['LDL', 'Menos de 55 mg/dL después de un evento [2]', 'Que la estatina no se haya dejado; dolor muscular'],
        ['Antiagregante', 'No se suspende sin el cardiólogo', 'Sangrado, uso de antiinflamatorios, fecha de fin del segundo'],
        ['Antidiabético', 'Uno con beneficio cardiovascular, sea cual sea la HbA1c [2]', 'Que no lo cambien por otro sin ese beneficio'],
      ],
      nota: 'La meta de LDL menor de 55 es la europea. La guía estadounidense de 2026 la usa para las personas de muy alto riesgo y deja 70 para las demás con enfermedad de las arterias [5].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Qué logran los iSGLT2 en la insuficiencia cardíaca',
      alt: 'Comparado con placebo, el riesgo con un iSGLT2 fue de 0,72 para la primera hospitalización por insuficiencia cardíaca, 0,87 para la muerte cardiovascular y 0,92 para la muerte por cualquier causa.',
      eje: 'Riesgo comparado con placebo. Menos de 1 favorece al iSGLT2',
      barras: [
        { etiqueta: 'Primera hospitalización por insuficiencia cardíaca', valor: 0.72, min: 0.67, max: 0.78, rotulo: '28 % menos', tono: 'bien' },
        { etiqueta: 'Muerte cardiovascular', valor: 0.87, min: 0.79, max: 0.95, rotulo: '13 % menos', tono: 'bien' },
        { etiqueta: 'Muerte por cualquier causa', valor: 0.92, min: 0.86, max: 0.99, rotulo: '8 % menos', tono: 'normal' },
      ],
      referencia: { valor: 1, texto: 'Igual que el placebo' },
      nota: 'La línea de cada barra muestra el margen de error. Ninguna llega a 1. Los estudios incluyeron personas con y sin diabetes.',
      fuente: 'elaborado con el análisis de cinco ensayos y 21.947 personas [6].',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Cómo un medicamento descompensa un corazón cansado',
      alt: 'Un antiinflamatorio o la pioglitazona hacen que el riñón retenga sodio y agua, aumenta el volumen de sangre, el corazón no lo puede mover y el líquido llega al pulmón.',
      origen: 'Empieza un medicamento nuevo',
      nodos: [
        { dibujo: 'comprimido', titulo: 'Pioglitazona o antiinflamatorio', efecto: 'Cambia el trabajo del riñón', texto: 'Uno con fórmula, el otro comprado aparte.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'El riñón guarda sodio y agua', efecto: 'Sube el peso', texto: 'La báscula lo muestra antes que los pies.', tono: 'alerta' },
        { dibujo: 'corazon', titulo: 'Más sangre por mover', efecto: 'La bomba no da abasto', texto: 'Un corazón sano lo compensa. El de Amanda, no.', tono: 'alto' },
        { dibujo: 'pulmon', titulo: 'Líquido en el pulmón', efecto: 'Falta el aire al acostarse', texto: 'Aquí ya es una urgencia.', tono: 'alto' },
      ],
      resultado: 'Ante una descompensación, pregunta qué empezó a tomar en el último mes.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Insuficiencia cardíaca y dolor de rodilla',
      texto: 'No entregues ibuprofeno, naproxeno ni diclofenaco en tabletas a una persona con insuficiencia cardíaca sin hablar con su médico. El acetaminofén a la dosis indicada suele ser el primer paso. Los efervescentes traen sodio: ofrécele la tableta corriente.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Los primeros treinta días con iSGLT2',
      alt: 'Al inicio se explica y se anota el peso, en la primera semana se pregunta por mareo, a las dos semanas se revisan peso y síntomas genitales, y al mes se confirma que sigue el tratamiento y se repiten exámenes.',
      hitos: [
        { cuando: 'Día 1', titulo: 'La explicación', texto: 'Para qué sirve, por qué orina más y qué anotar. Peso y presión de partida.', tono: 'normal' },
        { cuando: 'Semana 1', titulo: 'Una llamada', texto: '¿Mareo al levantarse? ¿Sigue con la misma furosemida? Si la presión está baja, se avisa al médico.', tono: 'alerta' },
        { cuando: 'Semana 2', titulo: 'El cuaderno', texto: 'Peso de cada mañana, hinchazón, almohadas, picazón genital.', tono: 'normal' },
        { cuando: 'Día 30', titulo: 'La segunda entrega', texto: '¿Vino por ella? Creatinina y potasio si el médico los pidió. Se repite el plan para los días de enfermedad.', tono: 'bien' },
      ],
      nota: 'Las fechas son una propuesta de esta clase para no perder a la persona en el camino. El médico define los exámenes.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hombre de 59 años con diabetes te cuenta que desde hace un mes duerme sentado porque acostado se ahoga. Nunca ha tenido un infarto. ¿Qué piensas?',
      opciones: [
        { texto: 'Sin un infarto previo, el corazón no puede ser la causa.', correcta: false, retro: 'Sí puede. En la diabetes la insuficiencia cardíaca aparece también sin infarto, y a veces es la primera señal [1].' },
        { texto: 'Puede ser insuficiencia cardíaca y necesita valoración pronta.', correcta: true, retro: 'Ahogarse al acostarse es una señal típica de líquido en los pulmones. Que lo vean cuanto antes, y a urgencias si le falta el aire en reposo.' },
        { texto: 'Debe de ser la edad, y con una mejor almohada se resuelve.', correcta: false, retro: 'Las almohadas tapan la señal. Cuántas necesita para dormir es justo la pregunta que descubre el problema.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Consuelo trae sus exámenes: LDL de 88 mg/dL con atorvastatina en dosis alta, y te dice que el laboratorio lo marca como «normal». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que después de un stent la meta es más baja y conviene mostrárselo al médico.', correcta: true, retro: 'El «normal» del laboratorio es para la población general. Su meta es menos de 55, y agregar ezetimiba es una opción que el médico puede valorar [2].' },
        { texto: 'Que está bien y puede bajar la dosis de atorvastatina para evitar molestias.', correcta: false, retro: 'Está por encima de su meta. Bajar la dosis la alejaría más.' },
        { texto: 'Que el colesterol importa menos ahora que recibe la inyección semanal.', correcta: false, retro: 'Son protecciones distintas y se suman. Ninguna reemplaza a la otra.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Cuál de estas cajas te preocupa más en la bolsa de una persona con insuficiencia cardíaca?',
      opciones: [
        { texto: 'Metformina, porque puede acumularse cuando el corazón falla.', correcta: false, retro: 'Se vigila si el riñón cae o si hay una descompensación grave, pero estable y con buena función renal se puede usar.' },
        { texto: 'Linagliptina, porque todas las gliptinas dañan el corazón.', correcta: false, retro: 'La señal es de la saxagliptina. La linagliptina no mostró ese aumento, aunque tampoco protege.' },
        { texto: 'Pioglitazona, porque hace que el cuerpo retenga sodio y agua.', correcta: true, retro: 'Es la que más claramente aumenta la insuficiencia cardíaca [8]. Se consulta al médico antes de entregarla.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la tableta de Amanda', texto: 'Mira en la ficha de la dapagliflozina para qué está indicada además de la diabetes y qué advertencias trae.', boton: 'Ver dapagliflozina', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'Atiende a una persona con insuficiencia cardíaca', texto: 'Un caso completo para practicar qué se inicia, qué se retira y qué se vigila.', boton: 'Resolver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
    { titulo: 'Ponte a prueba', texto: 'Preguntas de farmacología cardiovascular para medir lo que quedó.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula de Consuelo, protección por protección',
    enunciado: 'Consuelo tiene 62 años y un stent desde hace un año. Toma metformina, enalapril, atorvastatina de 40 mg y aspirina. Hoy inicia semaglutida semanal. Presión de 138 sobre 84, LDL de 88 mg/dL, HbA1c de 6,9 % y TFG de 79. Revisemos si su plan está completo.',
    pasos: [
      { titulo: 'Presión', accion: 'Está **por encima** de la meta. Pídele un registro de una semana en casa antes de escribirle al médico.', porque: 'La meta general es menos de 130/80 [2]. Una sola toma en la farmacia, después de caminar, puede engañar.' },
      { titulo: 'Colesterol', accion: 'LDL de 88: **faltan 33 puntos** para la meta de 55.', porque: 'Pregunta primero si toma la estatina todos los días. Si la toma, el médico puede subir la dosis o agregar ezetimiba [2].' },
      { titulo: 'Antiagregante', accion: 'Toma aspirina. Pregunta si le formularon **un segundo** y hasta cuándo.', porque: 'Tras un stent suele indicarse por un tiempo. Averigua si terminó por orden médica o porque se acabó la caja.' },
      { titulo: 'Antidiabético', accion: 'La semaglutida es la **pieza que faltaba**, aunque su HbA1c esté en 6,9 %.', porque: 'Se eligió por las arterias. No hay sulfonilurea ni insulina, así que el riesgo de hipoglucemia es bajo.' },
    ],
    conclusion: 'Consuelo tiene completas dos de cuatro protecciones. Le entregas la semaglutida y le das una tarea: anotar la presión. Al médico le escribes dos datos, LDL de 88 con atorvastatina de 40 mg y el promedio de presión de la semana.',
  },
  practica: {
    titulo: 'Le cambiaron la caja a Wilson', objetivo: [3, 4],
    enunciado: 'Wilson tiene 58 años, diabetes tipo 2 e insuficiencia cardíaca con fracción de expulsión de 35 %. Tomaba metformina y empagliflozina. En la última entrega no había empagliflozina y le dieron saxagliptina «porque también es para el azúcar». Lleva cinco semanas con ella. Subió tres kilos y ahora se cansa al bañarse. Su glucosa está bien.',
    preguntas: [
      '¿Qué perdió Wilson con el cambio, además de un antidiabético?',
      '¿Qué agregó el cambio que no debía estar ahí?',
      '¿Qué haces hoy y qué dejas arreglado para que no se repita?',
    ],
    pistas: [
      'La glucosa sigue bien. Lo que cambió está en el peso y en el cansancio.',
      'De las gliptinas, hay una que aparece en esta clase por una mala razón.',
      'Hay algo que hacer por Wilson y algo que hacer en la bodega.',
    ],
    solucion: [
      '**Perdió la protección del corazón.** El iSGLT2 reduce las hospitalizaciones por insuficiencia cardíaca, y eso no lo reemplaza otro medicamento que baje la glucosa [6].',
      '**Ganó un riesgo.** La saxagliptina aumentó las hospitalizaciones por insuficiencia cardíaca en su estudio principal [9].',
      '**Hoy.** Tres kilos y cansancio al bañarse son una descompensación. Habla con el médico ya, y envíalo a urgencias si le falta el aire en reposo o acostado. Pide que se suspenda la saxagliptina y se retome un iSGLT2.',
      '**Para que no se repita.** Un medicamento agotado se cambia por otro que haga el mismo trabajo, con autorización de quien formula. Si no hay empagliflozina, la primera pregunta es si hay dapagliflozina.',
      'Si te tranquilizó que la glucosa estuviera bien, ahí estaba la trampa: Wilson tomaba esa tableta por el corazón.',
    ],
  },
  caso: {
    titulo: 'El mareo de Ofelia', objetivo: [3, 5],
    contexto: 'Ofelia tiene 74 años, diabetes tipo 2 e insuficiencia cardíaca. Toma sacubitrilo con valsartán, furosemida dos veces al día y, desde hace diez días, dapagliflozina. Ha bajado tres kilos, ya no tiene los pies hinchados y duerme acostada. Pero se marea al levantarse y su presión está en 92 sobre 56. Quiere dejar «la pastilla nueva».',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Que deje la dapagliflozina, porque el mareo empezó con ella.', correcta: false, retro: 'Es lo que Ofelia quiere oír, y perdería el medicamento que la sacó del ahogo. Antes de quitarlo hay que mirar qué más saca líquido.' },
      { texto: 'Que siga igual, porque el mareo es normal y se pasa solo.', correcta: false, retro: 'Con 92 sobre 56 y mareo puede caerse. Hay que actuar hoy.' },
      { texto: 'Que tome más sal y más agua hasta que la presión le suba.', correcta: false, retro: 'En insuficiencia cardíaca eso puede devolverla al ahogo. El líquido se ajusta con el diurético, no con el salero.' },
      { texto: 'Que hable hoy con su médico para revisar la dosis de furosemida.', correcta: true, retro: 'Ya perdió el líquido que sobraba y sigue con el diurético completo. Reducirlo permite conservar el iSGLT2. Tú llamas al médico con el peso, la presión y la fecha de inicio.' },
    ],
  },
  errores: [
    { error: 'Creer que «enfermo del corazón» es un solo diagnóstico.', correccion: 'Pregunta si tuvo infarto, stent o derrame, y aparte si se ahoga o se hincha. De ahí sale qué antidiabético va primero.' },
    { error: 'Cambiar un iSGLT2 agotado por cualquier otro antidiabético.', correccion: 'En la insuficiencia cardíaca no se usa por la glucosa. El reemplazo debe ser otro iSGLT2 con ese beneficio [2].' },
    { error: 'Tranquilizar a una persona con stent porque el LDL salió «normal».', correccion: 'El rango del laboratorio no es su meta. Después de un evento se busca menos de 55 mg/dL [2].' },
    { error: 'Suspender el iSGLT2 al primer mareo.', correccion: 'Mide la presión, revisa el diurético y los demás medicamentos que la bajan, y avisa al médico el mismo día.' },
    { error: 'Vender un antiinflamatorio sin preguntar por el corazón.', correccion: 'Pocos días bastan para aumentar el riesgo de una hospitalización por insuficiencia cardíaca [10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pregunta sencilla ayuda a sospechar una insuficiencia cardíaca?', respuesta: 'Cuántas almohadas necesita para dormir sin ahogarse. También ayuda preguntar por el peso y los pies hinchados.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro protecciones después de un infarto?', respuesta: 'Presión en meta, estatina con LDL por debajo de 55 mg/dL, antiagregante y un antidiabético con beneficio cardiovascular.' },
    { objetivo: 3, pregunta: '¿El iSGLT2 sirve solo cuando la fracción de expulsión está baja?', respuesta: 'No. Reduce las hospitalizaciones con cualquier fracción de expulsión.' },
    { objetivo: 4, pregunta: '¿Qué antidiabéticos conviene evitar en la insuficiencia cardíaca?', respuesta: 'La pioglitazona, que retiene líquidos, y la saxagliptina, que aumentó las hospitalizaciones.' },
    { objetivo: 5, pregunta: 'Una persona con iSGLT2 tiene náusea, vómito y dolor abdominal con glucosa de 160 mg/dL. ¿Qué haces?', respuesta: 'La envías a urgencias. Puede ser una cetoacidosis aunque la glucosa no esté muy alta.' },
  ],
  mapa: {
    centro: 'Diabetes y corazón',
    ramas: [
      { titulo: 'La tubería', icono: 'Route', nodos: ['Placa, infarto, stent, derrame', 'A menudo sin síntomas', 'Agonista de GLP-1 o iSGLT2'] },
      { titulo: 'La bomba', icono: 'Activity', nodos: ['Ahogo, cansancio, pies hinchados', 'Puede aparecer sin infarto', 'iSGLT2 con cualquier fracción de expulsión'] },
      { titulo: 'Metas', icono: 'Target', nodos: ['Presión menor de 130/80', 'LDL menor de 55 tras un evento', 'Antiagregante sin interrupciones'] },
      { titulo: 'Lo que estorba', icono: 'XCircle', nodos: ['Pioglitazona', 'Saxagliptina', 'Antiinflamatorios, también por pocos días'] },
      { titulo: 'El primer mes', icono: 'CalendarClock', nodos: ['Peso cada mañana', 'Mareo: revisar el diurético', 'Plan para cirugía o enfermedad'] },
    ],
  },
  resumen: [
    'Arterias con placa e insuficiencia cardíaca son dos problemas distintos. Pregunta por los dos.',
    'Después de un infarto o un stent hay cuatro protecciones: presión, estatina, antiagregante y un antidiabético con beneficio cardiovascular.',
    'En la insuficiencia cardíaca, el iSGLT2 va primero, con cualquier fracción de expulsión y sin mirar la HbA1c.',
    'Pioglitazona, saxagliptina y antiinflamatorios pueden descompensar un corazón cansado.',
    'Una báscula, un tensiómetro y una llamada en la primera semana evitan que se abandone un buen tratamiento.',
  ],
  referencias: [
    { cita: 'Pop-Busui R, Januzzi JL, Bruemmer D, Butalia S, Green JB, Horton WB, et al. Heart failure: an underappreciated complication of diabetes. A consensus report of the American Diabetes Association. Diabetes Care. 2022;45(7):1670-90.', url: 'https://doi.org/10.2337/dci22-0014' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Bi Y, Li M, Liu Y, Li T, Lu J, Duan P, et al. Intensive blood-pressure control in patients with type 2 diabetes. N Engl J Med. 2025;392(12):1155-67.', url: 'https://doi.org/10.1056/NEJMoa2412006' },
    { cita: 'Cholesterol Treatment Trialists\' (CTT) Collaborators, Kearney PM, Blackwell L, Collins R, Keech A, Simes J, et al. Efficacy of cholesterol-lowering therapy in 18,686 people with diabetes in 14 randomised trials of statins: a meta-analysis. Lancet. 2008;371(9607):117-25.', url: 'https://doi.org/10.1016/S0140-6736(08)60104-X' },
    { cita: 'Sabouret P, Mafrica D, Giamundo DM, Kalisz JP, Asher E, Atar D, et al. The 2026 ACC/AHA dyslipidemia guideline: a critical and transatlantic perspective on personalized lipid management. Life (Basel). 2026;16(9):1470.', url: 'https://doi.org/10.3390/life16091470' },
    { cita: 'Vaduganathan M, Docherty KF, Claggett BL, Jhund PS, de Boer RA, Hernandez AF, et al. SGLT-2 inhibitors in patients with heart failure: a comprehensive meta-analysis of five randomised controlled trials. Lancet. 2022;400(10354):757-67.', url: 'https://doi.org/10.1016/S0140-6736(22)01429-5' },
    { cita: 'Kosiborod MN, Petrie MC, Borlaug BA, Butler J, Davies MJ, Hovingh GK, et al. Semaglutide in patients with obesity-related heart failure and type 2 diabetes. N Engl J Med. 2024;390(15):1394-407.', url: 'https://doi.org/10.1056/NEJMoa2313917' },
    { cita: 'Lincoff AM, Wolski K, Nicholls SJ, Nissen SE. Pioglitazone and risk of cardiovascular events in patients with type 2 diabetes mellitus: a meta-analysis of randomized trials. JAMA. 2007;298(10):1180-8.', url: 'https://doi.org/10.1001/jama.298.10.1180' },
    { cita: 'Scirica BM, Braunwald E, Raz I, Cavender MA, Morrow DA, Jarolim P, et al. Heart failure, saxagliptin, and diabetes mellitus: observations from the SAVOR-TIMI 53 randomized trial. Circulation. 2014;130(18):1579-88.', url: 'https://doi.org/10.1161/CIRCULATIONAHA.114.010389' },
    { cita: 'Holt A, Strange JE, Nouhravesh N, Nielsen SK, Malik ME, Schjerning AM, et al. Heart failure following anti-inflammatory medications in patients with type 2 diabetes mellitus. J Am Coll Cardiol. 2023;81(15):1459-70.', url: 'https://doi.org/10.1016/j.jacc.2023.02.027' },
    { cita: 'Page RL, O\'Bryant CL, Cheng D, Dow TJ, Ky B, Stein CM, et al. Drugs that may cause or exacerbate heart failure: a scientific statement from the American Heart Association. Circulation. 2016;134(6):e32-69.', url: 'https://doi.org/10.1161/CIR.0000000000000426' },
  ],
  keywords: ['insuficiencia cardíaca', 'enfermedad cardiovascular', 'infarto', 'stent', 'iSGLT2', 'dapagliflozina', 'empagliflozina', 'agonista de GLP-1', 'semaglutida', 'pioglitazona', 'saxagliptina', 'antiinflamatorios', 'LDL', 'estatina', 'presión arterial', 'fracción de expulsión', 'peso diario'],
};
