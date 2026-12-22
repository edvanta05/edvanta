/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central.
 *
 * Texto completo (las partes que se citan): Beuschlein 2024 (guía europea y estadounidense
 * de insuficiencia suprarrenal por corticoides), Boncompagni 2023 y Davies 2027 (consenso ADA/EASD 2026).
 * Solo el resumen: Berg 2024, Chun 2025, Wei 2025, Calvo 2023 y de Boer 2022
 * (este último, como en la clase del riñón).
 *
 * El producto fraudulento es inventado y no lleva nombre ni marca. Sus componentes ocultos
 * son los que se han encontrado en productos reales según Chun 2025.
 * El calendario y el orden de los cambios son propuestas de esta clase.
 *
 * Cálculos rehechos aparte (CKD-EPI 2021, hombre de 67 años):
 *   creatinina 1,5: TFG 50,7 (51). 1,9: TFG 38,2 (38). 1,6: TFG 46,9 (47).
 *   De 51 a 38 baja 13, el 25 %. De 1,5 a 1,9 la creatinina sube el 27 %.
 *   104 kg con 1,70 m: IMC 36,0. De 97 a 104 kg: 7 kg. Metformina 850 × 2 = 1.700 mg.
 * Los casos son inventados.
 */
export default {
  titulo: 'Caso integrador: DM2 con enfermedad cardiorrenal, obesidad, polifarmacia y uso de un producto fraudulento',
  estiloCitas: 'vancouver',
  duracion: '15 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida a la última clase de esta unidad del Curso de Farmacoterapia de la Diabetes. Esta vez no hay tema nuevo. Hay una persona. Trae el corazón, el riñón, el peso, ocho cajas y un secreto que ni él sabe que guarda. Vas a usar todo lo que aprendiste, en el orden en que la vida lo pide. Ve despacio y anota tus respuestas antes de leer las mías.' },
  objetivo: 'Al terminar vas a poder separar lo que se debe a la enfermedad de lo que está causando un producto, y armar un plan en el que lo urgente va primero.',
  gancho: {
    titulo: 'Ocho cajas y un tarro verde',
    texto: 'Jairo tiene 67 años y conduce un bus escolar. Llega con su esposa y una fórmula nueva: insulina glargina y el doble de furosemida. En cuatro meses su glicosilada pasó de **7,3 a 9,8 %**, subió siete kilos y la presión está en 162 sobre 94. «Y eso que ya no me duelen las rodillas», dice contento. Su esposa lo mira. Luego saca del bolso un tarro verde, de cápsulas naturales, que él toma desde hace casi cuatro meses. ¿Despachas la fórmula?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica de bata muestra un pastillero a un hombre mayor de gafas, los dos sentados a una mesa.',
      pie: 'La bolsa completa sobre la mesa y diez minutos sin afán. Así se encuentran las cosas que no están en la fórmula.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/rodilla-con-artrosis-en-radiografia.webp', ancho: 705, alto: 367,
      alt: 'Dos radiografías de rodilla lado a lado. La de la derecha tiene flechas azules y verdes en los bordes del hueso y una flecha roja en el espacio entre los huesos.',
      pie: 'A la izquierda, una rodilla sana. A la derecha, una con artrosis: las flechas de colores señalan puntas de hueso en los bordes y la roja, un **espacio más angosto**. Duele de verdad. Quien compra un tarro para esto no es ingenuo: está cansado de que le duela.',
      credito: { fuente: 'Tiulpin A, Saarakkala S. Diagnostics (Basel). 2020;10(11):932, figura 1', url: 'https://doi.org/10.3390/diagnostics10110932', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/estrias-por-corticoide-oculto.webp', ancho: 650, alto: 869,
      alt: 'Abdomen de una persona acostada, con muchas rayas rojizas y moradas en la piel, junto a la bata y los cables del hospital.',
      pie: 'El abdomen de una mujer de 58 años que tomaba un suplemento para las articulaciones. Las rayas rojizas son **estrías recientes**. El suplemento tenía dexametasona y la etiqueta no lo decía. A veces la pista está debajo de la camisa.',
      credito: { fuente: 'Berg EA, Dao L, Yu R, et al. JCEM Case Rep. 2023;2(1):luad154, figura 2', url: 'https://doi.org/10.1210/jcemcr/luad154', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de seguir, haz una lista: ¿qué dos medicamentos podrían quitar el dolor de rodillas y, al mismo tiempo, subir la glucosa, la presión y el peso?',
      respuesta: 'Un corticoide sube la glucosa, la presión y el peso. Un antiinflamatorio sube la presión y hace retener líquidos. Si pensaste en esos dos, ya vas por delante de la fórmula.',
    },
  ],
  objetivos: [
    'Relacionar un cambio brusco en varias cifras con un producto que no está en la fórmula.',
    'Explicar por qué un corticoide oculto no se suspende de golpe y a dónde se remite a la persona.',
    'Ordenar un plan con lo que va hoy, lo que va este mes y lo que espera.',
    'Anticipar lo que cambia en la glucosa y la presión cuando se retira el producto.',
    'Reconocer una crisis suprarrenal y actuar.',
  ],
  conceptos: [
    { icono: 'Package', termino: 'Producto adulterado', definicion: 'Se vende como natural o suplemento y lleva escondido un medicamento. Funciona, y por eso la gente lo recomienda.' },
    { icono: 'Users', termino: 'Síndrome de Cushing', definicion: 'Lo que produce el exceso de corticoide: cara redonda, grasa en el abdomen, estrías rojizas, piel frágil, glucosa y presión altas. En una revisión lo tenían **12 de 16 personas** que tomaron un suplemento adulterado [1].' },
    { icono: 'Lock', termino: 'Insuficiencia suprarrenal', definicion: 'Las glándulas suprarrenales se **duermen** cuando el corticoide viene de afuera por semanas. Si se quita de golpe, el cuerpo se queda sin él [2].' },
    { icono: 'AlertTriangle', termino: 'Crisis suprarrenal', definicion: 'La forma grave: vómito, debilidad extrema, presión muy baja, a veces glucosa baja. Es una **urgencia** y se trata con hidrocortisona inyectada [2].' },
  ],
  secciones: [
    {
      titulo: 'Los números que se movieron juntos',
      parrafos: [
        'Pones las ocho cajas en fila. Metformina, glimepirida, losartán, amlodipino, furosemida, atorvastatina, aspirina y omeprazol. Jairo tuvo un infarto hace cinco años y tiene insuficiencia cardiaca. También enfermedad renal, con la albúmina de la orina en 380. Nada de eso es nuevo. Las cajas son las mismas de siempre y las toma bien: su esposa se las organiza.',
        'Entonces, ¿qué cambió? En su último control, hace cuatro meses, pesaba 97 kilos. Hoy pesa 104. La creatinina pasó de 1,5 a 1,9, así que la TFG bajó de 51 a **38**. El potasio está en 5,4. La presión, que estaba en 134 sobre 80, se disparó. Y la glucosa también.',
        'Una enfermedad que avanza suele hacerlo despacio, un número a la vez. Aquí se movieron cinco **al mismo tiempo**. Eso casi siempre tiene una sola causa, y conviene buscarla en lo último que entró a la casa. En este caso, un tarro verde que llegó poco después de aquel control. No tiene registro sanitario ni lote. La lista de ingredientes dice cúrcuma, ortiga y colágeno.',
        'Ahora mira la fórmula nueva. Insulina para la glucosa y más furosemida para la hinchazón. Es una respuesta lógica para quien no sabe del tarro. Es también la **cascada** que conociste al empezar la unidad: un medicamento para tapar lo que causa otro [3]. La fórmula no está mal hecha. Está hecha sin un dato, y ese dato lo tienes tú.',
      ],
    },
    {
      titulo: 'Lo que puede haber en el tarro',
      parrafos: [
        'No lo sabes, y conviene decirlo así. Lo que sí sabes es qué se ha encontrado en productos parecidos. En suplementos vendidos para las articulaciones han aparecido, sin declarar, **dexametasona y diclofenaco** [1]. Uno es un corticoide potente. El otro, un antiinflamatorio. Juntos quitan el dolor como pocas cosas. Por eso Jairo está contento.',
        'Los dos explican sus números, uno por uno. La dexametasona sube la glucosa, el apetito y la presión. A un hombre de 59 años con diabetes le pasó: se le descontroló mientras tomaba uno de estos suplementos [4]. El diclofenaco retiene líquidos y le quita sangre al riñón. Con losartán y furosemida completa el **trío** que ya conoces, el que aumenta las hospitalizaciones por daño renal [5].',
        'Le preguntas a la esposa si le ha notado algo más. «La cara, más redonda. Y unos morados en los brazos». Con permiso, Jairo se levanta la camisa. Hay estrías rojizas a los lados del abdomen. Él pensaba que eran de engordar.',
        'Y entonces te mira, un poco asustado, y dice lo que diría cualquiera: «Listo. Hoy mismo boto eso y no me tomo una más». **Detenlo**.',
      ],
    },
    {
      titulo: 'Por qué no puede botarlo hoy',
      parrafos: [
        'El cuerpo fabrica su propio corticoide, el cortisol. Si durante semanas recibe uno por fuera, las suprarrenales dejan de trabajar. Es como apagar la planta porque llega luz de la calle. Si un día se corta la calle, la planta **no arranca de inmediato**. El riesgo empieza después de unas tres o cuatro semanas de uso, y Jairo lleva casi cuatro meses [2].',
        'Ya le pasó a otra persona. Un hombre tomó un suplemento así durante 18 meses y lo dejó de un día para otro. Pasó cerca de un mes con dolor abdominal y vómito, y terminó necesitando un caminador. Tenía el **cortisol bajo**. Mejoró cuando le dieron hidrocortisona [6].',
        'Entonces hay dos peligros a la vez. Seguir tomando el tarro le daña el riñón. Dejarlo sin ayuda puede llevarlo a una crisis. La salida no está en el mostrador, está en un médico que lo vea **hoy**. Él puede cambiar ese corticoide desconocido por uno conocido, con dosis exacta, y bajarlo poco a poco. Así el tarro se retira el mismo día sin dejar a Jairo desprotegido.',
        'Llamas a la médica que firmó la fórmula. Le das cuatro datos: tarro sin registro desde hace casi cuatro meses, cara redonda y estrías, TFG de 51 a 38, potasio de 5,4. Hay un silencio corto. «No le despaches la insulina todavía. Mándamelo ya a urgencias, y con el tarro».',
      ],
    },
    {
      titulo: 'Cuando el tarro se va, los números bajan',
      parrafos: [
        'En el hospital le toman cortisol, creatinina y potasio. Le formulan un corticoide en dosis conocida, con un calendario para bajarlo, y acetaminofén para las rodillas. Tú guardas una foto del tarro y haces el reporte. El tarro queda allá, en una bolsa sellada.',
        'Ahora viene la parte que se olvida. Todo lo que el tarro subía va a **bajar**, y Jairo sigue tomando glimepirida. En la tercera semana amanece en 68. Es un aviso, y lo estabas esperando. Por eso habías acordado con la médica controles de glucosa todos los días y reducir la glimepirida apenas empezara a ceder. La médica también le pidió no manejar el bus hasta que las glucosas estuvieran quietas. Con ese riñón, además, es la caja que más fácil le baja el azúcar de más [8].',
        'La metformina también se corrige. Tomaba 1.700 miligramos al día. Con una TFG entre 30 y 44, el tope es de **1.000** [9]. Eso no podía esperar a que todo lo demás se arreglara, así que se bajó el primer día.',
        'Al mes, la creatinina está en 1,6 y la TFG en 47. El potasio, en 4,7. Pesa 100 kilos. Una parte del daño era del tarro y se devolvió. La otra parte, la de siempre, sigue ahí. Ahora sí se puede ver con claridad **qué necesita Jairo**.',
      ],
    },
    {
      titulo: 'El tratamiento que faltaba desde antes',
      parrafos: [
        'Quita el tarro de la historia y mira de nuevo. Un hombre con diabetes, insuficiencia cardiaca, albuminuria y un infarto. ¿Qué le falta? Un **iSGLT2**. Protege las dos cosas que tiene enfermas, y con una TFG de 47 se puede iniciar [8]. Llevaba años sin recibirlo, y el tarro no tuvo la culpa de eso.',
        'Se empieza la dapagliflozina sola, sin mover nada más ese día. Hay que revisar la furosemida, porque las dos sacan agua. Y Jairo recibe por escrito la regla de los días de enfermedad. En su caso lleva una línea extra: si vomita, **el corticoide no se suspende**. Va a urgencias.',
        'Dos meses después, con todo quieto, se habla del peso. La semaglutida le sirve por tres razones: el peso, el riñón y las arterias [8]. También se sube la atorvastatina, que estaba en 20. ¿Por qué no se hizo todo el primer día? Porque si a Jairo le da náusea, le sube la creatinina o se marea, hay que saber **a quién echarle la culpa**.',
        'A los seis meses pesa 95 kilos. La glicosilada va en 7,1 % y la presión, en 128 sobre 76. No usa insulina. No la necesitó nunca. Ya terminó el corticoide, con un examen que mostró que sus suprarrenales despertaron. Las rodillas le duelen algo. Camina en la piscina los martes y se echa un gel que consultó contigo antes de comprarlo. «Pregunté primero», dice, y pone la caja en el mostrador como quien entrega una tarea.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Jairo, antes y ahora',
      alt: 'Peso, presión, hemoglobina glicosilada, creatinina, TFG y potasio de Jairo hace cuatro meses y hoy, con lo que podría explicar cada cambio.',
      columnas: ['Dato', 'Hace 4 meses', 'Hoy', '¿Qué lo podría explicar?'],
      filas: [
        ['Peso', '97 kg', '104 kg', 'Corticoide: apetito y líquido. Antiinflamatorio: líquido'],
        ['Presión', '134/80', '162/94', 'Los dos'],
        ['HbA1c', '7,3 %', '9,8 %', 'Corticoide'],
        ['Creatinina', '1,5 mg/dL', '1,9 mg/dL', 'Antiinflamatorio, con losartán y furosemida'],
        ['TFG', '51', '38', 'Lo mismo'],
        ['Potasio', '4,8', '5,4', 'Antiinflamatorio con losartán'],
      ],
      nota: 'Que el tarro explique los números no lo prueba. Alcanza para actuar hoy y para reportar.',
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Un tarro, tres órganos',
      alt: 'El corticoide y el antiinflamatorio ocultos actúan sobre el hígado y el músculo, el riñón y los vasos, y duermen la producción propia de cortisol.',
      origen: 'Dexametasona y diclofenaco sin declarar',
      nodos: [
        { dibujo: 'higado', titulo: 'Hígado y músculo', efecto: 'Más glucosa en la sangre', texto: 'El hígado fabrica más y el músculo recibe menos.', tono: 'alto' },
        { dibujo: 'rinon', titulo: 'Riñón', efecto: 'Le llega menos sangre', texto: 'Retiene agua, sal y potasio. Sube la creatinina.', tono: 'alto' },
        { dibujo: 'corazon', titulo: 'Corazón y vasos', efecto: 'Más líquido y más presión', texto: 'Puede descompensar una insuficiencia cardiaca.', tono: 'alto' },
        { dibujo: 'cerebro', titulo: 'Señal de cortisol', efecto: 'Se apaga', texto: 'El cerebro deja de pedirlo y las suprarrenales se duermen. Por eso no se suspende de golpe.', tono: 'alerta' },
      ],
      resultado: 'La rodilla deja de doler. Es lo único que él nota.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Doce personas que tomaron suplementos con corticoide oculto',
      alt: 'De doce personas, 83 por ciento tenía signos de Cushing, 67 por ciento síntomas de insuficiencia suprarrenal, 50 por ciento estrías y 42 por ciento náusea o vómito.',
      eje: 'Porcentaje de las personas estudiadas',
      barras: [
        { etiqueta: 'Signos de Cushing', valor: 83.3, rotulo: '83 %', tono: 'alto' },
        { etiqueta: 'Síntomas de insuficiencia suprarrenal', valor: 66.7, rotulo: '67 %', tono: 'alto' },
        { etiqueta: 'Estrías en el abdomen', valor: 50, rotulo: '50 %', tono: 'alerta' },
        { etiqueta: 'Náusea o vómito', valor: 42, rotulo: '42 %', tono: 'alerta' },
      ],
      nota: 'Son personas que ya habían llegado a endocrinología. No dice qué tan común es entre todos los que toman estos productos.',
      fuente: 'elaborado con la serie de casos de Wei y colaboradores [7].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Un cambio a la vez',
      alt: 'El plan de Jairo: valoración urgente el primer día, control en la primera y la tercera semana, dapagliflozina al mes, semaglutida a los tres meses y cierre a los seis.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Urgencias', texto: 'Corticoide conocido, tarro retirado, metformina a 1.000 mg. Reporte.', tono: 'alto' },
        { cuando: 'Semana 1', titulo: 'Riñón', texto: 'Creatinina, potasio, peso y presión.', tono: 'alerta' },
        { cuando: 'Semana 3', titulo: 'La glucosa cede', texto: 'Glucosa de 68: se reduce la glimepirida, como estaba acordado.', tono: 'alerta' },
        { cuando: 'Mes 1', titulo: 'Entra el iSGLT2', texto: 'TFG de 47. Se revisa la furosemida.', tono: 'bien' },
        { cuando: 'Mes 3', titulo: 'Peso y arterias', texto: 'Semaglutida desde la dosis más baja. Unas semanas después, más atorvastatina.', tono: 'bien' },
        { cuando: 'Mes 6', titulo: 'Balance', texto: 'HbA1c 7,1 %, 95 kg, sin insulina ni glimepirida.', tono: 'bien' },
      ],
      nota: 'Es el plan de este caso inventado. En la vida real, los tiempos los pone el equipo que atiende a la persona.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La frase que hay que decirle a Jairo',
      texto: '«**No lo bote ni lo suspenda por su cuenta.** Vaya ahora mismo a urgencias, con el tarro, y diga desde cuándo lo toma. Allá se lo cambian por algo seguro». Son tres frases, y conviene dárselas escritas.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Todavía no has visto el tarro. Solo tienes los números de hoy y los de hace cuatro meses. ¿Qué pregunta haces primero?',
      opciones: [
        { texto: '«¿Ha estado comiendo más dulce o más harina en estos meses?»', correcta: false, retro: 'Podría explicar la glucosa y algo del peso. No explica la creatinina ni el potasio.' },
        { texto: '«¿Qué ha empezado a tomar, con fórmula o sin ella, desde hace unos meses?»', correcta: true, retro: 'Cinco números que cambian juntos hacen pensar en algo nuevo. La frase «con fórmula o sin ella» es la que abre el bolso.' },
        { texto: '«¿Se le ha olvidado tomarse alguno de sus medicamentos estos meses?»', correcta: false, retro: 'Vale la pena preguntarlo después. Olvidar las cajas no le subiría la creatinina así.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer toma desde hace cinco meses un producto que resultó tener dexametasona. Se siente bien y quiere dejarlo hoy. ¿Qué haces?',
      opciones: [
        { texto: 'Le dices que lo deje ya, porque es ilegal y le hace daño.', correcta: false, retro: 'Es verdad que le hace daño. Dejarlo de golpe después de cinco meses puede causarle una crisis suprarrenal.' },
        { texto: 'La remites hoy al médico para que reciba un corticoide conocido y lo baje poco a poco.', correcta: true, retro: 'Así se retira el producto sin dejar al cuerpo sin cortisol. Que se sienta bien no cambia el riesgo.' },
        { texto: 'Le recomiendas que lo tome un día sí y otro no hasta que se le acabe el tarro.', correcta: false, retro: 'Nadie sabe cuánto trae cada cápsula. No se puede bajar una dosis que se desconoce.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'El tarro ya se retiró y el corticoide va bajando. Jairo sigue con glimepirida. ¿Qué vigilas con más cuidado?',
      opciones: [
        { texto: 'Que la glucosa no baje demasiado.', correcta: true, retro: 'Desaparece lo que la subía y queda lo que la baja. La glimepirida se reduce a tiempo, no después de la caída.' },
        { texto: 'Que la glucosa no siga subiendo.', correcta: false, retro: 'Era el problema de antes. Al bajar el corticoide, la tendencia se invierte.' },
        { texto: 'Que la presión no suba más.', correcta: false, retro: 'También va a bajar. Hay que mirar los mareos al ponerse de pie.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa la dexametasona', texto: 'Cuánto dura, qué efectos tiene y por qué no se suspende de repente después de un uso largo.', boton: 'Ver dexametasona', ruta: '/vademecum/dexametasona' },
    { titulo: 'Un caso más, del otro lado', texto: 'Una persona a la que le falta corticoide. Reconoce los síntomas antes de ver la respuesta.', boton: 'Abrir el caso', ruta: '/casos-clinicos/insuficiencia-suprarrenal' },
    { titulo: 'Cierra la unidad', texto: 'Diabetes con corazón, riñón y peso, en preguntas de nivel avanzado.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-diabetes-y-comorbilidades' },
  ],
  ejemploResuelto: {
    titulo: 'La llamada a la médica, paso a paso',
    enunciado: 'Tienes dos minutos de una médica ocupada. En la mesa hay ocho cajas, un tarro y dos hojas de laboratorio. Vamos a decidir qué se dice, en qué orden y qué se calla.',
    pasos: [
      { titulo: 'Lo que cambia la decisión', accion: '«Jairo toma desde hace casi cuatro meses un producto sin registro para las rodillas. Sospecho que tiene un corticoide y un antiinflamatorio.»', porque: 'Va de primero porque pone en duda la fórmula. Si lo dejas para el final, quizá ya colgó.' },
      { titulo: 'Lo que lo sostiene', accion: '«Tiene cara redonda y estrías rojizas. Subió 7 kilos en cuatro meses.»', porque: 'Son hechos que ella no vio. No es un diagnóstico, y tampoco lo presentas como tal.' },
      { titulo: 'El riesgo de hoy', accion: '«La TFG bajó de 51 a 38 y el potasio está en 5,4, con losartán y furosemida.»', porque: 'Una caída del 25 % en cuatro meses, con potasio alto, justifica que lo vean hoy.' },
      { titulo: 'El otro riesgo', accion: '«Él quería suspenderlo ya. Le pedí que no lo hiciera sin que usted lo viera.»', porque: 'Le muestras que pensaste en la insuficiencia suprarrenal y evitas que alguien le diga lo contrario.' },
      { titulo: 'La propuesta', accion: '«¿Lo remito a urgencias con el tarro y retengo la insulina hasta que usted me confirme?»', porque: 'Termina en pregunta. Ella decide, y puede hacerlo con una palabra.' },
      { titulo: 'Lo que se calla', accion: 'La metformina de más, la estatina en dosis baja y el iSGLT2 que falta van en la nota escrita.', porque: 'Son importantes, y mezclados hoy le quitan fuerza a lo urgente. La metformina va subrayada, para que la bajen allá mismo.' },
    ],
    conclusion: 'La llamada tuvo cinco frases. La nota lleva todo lo demás. Decidir qué no se dice por teléfono también es parte del trabajo.',
  },
  practica: {
    titulo: 'Hoy, este mes, después', objetivo: 3,
    enunciado: 'Imagina que Jairo llegó sin plan y que te toca ordenarlo. Estas son las ocho tareas, revueltas: iniciar dapagliflozina; valoración por el corticoide oculto; subir la atorvastatina; bajar la metformina a 1.000 miligramos; iniciar semaglutida; retirar el antiinflamatorio oculto; reportar el producto; enseñar la regla de los días de enfermedad.',
    preguntas: [
      '¿Qué tareas van hoy?',
      '¿Cuáles van al mes, cuando el riñón se estabilice?',
      '¿Cuáles esperan, y por qué?',
      '¿Qué tarea debe ir pegada a otra?',
    ],
    pistas: [
      'Hoy va lo que puede causar daño esta semana. Son cuatro.',
      'Un medicamento que saca líquido no se inicia mientras la creatinina está subiendo sin explicación.',
      'Una de las tareas es educación, y solo tiene sentido junto con un medicamento.',
    ],
    solucion: [
      '**Hoy:** valoración por el corticoide, retirar el antiinflamatorio, bajar la metformina y reportar. Las dos primeras ocurren a la vez, en urgencias.',
      '**Al mes:** dapagliflozina, con creatinina estable y la furosemida revisada.',
      '**Después:** semaglutida y atorvastatina, separadas por unas semanas. Protegen a largo plazo, y juntas podrían confundir el origen de una molestia.',
      '**Van pegadas:** la dapagliflozina y la regla de los días de enfermedad. Se entregan el mismo día, y la regla queda por escrito.',
      'Si pusiste la atorvastatina al mes, también vale. Lo que no vale es dejar la metformina para después ni iniciar todo hoy.',
    ],
  },
  caso: {
    titulo: 'Una llamada en domingo', objetivo: [2, 5],
    contexto: 'Han pasado cinco semanas. Llama la esposa de Jairo. Él se sintió tan bien que el jueves dejó las pastillas de corticoide sin avisar. Desde ayer vomita, no tiene fuerzas ni para sentarse y está confundido. Le midió la presión: 84 sobre 50. La glucosa está en 62.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que le dé suero oral a sorbos y pida una cita prioritaria para mañana.', correcta: false, retro: 'Parece una gastroenteritis y no lo es. Con esa presión y esa confusión, mañana puede ser tarde.' },
      { texto: 'Que le dé dos pastillas de corticoide juntas y lo deje dormir.', correcta: false, retro: 'Si vomita, no las va a absorber. Y nadie que esté confundido y con glucosa de 62 debe quedarse durmiendo.' },
      { texto: 'Que pida una ambulancia ya y diga que dejó un corticoide hace tres días.', correcta: true, retro: 'Vómito, debilidad, presión muy baja y un corticoide suspendido: es una crisis suprarrenal hasta que se demuestre lo contrario. Necesita hidrocortisona inyectada y líquidos. Mientras llega la ayuda, no se le da nada por la boca si está adormilado.' },
      { texto: 'Que suspenda la glimepirida y le dé un jugo, porque es una hipoglucemia.', correcta: false, retro: 'La glucosa baja es una parte. No explica una presión de 84 sobre 50. Tratar solo el azúcar retrasa lo que lo salva.' },
    ],
  },
  errores: [
    { error: 'Tratar cada número por separado.', correccion: 'Si varias cifras cambian juntas, busca una sola causa. Empieza por lo último que entró a la casa.' },
    { error: 'Mandar a botar un producto que puede tener corticoide.', correccion: 'Después de tres o cuatro semanas de uso, suspenderlo de golpe es peligroso. Se remite el mismo día, con el producto.' },
    { error: 'Regañar por haber comprado el tarro.', correccion: 'Le dolía y le funcionó. Si lo regañas, el próximo tarro no te lo va a mostrar.' },
    { error: 'Olvidar que la glucosa va a bajar cuando se retira el corticoide.', correccion: 'Se mide a diario y se acuerda con el médico cuándo reducir la glimepirida o la insulina.' },
    { error: 'Corregir todo el mismo día.', correccion: 'Primero lo que puede hacer daño esta semana. Lo que protege a largo plazo entra de a uno.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tenían en común los cinco cambios de Jairo?', respuesta: 'Ocurrieron al mismo tiempo, después de empezar un producto sin registro.' },
    { objetivo: 1, pregunta: '¿Qué dos medicamentos ocultos se han encontrado en suplementos para las articulaciones?', respuesta: 'Dexametasona y diclofenaco.' },
    { objetivo: 2, pregunta: '¿A partir de cuánto tiempo de uso preocupa suspender un corticoide de golpe?', respuesta: 'Después de unas tres o cuatro semanas.' },
    { objetivo: 3, pregunta: '¿Por qué la dapagliflozina se inició al mes y no el primer día?', respuesta: 'Porque la creatinina estaba subiendo. Primero se quitó la causa y se esperó a que el riñón se estabilizara.' },
    { objetivo: 4, pregunta: '¿Qué pasa con la glucosa al bajar el corticoide?', respuesta: 'Baja. Si la persona toma glimepirida o insulina, puede tener hipoglucemia.' },
    { objetivo: 5, pregunta: '¿Qué señales hacen pensar en una crisis suprarrenal?', respuesta: 'Vómito, debilidad extrema, presión muy baja y a veces glucosa baja, en quien dejó un corticoide.' },
  ],
  mapa: {
    centro: 'El caso de Jairo',
    ramas: [
      { titulo: 'La pista', icono: 'Search', nodos: ['Cinco números a la vez', 'Un tarro sin registro', 'Cara redonda y estrías'] },
      { titulo: 'El peligro doble', icono: 'AlertTriangle', nodos: ['Seguir daña el riñón', 'Dejarlo de golpe causa una crisis', 'La salida es un médico hoy'] },
      { titulo: 'Hoy', icono: 'Timer', nodos: ['Corticoide conocido', 'Metformina a 1.000 mg', 'Guardar y reportar'] },
      { titulo: 'Este mes', icono: 'CalendarClock', nodos: ['Glucosa diaria', 'Menos glimepirida', 'Creatinina y potasio'] },
      { titulo: 'Después', icono: 'ShieldCheck', nodos: ['Dapagliflozina', 'Semaglutida', 'Más atorvastatina'] },
    ],
  },
  resumen: [
    'Cuando varios números empeoran juntos, busca una causa común. Pregunta por lo que se toma sin fórmula.',
    'Los productos «naturales» para el dolor pueden traer escondidos un corticoide y un antiinflamatorio.',
    'Un corticoide de más de tres o cuatro semanas no se suspende de golpe. Se remite hoy, con el producto.',
    'Al retirarlo, la glucosa y la presión bajan. La glimepirida o la insulina se ajustan a tiempo.',
    'El plan va por orden: lo que hace daño hoy, después el iSGLT2 que faltaba, y por último el peso y las arterias.',
  ],
  referencias: [
    { cita: 'Chun M, Sutton J, Chung J, Lazarte J, Horvath A, Elmer M, et al. The adverse effects of Artri King: a systematic review and case series. South Med J. 2025;118(7):376-81.', url: 'https://doi.org/10.14423/SMJ.0000000000001851' },
    { cita: 'Beuschlein F, Else T, Bancos I, Hahner S, Hamidi O, van Hulsteijn L, et al. European Society of Endocrinology and Endocrine Society joint clinical guideline: diagnosis and therapy of glucocorticoid-induced adrenal insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-83.', url: 'https://doi.org/10.1210/clinem/dgae250' },
    { cita: 'Rochon PA, Austin PC, Normand SL, Savage RD, Read SH, McCarthy LM, et al. Association of a calcium channel blocker and diuretic prescribing cascade with adverse events: A population-based cohort study. J Am Geriatr Soc. 2024;72(2):467-78.', url: 'https://doi.org/10.1111/jgs.18683' },
    { cita: 'Berg EA, Dao L, Yu R, Hurtado C. Artri King-induced hypothalamic-pituitary-adrenal axis disruption: a report of 3 cases. JCEM Case Rep. 2024;2(1):luad154.', url: 'https://doi.org/10.1210/jcemcr/luad154' },
    { cita: 'Calvo DM, Saiz LC, Leache L, Celaya MC, Gutiérrez-Valencia M, Alonso A, et al. Effect of the combination of diuretics, renin-angiotensin-aldosterone system inhibitors, and non-steroidal anti-inflammatory drugs or metamizole (triple whammy) on hospitalisation due to acute kidney injury: A nested case-control study. Pharmacoepidemiol Drug Saf. 2023;32(8):898-909.', url: 'https://doi.org/10.1002/pds.5621' },
    { cita: 'Boncompagni AC, Ruiz E, Rider AC. A case of iatrogenic Cushing syndrome and subsequent adrenal insufficiency from a hidden ingredient in the supplement Artri Ajo King. J Am Coll Emerg Physicians Open. 2023;4(4):e13007.', url: 'https://doi.org/10.1002/emp2.13007' },
    { cita: 'Wei KS, De La Torre MO, Flores A, Chiu CE, Hurtado CR, Angell TE. Impact of surreptitious glucocorticoids in over-the-counter arthritis supplements. J Endocr Soc. 2025;9(2):bvae227.', url: 'https://doi.org/10.1210/jendso/bvae227' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'de Boer IH, Khunti K, Sadusky T, Tuttle KR, Neumiller JJ, Rhee CM, et al. Diabetes management in chronic kidney disease: a consensus report by the American Diabetes Association (ADA) and Kidney Disease: Improving Global Outcomes (KDIGO). Diabetes Care. 2022;45(12):3075-90.', url: 'https://doi.org/10.2337/dci22-0027' },
  ],
  keywords: ['caso clínico', 'diabetes tipo 2', 'enfermedad cardiorrenal', 'insuficiencia cardíaca', 'enfermedad renal crónica', 'obesidad', 'polifarmacia', 'producto fraudulento', 'suplemento adulterado', 'dexametasona oculta', 'diclofenaco oculto', 'síndrome de Cushing', 'insuficiencia suprarrenal', 'crisis suprarrenal', 'hiperglucemia por corticoides', 'cascada de prescripción', 'dapagliflozina', 'semaglutida', 'artrosis'],
};
