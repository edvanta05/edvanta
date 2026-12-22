/**
 * Fuentes abiertas el 22-dic-2026 en PubMed o PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Jacobsen 2016 (autores del
 * fabricante), Makuc 2026, Alqifari 2024, Whitley 2023, Aleidi 2025, Kårhus 2021
 * (protocolo de un ensayo; de ahí sale el contenido de la pluma), Min 2025,
 * Becker 2026, Saad Alfaiz 2025, Richardson 2026, Rai 2018 y AlSaadoun 2022 (un
 * caso cada uno).
 * NO se pudieron abrir: las fichas técnicas (EMA, AEMPS-CIMA, FDA, DailyMed).
 *
 * No aparece en ninguna fuente leída una tabla para reiniciar la liraglutida tras
 * varios días sin ella: la clase lo dice.
 *
 * Cálculos: 18 ÷ 0,6 = 30 días; 18 ÷ 1,2 = 15; 18 ÷ 1,8 = 10. Primer mes:
 * 0,6 × 7 + 1,2 × 7 + 1,8 × 16 = 4,2 + 8,4 + 28,8 = 41,4 mg; ÷ 18 = 2,3 plumas.
 * No incluyen lo que se pierde al purgar.
 */
export default {
  titulo: 'Ficha: Liraglutida',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Cerramos el anexo con la liraglutida, que se aplica todos los días. En esta ficha vas a usar algo que pocas veces se pone sobre el mostrador: una calculadora. Con dos divisiones sabrás si alguien se está aplicando de más, de menos, o si la pluma la usan dos personas.',
  },
  objetivo: 'El objetivo de esta clase es que calcules cuánto dura una pluma de liraglutida, que entregues la dosis correcta y que notes cuándo ese medicamento está llegando a la persona equivocada.',
  gancho: {
    titulo: 'Lo que le sobra a mi mamá',
    texto: 'Sandra conduce una ruta escolar en Pasto. Tiene 51 años, diabetes tipo 2 y una fórmula nueva de liraglutida. Viene con Fernanda, su hija de 22, que está sana y se casa en dos meses. Mientras buscas las cajas, Fernanda mira la pluma y pregunta bajito: «¿Cuánto le dura eso a mi mamá? Es que si le sobra, yo me aplico un poquito para el vestido». Sandra se ríe. Tú no. La pregunta de Fernanda son en realidad dos. Una es de aritmética, y la otra es de seguridad. ¿Le sobra algo a Sandra? ¿Y qué pasaría si le sobrara?',
  },
  ilustraciones: [
    { tipo: 'foto', despuesDe: 0, src: '/img/recursos/vademecum.webp', ancho: 1920, alto: 815, alt: 'Una mujer de bata blanca consulta un libro abierto junto a una biblioteca llena de volúmenes.', pie: 'Consultar no es no saber. Con una pluma de dosis variable, confirmar el dato antes de hablar ahorra errores.' },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/estomago-dilatado-en-tomografia.webp', ancho: 800, alto: 406, alt: 'Tomografía del abdomen con flechas azules que señalan un estómago muy grande y lleno de comida.', pie: 'Las flechas señalan un estómago lleno de comida que no avanza. Es de un hombre de 52 años que acababa de empezar liraglutida. Le sacaron más de un litro por una sonda. No había nada que tapara la salida, y mejoró al suspenderla.', credito: { fuente: 'Rai P, Madi MY, Dickstein A. Cureus. 2018;10(12):e3791, figura 1', url: 'https://doi.org/10.7759/cureus.3791', licencia: 'CC BY 3.0', cambios: '' } },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/vesicula-normal-en-ecografia.webp', ancho: 630, alto: 390, alt: 'Ecografía de una vesícula biliar de paredes delgadas y sin cálculos en su interior.', pie: 'Ecografía de la mujer de 25 años de esta historia. La vesícula está normal, sin cálculos. Los médicos la buscaron porque los cálculos son una causa común de pancreatitis.', credito: { fuente: 'AlSaadoun AR, AlSaadoun TR, Al Ghumlas AK. Cureus. 2022;14(1):e21616, figura 1', url: 'https://doi.org/10.7759/cureus.21616', licencia: 'CC BY 3.0', cambios: 'Recorte de los bordes.' } },
  ],
  activacion: [
    { pregunta: 'Una pluma trae 18 mg y la persona usa 1,2 mg al día. ¿Cuántos días le dura?', respuesta: 'Quince. Se dividen los miligramos de la pluma entre los de cada día.' },
    { pregunta: 'Si alguien se aplica esa dosis y vuelve por otra pluma a los diez días, ¿qué sospechas?', respuesta: 'Que se aplica más de lo formulado, que la pluma se perdió o se dañó, o que alguien más la usa.' },
  ],
  objetivos: [
    'Calcular cuánto dura una pluma y cuántas se necesitan al mes.',
    'Explicar la dosis inicial, los aumentos y la diferencia entre el uso en diabetes y en obesidad.',
    'Detectar contraindicaciones, interacciones y usos sin fórmula antes de entregar.',
    'Enseñar conservación, dosis olvidada y signos de alarma.',
  ],
  conceptos: [
    { icono: 'Syringe', termino: 'Pluma multidosis', definicion: 'Un solo dispositivo para muchos días. La dosis se escoge girando el selector.' },
    { icono: 'Clock', termino: 'Semivida de 13 horas', definicion: 'En ese tiempo baja a la mitad la cantidad en la sangre [1]. Por eso se aplica a diario.' },
    { icono: 'Target', termino: 'Dosis para diabetes y para peso', definicion: 'La misma molécula llega hasta 1,8 mg en diabetes y hasta 3 mg en obesidad [2]. Son productos distintos.' },
    { icono: 'AlertTriangle', termino: 'Estómago detenido', definicion: 'La comida no avanza aunque no haya nada que la tape. Los médicos lo llaman gastroparesia.' },
  ],
  mapa: {
    centro: 'Liraglutida: saca la cuenta y pregunta para quién es',
    ramas: [
      { titulo: 'La cuenta', icono: 'Scale', nodos: ['18 mg por pluma', '0,6 mg: 30 días', '1,2 mg: 15 días', '1,8 mg: 10 días'] },
      { titulo: 'La persona', icono: 'Users', nodos: ['Con fórmula propia', 'Riñón e hígado', 'Tiroides y páncreas', 'Embarazo'] },
      { titulo: 'La casa', icono: 'Snowflake', nodos: ['Nevera antes de abrir', '30 días después', 'Tapa puesta', 'Olvido: saltar'] },
      { titulo: 'La alarma', icono: 'AlertTriangle', nodos: ['Vómito que no para', 'Dolor hacia la espalda', 'Hipoglucemia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, la dosis',
      parrafos: [
        'No se puede sacar la cuenta sin saber cuánto se aplica Sandra. En diabetes tipo 2 se empieza con **0,6 mg al día, durante una semana**. Esa semana no busca bajar el azúcar, sino que el estómago se acostumbre. Después se pasa a 1,2 mg. Si hace falta, y no antes de otra semana, a 1,8 [1,2].',
        'Existe otra presentación, para obesidad, que sube cada semana hasta 3 mg [2]. Es la misma molécula, con otro nombre en la caja y otra meta. Si la fórmula dice 3 mg y la persona lleva la caja de diabetes, o al revés, **se detiene la entrega y se pregunta**.',
        'La hora la escoge ella, con comida o sin comida. Lo que ayuda es que sea siempre parecida. Sandra elige las cinco de la mañana, antes de encender la buseta. Sirven el abdomen, el muslo o el brazo, porque la absorción cambia muy poco de un sitio a otro [1].',
      ],
    },
    {
      titulo: 'Ahora sí, la calculadora',
      parrafos: [
        'La pluma para diabetes que se usó en un ensayo europeo traía **18 mg** en total [3]. Con ese dato, todo lo demás es una división. Verifica el número en la caja que tengas, porque puede haber otras presentaciones.',
        'Con 0,6 mg diarios dura treinta días. Con 1,2, quince. Con 1,8, **apenas diez**. Mucha gente cree que una pluma es un mes, como en otros tratamientos, y se queda sin medicamento a mitad de camino.',
        'Haz la cuenta de Sandra. La primera semana gasta 4,2 mg. La segunda, 8,4. Si después sube a 1,8, los otros dieciséis días gasta casi 29. Suma un poco más de 41 mg en el mes: **dos plumas y un pedazo de la tercera**. Al mes siguiente, ya estable, necesita tres completas.',
        'Entonces, Fernanda, la respuesta es no. **No sobra nada.** Y hay que contar un poco menos de días, porque al preparar la pluma se pierde algo en cada purga.',
        'Esta cuenta también sirve de detective. Si alguien con 1,2 mg vuelve a los diez días, no lo regañes. Pregúntale qué número ve en la ventana cuando se aplica.',
      ],
    },
    {
      titulo: 'Preguntas antes de abrir la nevera',
      parrafos: [
        '**El riñón.** Con daño leve o moderado se usa la dosis de siempre. Con daño grave o en diálisis, la experiencia es poca, y se evita o se usa con cautela. La cantidad en la sangre no parece subir mucho, pero un vómito fuerte puede empeorar un riñón que ya está mal [1,4].',
        '**El hígado.** Tampoco hay suficiente experiencia para darla con tranquilidad si está enfermo [1]. Se consulta.',
        '**Los otros medicamentos.** La liraglutida frena el estómago, aunque poco. Paracetamol, atorvastatina, digoxina, lisinopril y un anticonceptivo oral se estudiaron con ella, y **ninguno necesitó ajuste** [1]. Con la insulina y las sulfonilureas el cuidado es otro: pueden bajar el azúcar de más, y suele convenir reducirlas [2]. Y si ya usa una inyección semanal de esta familia, no se suman.',
        '**La historia de la familia.** En Estados Unidos no se usa si hubo cáncer medular de tiroides. Con antecedente de pancreatitis, se busca otra opción [4].',
        '**El embarazo.** Se suspende antes de buscarlo. Cuánto antes, depende de a quién le preguntes: una revisión habla de tres días o más [5], y otra, de diez a catorce [6]. Las dos coinciden en que se planea. En la lactancia, no hay medidas publicadas de cuánto llega a la leche [7].',
      ],
    },
    {
      titulo: 'La otra Fernanda',
      parrafos: [
        'La hija de Sandra sigue ahí, escuchando. Este es el momento de contarle una historia real, sin asustarla.',
        'Una mujer de 25 años, sana, consiguió liraglutida **sin fórmula** para bajar de peso. Fue subiendo sola hasta 3 mg. No aguantó las náuseas y paró un mes. Cuando se sintió mejor, volvió, pero no desde el principio. Se aplicó 2,4 mg de una sola vez [8].',
        'Ese mismo día llegó a urgencias. Tenía un dolor en la boca del estómago que le atravesaba la espalda, y vómito. Era una **pancreatitis**. Le buscaron cálculos en la vesícula y no los había. Mejoró en dos días, con suero y sin comer.',
        '¿La causó la liraglutida? Los médicos creen que sí, por la dosis y el momento. Es un solo caso. El vínculo entre estos medicamentos y la pancreatitis sigue sin aclararse [4].',
        'Pero la lección no depende de eso. **Un mes sin aplicarla borra lo que el estómago había aprendido.** No encontramos una tabla que diga desde qué dosis se reinicia la liraglutida. Lo prudente es no retomar sin consultar y proponerle al médico empezar otra vez por 0,6.',
        'Fernanda guarda silencio un momento. Luego pregunta qué podría hacer ella. Esa es una buena conversación, y empieza con una cita, no con la pluma de su mamá.',
      ],
    },
    {
      titulo: 'Cuando el estómago se queda quieto',
      parrafos: [
        'Las náuseas son lo más común, sobre todo al subir la dosis. Con la dosis de 3 mg las tuvieron unas 40 de cada 100 personas, y cerca de 20 tuvieron diarrea [9]. Con menos dosis suelen ser menos. Porciones pequeñas, comer despacio y parar al sentirse lleno suelen ayudar.',
        'Hay un límite, y conviene nombrarlo. Un hombre de 52 años empezó con llenura y terminó con el estómago tan estirado que parecía una obstrucción. Le sacaron más de un litro. No había nada tapado: el estómago **había dejado de moverse** [10]. Se recuperó al suspenderla.',
        'Dile a Sandra que llame si vomita todo lo que come, si la barriga se le hincha y no baja, o si no logra tomar líquidos. Que vaya a urgencias si aparece un dolor fuerte que se va a la espalda.',
        '¿Y si le hacen un examen con sedación? Al ser diaria, la sociedad de anestesiólogos de Estados Unidos propuso dejarla solo **el día anterior** [4]. Lo confirma el sitio donde la van a atender.',
      ],
    },
    {
      titulo: 'Treinta días y una tapa',
      parrafos: [
        'Las plumas cerradas van en la nevera, entre 2 y 8 grados. La que está en uso aguanta **30 días** en la nevera o a temperatura ambiente, sin pasar de 30 grados [11]. La guantera de la buseta, a mediodía, no cuenta como temperatura ambiente.',
        'Lejos del congelador, con la tapa puesta para protegerla de la luz. Si el líquido se ve turbio o con color, no se usa [3].',
        'Fíjate en lo que pasa con quien se queda en 0,6 mg. Su pluma alcanza justo para treinta días, el mismo tiempo que dura abierta. Con cualquier pausa, se vence antes de acabarse. Escribir la fecha de apertura en la pluma resuelve el problema.',
        'Si se le olvida un día, **ese día se pierde**. Sigue mañana, con la dosis de siempre [12]. Hay prospectos que dan unas horas de plazo, así que lee el del producto que entregas. Lo que nunca se hace es poner dos para compensar.',
        'Sandra se va con dos plumas y una fecha para venir por la tercera. En la caja escribiste «0,6 hasta el domingo». Fernanda se lleva el teléfono de una nutricionista y una frase que ella misma repite en la puerta: «O sea que **ni sobra, ni se presta**».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Cuántos días dura una pluma de 18 mg',
      alt: 'Una pluma de 18 miligramos dura 30 días con 0,6 mg, 15 días con 1,2 mg y 10 días con 1,8 mg.',
      eje: 'Días por pluma, sin contar lo que se pierde al purgar.',
      barras: [
        { etiqueta: '0,6 mg al día', valor: 30, rotulo: '30 días', tono: 'normal' },
        { etiqueta: '1,2 mg al día', valor: 15, rotulo: '15 días', tono: 'bien' },
        { etiqueta: '1,8 mg al día', valor: 10, rotulo: '10 días', tono: 'alerta' },
      ],
      nota: 'Los días resultan de dividir 18 entre la dosis diaria.',
      fuente: 'cálculo propio con el contenido de la pluma descrito por Kårhus y colaboradores [3].',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'De la fórmula a la bolsa',
      alt: 'Se confirma para quién es, si coincide la caja con la indicación, si hay motivos para no usarla y si ha estado sin aplicársela.',
      preguntas: [
        { pregunta: '¿La fórmula es de quien se la va a aplicar?', respuestas: [
          { cuando: 'Sí', hacer: 'Miras la dosis y la caja.', tono: 'bien', sigue: true },
          { cuando: 'No, o es «para compartir»', hacer: 'No se entrega. Explicas el riesgo y ofreces ayuda.', tono: 'alto' },
        ] },
        { pregunta: '¿La dosis va con esa caja?', respuestas: [
          { cuando: 'Diabetes, hasta 1,8 mg', hacer: 'Coincide.', tono: 'bien', sigue: true },
          { cuando: 'Obesidad, hasta 3 mg', hacer: 'Verificas que sea la presentación para peso.', tono: 'alerta', sigue: true },
          { cuando: 'No coincide', hacer: 'Llamas antes de seguir.', tono: 'alto' },
        ] },
        { pregunta: '¿Pancreatitis, cáncer medular, embarazo o riñón muy enfermo?', respuestas: [
          { cuando: 'Alguno', hacer: 'Se consulta con el médico.', tono: 'alto' },
          { cuando: 'Ninguno', hacer: 'Última pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Empieza, continúa o regresa después de una pausa?', respuestas: [
          { cuando: 'Empieza', hacer: '0,6 mg, y le marcas la fecha del cambio.', tono: 'bien' },
          { cuando: 'Continúa', hacer: 'Comparas los días con las plumas gastadas.', tono: 'bien' },
          { cuando: 'Regresa tras varios días', hacer: 'No retoma la dosis alta. Se acuerda con el médico.', tono: 'alerta' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '10 días',
      titulo: 'Lo que dura una pluma con la dosis más alta de diabetes',
      texto: 'Dilo en la primera entrega. Quien espera un mes y se queda sin pluma a los diez días, suele estirarla poniéndose menos.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué hacer con lo que cuenta',
      alt: 'Náuseas leves, vómito persistente, dolor hacia la espalda, temblor con sudor y bulto en el cuello, con la conducta para cada uno.',
      columnas: ['Lo que cuenta', 'Lo que haces'],
      filas: [
        ['Náuseas suaves después de comer', 'Porciones pequeñas. No subir de dosis todavía'],
        ['Vomita y no retiene líquidos', 'No aplicar más y consultar hoy mismo'],
        ['Barriga hinchada que no baja', 'Suspender y valorar: el estómago puede estar detenido [10]'],
        ['Dolor fuerte que va a la espalda', 'Urgencias. Puede ser el páncreas [8]'],
        ['Temblor y sudor, con insulina', 'Medir y tratar la hipoglucemia. Revisar la insulina'],
        ['Un bulto en el cuello o ronquera', 'Consulta médica. No es una urgencia, pero no se deja pasar'],
      ],
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Liraglutida para tener a mano',
      alt: 'Dosis en diabetes y obesidad, riñón, hígado, embarazo, lactancia, olvido, conservación y procedimientos.',
      columnas: ['Tema', 'Dato'],
      filas: [
        ['Diabetes tipo 2', '0,6 mg una semana, luego 1,2. Máximo 1,8 al día [2]'],
        ['Obesidad', 'De 0,6 en 0,6 cada semana, hasta 3 mg al día [2]'],
        ['Riñón', 'Igual en daño leve o moderado. Cautela en el grave [1]'],
        ['Hígado', 'Poca experiencia: consultar [1]'],
        ['Embarazo', 'Suspender antes, con plan médico [5,6]'],
        ['Lactancia', 'Sin datos en leche [7]'],
        ['Olvido', 'Saltarla y seguir mañana [12]'],
        ['Sin abrir', 'Nevera, 2 a 8 grados [11]'],
        ['En uso', '30 días, hasta 30 grados [11]'],
        ['Sedación o cirugía', 'Preguntar. Se propuso dejarla el día anterior [4]'],
      ],
      nota: 'Las indicaciones y presentaciones de cada país se confirman en el registro del producto.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer usa 1,8 mg diarios. Compra una pluma de 18 mg y dice: «Nos vemos en un mes». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que le dura unos diez días, y que para el mes necesita tres.', correcta: true, retro: 'Dieciocho entre 1,8 da diez. Si nadie se lo dice, se quedará sin medicamento o lo estirará por su cuenta.' },
        { texto: 'Que está bien, porque la pluma abierta dura 30 días.', correcta: false, retro: 'Treinta días es el tiempo que se conserva después de abrirla. No dice cuántas dosis trae.' },
        { texto: 'Que se ponga la mitad para que le rinda el mes.', correcta: false, retro: 'Media dosis no es el tratamiento formulado. Si el costo o la entrega son un problema, se habla con el médico.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre dejó la liraglutida de 1,8 mg hace un mes, por un viaje. Hoy quiere volver a la misma dosis, «porque ya la toleraba». ¿Qué haces?',
      opciones: [
        { texto: 'Le entregas la pluma, porque la fórmula de 1,8 mg sigue vigente.', correcta: false, retro: 'La fórmula puede estar vigente, pero su estómago ya no está acostumbrado.' },
        { texto: 'Le sugieres empezar con 2,4 mg para recuperar el tiempo perdido.', correcta: false, retro: 'Es lo que hizo la mujer del caso, y terminó en urgencias. Además supera la dosis máxima para diabetes.' },
        { texto: 'Le pides esperar mientras acuerdas con su médico reiniciar en 0,6.', correcta: true, retro: 'No hay una tabla oficial para esto entre las fuentes que leímos. Empezar bajo es lo prudente, y lo decide quien formula.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Revisa la monografía', texto: 'La liraglutida en el vademécum, con lo que no cabe en un mostrador lleno.', boton: 'Abrir liraglutida', ruta: '/vademecum/liraglutida' },
    { titulo: 'Mide lo que aprendiste', texto: 'Terminaste las cinco fichas. Un examen avanzado de diabetes te dirá cuáles conviene repasar.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-diabetes' },
  ],
  ejemploResuelto: {
    titulo: 'La pluma que se acaba antes',
    enunciado: 'Jhon tiene 45 años y diabetes tipo 2. Su fórmula dice liraglutida, 1,2 mg al día. Recibió dos plumas de 18 mg el 2 de junio. Hoy es 22 de junio y pide otra: «Ya se acabaron». Se queja de náuseas toda la mañana. ¿Qué está pasando?',
    pasos: [
      { titulo: 'Calcula lo que debía durar', accion: 'Dos plumas son 36 mg. Entre 1,2 al día, alcanzan para 30 días.', porque: 'Deberían terminarse alrededor del 2 de julio.' },
      { titulo: 'Calcula lo que gastó', accion: 'Pasaron 20 días. Dividir 36 entre 20 da 1,8 mg al día.', porque: 'Ese número no es casualidad: es justo el siguiente escalón de la pluma.' },
      { titulo: 'Pregunta sin acusar', accion: '«¿Me muestra en qué número la pone?». Gira hasta 1,8 y dice: «Hasta donde llega».', porque: 'Ver el gesto descarta otras explicaciones, como una pluma perdida o prestada.' },
      { titulo: 'Une las piezas', accion: 'Las náuseas de la mañana encajan con una dosis más alta de la formulada.', porque: 'Tal vez pasó de 0,6 a 1,8 sin detenerse en 1,2.' },
      { titulo: 'Corrige y avisa', accion: 'Le muestras el 1,2 en la ventana y llamas al médico. Si las náuseas ceden, él decidirá si algún día sube.', porque: 'El médico cree que la dosis es otra. Sin ese dato, puede interpretar mal los exámenes.' },
    ],
    conclusion: 'Una división encontró lo que Jhon no sabía que estaba haciendo. La pluma llega hasta 1,8. Eso no significa que haya que llegar.',
  },
  practica: {
    titulo: 'Las plumas de Beatriz', objetivo: [1, 4],
    enunciado: 'Beatriz empieza liraglutida el 1 de agosto. La fórmula dice: 0,6 mg por siete días y después 1,2 mg, sin subir más hasta el control. Le entregan plumas de 18 mg. Vive en Barranquilla y su nevera se dañó la semana pasada.',
    preguntas: [
      '¿Cuántos miligramos gasta del 1 al 30 de agosto?',
      '¿Cuántas plumas necesita?',
      '¿Qué haces con el problema de la nevera?',
    ],
    pistas: [
      'Separa los siete primeros días de los veintitrés que siguen.',
      'Divide el total entre 18 y redondea hacia arriba.',
      'Piensa en la pluma abierta y en la cerrada por separado. ¿Cuánto calor hace en su casa?',
    ],
    solucion: [
      '**Los miligramos.** Siete días de 0,6 son 4,2. Veintitrés días de 1,2 son 27,6. En total, 31,8 mg.',
      '**Las plumas.** Entre 18 da casi 1,8. Necesita dos, y le queda algo para empezar septiembre.',
      '**La nevera.** Entrégale una pluma ahora y guárdale la otra en la farmacia, si puedes. La que está en uso aguanta 30 días, pero solo hasta 30 grados [11]. En Barranquilla una habitación puede pasar de ahí, así que necesita un sitio más fresco o una nevera prestada.',
      'Si calculaste 36 mg, usaste 1,2 desde el primer día y te saltaste la semana de adaptación.',
    ],
  },
  caso: {
    titulo: 'Un favor de cuñada', objetivo: [3],
    contexto: 'Una clienta de 34 años trae una pluma de liraglutida a medio usar. Es de su cuñada, que tiene diabetes. «Me la regaló porque a ella le cambiaron el tratamiento. ¿Me enseñas a ponérmela? Quiero bajar seis kilos». Al conversar, cuenta que dejó de planificar hace dos meses porque está buscando un bebé. Tuvo cálculos en la vesícula.',
    pregunta: '¿Cuál es tu respuesta?',
    opciones: [
      { texto: 'Le enseñas a usarla con la dosis más baja, porque si no lo haces tú, lo hará sola.', correcta: false, retro: 'La intención es buena, pero le enseñarías a usar un medicamento que no debe usar. Está buscando un embarazo.' },
      { texto: 'Le cambias la aguja y le explicas que solo la use durante dos semanas.', correcta: false, retro: 'Cambiar la aguja no vuelve segura una pluma ajena. Y el tiempo corto no resuelve el embarazo.' },
      { texto: 'No se la enseñas a usar, le explicas los motivos y la ayudas a pedir una cita.', correcta: true, retro: 'Hay tres razones: no hay fórmula, la pluma es de otra persona y está buscando un bebé. La cita sirve para las dos cosas que quiere: el peso y el embarazo.' },
      { texto: 'Le recomiendas esperar a tener el bebé y empezarla durante la lactancia.', correcta: false, retro: 'En la lactancia no hay datos de cuánto pasa a la leche [7]. Y seguiría sin fórmula.' },
    ],
  },
  errores: [
    { error: 'Decir «una pluma al mes» sin mirar la dosis.', correccion: 'Con 1,8 mg al día, una pluma de 18 mg dura diez días. Haz la división en cada entrega.' },
    { error: 'Creer que la caja de diabetes y la de obesidad son intercambiables.', correccion: 'Comparten la molécula, pero no la dosis máxima ni la indicación.' },
    { error: 'Retomar la dosis de antes después de una pausa larga.', correccion: 'El estómago ya se desacostumbró. Se consulta y se propone empezar de nuevo por 0,6 mg.' },
    { error: 'Aplicarse dos dosis porque ayer se olvidó.', correccion: 'La de ayer se pierde. Hoy va solo la de hoy.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuántas plumas de 18 mg necesita al mes quien usa 1,2 mg al día?', respuesta: 'Dos. Cada una le dura quince días.' },
    { objetivo: 1, pregunta: '¿Por qué conviene comparar los días con las plumas gastadas?', respuesta: 'Porque muestra si se aplica de más, de menos, o si alguien más usa la pluma.' },
    { objetivo: 2, pregunta: '¿Para qué sirve la primera semana con 0,6 mg?', respuesta: 'Para que el estómago se acostumbre. No busca controlar la glucosa.' },
    { objetivo: 2, pregunta: 'La fórmula dice 3 mg y la persona solo tiene diabetes. ¿Qué haces?', respuesta: 'Llamas. En diabetes el máximo es 1,8 mg al día. Los 3 mg corresponden a la presentación para obesidad.' },
    { objetivo: 3, pregunta: '¿Hay que separar la atorvastatina de la liraglutida?', respuesta: 'No. Se estudió, y el cambio no tuvo importancia. No necesita ajuste.' },
    { objetivo: 3, pregunta: '¿Qué le contestas a quien quiere usar la pluma de un familiar?', respuesta: 'Que no se presta. La persona necesita su propia valoración, y retomar o empezar con dosis altas ha llevado a gente sana a urgencias.' },
    { objetivo: 4, pregunta: 'Abrió la pluma el 3 de mayo y todavía le queda. ¿Hasta cuándo la usa?', respuesta: 'Hasta 30 días después de abrirla, o sea, el 2 de junio. Lo que sobre se desecha.' },
    { objetivo: 4, pregunta: '¿Qué dolor obliga a ir a urgencias?', respuesta: 'Uno fuerte en la parte alta del abdomen que se va hacia la espalda, sobre todo con vómito.' },
  ],
  resumen: [
    'Se divide: **18 mg entre la dosis diaria**. Con 1,8 mg, la pluma dura diez días.',
    'En diabetes va de **0,6 a 1,8 mg al día**. En obesidad, hasta 3 mg, con otra presentación.',
    'Después de una pausa larga **no se retoma la dosis alta**. Se consulta.',
    'Una pluma abierta dura **30 días**. El día olvidado se pierde.',
    'La pluma **no se presta**, ni para un vestido ni por un favor.',
  ],
  referencias: [
    { cita: 'Jacobsen LV, Flint A, Olsen AK, Ingwersen SH. Liraglutide in type 2 diabetes mellitus: clinical pharmacokinetics and pharmacodynamics. Clin Pharmacokinet. 2016;55(6):657-72.', url: 'https://doi.org/10.1007/s40262-015-0343-6' },
    { cita: 'Makuc J, Janić M. Practical challenges of switching and cross-titration between incretin-based therapies in type 2 diabetes and obesity: a narrative review. J Clin Med. 2026;15(21):8295.', url: 'https://doi.org/10.3390/jcm15218295' },
    { cita: 'Kårhus ML, Brønden A, Lyng Forman J, Haaber A, Vilsbøll T, Sonne DP, et al. Protocol for a randomised, double-blinded, placebo-controlled, double-dummy 6-week clinical trial comparing the treatment effects of the glucagon-like peptide 1 receptor agonist liraglutide versus the bile acid sequestrant colesevelam on bile acid malabsorption. BMJ Open. 2021;11(2):e044711.', url: 'https://doi.org/10.1136/bmjopen-2020-044711' },
    { cita: 'Alqifari SF, Alkomi O, Esmail A, Alkhawami K, Yousri S, Muqresh MA, et al. Practical guide: Glucagon-like peptide-1 and dual glucose-dependent insulinotropic polypeptide and glucagon-like peptide-1 receptor agonists in diabetes mellitus. World J Diabetes. 2024;15(3):331-47.', url: 'https://doi.org/10.4239/wjd.v15.i3.331' },
    { cita: 'Saad Alfaiz A. GLP-1 receptor agonists and preconception planning: bridging the gap between obesity treatment and reproductive safety, a narrative review. Ann Med Surg (Lond). 2025;87(12):8597-603.', url: 'https://doi.org/10.1097/MS9.0000000000004189' },
    { cita: 'Becker AS, de Castilhos JP, Shugair SAS, Colombo T, Hentschke MR. GLP-1 receptor agonists and fertility: what is known so far? JBRA Assist Reprod. 2026;30(3):649-57.', url: 'https://doi.org/10.5935/1518-0557.20260028' },
    { cita: 'Richardson K, Kiptoo J, Mpora Odongkara B, Ojara FW, Waitt C. Maternal-to-infant transfer of medications for type 2 diabetes mellitus via breastmilk: a systematic review of available evidence and clinical guidelines. Clin Pharmacol Ther. 2026;119(5):1223-34.', url: 'https://doi.org/10.1002/cpt.70211' },
    { cita: 'AlSaadoun AR, AlSaadoun TR, Al Ghumlas AK. Liraglutide overdose-induced acute pancreatitis. Cureus. 2022;14(1):e21616.', url: 'https://doi.org/10.7759/cureus.21616' },
    { cita: 'Min JS, Jo SJ, Lee S, Kim DY, Kim DH, Lee CB, et al. A comprehensive review on the pharmacokinetics and drug-drug interactions of approved GLP-1 receptor agonists and a dual GLP-1/GIP receptor agonist. Drug Des Devel Ther. 2025;19:3509-37.', url: 'https://doi.org/10.2147/DDDT.S506957' },
    { cita: 'Rai P, Madi MY, Dickstein A. Liraglutide-induced acute gastroparesis. Cureus. 2018;10(12):e3791.', url: 'https://doi.org/10.7759/cureus.3791' },
    { cita: 'Aleidi FA, Alomair S, Alharbi H, AlSalamah N, AlEnazi L. Stability of refrigerated medications at room temperature: implications for transport, delivery, and patient safety. Cureus. 2025;17(9):e93213.', url: 'https://doi.org/10.7759/cureus.93213' },
    { cita: 'Whitley HP, Trujillo JM, Neumiller JJ. Special report: potential strategies for addressing GLP-1 and dual GLP-1/GIP receptor agonist shortages. Clin Diabetes. 2023;41(3):467-73.', url: 'https://doi.org/10.2337/cd23-0023' },
  ],
  keywords: [
    'liraglutida dosis', 'cuánto dura una pluma de liraglutida', 'liraglutida 0,6 mg', 'liraglutida 1,8 mg', 'liraglutida 3 mg',
    'liraglutida conservación', 'liraglutida dosis olvidada', 'liraglutida sin fórmula', 'liraglutida pancreatitis', 'liraglutida embarazo',
  ],
};
