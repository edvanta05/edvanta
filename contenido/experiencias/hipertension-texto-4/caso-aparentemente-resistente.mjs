/**
 * Clase 26. El caso de Servando es ficticio, igual que las demás personas.
 *
 * Texto completo: Faconti 2025, Giacona 2026, Zeniodi 2026 y Awdishu 2025 (KDIGO 2024 para farmacéuticos).
 * Solo resumen: Durand 2017, Georgianos 2020 (resistencia en enfermedad renal), CLICK, AMBER y la comparación indirecta de finerenona y espironolactona.
 * La filtración de Servando se calculó con la ecuación CKD-EPI de 2021: hombre, 62 años, creatinina de 1,9, da 39.
 */
import { faconti, georgianos, awdishu, durand, zeniodi, amber, finerenonaTrh, click, giacona } from './fuentes.mjs';

export default {
  titulo: 'Caso: HTA aparentemente resistente en un paciente con diabetes y enfermedad renal crónica',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy cierras la unidad cuatro con un solo caso, desde el mostrador hasta el resultado. Una remisión dice «hipertensión resistente». Tú vas a buscar por dónde se está metiendo el agua antes de que alguien cambie todo el techo.' },
  objetivo: 'El objetivo de esta clase es que puedas revisar de principio a fin a una persona con diabetes, riñón enfermo y presión que no baja, y llevarle a su médica un plan corto, seguro y en orden.',
  gancho: {
    titulo: 'El hombre de los techos',
    texto: 'Servando arregla techos en Istmina, donde llueve casi todos los días. Tiene sesenta y dos años, diabetes y el riñón enfermo. Hoy llega con una carpeta mojada en las esquinas. La remisión dice «hipertensión resistente, 168 sobre 92 con tres fármacos». Debajo hay una fórmula nueva de espironolactona. Se sienta con cuidado, porque le duele el hombro. «A mí me dicen que esto ya no tiene arreglo. ¿Usted también cree eso?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales de la salud revisan información en un portátil y toman notas en una libreta.',
      pie: 'Un caso con varios problemas se ordena mejor entre dos. Una libreta y una lista valen más que la memoria.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/arterias-del-pie-con-calcio-en-radiografia.webp', ancho: 1400, alto: 968, credito: { fuente: 'Nigris L, Pattis P, Lombardi A, et al. Diagnostics (Basel). 2026;16(18):3064, figura 1', url: 'https://doi.org/10.3390/diagnostics16183064', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A. Se convirtió a formato web.' },
      alt: 'Radiografía del tobillo y el pie de lado. Dos flechas señalan arterias que se ven como líneas blancas paralelas.',
      pie: 'Arterias del pie con calcio en la pared: se ven como los rieles de un tren. Pertenecen a un deportista, no a alguien como Servando. Cuando esto pasa en el brazo, la arteria no se deja aplastar por el brazalete y la presión puede salir más alta de lo que es.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/nodulos-en-dos-filtros-de-un-rinon-diabetico.webp', ancho: 787, alto: 591, credito: { fuente: 'Lim CTS, Nordin NZ, Fadhlina NZ, et al. BMC Nephrol. 2019;20:22, figura 1', url: 'https://doi.org/10.1186/s12882-019-1203-7', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Dos filtros del riñón al microscopio, uno al lado del otro, casi llenos de material rosado. Una flecha señala un nódulo y otra, un depósito más oscuro.',
      pie: 'Dos filtros del riñón de una mujer de 45 años con diabetes tipo 2 y muchos años sin tratamiento constante. Los rótulos están en inglés: la flecha de encima señala los nódulos de cicatriz y la otra, un depósito que tapa el paso. Un filtro así ya no se recupera. Por eso se cuida el que queda.',
    },
  ],
  activacion: [
    {
      pregunta: 'Hay un charco en la mitad de la sala. ¿Eso te dice dónde está el hueco del techo?',
      respuesta: 'No. El agua entra por un lado, corre por la viga y cae en otro. La presión alta es el charco. Falta encontrar por dónde entra.',
    },
    {
      pregunta: 'De memoria: ¿qué cuatro cosas se revisan antes de aceptar la palabra «resistente»?',
      respuesta: 'La medida, la presión en casa, si de verdad toma los tres, y las dosis con lo que pueda estar subiendo la presión.',
    },
  ],
  objetivos: [
    'Comprobar una remisión de hipertensión resistente con datos propios.',
    'Encontrar las causas que mantienen alta la presión y decir cuánto pesa cada una.',
    'Decidir si la espironolactona es segura con esa filtración y ese potasio.',
    'Escribir un plan en orden, con responsables, exámenes y fechas.',
  ],
  conceptos: [
    { icono: 'Puzzle', termino: 'Resistencia aparente', definicion: 'Presión alta con tres fármacos en la fórmula, cuando todavía no se sabe si la medida y la toma son correctas [1].' },
    { icono: 'CalendarClock', termino: 'Días cubiertos', definicion: 'Porcentaje de días en que la persona tuvo el medicamento en su casa, según lo que reclamó.' },
    { icono: 'FlaskConical', termino: 'Margen de potasio', definicion: 'Lo que falta entre el potasio de hoy y el valor en que hay que frenar. Con el riñón enfermo es más estrecho.' },
  ],
  mapa: {
    centro: 'Servando, 168 sobre 92',
    ramas: [
      { titulo: 'La medida', icono: 'Gauge', nodos: ['Brazalete pequeño', 'Siete días en casa'] },
      { titulo: 'La toma', icono: 'Pill', nodos: ['Losartán: sí', 'Amlodipino: sí', 'Diurético: casi nunca'] },
      { titulo: 'La bolsa', icono: 'Search', nodos: ['Naproxeno diario', 'Antigripal'] },
      { titulo: 'El riñón', icono: 'Droplets', nodos: ['Filtración de 39', 'Potasio de 4,9', 'Albúmina de 430'] },
    ],
  },
  secciones: [
    {
      titulo: 'El charco y el hueco',
      parrafos: [
        '«¿Usted cambia un techo entero porque hay un charco?», le preguntas. Se ríe por primera vez. «Yo me subo primero. Casi siempre es una sola teja corrida». Hagan lo mismo aquí. La palabra «resistente» llegó escrita en la remisión, pero nadie anotó cómo la comprobaron. En las personas con el riñón enfermo la resistencia verdadera es dos o tres veces más frecuente que en las demás [2]. Eso obliga a tomarla en serio. No obliga a creerla sin mirar.',
        'Empiezas por el brazo. Es grueso, de cargar láminas toda la vida, y el brazalete del consultorio era el mediano. Con uno grande, sentado, en silencio y con el brazo descubierto, marca **156 sobre 88**. Doce puntos se fueron con solo medir bien [1].',
        'Es más de lo que suele bajar un medicamento solo, y a él le iban a sumar uno para tratar ese error. Le prestas el tensiómetro con el brazalete correcto por siete días. También le tocas los pulsos de los pies, porque con diabetes las arterias pueden endurecerse con calcio, y eso también engaña al aparato [1].',
      ],
    },
    {
      titulo: 'La tableta que no sube al techo',
      parrafos: [
        'A la semana vuelve con la hoja. El promedio en la casa es de **148 sobre 83**. El límite allí es de 135 sobre 85 [1]. Así que sí está alta. La teja corrida existe, pero el hueco es más pequeño de lo que decía la remisión.',
        'Sigues con las dosis. Losartán de 100 y amlodipino de 10: las dos completas. Por ahí no hay nada que subir, y conviene saberlo antes de buscar en otro lado. Con albúmina en la orina, el losartán es justo el que no se toca [3].',
        'Miras el registro de entregas. En seis meses reclamó seis veces el losartán y seis veces el amlodipino. La hidroclorotiazida, solo dos. Dos cajas de treinta para ciento ochenta días: tuvo diurético **uno de cada tres días**. No lo regañas. Le muestras el papel y esperas.',
        '«Es que esa me pone a orinar a cada rato», dice mirando al piso. «Y yo estoy a seis metros de altura. No me puedo bajar cada media hora». Ahí está la explicación, y es buena. En los estudios, cerca de una de cada tres personas con resistencia aparente no toma el tratamiento completo [4]. Detrás suele haber una razón así de concreta. Servando no tenía tres fármacos. Tenía dos, y a ratos.',
      ],
    },
    {
      titulo: 'Lo que trae en la mochila',
      parrafos: [
        'Falta el hombro. «¿Y para ese dolor qué toma?». Saca una tira de naproxeno de 500. Dos al día, desde hace cuatro meses. También un antigripal con descongestivo, cuando se moja. Los dos suben la presión [1]. Los dos le llegaron sin fórmula.',
        'El naproxeno le pega por tres lados. Hace retener sal, así que la presión sube. Le quita sangre al riñón, que ya filtra poco. Y empuja el potasio, que con el losartán tiende a subir. KDIGO lo pone entre los primeros medicamentos que se revisan cuando la creatinina o el potasio se mueven [3].',
        'Sus exámenes son de hace diez días: creatinina de 1,9, filtración de 39, potasio de **4,9** y albúmina de 430 miligramos por gramo. Léelos junto con la tira de naproxeno. Ese 4,9 no es solo de su riñón. Una parte se la puede estar poniendo él, dos veces al día. Se lo dices sin acusar: «Esta tira le está peleando a las otras tres». Se queda mirándola. «Y yo que se la recomendé a mi cuñado», contesta.',
      ],
    },
    {
      titulo: 'La fórmula que hoy se queda en la carpeta',
      parrafos: [
        'La espironolactona es el cuarto fármaco habitual, y quien la formuló pensó bien con los datos que tenía. Pero mira el margen. La posición británica la usa si el potasio está **por debajo de 4,5** y la filtración pasa de 30 [1]. Las guías europeas aceptan desde 30, y piden mucha cautela con menos de 45 o con potasio de 4,5 en adelante [5]. Servando tiene 39 y 4,9. Entra por la filtración y se queda en la puerta por el potasio.',
        'Hay un estudio con gente muy parecida a él: filtración de 25 a 45, potasio entre 4,3 y 5,1. Todos recibieron espironolactona. A las doce semanas, una de cada tres personas **ya no la tomaba**, muchas de ellas por el potasio [6,7]. Con un fármaco que atrapa el potasio en el intestino, la dejaron menos: una de cada siete. Es una salida para después, si de verdad hace falta.',
        '¿Y la finerenona? Protege el riñón de alguien con diabetes y albúmina, y sube menos el potasio, aunque baja menos la presión [7]. Pero también pide empezar con un potasio normal y vigilarlo [3]. Con 4,9 y un naproxeno encima, tampoco es para hoy. Primero se quita la gotera.',
      ],
    },
    {
      titulo: 'Tres renglones para la médica',
      parrafos: [
        'La llamas con la hoja al frente. No le dices que se equivocó. Le cuentas lo que viste desde el techo. Uno: con brazalete grande marca 156, y en la casa promedia 148 sobre 83. Dos: toma losartán y amlodipino, pero casi nunca el diurético, porque trabaja en altura. Tres: lleva cuatro meses con naproxeno y tiene el potasio en 4,9.',
        'Y le propones, en orden. **Suspender el naproxeno** y buscar otra salida para el hombro. **Rescatar el diurético**, cambiándolo por clortalidona en dosis baja. Funciona con el riñón enfermo, siempre con laboratorio [8]. Guardar la espironolactona. Repetir potasio y creatinina entre las dos y las cuatro semanas [3].',
        '«¿Y si le sube la creatinina?», pregunta ella. Es una buena duda. Un poco puede subir, y no obliga a parar. Si sube un 30 % o más, se busca la causa: deshidratación, otro antiinflamatorio o una arteria del riñón estrecha [3]. Lo dejan escrito, para que nadie se asuste ni se confíe.',
        'Ella está de acuerdo y agrega algo tuyo que habías dejado para el final: un **iSGLT2**, que KDIGO recomienda en diabetes con filtración de 20 o más [3]. Pero no el mismo día. Con dos fármacos que hacen orinar, en alguien que suda al sol, conviene empezar uno, medir, y luego el otro.',
      ],
    },
    {
      titulo: 'Deja de llover adentro',
      parrafos: [
        'Queda el problema de los seis metros. Lo resuelven entre los dos. La clortalidona a las cinco de la mañana, apenas se levanta. Cuando llega a la obra, lo más fuerte ya pasó. Los días de mucho calor lleva agua. Si le da vómito o diarrea, te llama antes de tomarse nada. Para el hombro consiguió terapia y acetaminofén.',
        'A las cuatro semanas, el potasio está en 4,5 y la creatinina, en 2,0. Subió un 5 %, muy lejos del 30 que preocupa [3]. En la casa promedia **131 sobre 77**. La meta es bajar de 130 sobre 80 [9], y para allá va. La médica empezó entonces la dapagliflozina. En la carpeta tachó la palabra «resistente» y escribió al lado «aparente».',
        '¿Y si no hubiera bajado? Entonces sí. Con medida correcta, toma completa y sin naproxeno, sería resistencia de verdad. Tocaría buscar aldosteronismo y pensar otra vez en la espironolactona, con un potasio más bajo y la cabeza más tranquila. Ese camino no se perdió. Quedó esperando.',
        'Servando pasó una tarde de aguacero a dejarte una teja de zinc. «Por si acaso», dijo. Miró al techo del servicio, por costumbre, y señaló una esquina. «Ahí van a tener problemas en noviembre». Mañana alguien te va a mostrar una fórmula nueva y una cifra que asusta. Antes de moverla, súbete a mirar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Las goteras de Servando',
      alt: 'Tabla con cuatro hallazgos del caso, cómo se comprobó cada uno y qué se hizo.',
      columnas: ['Hallazgo', 'Cómo se supo', 'Qué se hizo'],
      filas: [
        ['Brazalete pequeño', 'De 168 a 156 con el grande', 'Se dejó anotado el tamaño'],
        ['Casa alta, pero menos', 'Siete días: 148/83', 'Se usó como punto de partida'],
        ['Diurético sin tomar', '2 cajas en 6 meses', 'Otro diurético y otra hora'],
        ['Naproxeno y antigripal', 'La mochila sobre la mesa', 'Se suspendieron con la médica'],
      ],
      nota: 'Caso ficticio. Ningún hallazgo solo explicaba los 168.',
      fuente: 'Datos del caso, que es ficticio.',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Lo que el naproxeno le hacía al tratamiento',
      alt: 'Esquema de los tres efectos del naproxeno en una persona con losartán y riñón enfermo: retiene sal, reduce el riego del riñón y sube el potasio.',
      origen: 'Naproxeno dos veces al día',
      nodos: [
        { icono: 'Droplets', titulo: 'Retiene sal', efecto: 'Sube la presión', texto: 'Le gana al diurético, y él casi no lo tomaba.', tono: 'alerta' },
        { icono: 'Activity', titulo: 'Riega menos el riñón', efecto: 'Baja la filtración', texto: 'Con losartán encima, el riñón queda sin defensa.', tono: 'alto' },
        { icono: 'FlaskConical', titulo: 'Guarda potasio', efecto: 'Cierra el margen', texto: 'Con 4,9 ya no cabía la espironolactona.', tono: 'alto' },
      ],
      resultado: 'Quitarlo ayuda a la presión, al riñón y al potasio a la vez.',
      fuente: 'Elaborado con las referencias [1,3].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: '¿Cabe hoy la espironolactona?',
      alt: 'Tabla que compara los límites de filtración y potasio de dos documentos con los valores de Servando.',
      columnas: ['Documento', 'Filtración', 'Potasio', 'Servando: 39 y 4,9'],
      filas: [
        ['Británico e irlandés', 'Más de 30', 'Menos de 4,5', 'No por el potasio'],
        ['Guías europeas', '30 o más', 'Cautela desde 4,5', 'Mucha cautela por los dos'],
      ],
      nota: 'La ESC de 2024 y la ESH de 2023 se leyeron en un artículo que las compara.',
      fuente: 'Elaborada con las referencias [1,5].',
    },
    {
      tipo: 'grafico', despuesDe: 6, titulo: 'De la remisión a la cuarta semana',
      alt: 'Gráfico de barras con la presión sistólica de Servando: 168 en la remisión, 156 con el brazalete grande, 148 en casa y 131 en casa a las cuatro semanas.',
      eje: 'Presión sistólica, en milímetros de mercurio',
      barras: [
        { etiqueta: 'Remisión', valor: 168, rotulo: '168', tono: 'alto' },
        { etiqueta: 'Brazalete grande', valor: 156, rotulo: '156', tono: 'alerta' },
        { etiqueta: 'Casa, siete días', valor: 148, rotulo: '148', tono: 'alerta' },
        { etiqueta: 'Casa, cuatro semanas', valor: 131, rotulo: '131', tono: 'bien' },
      ],
      nota: 'Las dos primeras son del consultorio y las otras, de la casa. Los primeros 20 puntos se fueron antes de cambiar un solo medicamento.',
      fuente: 'Datos del caso, que es ficticio.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'recuerda', titulo: 'Un cambio, una fecha',
      texto: 'Con el riñón enfermo, los fármacos que mueven agua y potasio se empiezan de uno en uno. Así, si algo se altera, sabes cuál fue.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Con lo que sabes al terminar esta sección, ¿Servando tiene hipertensión resistente?',
      opciones: [
        { texto: 'Sí, porque está alta en casa y le formularon tres fármacos', correcta: false, retro: 'Se los formularon, pero uno casi no lo toma. La fórmula no es lo mismo que el tratamiento.' },
        { texto: 'No se puede afirmar: está alta, pero solo toma dos de los tres', correcta: true, retro: 'Eso es. La presión alta es real. La resistencia todavía no está probada.' },
        { texto: 'No, porque su presión es normal con el brazalete correcto', correcta: false, retro: 'Bajó doce puntos, pero 156 en consulta y 148 en casa siguen siendo altas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Si solo pudieras corregir una cosa hoy, ¿cuál quitaría más peso al riñón, al potasio y a la presión a la vez?',
      opciones: [
        { texto: 'El naproxeno diario, porque empeora las tres cosas', correcta: true, retro: 'Correcto. Es la única corrección que mejora presión, filtración y potasio al mismo tiempo.' },
        { texto: 'El antigripal, porque lleva un descongestivo que aprieta', correcta: false, retro: 'También sale, pero lo usa a ratos y no toca el potasio.' },
        { texto: 'El amlodipino, porque lleva mucho tiempo con la dosis alta', correcta: false, retro: 'Lo toma bien y le está sirviendo. No daña el riñón ni sube el potasio.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La médica pregunta: «¿Y si empezamos hoy clortalidona, dapagliflozina y finerenona, para no perder tiempo?». ¿Qué le propones?',
      opciones: [
        { texto: 'Empezar las tres, porque todas protegen el riñón', correcta: false, retro: 'Si en dos semanas sube la creatinina o el potasio, nadie sabrá cuál fue. Y podría deshidratarse.' },
        { texto: 'No empezar ninguna hasta que lo vea el nefrólogo', correcta: false, retro: 'Seguiría con 148 en casa y sin diurético. Hay un paso seguro que se puede dar hoy.' },
        { texto: 'Empezar una, medir en dos a cuatro semanas y seguir', correcta: true, retro: 'Así es. No se pierde tiempo: se gana saber qué hizo cada una.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Comprueba el margen',
      texto: 'Busca en la monografía de losartán qué otros medicamentos suben el potasio. Compara la lista con la mochila de Servando.',
      boton: 'Ver losartán', ruta: '/vademecum/losartan',
    },
    {
      titulo: 'Repite la revisión con otra persona',
      texto: 'Abre el caso de diabetes tipo 2 y revísalo con el mismo orden: medida, toma, bolsa y riñón.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-2',
    },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta de los días cubiertos',
    enunciado: 'Teófila, de 59 años, vende empanadas de cambray en Cisneros. Su fórmula dice telmisartán de 80, amlodipino de 10 e indapamida de 1,5, una de cada uno al día. En los últimos 120 días reclamó cuatro cajas de 30 de telmisartán, dos de amlodipino y cuatro de indapamida. En casa promedia 150 sobre 92. Tiene diabetes, filtración de 58 y potasio de 4,2. La remiten por «resistente».',
    pasos: [
      { titulo: 'Convierte cajas en días', accion: 'Cuatro cajas son 120 tabletas; dos cajas son 60.', porque: 'Los días cubiertos se cuentan fármaco por fármaco. Un promedio de los tres esconde el problema.' },
      { titulo: 'Saca el porcentaje', accion: 'Telmisartán e indapamida, 100 %. Amlodipino, 60 entre 120: 50 %.', porque: 'Ya sabes por cuál preguntar.' },
      { titulo: 'Pregunta con el dato en la mano', accion: '«Con esta le pasa algo, ¿verdad?». Se le hinchan los pies y se la toma un día sí y otro no.', porque: 'Una pregunta precisa y amable recibe una respuesta precisa.' },
      { titulo: 'Nombra el problema', accion: 'Resistencia aparente por un efecto molesto que nadie había preguntado.', porque: 'La presión alta es real. La causa no es falta de fármacos.' },
      { titulo: 'Propón un paso', accion: 'Bajar el amlodipino a 5 todos los días y medir en casa en tres semanas.', porque: 'La hinchazón depende de la dosis. Y cinco diarios pueden servir más que diez a medias.' },
    ],
    conclusion: 'Una resta y una división evitaron un cuarto fármaco. Reclamar no prueba que se tome, pero no reclamar prueba que faltó.',
  },
  practica: {
    titulo: 'Los siete días de Elpidia', objetivo: [1, 3],
    enunciado: 'Elpidia, de 68 años, cose uniformes en Neira. Tiene diabetes, filtración de 33 y potasio de 4,4. Toma valsartán de 320, amlodipino de 10 y clortalidona de 25, y las cajas cuadran al 100 %. No toma antiinflamatorios, ni descongestivos, ni sustitutos de la sal. Midió su presión siete días con el brazalete correcto. Las sistólicas fueron 152, 149, 155, 151, 147, 153 y 150. Las diastólicas estuvieron todas entre 82 y 88. Le formularon espironolactona de 25.',
    preguntas: [
      'Calcula el promedio de las sistólicas. ¿La resistencia es aparente o verdadera?',
      '¿Cabe la espironolactona según cada documento de la tabla?',
      '¿Qué examen propones antes de la primera tableta y cuáles después?',
    ],
    pistas: [
      'Suma las siete y divide entre siete.',
      'Compara 33 y 4,4 con cada fila.',
      'Recuerda qué examen se daña si ya empezó la espironolactona.',
    ],
    solucion: [
      'La suma es 1.057 y el promedio, 151. Está por encima de 135 en casa, con tres fármacos en dosis plenas, buena toma y sin sustancias. Es resistencia verdadera.',
      'Cabe por los dos: la filtración pasa de 30 y el potasio está por debajo de 4,5. Pero con menos de 45 de filtración pide cautela, y lo sensato es empezar bajo, por ejemplo con 12,5.',
      'Antes, aldosterona y renina. Después, potasio y creatinina entre la primera y la segunda semana, y otra vez a las cuatro. Si no puede hacerse esos exámenes a tiempo, no es seguro empezarla.',
    ],
  },
  caso: {
    titulo: 'El segundo aguacero', objetivo: [2, 4],
    contexto: 'Dos meses después, Servando llama. Lleva dos días con diarrea por un agua mala. Se siente débil y mareado al pararse. Orina poco. Toma losartán, amlodipino, clortalidona, dapagliflozina y metformina. Quiere saber si se los toma hoy «para que no se le suba».',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que los tome todos, porque el tratamiento no se puede dejar ni un solo día', correcta: false, retro: 'Hoy está perdiendo agua. Con esos fármacos encima, el riñón puede dejar de filtrar.' },
      { texto: 'Que lo valoren hoy, y que no tome más antes de hablar con el médico', correcta: true, retro: 'Eso es. Mareo, poca orina y riñón enfermo piden valoración el mismo día. Varios de esos fármacos se pausan durante la deshidratación, y el médico dice cuáles y hasta cuándo.' },
      { texto: 'Que suspenda todos y los retome cuando sienta que ya tiene fuerzas', correcta: false, retro: 'Pausar algunos es correcto, pero no así. Sin valoración ni fecha, puede empeorar en casa o no volver a tomarlos.' },
    ],
  },
  errores: [
    { error: 'Creer en la palabra «resistente» porque ya viene escrita.', correccion: 'Comprueba la medida, la casa y la toma. Cerca de una de cada tres personas no toma el tratamiento completo [4].' },
    { error: 'Contar los fármacos de la fórmula y no los que se reclaman.', correccion: 'Los días cubiertos se sacan uno por uno. A Servando le faltaba el diurético dos de cada tres días.' },
    { error: 'Entregar espironolactona mirando solo la filtración.', correccion: 'El potasio decide tanto como el riñón. Desde 4,5 pide mucha cautela [5].' },
    { error: 'Regañar por no tomar el diurético.', correccion: 'Pregunta por el trabajo y el horario. Muchas veces se arregla cambiando la hora y no a la persona.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuántos puntos se fueron antes de cambiar un medicamento, y por qué?', respuesta: 'Veinte. Doce por usar el brazalete correcto y ocho al medir en casa, con calma y durante siete días.' },
    { objetivo: 2, pregunta: 'Alguien reclamó 3 cajas de 30 en 180 días. ¿Qué porcentaje de días tuvo cubiertos?', respuesta: 'Noventa entre ciento ochenta: el 50 %.' },
    { objetivo: 3, pregunta: '¿Por qué un potasio de 4,9 frenó la espironolactona de Servando?', respuesta: 'Porque su margen era muy corto y el riñón filtraba 39. Además tomaba naproxeno, que lo sube. En personas parecidas, una de cada tres ya no la tomaba a las doce semanas.' },
    { objetivo: 4, pregunta: 'Di en orden los pasos del plan de Servando.', respuesta: 'Quitar el naproxeno, cambiar el diurético y su hora, medir potasio y creatinina entre dos y cuatro semanas, y luego empezar el iSGLT2.' },
    { objetivo: 4, pregunta: '¿Qué habría que hacer si con todo corregido la presión siguiera alta?', respuesta: 'Reconocer la resistencia verdadera, buscar aldosteronismo y otras causas, y volver a pensar en un cuarto fármaco con el potasio más bajo.' },
  ],
  resumen: [
    'La palabra «resistente» se comprueba, aunque venga escrita en la remisión.',
    'Medida, casa, toma y bolsa, en ese orden. Cada una puede esconder varios puntos.',
    'Los días cubiertos se calculan fármaco por fármaco.',
    'Con filtración de 39 y potasio de 4,9, la espironolactona espera.',
    'En el riñón enfermo se hace un cambio, se mide, y después se hace el otro.',
  ],
  referencias: [faconti, georgianos, awdishu, durand, zeniodi, amber, finerenonaTrh, click, giacona],
  keywords: ['caso de hipertensión resistente', 'hipertensión diabetes y riñón', 'resistencia aparente', 'naproxeno y presión alta', 'potasio y espironolactona', 'clortalidona en enfermedad renal', 'días cubiertos', 'farmacia clínica'],
};
