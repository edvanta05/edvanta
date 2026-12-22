/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central.
 *
 * Texto completo (las partes que se citan): Ashraf 2024 (J Med Internet Res), Sterckx 2026,
 * Saza-Londoño 2025 (sistema de notificación del INVIMA) y Davies 2027 (consenso ADA/EASD 2026).
 * Solo el resumen: Antonacci 2026, Stammers 2026, Zinzi 2026, Bersoff-Matcha 2019,
 * Hazell 2006 y Moreno-Mattar 2019.
 *
 * NO SE PUDIERON ABRIR las alertas del INVIMA, la OMS y la FDA ni la norma colombiana de
 * farmacovigilancia: esos sitios no abren desde el entorno de trabajo. Por eso la clase no
 * da números de alerta, lotes, plazos ni nombres de formularios oficiales, y enseña a
 * buscarlos. El plazo de 24 horas que trae Saza-Londoño 2025 era para casos graves de
 * vacunas contra la COVID-19: no se traslada a los demás medicamentos.
 *
 * Los casos son inventados.
 */
export default {
  titulo: 'Farmacovigilancia de antidiabéticos: alertas recientes, productos falsificados y reporte al INVIMA',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida a una nueva clase del Curso de Farmacoterapia de la Diabetes. En la del peso quedó pendiente un tema: qué hacer cuando alguien pone sobre el mostrador un frasco que no salió de ninguna farmacia. Hoy lo saldamos. Vas a aprender a desconfiar con método, a reconocer las señales que no esperan y a escribir un reporte que le sirva a alguien más. Son diez minutos de trabajo que pueden proteger a gente que nunca vas a conocer.' },
  objetivo: 'Vamos a aprender a reconocer un efecto adverso serio y un producto dudoso, a actuar en orden y a reportarlos con la información completa.',
  gancho: {
    titulo: 'Un frasco sin nombre',
    texto: 'Son las seis de la tarde. Un hombre entra casi corriendo con su hermana del brazo. Paola tiene 31 años, no tiene diabetes, y está pálida, sudando y con la mirada perdida. «Se puso una inyección para adelgazar», dice él, y deja en el mostrador un frasquito de polvo blanco con una etiqueta impresa en casa. Dice semaglutida. Le mides la glucosa: **38 mg/dL**. Algo no cuadra. La semaglutida sola casi nunca hace eso. ¿Qué había en ese frasco?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un farmacéutico sostiene una caja y la revisa de cerca, de pie junto a unos estantes con medicamentos.',
      pie: 'Leer la caja completa toma medio minuto. Es la primera barrera contra un producto falsificado.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/frascos-de-semaglutida-ilegal.webp', ancho: 800, alto: 375,
      alt: 'Cuatro fotos de frascos pequeños con polvo blanco, tapas de colores y etiquetas distintas, junto a jeringas y bolsas de plástico.',
      pie: 'Frascos comprados por investigadores en farmacias ilegales de internet. Mira lo que **no** se ve: registro sanitario, dirección del fabricante, una pluma con la dosis marcada. En uno se lee, en inglés, que no es para uso en humanos. Los nombres de las etiquetas son de los vendedores.',
      credito: { fuente: 'Ashraf AR, Mackey TK, Vida RG, et al. J Med Internet Res. 2024;26:e65440, figura 4', url: 'https://doi.org/10.2196/65440', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/gas-bajo-la-piel-en-tomografia.webp', ancho: 750, alto: 665,
      alt: 'Corte de un muslo en tomografía. Una flecha blanca señala un grupo de manchas negras debajo de la piel, en la cara interna.',
      pie: 'Un muslo visto en corte. El anillo blanco es el hueso. La flecha señala unas **burbujas negras: es gas** donde no debería haberlo, por una infección que destruye el tejido. Le ocurrió a una mujer de 58 años que tomaba empagliflozina y llevaba una semana con dolor.',
      credito: { fuente: 'Jahir T, Hossain S, Bagum M, et al. Cureus. 2022;14(9):e29264, figura 1', url: 'https://doi.org/10.7759/cureus.29264', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una paciente te cuenta que un medicamento nuevo le produjo un efecto raro. No estás seguro de que haya sido por eso. ¿Lo reportas?',
      respuesta: 'Sí. Se reporta la **sospecha**, no la certeza. Decidir si el medicamento lo causó es un trabajo posterior, y necesita muchos reportes como el tuyo.',
    },
  ],
  objetivos: [
    'Explicar por qué un producto falsificado puede causar un daño que el medicamento original no causa.',
    'Reconocer las señales de alarma de los antidiabéticos que requieren atención el mismo día.',
    'Revisar un producto dudoso y separarlo sin destruirlo.',
    'Elaborar un reporte útil con los datos mínimos.',
    'Buscar una alerta sanitaria en la fuente oficial y aplicarla en el servicio.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Farmacovigilancia', definicion: 'Trabajo de **detectar, evaluar y prevenir** los problemas que los medicamentos causan cuando ya se usan en la vida real.' },
    { icono: 'AlertTriangle', termino: 'Evento adverso', definicion: 'Algo malo que ocurre **mientras** la persona usa un medicamento. Puede que lo haya causado o puede que no. Se reporta en los dos casos.' },
    { icono: 'XCircle', termino: 'Producto falsificado', definicion: 'El que **miente** sobre lo que es, de dónde viene o qué contiene. Puede no traer nada, traer otra cosa o traer de más.' },
    { icono: 'Search', termino: 'Señal', definicion: 'Varios reportes parecidos que hacen pensar en un riesgo nuevo. Un caso solo es una pista. Doscientos ya obligan a mirar.' },
    { icono: 'FileText', termino: 'Sistema de notificación', definicion: 'En 2021 el INVIMA adoptó **VigiFlow** para recibir los reportes. Las instituciones de salud notifican allí, y la ciudadanía lo hace por eReporting [1].' },
  ],
  secciones: [
    {
      titulo: 'Un medicamento que no hace eso',
      parrafos: [
        'Primero Paola. Todavía contesta y puede tragar, así que le das azúcar disuelta en agua y pides una ambulancia. A los quince minutos la glucosa sube a 74 y ella pregunta si ya puede irse. **No puede**. Si lo que tiene adentro es insulina, va a volver a bajar.',
        'No es una teoría. En Italia, una mujer de 31 años llegó en coma después de inyectarse una supuesta semaglutida comprada por internet. El laboratorio analizó el frasco. Tenía **insulina** [2]. En los Países Bajos hubo dos casos parecidos, en personas sin diabetes. Necesitaron glucosa por la vena hasta por dos días [3].',
        'Guarda la lección, porque sirve para todo. Cuando el efecto no se parece al medicamento, **sospecha del producto**. La semaglutida da náuseas y quita el hambre. Una hipoglucemia grave en alguien sin diabetes está diciendo que ahí hay otra cosa.',
        'Paola se va en la ambulancia con una nota tuya: hora de la inyección, glucosas y la frase «posible insulina». Su hermano quiere botar el frasco a la basura. Lo detienes. Ese frasco es **la prueba**.',
      ],
    },
    {
      titulo: 'Lo que había en otros frascos',
      parrafos: [
        'Un grupo de investigadores hizo lo que harían muchos: buscó semaglutida en internet, sin fórmula, y pagó. Hizo seis compras. Tres nunca llegaron. Los vendedores decían que el paquete estaba retenido en la aduana y pedían más dinero. **El paquete no existía** [4].',
        'Los otros tres pedidos sí llegaron, y dentro había semaglutida de verdad. Eso no tranquiliza. Traían entre un 29 y un 39 % **más** de lo que decía la etiqueta. La pureza anunciada era del 99 %. La que midieron fue de entre 8 y 14 %. Y en todos había endotoxinas, restos de bacterias que pueden causar fiebre [4].',
        'Piensa en lo que eso significa para quien lo usa. Recibe un polvo. Debe mezclarlo, calcular la dosis y cargar una jeringa siguiendo un video. Con una pluma original, ese trabajo ya viene hecho. Aquí hay **tres oportunidades de equivocarse** antes del primer pinchazo.',
        'A veces ni siquiera hace falta otra sustancia. Una joven de 18 años compró su semaglutida en línea y se subió la dosis ella misma. Pasó tres días vomitando, sin comer. Terminó hospitalizada con una **cetoacidosis**, con la glucosa en 60 [5].',
        'En Europa ya reunieron 234 reportes de semaglutida posiblemente falsificada. Casi nueve de cada diez reacciones eran graves [6]. Ese número existe porque, 234 veces, alguien se tomó el trabajo de escribir.',
      ],
    },
    {
      titulo: 'Los originales también se vigilan',
      parrafos: [
        'Sería cómodo creer que el peligro está solo en internet. Un medicamento legítimo se aprueba después de estudiarlo en miles de personas. Los daños que ocurren en una de cada cien mil aparecen después, cuando lo usan millones. Para eso existe la farmacovigilancia.',
        'Mira lo que pasó con los iSGLT2. Ya sabías que favorecen los hongos genitales. Con los años llegaron reportes de algo mucho peor: una infección que destruye los tejidos entre los genitales y el ano. Se llama **gangrena de Fournier**. Al revisar casi seis años de reportes en Estados Unidos aparecieron 55 casos. Todos necesitaron cirugía y tres personas murieron [7].',
        'Con tantas personas tratadas, es rarísima, y por eso no se deja de usar un medicamento que protege el corazón y el riñón. Lo que cambia es tu oído. «Me arde un poco» puede esperar a mañana. **Dolor fuerte, hinchazón y fiebre** en esa zona van a urgencias ahora, aunque a la persona le dé pena contarlo.',
        'Hay otras alertas que vale la pena tener frescas. La saxagliptina aumentó las hospitalizaciones por insuficiencia cardiaca. Con la semaglutida se vigila una pérdida súbita de la visión, muy poco frecuente y sin causa demostrada todavía [8]. En los dos casos hizo falta que alguien contara lo que parecía una rareza.',
      ],
    },
    {
      titulo: 'Desconfiar con método',
      parrafos: [
        'Vuelve al frasco. Antes de tocarlo mucho, míralo. ¿Tiene **registro sanitario**? ¿Lote y fecha de vencimiento? ¿Nombre y dirección del fabricante? ¿Instrucciones en español? Cuando los investigadores compararon con una lista de 22 criterios, el producto original cumplió todos. Los de internet cumplieron ocho o nueve [4].',
        'Luego pregunta, sin tono de policía. Dónde lo compró, cuánto pagó, cómo llegó. Un producto que necesita nevera y vino en un sobre, por mensajero y a mitad de precio, ya contestó casi todo. «Le sale más barato si paga por transferencia y no pide factura» termina de contestar.',
        'Y si el dudoso está en **tu** estante, cambia el orden. Se saca de la venta, se marca, se guarda aparte con su factura y se avisa a la dirección técnica. No se devuelve al proveedor como si nada. No se bota.',
        'Falta la mitad del trabajo, que es enterarse a tiempo. El INVIMA publica alertas sanitarias sobre productos y lotes. Se consultan **en su página**, no en la foto reenviada del grupo. Una foto vieja puede acusar a un lote bueno y dejar pasar uno malo. Escríbele también al mensajero del grupo: «¿Tienes el enlace oficial?». Casi nunca lo tiene. A la revisión ponle día fijo, por ejemplo los lunes, y anota que lo hiciste aunque no haya nada.',
      ],
    },
    {
      titulo: 'Diez minutos que sirven',
      parrafos: [
        'En Colombia los reportes pasaron de unos 5.400 en 2013 a más de 95.000 en 2017. El INVIMA lo logró trabajando con las regiones, ampliando la red y recibiendo los casos por vía electrónica [9]. Es una buena historia, y todavía falta. En los estudios de doce países, por cada cien reacciones que ocurrieron, cerca de **94 no se reportaron** [10].',
        '¿Por qué callamos? Porque hay fila. Porque no estamos seguros. Porque creemos que alguien más lo hará. Las tres razones son humanas, y las tres dejan a la siguiente persona sin aviso.',
        'Un reporte útil cuenta cuatro cosas: **a quién** le pasó, **qué** le pasó, **con qué** producto y **quién** lo reporta. Después vienen los datos que lo vuelven oro. La fecha en que empezó a usarlo y la fecha en que apareció el problema. El lote. Qué más tomaba. Qué pasó al suspenderlo. La identidad de la persona se protege: en el relato alcanzan las iniciales, la edad y el sexo.',
        'Si trabajas en una institución, entrégalo a quien lleva el programa de farmacovigilancia. Esa persona lo registra en el sistema del INVIMA. El paciente también puede hacerlo por su cuenta, en línea. Los **plazos** están en la norma. Consúltalos en la página del INVIMA antes de necesitarlos, y deja la dirección escrita junto al computador.',
        'El hermano de Paola llama al día siguiente. Ella pasó la noche con suero de glucosa y ya desayunó. En el hospital agradecieron la nota. El frasco viajó en una bolsa sellada, con fecha y hora. Tú reportaste con lo que tenías, sin saber todavía qué había adentro. Una semana después, otra farmacia de la ciudad recibió uno igual. Esta vez, alguien ya lo estaba buscando.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Cuánto más traía cada frasco',
      alt: 'El producto original tenía 5 por ciento más de lo indicado en la etiqueta. Los tres frascos ilegales tenían 29, 34 y 39 por ciento más.',
      eje: 'Semaglutida por encima de lo que dice la etiqueta, en porcentaje',
      barras: [
        { etiqueta: 'Pluma original', valor: 5.05, rotulo: '+5 %', tono: 'bien' },
        { etiqueta: 'Frasco ilegal A', valor: 28.56, rotulo: '+29 %', tono: 'alto' },
        { etiqueta: 'Frasco ilegal B', valor: 33.58, rotulo: '+34 %', tono: 'alto' },
        { etiqueta: 'Frasco ilegal C', valor: 38.69, rotulo: '+39 %', tono: 'alto' },
      ],
      nota: 'Son tres frascos de tres vendedores. No representan todo el mercado, y otros pueden traer menos, nada o insulina.',
      fuente: 'elaborado con los análisis de laboratorio de Ashraf y colaboradores [4].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Qué oír, y cuándo no esperar',
      alt: 'Para cada grupo de antidiabéticos, la señal que hay que reconocer, lo que podría ser y lo que se hace.',
      columnas: ['Si usa…', 'Y te cuenta…', 'Puede ser…', 'Qué haces'],
      filas: [
        ['iSGLT2', 'Dolor fuerte, hinchazón y fiebre en genitales o ingle', 'Gangrena de Fournier [7]', 'Urgencias ya'],
        ['iSGLT2', 'Náuseas, vómito, respiración agitada, con glucosa casi normal', 'Cetoacidosis', 'Urgencias ya'],
        ['Semaglutida', 'Dejó de ver bien por un ojo, de repente y sin dolor', 'Neuropatía óptica isquémica [8]', 'Urgencias ya'],
        ['Saxagliptina', 'Se le hinchan los pies y se ahoga al acostarse', 'Insuficiencia cardiaca [8]', 'Valoración el mismo día'],
        ['Insulina o sulfonilurea', 'Confusión, sudor frío, se durmió y no despierta bien', 'Hipoglucemia grave', 'Glucosa ya, urgencias'],
        ['Sin diabetes, «para adelgazar»', 'Hipoglucemia después de una inyección', 'Producto falsificado con insulina', 'Urgencias, guardar el producto'],
      ],
      nota: 'Todas se reportan. En las graves, primero se atiende a la persona y después se escribe.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Tienes en la mano un producto que no te convence',
      alt: 'Se revisa si la persona tiene síntomas, si el producto tiene registro y lote verificables y si su lote está en una alerta. Según la respuesta se atiende, se separa, se suspende o se dispensa.',
      inicio: 'Producto dudoso',
      preguntas: [
        {
          pregunta: '¿La persona ya lo usó y se siente mal?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Primero la persona: glucosa, urgencias y nota. El producto se guarda.', tono: 'alto' },
            { cuando: 'No', hacer: 'Revisa el producto con calma.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Tiene registro sanitario, lote y fabricante que puedas verificar?',
          respuestas: [
            { cuando: 'Falta alguno', hacer: 'No se usa ni se vende. Se separa, se marca y se reporta.', tono: 'alto' },
            { cuando: 'Los tiene', hacer: 'Busca el producto y el lote en las alertas del INVIMA.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Hay una alerta para ese producto y ese lote?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue lo que la alerta indica, letra por letra, y registra lo que hiciste.', tono: 'alto' },
            { cuando: 'No', hacer: 'Si se compró a un proveedor autorizado y el empaque está íntegro, se usa. Si queda una duda, se aparta y se pregunta al fabricante.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Que no haya alerta no prueba que un producto sea bueno. Puede ser que nadie lo haya reportado todavía.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'El viaje de tu reporte',
      alt: 'El reporte pasa de quien lo escribe al programa de la institución, de ahí al INVIMA, se suma a otros en una base mundial y vuelve convertido en una alerta.',
      origen: 'Alguien nota algo raro',
      nodos: [
        { icono: 'FileText', titulo: 'Tú lo escribes', efecto: 'Diez minutos', texto: 'Persona, evento, producto y quién reporta.', tono: 'bien' },
        { icono: 'ClipboardCheck', titulo: 'Lo revisa tu institución', efecto: 'Completa datos', texto: 'El responsable del programa lo registra en el sistema.', tono: 'normal' },
        { icono: 'Network', titulo: 'Llega al INVIMA', efecto: 'Se suma a otros', texto: 'Es el centro nacional de farmacovigilancia.', tono: 'normal' },
        { icono: 'Search', titulo: 'Se compara', efecto: 'Base mundial', texto: 'Tu caso se une a los de otros países. Ahí puede aparecer la señal.', tono: 'alerta' },
      ],
      resultado: 'Puede volver a tu mostrador como una alerta, un cambio en la ficha técnica o un lote retirado.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Se recuperó, y aun así va al hospital',
      texto: 'Una hipoglucemia por un producto desconocido puede **repetirse durante horas**. Nadie sabe cuánta insulina había ni de qué tipo. No la dejes ir sola, no la dejes manejar y no la mandes a dormir.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre dice: «El mío sí es bueno, porque ya bajé tres kilos». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que si está bajando de peso, entonces el producto es auténtico.', correcta: false, retro: 'Los frascos analizados tenían semaglutida y también impurezas, endotoxinas y dosis de más. Que haga efecto no lo hace seguro.' },
        { texto: 'Que puede traer el medicamento y aun así venir en otra dosis o contaminado.', correcta: true, retro: 'Justo eso encontraron en los tres frascos. Y el próximo que compre puede ser distinto del anterior.' },
        { texto: 'Que con seguridad contiene insulina y debe ir a urgencias.', correcta: false, retro: 'No lo sabes, y exagerar te quita credibilidad. Sin síntomas, se suspende el producto y se le consigue una valoración.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer que toma dapagliflozina llama porque tiene un dolor muy fuerte en la ingle, hinchazón y fiebre desde anoche. ¿Qué le dices?',
      opciones: [
        { texto: 'Que vaya a urgencias en este momento y lleve la lista de lo que toma.', correcta: true, retro: 'Dolor fuerte, hinchazón y fiebre en esa zona no se manejan por teléfono. Cada hora cuenta.' },
        { texto: 'Que se aplique una crema para hongos y llame si no mejora en tres días.', correcta: false, retro: 'Los hongos pican y arden. No dan fiebre ni un dolor que no deja caminar.' },
        { texto: 'Que suspenda la dapagliflozina y pida una cita para esta semana.', correcta: false, retro: 'Suspenderla no detiene una infección que ya empezó. No puede esperar a una cita.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estos reportes le sirve más a quien lo lee?',
      opciones: [
        { texto: '«Paciente presenta reacción a la inyección. Se sugiere investigar el producto.»', correcta: false, retro: 'No dice quién, ni qué reacción, ni cuál producto. No hay nada que investigar.' },
        { texto: '«El producto que venden en esa página es falso y debe ser retirado ya mismo.»', correcta: false, retro: 'Es una conclusión sin el caso que la sostiene. Primero van los hechos.' },
        { texto: '«Mujer de 31 años. Glucosa de 38 a las dos horas de inyectarse. Frasco sin lote, guardado.»', correcta: true, retro: 'Persona, evento, tiempo y producto. Con eso alguien puede empezar a trabajar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa lo que sí es la semaglutida', texto: 'Presentaciones, efectos conocidos y precauciones del producto original, para notar cuándo algo no cuadra.', boton: 'Ver semaglutida', ruta: '/vademecum/semaglutida' },
    { titulo: 'Practica farmacovigilancia', texto: 'Preguntas sobre causalidad, notificación y señales, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'De una llamada a un reporte: el caso de Ramiro',
    enunciado: 'Ramiro tiene 58 años y diabetes tipo 2. Hace seis semanas empezó empagliflozina, comprada con fórmula en tu farmacia. Hace tres días tiene gastroenteritis: vomita y casi no come. Siguió tomándola. Llama porque está «agitado al respirar» y su glucosa está en 168.',
    pasos: [
      { titulo: 'Reconoce', accion: 'iSGLT2, vómito, ayuno y respiración agitada. Aunque la glucosa sea 168, **puede ser una cetoacidosis**.', porque: 'Con estos medicamentos la glucosa puede no subir tanto. Quien espere ver 400 llega tarde.' },
      { titulo: 'Atiende', accion: 'Lo mandas a urgencias ya. Que no tome más empagliflozina y que lleve la caja.', porque: 'El reporte puede esperar una hora. La acidosis no.' },
      { titulo: 'Reúne', accion: 'Con su permiso anotas: iniciales, 58 años, hombre; empagliflozina, dosis y **lote**; inicio hace seis semanas; síntomas hace tres días; metformina además.', porque: 'El lote y las dos fechas se olvidan con facilidad y después cuesta mucho reconstruirlos.' },
      { titulo: 'Averigua el final', accion: 'Llamas al día siguiente. En el hospital confirmaron la cetoacidosis y se está recuperando.', porque: 'Un reporte con desenlace pesa mucho más. Si aún no lo hay, se envía y se completa después.' },
      { titulo: 'Reporta', accion: 'Lo pasas al responsable de farmacovigilancia. Marcas que requirió **hospitalización**.', porque: 'Una reacción que hospitaliza se considera grave, y las graves no se dejan para después. El plazo exacto se mira en la norma vigente.' },
    ],
    conclusion: 'El producto era original y el efecto ya era conocido. Se reporta igual: así se sabe con qué frecuencia ocurre y en qué circunstancias. Y Ramiro se lleva escrita la regla de los días de enfermedad.',
  },
  practica: {
    titulo: 'Completa el reporte', objetivo: [3, 4],
    enunciado: 'Doña Graciela, de 66 años, trae unas cápsulas «naturales para el azúcar» que le recomendó una vecina. El tarro dice cien por ciento vegetal. No trae registro ni lote. Las toma hace diez días junto con su metformina. Ayer se mareó, sudó y se midió: 52 mg/dL. Hoy está bien.',
    preguntas: [
      '¿Qué es lo que no cuadra?',
      '¿Qué haces hoy con ella y con el tarro?',
      '¿Qué datos pones en el reporte y cuál te falta?',
    ],
    pistas: [
      'Repasa si la metformina sola suele causar hipoglucemia.',
      'Un producto vegetal también puede traer un medicamento escondido.',
    ],
    solucion: [
      '**No cuadra la hipoglucemia.** La metformina sola casi nunca la causa. Las cápsulas pueden traer oculto un antidiabético, como una sulfonilurea, que dura muchas horas.',
      '**Con ella:** no toma más cápsulas, le mides la glucosa ahora y la remites hoy mismo a valoración médica. Explícale las señales, cómo tratarlas y que no se quede sola esta noche.',
      '**Con el tarro:** se guarda en una bolsa, cerrado, con fecha. Se toma una foto de todas sus caras.',
      '**El reporte:** mujer de 66 años, hipoglucemia con síntomas, 52 mg/dL, a los nueve días de empezar. Producto sin registro, metformina a la vez, se recuperó. Falta el lote, y se escribe así: «no lo tiene». También es útil decir dónde se compró.',
    ],
  },
  caso: {
    titulo: 'La foto que llegó al grupo', objetivo: [3, 5],
    contexto: 'Lunes, ocho de la mañana. En el grupo de la farmacia alguien reenvía una foto borrosa: «Urgente, lote falso de semaglutida, retiren todo». No trae fecha ni se sabe quién la hizo. En la nevera hay seis plumas compradas al distribuidor de siempre, y a las nueve viene una paciente por la suya.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Botas las seis plumas para que nadie corra peligro.', correcta: false, retro: 'Si eran falsas, destruiste la prueba. Si eran buenas, dejaste a varias personas sin tratamiento.' },
      { texto: 'Ignoras el mensaje porque el distribuidor es de confianza.', correcta: false, retro: 'Un producto falso puede colarse también en una cadena seria. La confianza no reemplaza cinco minutos de búsqueda.' },
      { texto: 'Apartas las plumas y buscas el lote en la página del INVIMA.', correcta: true, retro: 'Apartar no cuesta nada, siempre en la nevera, y buscar toma unos minutos. Si el lote no aparece y todo está en orden, la paciente se lleva su pluma a las nueve. Y dejas constancia.' },
      { texto: 'Reenvías la foto a otras farmacias para que estén alerta.', correcta: false, retro: 'Un aviso sin verificar puede causar pánico y ocultar el verdadero. Comparte el enlace oficial, si existe.' },
    ],
  },
  errores: [
    { error: 'Esperar a estar seguro de que fue el medicamento.', correccion: 'Se reporta la sospecha. La causalidad se estudia después, con más datos.' },
    { error: 'Dejar ir a quien se recuperó de una hipoglucemia sin explicación.', correccion: 'Puede repetirse durante horas. Necesita vigilancia en un servicio de salud.' },
    { error: 'Botar el producto sospechoso.', correccion: 'Se guarda cerrado, marcado y con fecha. Sin él no se puede analizar nada.' },
    { error: 'Creer que lo vegetal, o lo que hace efecto, es seguro.', correccion: 'Un tarro que dice natural puede llevar un medicamento oculto. Se revisa el registro, no la palabra.' },
    { error: 'Reportar sin lote ni fechas.', correccion: 'Anota el lote, cuándo empezó y cuándo apareció el problema. Si no hay lote, se escribe que no lo tiene.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué contenía el frasco de la mujer italiana que llegó en coma?', respuesta: 'Insulina, en lugar de semaglutida.' },
    { objetivo: 2, pregunta: 'Con un iSGLT2, ¿qué diferencia un hongo de una urgencia?', respuesta: 'Los hongos pican y arden. El dolor fuerte con hinchazón y fiebre va a urgencias.' },
    { objetivo: 3, pregunta: 'Encuentras un producto dudoso en tu estante. ¿Qué haces con él?', respuesta: 'Lo sacas de la venta, lo marcas, lo guardas aparte con la factura, avisas y reportas. No lo botas.' },
    { objetivo: 4, pregunta: '¿Cuáles son los cuatro datos mínimos de un reporte?', respuesta: 'La persona, el evento, el producto y quién reporta.' },
    { objetivo: 5, pregunta: '¿Dónde confirmas una alerta y qué dato comparas?', respuesta: 'En la página del INVIMA, comparando el producto y el lote.' },
  ],
  mapa: {
    centro: 'Vigilar los antidiabéticos',
    ramas: [
      { titulo: 'Sospechar', icono: 'Eye', nodos: ['El efecto no se parece al medicamento', 'Alguien sin diabetes con hipoglucemia', 'Vino sin fórmula ni factura'] },
      { titulo: 'Atender', icono: 'Timer', nodos: ['Primero la persona', 'Glucosa y urgencias', 'Nota con horas y producto'] },
      { titulo: 'Revisar', icono: 'Search', nodos: ['Registro, lote y fabricante', 'Empaque e instrucciones', 'Alertas en la fuente oficial'] },
      { titulo: 'Guardar', icono: 'Lock', nodos: ['Cerrado y marcado', 'Con fecha y factura', 'Nunca a la basura'] },
      { titulo: 'Reportar', icono: 'FileText', nodos: ['Persona, evento, producto y quién', 'Lote y fechas', 'Desenlace cuando se sepa'] },
    ],
  },
  resumen: [
    'Si el efecto no se parece al medicamento, sospecha del producto. Una falsa semaglutida puede traer insulina.',
    'Que un producto ilegal haga efecto no lo hace seguro: puede venir con más dosis, impuro o contaminado.',
    'Dolor fuerte y fiebre en genitales, vómito con respiración agitada y pérdida súbita de la visión van a urgencias.',
    'El producto dudoso se separa, se marca y se guarda. No se bota ni se devuelve en silencio.',
    'Se reporta la sospecha, con persona, evento, producto, lote y fechas. Los plazos y las alertas se consultan en el INVIMA.',
  ],
  referencias: [
    { cita: 'Saza-Londoño W, Pinzón-Fajardo DY, Urrea-Duque MV, Pinzón-Niño EL, Sánchez-León EM, Urieles-Sierra KI, et al. Análisis del sistema de vigilancia de los ESAVI por vacunas contra la COVID-19 en Colombia, 2021-2023. Rev Panam Salud Publica. 2025;49:e2.', url: 'https://doi.org/10.26633/RPSP.2025.2' },
    { cita: 'Antonacci G, Bortignon E, Bolognesi M, Piano SS, Cadore A, Camuffo L, et al. Hypoglycaemic coma induced by a falsified semaglutide product: a case report. Eur J Hosp Pharm. 2026;33(5):486-9.', url: 'https://doi.org/10.1136/ejhpharm-2025-004656' },
    { cita: 'Stammers J, Hofste Op Bruinink D, Karel PGA, van der Hoeven CJ, Schol-Gelok S, Stam-Slob MC. [Insulin intoxications caused by falsified semaglutide]. Ned Tijdschr Geneeskd. 2026;170:D9116.', url: 'https://pubmed.ncbi.nlm.nih.gov/42390457/' },
    { cita: 'Ashraf AR, Mackey TK, Vida RG, Kulcsár G, Schmidt J, Balázs O, et al. Multifactor quality and safety analysis of semaglutide products sold by online sellers without a prescription: market surveillance, content analysis, and product purchase evaluation study. J Med Internet Res. 2024;26:e65440.', url: 'https://doi.org/10.2196/65440' },
    { cita: 'Sterckx M, De Keyser L. Euglycemic ketoacidosis following the use of counterfeit semaglutide for weight loss. Cureus. 2026;18(1):e102627.', url: 'https://doi.org/10.7759/cureus.102627' },
    { cita: 'Zinzi A, Gaio M, Ruggiero R, Mascolo A, Riemma MA, Cipriani M, et al. Unmasking counterfeit semaglutide: analysis of real-world safety data from EudraVigilance. Front Pharmacol. 2026;17:1805842.', url: 'https://doi.org/10.3389/fphar.2026.1805842' },
    { cita: 'Bersoff-Matcha SJ, Chamberlain C, Cao C, Kortepeter C, Chong WH. Fournier gangrene associated with sodium-glucose cotransporter-2 inhibitors: a review of spontaneous postmarketing cases. Ann Intern Med. 2019;170(11):764-9.', url: 'https://doi.org/10.7326/M19-0085' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Moreno-Mattar O, Ramírez R, Alvarado A, Sierra F, Guzmán J. Report of adverse events in Colombia: a successful case. Curr Drug Saf. 2019;14(1):53-6.', url: 'https://doi.org/10.2174/1574886313666181109150648' },
    { cita: 'Hazell L, Shakir SAW. Under-reporting of adverse drug reactions: a systematic review. Drug Saf. 2006;29(5):385-96.', url: 'https://doi.org/10.2165/00002018-200629050-00003' },
  ],
  keywords: ['farmacovigilancia', 'INVIMA', 'semaglutida falsificada', 'productos falsificados', 'alerta sanitaria', 'reporte de reacciones adversas', 'VigiFlow', 'eReporting', 'evento adverso', 'gangrena de Fournier', 'cetoacidosis euglucémica', 'iSGLT2', 'saxagliptina', 'NAION', 'hipoglucemia', 'registro sanitario', 'lote', 'subnotificación', 'diabetes', 'Colombia'],
};
