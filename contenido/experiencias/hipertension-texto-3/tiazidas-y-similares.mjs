/**
 * El caso de Emeterio es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Fuentes abiertas el 22-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Minutolo 2023 (farmacocinética, dosis y efectos), Ishani 2024 (análisis secundario del ensayo DCP),
 *   Mannheimer 2021, Kardalas 2018, Brie 2026 y los dos informes de caso de las fotos.
 * Solo resumen: Ishani 2022 (DCP), Musini 2014 (Cochrane), Lin 2023 (NHANES), Agarwal 2021 (CLICK), ALLHAT 2002,
 *   Beckett 2008 (HYVET), Olde Engberink 2015 y Pedersen 2018.
 *
 * Diferencias entre fuentes que la clase muestra:
 *   Eventos: DCP no encontró ventaja de clortalidona. El metanálisis indirecto de 2015 favorecía a las «similares».
 *   Potasio: 12,6 % con hipopotasemia en una encuesta; 4,4 y 6,0 % en DCP. Son poblaciones y formas de medir distintas.
 *   Dosis de clortalidona: la tabla de Minutolo llega a 50 mg; en DCP se usó 12,5-25 mg.
 *
 * Cálculos propios:
 *   26,4 ÷ 8,6 = 3,1 (cuántas veces más hidroclorotiazida que clortalidona para bajar 10 mm Hg).
 *   25 mg × 365 días × 12 años = 109.500 mg. 50.000 ÷ 25 = 2.000 días, unos cinco años y medio.
 *   12,5 mg × 365 × 9 = 41.062 mg.
 *   DCP: 6,0 − 4,4 = 1,6 personas más por cada cien.
 */
import { minutolo, kardalas, mannheimer, tiazidas, dcp, hyvet, allhat, brie, tiazidicos, ishani24, nhanes, pedersen, click } from './fuentes.mjs';

export default {
  titulo: 'Tiazidas y similares: hidroclorotiazida, clortalidona e indapamida',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Esta clase tiene mucho sol, mucho viento y un hombre que ha pasado la vida sacando sal del mar. Nadie mejor que él para entender un medicamento que la saca del cuerpo.' },
  objetivo: 'El objetivo de esta clase es que puedas distinguir tres diuréticos que la gente cree iguales, anticipar qué le hacen al potasio, al sodio, al ácido úrico y a la piel, y acompañar un cambio de uno por otro sin que nadie tome los dos.',
  gancho: {
    titulo: 'Veinticinco por veinticinco',
    texto: 'Emeterio recoge sal en las charcas de Manaure, en La Guajira. Tiene sesenta y tres años. Lleva doce tomando hidroclorotiazida de 25 miligramos. Hoy trae una fórmula que dice clortalidona de 25. «El número es el mismo», razona, «entonces es la misma pastilla con otro nombre». Y tiene un plan muy ordenado: como en la casa le quedan cuarenta de las viejas, se va a tomar una de cada una hasta que se acaben. Al firmar se le sube la manga. En el antebrazo tiene una costra que, según él, «no termina de sanar».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Varias personas adultas conversan sentadas durante un taller de salud.',
      pie: 'Dos cajas con el mismo número no siempre traen la misma fuerza. Vale la pena contarlo en voz alta.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tofos-de-gota-en-las-manos.webp', ancho: 661, alto: 882, credito: { fuente: 'Neupane D, Lageju N, Jaiswal LS, et al. Clin Case Rep. 2024;12(6):e9033, figura 1', url: 'https://doi.org/10.1002/ccr3.9033', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos manos con bultos grandes y duros sobre los nudillos y las articulaciones de los dedos, que se ven deformados.',
      pie: 'Tofos: depósitos de ácido úrico en un hombre de 65 años que pasó quince con gota sin tratarla. Tomaba amlodipino, no una tiazida, así que esto no lo causó el diurético. La foto sirve para recordar por qué se pregunta por la gota antes de empezar uno.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/carcinoma-escamocelular-en-antebrazo.webp', ancho: 750, alto: 464, credito: { fuente: 'Yamamura Y, Fujii K, Nishimura K, et al. Cureus. 2026;18(2):e103826, figura 1', url: 'https://doi.org/10.7759/cureus.103826', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Antebrazo con una lesión redonda, elevada y rojiza, con costra en el centro.',
      pie: 'Carcinoma de células escamosas en el antebrazo de una mujer mayor de ochenta años. El artículo no lo relaciona con ningún medicamento. Fíjate en el aspecto: una costra elevada que no cierra. Si alguien te muestra algo así, la conversación termina en una cita, no en una crema.',
    },
  ],
  activacion: [
    {
      pregunta: 'Dos aguardientes vienen en copas del mismo tamaño. Uno tiene el triple de alcohol. ¿Tomarte una copa de cada uno es lo mismo?',
      respuesta: 'No. El tamaño de la copa no dice la fuerza. Los miligramos tampoco, cuando se comparan dos medicamentos distintos.',
    },
    {
      pregunta: 'De la clase anterior: las tiazidas, ¿guardan o botan potasio?',
      respuesta: 'Lo botan. Dejan pasar más sodio por el tubo del riñón, y el potasio se va detrás.',
    },
  ],
  objetivos: [
    'Explicar cómo bajan la presión las tiazidas, al comienzo y con los meses.',
    'Diferenciar hidroclorotiazida, clortalidona e indapamida por fuerza y duración.',
    'Interpretar qué se sabe, y qué no, sobre cuál protege más.',
    'Reconocer los cambios de laboratorio y las señales que obligan a consultar.',
    'Acompañar un cambio de diurético sin duplicarlo.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Tiazida', definicion: 'Diurético que frena la recuperación de sal en la parte final del tubo del riñón. La hidroclorotiazida es la más usada [1].' },
    { icono: 'Shuffle', termino: 'Similar a tiazida', definicion: 'Actúa en el mismo sitio, con otra estructura química. Son la clortalidona y la indapamida [1].' },
    { icono: 'Scale', termino: 'Potencia', definicion: 'Cuántos miligramos hacen falta para lograr el mismo efecto. No se deduce del número de la caja.' },
    { icono: 'Activity', termino: 'Hipopotasemia', definicion: 'Potasio en sangre por debajo de 3,5. Suele empezar sin síntomas [2].' },
    { icono: 'AlertTriangle', termino: 'Hiponatremia', definicion: 'Sodio bajo en sangre. Puede dar náuseas, cansancio, confusión o convulsiones [3].' },
  ],
  mapa: {
    centro: 'Tres diuréticos parecidos',
    ramas: [
      { titulo: 'Cómo actúan', icono: 'Droplets', nodos: ['Primero sacan sal y agua', 'Después relajan arterias', 'Mucha sal en la comida los anula'] },
      { titulo: 'Fuerza', icono: 'Scale', nodos: ['Clortalidona: unas 3 veces más por miligramo', 'Dura dos días o más'] },
      { titulo: 'Protección', icono: 'ShieldCheck', nodos: ['Las tres tienen ensayos', 'Cara a cara: empate en DCP'] },
      { titulo: 'Se vigila', icono: 'Search', nodos: ['Potasio y sodio', 'Ácido úrico y azúcar', 'Creatinina'] },
      { titulo: 'Piel', icono: 'AlertTriangle', nodos: ['Hidroclorotiazida, dosis acumulada', 'Lesión que no sana: consulta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Sacar la sal',
      parrafos: [
        'Emeterio sabe algo que a otros les cuesta creer: la sal llama agua. En la charca se ve. Donde queda sal, la tierra sigue húmeda.',
        'En el cuerpo pasa igual. Si guardas sal, guardas agua, y los vasos quedan más llenos. Las tiazidas cierran una compuertica al final del tubo del riñón, por donde la sal regresa a la sangre [1]. No es una compuerta grande: por ahí vuelve cerca del siete por ciento del sodio filtrado [1]. Pero se cierra todos los días.',
        'Las primeras semanas la persona orina un poco más y el volumen baja. Con los meses, el volumen se recupera casi del todo. Y aun así la presión sigue baja. Parece que las arterias terminan relajándose, aunque no hay un acuerdo completo sobre cómo lo hacen [1].',
        'Eso tiene dos consecuencias prácticas. La primera: que alguien diga «ya no me hace orinar» no significa que dejó de servir. La segunda: comer muy salado le gana la pelea. En un experimento con cantidades enormes de sal, el efecto **desapareció** [1]. El salero y la tiazida trabajan en contra.',
      ],
    },
    {
      titulo: 'El número de la caja engaña',
      parrafos: [
        'Vamos a la cuenta de Emeterio: veinticinco por veinticinco. ¿Es lo mismo?',
        'Para bajar la presión sistólica diez puntos hacen falta unos **veintiséis miligramos de hidroclorotiazida**. De clortalidona bastan **menos de nueve** [1]. Tres veces más fuerza por miligramo. La caja nueva no es la vieja con otro nombre. Es un aumento de dosis disfrazado de número igual.',
        'Y hay otra diferencia, la del reloj. El efecto de la hidroclorotiazida se queda corto en la noche. La clortalidona se mete en los glóbulos rojos y sale de ahí poco a poco, como la sal que se va secando en el montón [1]. Tarda alrededor de dos días en bajar a la mitad. En un estudio pequeño, de noche bajó la presión el doble que la hidroclorotiazida, con la mitad de la dosis [1].',
        'La indapamida queda en medio. Dura un día completo y se usa en dosis muy pequeñas: entre uno y dos miligramos y medio [1].',
        '¿Y subir la hidroclorotiazida? Rinde poco. En una revisión de sesenta ensayos, pasar de veinticinco a cincuenta miligramos sumó apenas unos tres puntos [4]. Lo que sí crece con la dosis son las molestias que vas a ver ahora.',
      ],
    },
    {
      titulo: '¿Cuál protege más?',
      parrafos: [
        'Si la clortalidona es más fuerte y dura más, debería evitar más infartos. Eso se creyó durante años, y había razones. Un ensayo enorme con más de treinta y tres mil personas la usó. Protegió igual que el amlodipino de los infartos y las muertes coronarias, y mejor de la insuficiencia cardíaca [7].',
        'La indapamida también tiene su medalla. En personas de ochenta años o más, sola o con perindopril, redujo las muertes en una quinta parte y la insuficiencia cardíaca a menos de la mitad [6].',
        'Lo que faltaba era ponerlas frente a frente. Lo hicieron en Estados Unidos con trece mil quinientos veteranos mayores de sesenta y cinco años que ya tomaban hidroclorotiazida. A la mitad la cambiaron a clortalidona, con la mitad de los miligramos. Dos años y medio después, los eventos fueron **los mismos**: diez de cada cien en cada grupo [5]. La clortalidona, eso sí, bajó más veces el potasio.',
        'Entonces, ¿da igual? Para alguien que ya va bien con hidroclorotiazida en buena dosis, ese ensayo no da razones para cambiarla. Para alguien que sigue con la presión alta, la mayor fuerza de las otras dos puede servir. Por eso se prefieren cuando la hipertensión no cede [8].',
        'Queda una duda honesta. Un metanálisis más viejo favorecía a las similares, pero comparaba estudios distintos entre sí, y no a las mismas personas [9]. Las que ya habían tenido un infarto o un derrame tuvieron menos eventos con clortalidona en el ensayo de los veteranos [10]. Es una pista de un subgrupo. Falta confirmarla.',
      ],
    },
    {
      titulo: 'Lo que se va con la sal',
      parrafos: [
        'La sal nunca se va sola. Empecemos por el **potasio**. En una encuesta de Estados Unidos, casi trece de cada cien personas con hidroclorotiazida lo tenían bajo. A las mujeres les pasaba el doble, y también más a quienes llevaban cinco años o más [11].',
        'Un dato sorprende: entre quienes tomaban suplementos de potasio, muchas seguían bajas. En cambio, a quienes la tomaban en una sola tableta con otro antihipertensivo les pasaba la tercera parte de veces [11]. La pareja natural es un IECA o un ARA-II, porque ellos retienen lo que la tiazida bota.',
        'Después, el **sodio**. Es menos frecuente y más traicionero. En Suecia, el riesgo de terminar hospitalizado por sodio bajo fue altísimo en las primeras semanas. Luego bajó, sin volver a lo normal [3]. En números absolutos es raro: cerca de una de cada ochocientas personas que empiezan [3]. Pero si alguien mayor lleva quince días con el diurético y amanece confundido, **no es la edad**. Va a urgencias.',
        'El **ácido úrico** sube, porque el riñón lo recupera más. Quien ha tenido gota merece que se piense en otra opción. Si se necesita la tiazida, el losartán ayuda un poco a botarlo [1]. El **azúcar** también puede subir algo, y parece que el potasio bajo tiene que ver. Y el calcio, al revés que el potasio, tiende a subir [1].',
        'Nada de esto se nota en el espejo. Por eso el diurético llega con una fecha de laboratorio: potasio, sodio y creatinina antes de empezar, y otra vez en las primeras semanas o si cambia la dosis.',
      ],
    },
    {
      titulo: 'La costra y el riñón',
      parrafos: [
        'Falta la manga. En Dinamarca compararon a miles de personas con cáncer de piel y a otras sin él. Entre quienes habían acumulado cincuenta mil miligramos o más de hidroclorotiazida, un tipo de cáncer, el de células escamosas, era **unas cuatro veces más probable** [12]. A más dosis acumulada, más riesgo. Con otros diuréticos no se vio.',
        'Haz la cuenta de Emeterio. Veinticinco miligramos diarios, doce años: unos ciento diez mil. Más del doble. Y doce años de sol guajiro reflejado en la sal.',
        'Ahora, con calma. Ese estudio no midió el sol que llevaba cada quien [12]. Muestra una relación, no prueba la causa, y se hizo en gente de piel muy clara. **Nadie debe botar la pastilla por esto.** Lo que cambia es la conversación: sombrero, manga larga, mirarse la piel y preguntar por otra opción si ya hubo un cáncer.',
        'Un último mito. «Si el riñón filtra poco, las tiazidas no sirven». Se enseñó así por décadas. En ciento sesenta personas con una filtración de veintitrés en promedio, la clortalidona bajó la presión diez puntos más que el placebo [13]. También trajo más potasio bajo y más creatinina alta. Sirve, con un control muy cercano y en manos de quien conoce ese riñón.',
      ],
    },
    {
      titulo: 'Una por otra, no una más otra',
      parrafos: [
        'Vuelves con Emeterio. Lo primero es lo que puede hacerle daño mañana: **tomar las dos**. «Esto es un relevo», le dices. «Cuando entra uno, el otro sale». Le propones que traiga las cuarenta tabletas para desecharlas. No le gusta botar nada, pero acepta.',
        'Lo segundo es llamar. Su presión va en 146 sobre 84, así que tiene sentido querer algo más fuerte. Le preguntas al médico si la dosis fue pensada, porque veinticinco de clortalidona son mucho más que veinticinco de la otra. Y le cuentas que el último potasio es de hace dos años.',
        '«Se me fue el número por copiar la fórmula vieja», contesta. La cambia a la mitad y pide exámenes para antes de empezar y para tres semanas después.',
        'Lo tercero es la costra. Cinco meses sin sanar. Le escribes una nota para la cita y se la lees: cuánto lleva, cuánto sol y cuánta hidroclorotiazida acumulada. Le repites que en días de mucho calor, vómito o diarrea debe avisar, porque se puede deshidratar [1].',
        'La lesión resultó ser un cáncer de piel temprano. Se la quitaron completa. Volvió en enero con una bolsa de sal gruesa de regalo y una sonrisa de medio lado. «Es para que la mire», aclaró. «Usted ya me explicó que no es para la sopa».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los tres, de cerca',
      alt: 'Tabla que compara hidroclorotiazida, clortalidona e indapamida según el tiempo que tardan en bajar a la mitad, lo que dura su efecto y las dosis usuales en hipertensión.',
      columnas: ['Medicamento', 'Baja a la mitad en', 'Efecto', 'Dosis diaria usual'],
      filas: [
        ['Hidroclorotiazida', '6 a 14 horas', '6 a 12 horas', '12,5 a 25 mg'],
        ['Clortalidona', '40 a 60 horas', '40 a 60 horas', '12,5 a 25 mg; máximo 50'],
        ['Indapamida', '18 horas', '24 horas', '1,25 a 2,5 mg'],
      ],
      nota: 'La indapamida también viene en tabletas de liberación prolongada de 1,5 mg, la que se usó en personas de 80 años o más. Esa no se parte ni se mastica.',
      fuente: 'Tabla 2 de Minutolo et al., 2023 [1]. En el ensayo de los veteranos, la clortalidona no pasó de 25 mg [5]. Indapamida de 1,5 mg: Beckett et al., 2008 [6].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Doblar la dosis rinde poco',
      alt: 'Gráfico de barras con la reducción de la presión sistólica según la dosis de hidroclorotiazida: 4 puntos con 6,25 miligramos, 6 con 12,5, 8 con 25 y 11 con 50.',
      eje: 'Puntos de presión sistólica que baja la hidroclorotiazida sola, frente a placebo',
      barras: [
        { etiqueta: '6,25 mg', valor: 4, rotulo: '4', tono: 'normal' },
        { etiqueta: '12,5 mg', valor: 6, rotulo: '6', tono: 'normal' },
        { etiqueta: '25 mg', valor: 8, rotulo: '8', tono: 'bien' },
        { etiqueta: '50 mg', valor: 11, rotulo: '11', tono: 'alerta' },
      ],
      nota: 'Cada vez que la dosis se duplica, se ganan dos o tres puntos. Sumar otra familia suele rendir más.',
      fuente: 'Revisión Cochrane, 2014 [4].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'Qué puede pasar, y cuándo',
      alt: 'Línea de tiempo de los efectos de una tiazida: desde los primeros días hasta después de cinco años, con lo que conviene vigilar en cada momento.',
      hitos: [
        { cuando: 'Antes', titulo: 'Punto de partida', texto: 'Potasio, sodio y creatinina. Se pregunta por gota y cáncer de piel.', tono: 'normal' },
        { cuando: 'Semanas 1 a 4', titulo: 'El sodio', texto: 'Es la época de mayor riesgo. Confusión, náuseas o caídas: urgencias.', tono: 'alto' },
        { cuando: 'Primeros meses', titulo: 'El potasio', texto: 'Se repite el examen. Calambres o debilidad obligan a mirarlo ya.', tono: 'alerta' },
        { cuando: 'Cada año', titulo: 'Úrico y azúcar', texto: 'Suben despacio y sin avisar.', tono: 'normal' },
        { cuando: 'Desde 5 años', titulo: 'La piel', texto: 'Con hidroclorotiazida, mirar lesiones que no sanan.', tono: 'alerta' },
      ],
      nota: 'Los momentos resumen cuándo se vio cada problema en los estudios [3,11,12]. La fecha exacta de los controles la fija quien formula.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: '25 no es 25',
      texto: 'Pasar de 25 mg de hidroclorotiazida a 25 mg de clortalidona es subir la dosis. Si ves ese cambio en una fórmula, llama y pregunta si fue pensado.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'dato', dato: '1 entra, 1 sale', titulo: 'El relevo se dice en voz alta',
      texto: 'Cuando cambien un diurético por otro, di cuál se deja, desde qué día y qué se hace con las tabletas que sobran.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una señora lleva ocho meses con indapamida. Su presión está en meta. «Ya no me hace orinar, se me dañó», dice. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que el cuerpo se acostumbró y necesita una dosis más alta', correcta: false, retro: 'La presión está en meta. Subirla solo le traería más riesgo de potasio y sodio bajos.' },
        { texto: 'Que sigue sirviendo, porque ahora actúa en las arterias', correcta: true, retro: 'Así es. Orinar más es cosa de las primeras semanas. La prueba de que funciona es la presión.' },
        { texto: 'Que lo tome de noche para que vuelva a orinar como antes', correcta: false, retro: 'Orinar no es la meta. Y de noche la mandaría al baño a oscuras.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre de 72 años va muy bien con hidroclorotiazida de 25 mg. Leyó que la clortalidona «protege más» y quiere cambiarse. ¿Qué dice la evidencia?',
      opciones: [
        { texto: 'Que cara a cara hubo los mismos eventos con las dos', correcta: true, retro: 'Correcto. En trece mil quinientos veteranos, diez de cada cien en cada grupo, con más potasio bajo en el de clortalidona.' },
        { texto: 'Que la clortalidona evitó más infartos en ese ensayo', correcta: false, retro: 'Eso se esperaba, y no se vio en el conjunto. Solo hubo una pista en quienes ya habían tenido un infarto o un derrame.' },
        { texto: 'Que la hidroclorotiazida fue mejor para el corazón', correcta: false, retro: 'Tampoco. Quedaron empatadas en eventos. La diferencia estuvo en el potasio.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer de 79 años empezó hidroclorotiazida hace dos semanas. Su hija llama: está náuseosa, enredada al hablar y durmió todo el día. ¿Qué haces?',
      opciones: [
        { texto: 'Sugerir suero casero y volver a llamar si mañana sigue así', correcta: false, retro: 'Se pierde un tiempo valioso. Y más agua sin saber el sodio puede empeorarla.' },
        { texto: 'Decir que tome la pastilla de noche para evitar el malestar', correcta: false, retro: 'El problema no es la hora. Con esos síntomas no se le da otra tableta sin que la valoren.' },
        { texto: 'Enviarla a urgencias hoy y contar que inició el diurético', correcta: true, retro: 'Eso es. Puede ser sodio bajo, y las primeras semanas son las de mayor riesgo. El dato del diurético orienta a quien la recibe.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Léela completa',
      texto: 'La monografía de la hidroclorotiazida trae sus contraindicaciones y el control de laboratorio. Búscale también la nota sobre la piel.',
      boton: 'Abrir la monografía', ruta: '/vademecum/hidroclorotiazida',
    },
    {
      titulo: 'Un dedo gordo que duele',
      texto: 'Resuelve el caso clínico de gota y mira la lista de medicamentos antes que el dedo.',
      boton: 'Abrir el caso de gota', ruta: '/casos-clinicos/gota',
    },
  ],
  ejemploResuelto: {
    titulo: '¿Cuánta hidroclorotiazida lleva encima?',
    enunciado: 'Una mujer de 68 años toma 12,5 mg de hidroclorotiazida desde hace nueve años, en una tableta combinada con un ARA-II. Le oyó a una vecina que «da cáncer» y quiere dejarla. Su presión está en meta y su potasio en 4,1. No ha tenido lesiones en la piel.',
    pasos: [
      { titulo: 'Calcula lo acumulado', accion: '12,5 mg × 365 días × 9 años = unos 41.000 mg.', porque: 'El estudio danés agrupó por dosis acumulada, no por años.' },
      { titulo: 'Compáralo', accion: 'Está por debajo de 50.000 mg, el corte de «uso alto» de ese estudio.', porque: 'Da perspectiva. No es una frontera mágica: el riesgo crece poco a poco.' },
      { titulo: 'Pon el otro lado', accion: 'La presión está controlada y el potasio, bien. Si la deja hoy, la presión sube.', porque: 'El riesgo de un derrame también cuenta, y es más cercano.' },
      { titulo: 'Busca lo que cambia la decisión', accion: 'Preguntas por cáncer de piel previo, trabajo al sol y trasplantes.', porque: 'Con esos antecedentes tiene más sentido pedir otra opción.' },
      { titulo: 'Acuerda', accion: 'Sigue igual, se cuida del sol y lleva la pregunta a su próxima cita.', porque: 'Una duda válida se atiende. No se despacha con un «eso es mentira».' },
    ],
    conclusion: 'La vecina tenía un pedazo de razón. La cuenta y las preguntas mostraron que no alcanza para dejar el tratamiento.',
  },
  practica: {
    titulo: 'La lista de Eudoxia', objetivo: [2, 4, 5],
    enunciado: 'Eudoxia, de 74 años, vive en Villeta. Su cuaderno dice: losartán en la mañana, hidroclorotiazida 25 mg en la mañana, «la nueva, para lo mismo» en la mañana. La nueva es indapamida de 1,5 mg y empezó hace tres semanas. Se siente floja y ayer casi se cae al levantarse. Su presión sentada es 112 sobre 64.',
    preguntas: [
      '¿Qué encontraste y por qué importa hoy?',
      '¿Qué exámenes pedirías que le hicieran, y con cuánta prisa?',
      '¿Qué le dices a ella y qué le escribes al médico?',
    ],
    pistas: [
      'Mira qué dos medicamentos trabajan en el mismo sitio del riñón.',
      'Son las primeras semanas del segundo diurético.',
      'No decides cuál se queda, pero sí puedes evitar que siga la duplicación.',
    ],
    solucion: [
      'Toma dos diuréticos del mismo tipo. La indapamida probablemente venía a reemplazar a la hidroclorotiazida, y nadie le dijo cuál dejaba. Está floja, mareada y con la presión baja.',
      'Sodio, potasio y creatinina, hoy mismo. También que le tomen la presión de pie. Si está confundida, vomita o se desmaya, va directo a urgencias.',
      'A ella: que no tome más diurético hasta que el médico responda hoy, que se siente antes de pararse y que alguien la acompañe.',
      'Al médico: «Toma hidroclorotiazida 25 mg e indapamida 1,5 mg juntas desde hace tres semanas. Presión 112 sobre 64, debilidad y casi caída. ¿Cuál debía continuar? Sugiero electrolitos y creatinina hoy».',
    ],
  },
  caso: {
    titulo: 'Calambres en la madrugada', objetivo: [4, 2],
    contexto: 'Una mujer de 55 años toma clortalidona de 25 mg desde hace dos meses. Antes tomaba hidroclorotiazida de 25 mg y nunca le había pasado nada. Desde hace dos semanas tiene calambres y las piernas pesadas. Quiere un frasco de magnesio que vio en televisión.',
    pregunta: '¿Cuál es el mejor camino?',
    opciones: [
      { texto: 'Venderle el magnesio y pedirle que vuelva en un mes', correcta: false, retro: 'Tapa la señal. El magnesio puede hacer falta, pero primero hay que saber qué está pasando.' },
      { texto: 'Pedir un potasio esta semana y contarle el cambio al médico', correcta: true, retro: 'Correcto. Pasó a un diurético mucho más fuerte con el mismo número. Calambres y debilidad pueden ser potasio bajo. Si hay palpitaciones o desmayo, va hoy.' },
      { texto: 'Decirle que coma más banano y siga con la misma dosis', correcta: false, retro: 'Una pérdida por diurético no se corrige con fruta, y seguir sin medir es arriesgado.' },
    ],
  },
  errores: [
    { error: 'Cambiar una tiazida por otra miligramo a miligramo.', correccion: 'La clortalidona rinde unas tres veces más por miligramo que la hidroclorotiazida [1]. El cambio lleva dosis nueva y examen nuevo.' },
    { error: 'Subir la hidroclorotiazida cuando la presión no cede.', correccion: 'De 25 a 50 mg se ganan unos tres puntos [4]. Se conversa otra familia o un diurético más potente.' },
    { error: 'Creer que la confusión de una persona mayor es la edad.', correccion: 'Si empezó un diurético hace días o semanas, puede ser sodio bajo [3]. Se mide hoy.' },
    { error: 'Suspender la hidroclorotiazida por miedo al cáncer de piel.', correccion: 'La relación depende de la dosis acumulada, y ese estudio no midió el sol [12]. Se protege la piel y se consulta el cambio.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la presión sigue baja si la persona ya no orina más que antes?', respuesta: 'Porque al comienzo la tiazida saca sal y agua, y con los meses las arterias se relajan.' },
    { objetivo: 2, pregunta: 'Ordena de más a menos duración: indapamida, hidroclorotiazida, clortalidona.', respuesta: 'Clortalidona, dos días o más. Indapamida, un día. Hidroclorotiazida, menos de un día.' },
    { objetivo: 3, pregunta: '¿Para quién tendría sentido una tiazida más potente, si en eventos empataron?', respuesta: 'Para quien sigue con la presión alta a pesar de una dosis adecuada. A quien va bien, ese ensayo no le da razones para cambiar.' },
    { objetivo: 4, pregunta: '¿Qué grupos tienen más riesgo de potasio bajo con hidroclorotiazida?', respuesta: 'Las mujeres, quienes la toman sola, quienes llevan cinco años o más y las personas con bajo peso.' },
    { objetivo: 5, pregunta: '¿Qué tres cosas se dicen cuando se reemplaza un diurético?', respuesta: 'Cuál se deja y desde qué día, qué se hace con las tabletas que quedan y cuándo es el examen.' },
  ],
  resumen: [
    'Las tiazidas sacan sal al comienzo y relajan las arterias después. Comer muy salado las anula.',
    'La clortalidona es más potente y dura más. Veinticinco no equivale a veinticinco.',
    'En la comparación directa, hidroclorotiazida y clortalidona evitaron lo mismo. La segunda bajó más el potasio.',
    'Sodio en las primeras semanas, potasio siempre, ácido úrico si hay gota y piel si lleva años con hidroclorotiazida.',
    'Cuando cambien un diurético, asegúrate de que el anterior salga de la casa.',
  ],
  referencias: [minutolo, kardalas, mannheimer, tiazidas, dcp, hyvet, allhat, brie, tiazidicos, ishani24, nhanes, pedersen, click],
  keywords: ['hidroclorotiazida', 'clortalidona', 'indapamida', 'tiazidas', 'hipopotasemia', 'hiponatremia por tiazidas', 'cáncer de piel e hidroclorotiazida', 'Diuretic Comparison Project'],
};
