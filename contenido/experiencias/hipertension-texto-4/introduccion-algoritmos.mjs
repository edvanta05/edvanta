/**
 * Clase 19. Heraclio y las demás personas son ficticias. El centro de salud y su hoja de tratamiento también.
 *
 * Texto completo: Ordunez 2026 (guía, protocolo y ruta), Rosende 2023 (HEARTS en las Américas), Zeniodi 2026 (qué
 *   piden ESC y ESH), Giacona 2026 (qué pide AHA/ACC 2025).
 * Solo resumen: Usherwood 2024, Jaffe 2013 y Lowe 2023.
 * La hoja de pasos del ejemplo es la de Chile, tal como la trae la tabla de Rosende 2023. El de Colombia no aparece en ese artículo.
 */
import { inercia, ordunez, zeniodi, giacona, rosende, jaffe, lowe } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: algoritmos de tratamiento y protocolos estandarizados',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Ya conoces los medicamentos uno por uno. En la unidad cuatro toca decidir con ellos: con cuál se empieza, cuándo se sube y a quién se le hace distinto. Hoy arrancamos en una panadería, a las cuatro de la mañana.' },
  objetivo: 'El objetivo de esta clase es que puedas leer una hoja de tratamiento de la hipertensión, saber en qué paso va una persona y darte cuenta de cuándo esa hoja no es para ella.',
  gancho: {
    titulo: 'Cuatro consultas, la misma presión',
    texto: 'Heraclio hornea pandebonos en Guacarí desde los veinte años. Hoy tiene cincuenta y cuatro. Llega al centro de salud con el delantal puesto y saca del bolsillo cuatro papeles doblados. «En febrero, 156 sobre 94. Me dijeron que volviera en un mes. En abril, 158 sobre 92. Que bajara la sal. En junio, 154 sobre 96. Que era el estrés. Y hoy, 158 sobre 94». Alisa los papeles sobre el mostrador. «Yo sí me tomo la pastilla. ¿Usted ve que aquí haya pasado algo?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un farmacéutico con bata muestra un frasco a cinco compañeros reunidos alrededor de un mesón.',
      pie: 'Cuando todo el equipo conoce los mismos pasos, la persona no empieza de cero cada vez que la atiende alguien distinto.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/arteria-pequena-sana-y-engrosada.webp', ancho: 800, alto: 316, credito: { fuente: 'Hainsworth AH, Markus HS, Schneider JA. Hypertension. 2023;81(1):75–86, figura 2', url: 'https://doi.org/10.1161/HYPERTENSIONAHA.123.19943', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B. Se convirtió a formato web.' },
      alt: 'Dos cortes de arterias muy pequeñas vistos al microscopio. La de la izquierda tiene la pared delgada y la de la derecha, muy gruesa y pálida.',
      pie: 'Dos arterias pequeñas de cerebros humanos. La A es sana, con pared delgada. En la B, la pared se volvió gruesa y rígida; el asterisco marca esa parte. Este daño se relaciona con la edad y con la presión alta, y ocurre en silencio.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/infarto-en-la-protuberancia-en-resonancia.webp', ancho: 750, alto: 1003, credito: { fuente: 'Governa J, Marquês B, Agostinho P, et al. Cureus. 2025;17(12):e99860, figura 3', url: 'https://doi.org/10.7759/cureus.99860', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Resonancia de un cerebro visto desde arriba. Una flecha blanca señala una mancha clara en el centro, en el tronco del cerebro.',
      pie: 'La flecha señala un infarto en el tronco del cerebro. Es de una persona con hipertensión causada por una enfermedad de las arterias del riñón. Un protocolo existe para llegar antes de esta imagen.',
    },
  ],
  activacion: [
    {
      pregunta: 'Heraclio fue cuatro veces y nadie le hizo daño. ¿Qué crees que falló?',
      respuesta: 'Que ninguna de las cuatro veces terminó en una decisión. A esperar cuando ya tocaba actuar se le llama inercia terapéutica, y la vas a ver enseguida.',
    },
    {
      pregunta: 'Si en tu trabajo tres personas atienden el mismo problema de tres maneras distintas, ¿qué se pierde?',
      respuesta: 'Tiempo y confianza. También se pierde la posibilidad de saber qué funcionó, porque nadie hizo lo mismo dos veces.',
    },
  ],
  objetivos: [
    'Distinguir una guía, un protocolo y una ruta de atención.',
    'Reconocer la inercia terapéutica y separarla de otras razones para no cambiar.',
    'Leer una hoja de pasos y decir qué sigue para una persona concreta.',
    'Señalar a quién no le sirve la hoja y a dónde debe ir.',
  ],
  conceptos: [
    { icono: 'Timer', termino: 'Inercia terapéutica', definicion: 'No empezar ni intensificar un tratamiento cuando la meta no se está cumpliendo [1].' },
    { icono: 'Network', termino: 'Guía', definicion: 'Documento que reúne la mejor evidencia y recomienda qué hacer en situaciones muy variadas [2].' },
    { icono: 'Route', termino: 'Protocolo', definicion: 'Hoja con pasos concretos, medicamentos y dosis, pensada para la mayoría de las personas [2].' },
    { icono: 'Users', termino: 'Ruta de atención', definicion: 'El camino completo: quién mide, quién formula, cuándo se vuelve y a dónde se remite [2].' },
  ],
  mapa: {
    centro: 'Decidir con orden',
    ramas: [
      { titulo: 'Tres papeles', icono: 'Network', nodos: ['Guía: qué funciona', 'Protocolo: qué paso sigue', 'Ruta: quién hace qué'] },
      { titulo: 'La hoja', icono: 'Route', nodos: ['Dos fármacos al inicio', 'Tres si no alcanza', 'Fecha para volver'] },
      { titulo: 'El enemigo', icono: 'Timer', nodos: ['Vuelva en un mes', 'Es el estrés', 'Está casi bien'] },
      { titulo: 'Fuera de la hoja', icono: 'AlertTriangle', nodos: ['Embarazo', 'Fragilidad', 'Riñón o potasio', 'Emergencia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Esperar también es una decisión',
      parrafos: [
        'Extiende los cuatro papeles de Heraclio y léelos en orden. En los cuatro la presión estaba por encima de la meta. En los cuatro tomaba losartán de 50 miligramos. Y al final de los cuatro, seguía tomando losartán de 50. Nadie se equivocó de medicamento. Simplemente no pasó nada.',
        'Eso tiene nombre: **inercia terapéutica**. Es no empezar o no intensificar un tratamiento cuando la meta no se cumple [1]. Rara vez es pereza. A veces hay poco tiempo, a veces preocupa hacer daño, y muchas veces el número está tan cerca de la meta que da la impresión de estar bien [1].',
        'Antes de señalar a alguien, mira el otro lado. No todo lo que parece inercia lo es. Quizá la persona no quiere más pastillas. Quizá ese día se trabajó la adherencia en lugar de subir la dosis [1]. También puede pasar que quien atiende dude de la medida y quiera confirmarla en la casa. Eso es prudencia, siempre que se confirme de verdad. Por eso la pregunta útil no es «¿por qué no le cambiaron nada?», sino «¿qué se decidió, y para cuándo?». En los papeles de Heraclio esa respuesta no está.',
      ],
    },
    {
      titulo: 'La receta pegada en la pared',
      parrafos: [
        '«En mi panadería eso no pasa», dice él. Al lado del horno hay una hoja con manchas de queso: tanto almidón, tanto cuajada, tantos minutos. Hornee él o hornee su sobrino, el pandebono sale igual. «Si cada quien le mete la mano a su manera, un día sale piedra».',
        'En hipertensión existen tres papeles que se confunden mucho. La **guía** es el libro grande: revisa los estudios y recomienda para toda clase de personas. El **protocolo** es la hoja de la pared: pocos medicamentos, dosis escritas y un paso después del otro. La **ruta de atención** es la panadería entera: quién mide, quién formula, quién entrega, cuándo se vuelve [2].',
        'Una buena hoja cabe en una página, es directa y casi no tiene desvíos [2]. Los medicamentos se escogen con criterios muy terrenales: que funcionen, que cuesten poco, que se consigan, que se tomen una vez al día y que pidan pocos exámenes [2]. Fíjate en que el mejor protocolo no es el que trae la molécula más nueva. Es el que tu gente puede cumplir en una semana normal, con la plata justa y el puesto de salud lleno.',
      ],
    },
    {
      titulo: 'Qué dice la hoja y en qué orden',
      parrafos: [
        'Casi todas las hojas de hoy arrancan con **dos medicamentos en dosis bajas**. Se combinan un inhibidor de la enzima convertidora o un ARA-II con un calcioantagonista o una tiazida. Hasta ahí las guías caminan juntas. Después se separan un poco.',
        'La guía europea de cardiología, ESC 2024, pide pasar de dos a tres fármacos en dosis bajas, y solo después llevarlos a dosis plenas. La Sociedad Europea de Hipertensión hace al revés: primero sube los dos a dosis plena y luego agrega el tercero [3]. La guía estadounidense de 2025 pide comenzar con dos familias distintas en la etapa dos, ojalá en una sola tableta [4]. ¿Quién tiene la razón? No conozco un estudio grande que haya enfrentado esas dos escaleras. Lo que sí importa es que en tu institución todos suban por la misma. Si cada consulta usa una escalera distinta, la persona sube y baja sin llegar nunca al final.',
        'La otra mitad de la hoja es el calendario. Si la primera medida sale alta, se repite en la misma visita. Queda escrito cuándo vuelve la persona y cada cuánto recoge el medicamento. Cuando varios países de América revisaron sus protocolos, esos fueron los puntos que más mejoraron [5].',
      ],
    },
    {
      titulo: '¿Y sirve seguir la misma receta?',
      parrafos: [
        'En el norte de California, una red de salud hizo la prueba en grande. Armó un registro de todas las personas con hipertensión, midió sus resultados y los compartió. Les dio a todos la misma guía, ofreció citas cortas solo para medir la presión y usó combinaciones en una tableta. En ocho años pasó de tener controladas al 44 % a tener controladas al **80 %**. En el resto del país, el salto fue del 55 al 64 % [6].',
        'No fue un experimento con sorteo, así que no se puede atribuir todo a la hoja. Hubo muchas piezas a la vez. Pero otra experiencia apunta igual. En aldeas de China, trabajadores de salud de la comunidad siguieron un plan común con casi 34.000 personas. La presión sistólica quedó 22 puntos más baja que en las aldeas con la atención de siempre [4].',
        'Lee otra vez quiénes lo hicieron. La hoja permite repartir el trabajo. En la ruta que promueve la Organización Panamericana de la Salud, llamada HEARTS, participan enfermeras, farmacéuticos y agentes comunitarios con entrenamiento. Miden, calculan el riesgo, ajustan dosis según el protocolo y hacen seguimiento [2]. Hasta dónde llega cada quien lo definen la ley y tu institución. Pregunta por escrito cuál es tu parte, porque **un paso sin dueño es un paso que nadie da**.',
      ],
    },
    {
      titulo: 'Cuando la hoja se queda corta',
      parrafos: [
        'Al sobrino de Heraclio una vez le llegó un pedido para alguien que no podía comer queso. Miró la hoja, la dejó en la pared y llamó a su tío. Hizo lo correcto. Un protocolo no reemplaza tu cabeza: te la deja libre para ver al que es diferente. La hoja es para la mayoría, y reconocer a quien se sale de ella también es seguirla.',
        '¿Quién se sale? Una mujer embarazada o que puede quedar en embarazo, porque algunos medicamentos del primer renglón dañan al bebé. Una persona frágil o muy mayor. Alguien con el riñón enfermo o con el potasio alto. Y quien llega con la presión muy alta y **dolor en el pecho, ahogo, debilidad de un lado o confusión**. Ese último no va a la hoja: va a urgencias.',
        'También sale de la hoja quien ya llegó al final. Si con tres medicamentos en dosis plenas la presión sigue alta, o si tiene contraindicado alguno, se remite [2]. Cada una de esas personas tiene su clase en esta unidad. Por ahora basta con que las reconozcas en la puerta.',
      ],
    },
    {
      titulo: 'Lo que Heraclio se llevó escrito',
      parrafos: [
        'Vuelve al mostrador. Mides con calma, dos veces: 156 sobre 94. Le preguntas cómo toma el losartán y las cuentas del frasco cuadran. En la casa, con un tensiómetro prestado, le da parecido. No es la medida ni es el olvido. Es que el tratamiento se quedó en el primer escalón.',
        'Tú no le cambias la fórmula. Llamas a la médica y le dices tres cosas: cuatro medidas altas desde febrero, toma bien su losartán de 50, y en la hoja del centro sigue el paso de dos medicamentos. En un estudio pequeño, algo así ya movió la aguja. Cuando un farmacéutico revisaba el caso antes de la cita, el tratamiento se intensificó en el 72 % de las personas, frente al 46 % sin él. La presión bajó algo más, pero la diferencia pudo ser azar [7].',
        'La médica agregó amlodipino de 5 esa misma tarde. Al papel de Heraclio le escribiste una línea que los otros cuatro no tenían: «Vuelve el 14 del otro mes. Si sigue por encima de la meta, pasamos al siguiente paso». Volvió, con una bolsa de pandebonos y 134 sobre 82. Mejor, sin llegar. Nadie le dijo que era el estrés. **Abrieron la hoja y miraron qué seguía.**',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'Cuatro visitas sin decisión',
      alt: 'Línea de tiempo de Heraclio: febrero 156 sobre 94, abril 158 sobre 92, junio 154 sobre 96 y agosto 158 sobre 94, siempre con losartán de 50 miligramos.',
      hitos: [
        { cuando: 'Febrero', titulo: '156 sobre 94', texto: '«Vuelva en un mes». Losartán de 50 mg.', tono: 'alerta' },
        { cuando: 'Abril', titulo: '158 sobre 92', texto: '«Bájele a la sal». Losartán de 50 mg.', tono: 'alerta' },
        { cuando: 'Junio', titulo: '154 sobre 96', texto: '«Es el estrés». Losartán de 50 mg.', tono: 'alerta' },
        { cuando: 'Agosto', titulo: '158 sobre 94', texto: 'Llega con los papeles en la mano. Losartán de 50 mg.', tono: 'alto' },
      ],
      nota: 'Caso ficticio. Los consejos eran buenos; faltó decidir el paso siguiente y ponerle fecha.',
    },
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Tres papeles que se confunden',
      alt: 'Esquema que diferencia la guía clínica, el protocolo de tratamiento y la ruta de atención por la pregunta que responde cada uno.',
      origen: 'Una persona con presión alta',
      nodos: [
        { icono: 'Network', titulo: 'Guía', efecto: '¿Qué funciona?', texto: 'Muchas páginas. Para todo tipo de personas.', tono: 'normal' },
        { icono: 'Route', titulo: 'Protocolo', efecto: '¿Qué paso sigue?', texto: 'Una página. Fármaco, dosis y orden.', tono: 'bien' },
        { icono: 'Users', titulo: 'Ruta', efecto: '¿Quién hace qué?', texto: 'Del diagnóstico al seguimiento.', tono: 'normal' },
      ],
      resultado: 'El protocolo sale de la guía y vive dentro de la ruta.',
      fuente: 'Elaborado con la referencia [2].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Tres guías, tres escaleras',
      alt: 'Tabla con el orden de los pasos del tratamiento según ESC 2024, la Sociedad Europea de Hipertensión y AHA/ACC 2025.',
      columnas: ['Guía', 'Se empieza con', 'Si no alcanza', 'Un solo fármaco para'],
      filas: [
        ['ESC 2024', 'Dos en dosis bajas', 'Tres en dosis bajas; luego dosis plenas', 'Presión elevada, fragilidad, mareo al pararse'],
        ['ESH 2023', 'Dos en dosis bajas', 'Los dos a dosis plena; luego el tercero', 'Hasta 150/95 con riesgo bajo, fragilidad'],
        ['AHA/ACC 2025', 'Dos familias distintas desde 140/90', 'Se ajusta hasta la meta', 'Se puede en la etapa 1'],
      ],
      nota: 'ESH es la Sociedad Europea de Hipertensión. No se abrieron las guías originales: la tabla sale de los artículos que las comparan.',
      fuente: 'Elaborada con las referencias [3,4].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Personas con la presión controlada',
      alt: 'Gráfico de barras. En la red de California el control pasó de 43,6 a 80,4 por ciento entre 2001 y 2009; en el país, de 55,4 a 64,1.',
      eje: 'Porcentaje de personas con hipertensión controlada',
      barras: [
        { etiqueta: 'California, 2001', valor: 43.6, rotulo: '43,6 %', tono: 'alerta' },
        { etiqueta: 'California, 2009', valor: 80.4, rotulo: '80,4 %', tono: 'bien' },
        { etiqueta: 'País, 2001', valor: 55.4, rotulo: '55,4 %', tono: 'normal' },
        { etiqueta: 'País, 2009', valor: 64.1, rotulo: '64,1 %', tono: 'normal' },
      ],
      nota: 'Es una comparación de antes y después, sin sorteo. «País» es el promedio de los planes de salud de Estados Unidos.',
      fuente: 'Referencia [6].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿Le sirve la hoja a esta persona?',
      alt: 'Flujo para decidir si una persona con presión alta sigue el protocolo, va a urgencias o necesita una decisión aparte.',
      preguntas: [
        { pregunta: '¿Presión muy alta con dolor de pecho, ahogo, debilidad o confusión?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Embarazo posible, fragilidad, riñón enfermo o potasio alto?', respuestas: [
          { cuando: 'Sí', hacer: 'No uses la hoja sola. Decide el equipo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Ya toma tres fármacos en dosis plenas?', respuestas: [
          { cuando: 'Sí', hacer: 'Se remite con todo lo que toma.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mira en qué paso va y propón el siguiente.', tono: 'bien' },
        ] },
      ],
      nota: 'La remisión al llegar a tres fármacos sale de la fuente. El resto organiza lo que verás en las clases siguientes.',
      fuente: 'Adaptado de la referencia [2].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'recuerda', titulo: 'La línea que faltaba',
      texto: 'Toda visita con la presión alta termina con una decisión y una fecha. Si se decidió no cambiar nada, también se escribe por qué.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un compañero nuevo pregunta: «Llegó alguien con 152 sobre 94 y toma dos medicamentos. ¿Qué paso sigue aquí?». ¿Qué documento le pasas?',
      opciones: [
        { texto: 'La guía completa, para que revise toda la evidencia', correcta: false, retro: 'La guía explica por qué. Con la persona al frente, él necesita saber qué paso sigue en tu institución.' },
        { texto: 'El protocolo, porque trae el fármaco y la dosis que siguen', correcta: true, retro: 'Eso es. Para esa pregunta se hizo la hoja: directa, corta y con el paso escrito.' },
        { texto: 'La ruta de atención, porque dice quién lo atiende', correcta: false, retro: 'La ruta dice quién y cuándo. El medicamento que sigue está en el protocolo.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En una nota lees: «148 sobre 92. No quiere otra pastilla; acordamos caminar y medir en casa. Control el 3 de marzo». ¿Es inercia?',
      opciones: [
        { texto: 'Sí, porque salió de la consulta con el mismo tratamiento', correcta: false, retro: 'Que la fórmula no cambie no basta para llamarlo inercia. Mira si hubo una decisión.' },
        { texto: 'Sí, porque toda presión alta obliga a subir la dosis', correcta: false, retro: 'La persona también decide. Obligar no mejora la presión ni la confianza.' },
        { texto: 'No, porque hubo una decisión compartida y una fecha', correcta: true, retro: 'Así es. Si el 3 de marzo sigue alta y nadie retoma la conversación, ahí sí empezaría la inercia.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿A cuál de estas personas la puedes acompañar con la hoja común, sin una decisión aparte?',
      opciones: [
        { texto: 'Un vigilante de 49 años con 154 sobre 96 y riñón sano', correcta: true, retro: 'Correcto. Es la persona para la que se escribió: adulta, estable y sin una condición que cambie los fármacos.' },
        { texto: 'Una mujer de 30 años con 150 sobre 94 y dos meses de embarazo', correcta: false, retro: 'El losartán del primer renglón le puede hacer daño al bebé. Necesita otro plan hoy mismo.' },
        { texto: 'Un hombre de 60 años con 190 sobre 120 y dolor en el pecho', correcta: false, retro: 'Ese dolor con esa presión es urgencias. Buscar el paso en la hoja le quitaría minutos.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Ponte en el lugar de quien decide',
      texto: 'Abre el caso de hipertensión arterial. Antes de responder, escribe en qué paso va la persona y qué fecha le pondrías.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/hipertension-arterial',
    },
    {
      titulo: 'Repasa las piezas de la hoja',
      texto: 'Casi todas las hojas traen amlodipino. Vuelve a su monografía y mira la dosis de inicio y la máxima, para que reconozcas el escalón de un vistazo.',
      boton: 'Ver amlodipino', ruta: '/vademecum/amlodipino',
    },
  ],
  ejemploResuelto: {
    titulo: 'Norberta y el paso dos',
    enunciado: 'Norberta, de 58 años, vende chontaduro en Buenaventura. Toma losartán de 50 mg y amlodipino de 5 mg todos los días desde hace seis semanas. Hoy tiene 150 sobre 92, y en su casa, 146 sobre 90. Su creatinina y su potasio son normales. En su centro usan esta hoja, que es la de Chile: paso uno, losartán 50 y amlodipino 5; paso dos, losartán 100 y amlodipino 10; paso tres, se agrega hidroclorotiazida de 25.',
    pasos: [
      { titulo: 'Confirma que el número es real', accion: 'Alta en la consulta y alta en la casa.', porque: 'Subir un paso por una mala medida es tratar el tensiómetro.' },
      { titulo: 'Confirma que toma el tratamiento', accion: 'Lo toma a diario y reclama a tiempo.', porque: 'Si lo olvidara, el paso siguiente sería resolver el olvido.' },
      { titulo: 'Busca razones para salirse de la hoja', accion: 'No está embarazada, no es frágil, el riñón y el potasio están bien.', porque: 'La hoja solo sirve si ella es una de «la mayoría».' },
      { titulo: 'Ubica el escalón y propón el siguiente', accion: 'Va en el paso uno. Sigue losartán 100 y amlodipino 10.', porque: 'La hoja evita inventar una combinación nueva cada vez.' },
      { titulo: 'Escribe la fecha', accion: 'Control de presión en un mes y laboratorio por el cambio de losartán.', porque: 'Un paso sin fecha se convierte en otro papel doblado.' },
    ],
    conclusion: 'Quien formula decide. Tú llegas con el paso ubicado, las dudas despejadas y la fecha propuesta. En una hoja que siguiera a la guía ESC, el paso siguiente sería sumar la tiazida, y también estaría bien.',
  },
  practica: {
    titulo: 'El celador de Yumbo', objetivo: [2, 3],
    enunciado: 'Vitaliano, de 61 años, cuida una bodega en Yumbo. Toma losartán de 100 mg y amlodipino de 10 mg desde enero. En marzo tuvo 148 sobre 90 y en mayo, 150 sobre 88. En las dos notas dice «continuar igual». Hoy, en junio, tiene 149 sobre 90. Lo mides dos veces. Toma todo, no tiene enfermedad del riñón y su potasio es de 4,3. Usa la misma hoja del ejemplo de Norberta.',
    preguntas: [
      '¿Hay inercia terapéutica? Explica en qué te basas.',
      '¿En qué paso va y cuál sigue?',
      'Escribe el mensaje para su médica en tres renglones.',
    ],
    pistas: [
      'Cuenta cuántas veces estuvo por encima de la meta y qué se decidió.',
      'Compara sus dosis con el paso dos.',
      'El último renglón lleva una fecha.',
    ],
    solucion: [
      'Sí. Lleva tres medidas altas en cuatro meses, toma lo formulado y en las notas no aparece ninguna razón para no cambiar.',
      'Va en el paso dos. Sigue agregar hidroclorotiazida de 25 mg, con sodio, potasio y creatinina a las pocas semanas.',
      'Podría ser así. Uno: 148, 150 y 149 de sistólica desde marzo, medidas bien y con buena adherencia. Dos: está en el paso dos de la hoja; sigue hidroclorotiazida de 25 mg, sin contraindicación que yo vea. Tres: ¿lo citamos en cuatro semanas con laboratorio?',
    ],
  },
  caso: {
    titulo: 'La hoja y la prueba de embarazo', objetivo: [4, 1],
    contexto: 'Enelia, de 29 años, llega con 146 sobre 92 y una fórmula nueva: losartán de 50 mg y amlodipino de 5 mg, el paso uno de la hoja. Mientras espera, le cuenta a su hermana que tiene dos semanas de retraso y que ayer la prueba le salió positiva. Se siente bien.',
    pregunta: '¿Qué haces con esa fórmula?',
    opciones: [
      { texto: 'La entregas completa, porque es el paso uno del protocolo', correcta: false, retro: 'El protocolo se escribió para la mayoría. Con un embarazo, el losartán puede dañar al bebé.' },
      { texto: 'La guardas y le dices que vuelva cuando nazca el bebé', correcta: false, retro: 'Quedaría sin tratamiento y sin control justo cuando más vigilancia necesita.' },
      { texto: 'No entregas el losartán y llamas ya a quien la formuló', correcta: true, retro: 'Eso es. La hoja no sabía del embarazo; tú sí. Queda pendiente un cambio de tratamiento y un control prenatal, hoy.' },
    ],
  },
  errores: [
    { error: 'Creer que el protocolo le quita criterio al profesional.', correccion: 'Resuelve lo que se repite y te deja tiempo para reconocer a quien se sale de la hoja.' },
    { error: 'Llamar inercia a toda visita sin cambio de fórmula.', correccion: 'Puede haber una decisión compartida o un trabajo de adherencia [1]. Busca la decisión y la fecha.' },
    { error: 'Copiar la hoja de otro país porque se ve más moderna.', correccion: 'Cada país la adapta a los medicamentos que tiene [2]. Una combinación que no se consigue no baja la presión.' },
    { error: 'Subir un paso sin repetir la medida ni preguntar si toma el tratamiento.', correccion: 'Primero se confirma el número y la toma. Después se sube.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Explica con la panadería la diferencia entre guía, protocolo y ruta.', respuesta: 'La guía es el libro que explica por qué la masa funciona. El protocolo es la receta pegada en la pared. La ruta es quién amasa, quién hornea y a qué hora.' },
    { objetivo: 2, pregunta: 'Da dos razones por las que una visita sin cambio de fórmula no sería inercia.', respuesta: 'Que la persona haya decidido no intensificar, o que ese día se haya trabajado la adherencia o los hábitos, con una fecha para revisar.' },
    { objetivo: 3, pregunta: '¿En qué se separan la ESC y la Sociedad Europea de Hipertensión después del paso uno?', respuesta: 'La ESC suma un tercer fármaco en dosis baja y luego sube las dosis. La otra sube primero los dos y después suma el tercero.' },
    { objetivo: 4, pregunta: 'Nombra tres personas para las que no usarías la hoja sola.', respuesta: 'Una mujer embarazada, una persona frágil y alguien con enfermedad renal o potasio alto. También quien ya toma tres fármacos en dosis plenas.' },
  ],
  resumen: [
    'La inercia terapéutica es no actuar cuando la meta no se cumple. Esperar también es decidir.',
    'La guía dice qué funciona, el protocolo dice qué paso sigue y la ruta dice quién lo hace.',
    'Casi todas las hojas empiezan con dos fármacos. Cambia el orden de los pasos siguientes.',
    'Embarazo, fragilidad, riñón enfermo, potasio alto y emergencias se salen de la hoja.',
    'Cada visita termina con una decisión y una fecha.',
  ],
  referencias: [inercia, ordunez, zeniodi, giacona, rosende, jaffe, lowe],
  keywords: ['inercia terapéutica', 'protocolo de hipertensión', 'algoritmo de tratamiento', 'HEARTS en las Américas', 'guía ESC 2024', 'guía AHA 2025', 'ruta de atención cardiovascular', 'control de la presión arterial'],
};
