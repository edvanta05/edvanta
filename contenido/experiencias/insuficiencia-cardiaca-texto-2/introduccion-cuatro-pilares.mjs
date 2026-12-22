/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo: Craciun 2026 (revisión alineada con la guía ESC de 2026),
 *     Sharma 2022, RECOLFACA (Rivera-Toquica 2024), Cruz Rodriguez 2021 y las
 *     partes citadas de Bogin 2026 y Sharma K 2025 (mecanismos).
 *   Solo el resumen: SOLVD, MERIT-HF, RALES, DAPA-HF, Vaduganathan 2020,
 *     Tromp 2022, STRONG-HF, TRED-HF y Berg 2021.
 *
 * La guía ESC de 2026 no se pudo abrir: lo que se dice de ella sale de Craciun.
 * El efecto conjunto de las cuatro familias es un cálculo indirecto y así se
 * presenta. Los cuatro ensayos del gráfico incluyeron a personas distintas y
 * por eso no se ordenan de mejor a peor.
 *
 * Cálculos propios: SOLVD, reducción de 16 % (5 a 26) = riesgo de 0,84 (0,74 a
 * 0,95). CIBIS-II: 17,3 − 11,8 = 5,5 puntos; 100 ÷ 5,5 = 18,2, o sea 19.
 */
import { BERG, BISO_INDIA, BOGIN, CIBIS2, CRACIUN, CRUZ, DAPAHF, MERIT, RALES, SHARMA, SOLVD, STRONG, TRED, TROMP, VADUGANATHAN_LIFE } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: la terapia médica fundamental de la IC con FEVI reducida (los cuatro pilares)',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Aquí empieza la segunda unidad, la de los medicamentos que alargan la vida cuando el corazón bombea con poca fuerza. Son cuatro familias. En las próximas clases las vas a conocer una por una, y hoy las vas a ver juntas, encima de un mostrador, con una pregunta que oirás muchas veces.' },
  objetivo: 'El objetivo de esta clase es que puedas explicarle a alguien por qué le formularon cuatro medicamentos para una sola enfermedad, y qué pierde si se queda con uno.',
  gancho: {
    titulo: '¿Cuál es la que sirve?',
    texto: 'Celmira tiene cincuenta y dos años y una panadería en Duitama. Salió hace ocho días del hospital con un diagnóstico que todavía le cuesta pronunciar y una fracción de eyección de 31 %. Pone cuatro cajas sobre tu mostrador, en fila, como si fueran moldes, y al final un recibo de «pendiente por entregar». «Esta me hace orinar y me quitó la hinchazón, así que esa sí sirve», dice, y aparta la furosemida. Luego señala las otras tres y el recibo. «Con estas no siento nada, y la que falta lleva una semana en trámite. Dígame la verdad: de esas cuatro, ¿cuál es la que sirve? Me quedo con esa y las demás las dejo para después».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-farmacologia.webp', ancho: 920, alto: 815,
      alt: 'Una farmacéutica de bata blanca le muestra una caja de medicamento a un hombre mayor en el mostrador.',
      pie: 'Quien sale del hospital con varias cajas nuevas suele hacer la primera pregunta de verdad en la farmacia.',
    },
    {
      tipo: 'revista', despuesDe: 1,
      src: '/img/clases/corazon-dilatado-junto-a-uno-pequeno.webp', ancho: 790, alto: 535,
      credito: { fuente: 'Thiene G, Calore C, De Gaspari M, et al. J Cardiovasc Dev Dis. 2024;11(10):300, figura 22', url: 'https://doi.org/10.3390/jcdd11100300', licencia: 'CC BY 4.0', cambios: 'Recorte: fotografía de los dos corazones, sin el esquema inferior.' },
      alt: 'Dos corazones humanos sobre fondo negro, junto a una regla: el de la izquierda es mucho más grande que el de la derecha.',
      pie: 'Dos corazones retirados en un trasplante. El de la izquierda se fue agrandando hasta perder la fuerza: es una miocardiopatía dilatada. El de la derecha es pequeño, pero rígido, y también falló. La foto muestra hasta dónde puede llegar el cambio de forma. No dice qué medicamentos recibieron esas personas.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/corazon-al-ingreso-y-al-ano-en-resonancia.webp', ancho: 699, alto: 643,
      credito: { fuente: 'Feng L, Su L, Ren J. Front Cardiovasc Med. 2025;12:1577680, figura 2', url: 'https://doi.org/10.3389/fcvm.2025.1577680', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuatro cortes de resonancia del corazón: arriba, marcados A, al ingreso; abajo, marcados B, un año después, con las cavidades más pequeñas.',
      pie: 'El corazón de un hombre de cincuenta y seis años con miocardiopatía dilatada. En A, al llegar al hospital; en B, un año después, con las cavidades más pequeñas. Recibió las cuatro familias, primero en dosis bajas, y también un dispositivo que estimula el corazón. Por eso la mejoría no se le puede atribuir solo a las tabletas, y un caso no promete lo mismo para todos.',
    },
  ],
  activacion: [
    { pregunta: 'Celmira dice que la furosemida «sí sirve» porque la siente. ¿Sentir un medicamento es una buena señal de que protege?', respuesta: 'No siempre. La furosemida saca líquido y eso se nota en horas. Las otras cuatro familias trabajan sobre lo que daña el corazón, y su mayor beneficio es algo que no se siente: la hospitalización o la muerte que no llegó.' },
    { pregunta: 'Si tuvieras que dejarle una sola caja, ¿cuál escogerías?', respuesta: 'Guarda tu respuesta. Al final de la clase vas a ver que la pregunta tiene un problema: supone que las cuatro hacen lo mismo y que una puede reemplazar a las demás.' },
  ],
  objetivos: [
    'Distinguir la terapia médica fundamental de los medicamentos que solo alivian la congestión.',
    'Relacionar cada una de las cuatro familias con el mecanismo que frena.',
    'Interpretar qué mostraron los ensayos de cada familia y qué tan firme es el cálculo de su efecto conjunto.',
    'Reconocer en una fórmula qué familia falta y remitir la pregunta sin cambiar el tratamiento.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Terapia médica fundamental', definicion: 'Las cuatro familias que la guía europea de 2026 recomienda para casi toda persona con fracción de eyección reducida [1].' },
    { icono: 'Gauge', termino: 'Fracción de eyección reducida', definicion: 'Desde 2026, la guía europea llama así a la que está por debajo de 50 %. Casi todos los ensayos que verás incluyeron a personas con 40 % o menos [1].' },
    { icono: 'Network', termino: 'Activación neurohormonal', definicion: 'La alarma que el cuerpo enciende cuando el corazón bombea poco. Al principio ayuda; si no se apaga, retiene sodio, aprieta los vasos y deforma el corazón [2].' },
    { icono: 'Percent', termino: 'Riesgo relativo', definicion: 'Compara dos grupos. Un valor de 0,70 dice que hubo treinta por ciento menos eventos que en el grupo de comparación. No dice cuántas personas se beneficiaron; para eso hay que mirar los porcentajes.' },
  ],
  mapa: {
    centro: 'Cuatro familias, cuatro frenos',
    ramas: [
      { titulo: 'Angiotensina', icono: 'Filter', nodos: ['Sacubitrilo/valsartán', 'IECA', 'ARA-II si no tolera los anteriores'] },
      { titulo: 'Adrenalina', icono: 'Activity', nodos: ['Bisoprolol', 'Carvedilol', 'Metoprolol succinato'] },
      { titulo: 'Aldosterona', icono: 'ShieldCheck', nodos: ['Espironolactona', 'Eplerenona'] },
      { titulo: 'SGLT2', icono: 'Droplets', nodos: ['Dapagliflozina', 'Empagliflozina'] },
      { titulo: 'Fuera de los cuatro', icono: 'Droplet', nodos: ['Furosemida: alivia', 'No los reemplaza'] },
    ],
  },
  secciones: [
    {
      titulo: 'La caja que sí se siente',
      parrafos: [
        'Celmira tiene razón en algo. Llegó al hospital con las piernas hinchadas y sin poder acostarse, y la furosemida le devolvió los zapatos. Eso es alivio, y el alivio importa.',
        'Pero la furosemida saca el agua que ya se acumuló. No cambia la razón por la que se acumula. Una revisión alineada con la guía europea de 2026 lo dice sin rodeos: los diuréticos de asa son esenciales para la congestión, pero **no sustituyen a los medicamentos que modifican la enfermedad** [1].',
        'Esos son los otros cuatro. La guía los llama terapia médica fundamental. Son un medicamento que frena la angiotensina, un betabloqueador, un antagonista de la aldosterona y un inhibidor de SGLT2 [1].',
        'Hay una dificultad que conviene decir en voz alta. Quien los toma no nota su mayor beneficio. Nadie llega a la farmacia a contar que esta semana no lo hospitalizaron. Por eso, cuando el dinero o la paciencia se acaban, son los primeros que se abandonan.',
      ],
    },
    {
      titulo: 'Una alarma que nadie apaga',
      parrafos: [
        '¿Por qué cuatro, si la enfermedad es una? Porque el corazón débil no se daña por un solo camino.',
        'Cuando bombea poco, el cuerpo cree que está perdiendo sangre. Entonces aprieta los vasos, acelera el pulso y guarda sodio y agua. En una hemorragia, esa respuesta salva la vida. En un corazón cansado se queda encendida por meses, y termina **deformando el músculo que quería proteger** [2].',
        'La primera familia frena la angiotensina, que cierra los vasos y ordena guardar sodio. La segunda, el betabloqueador, protege al corazón de la adrenalina, que lo acelera y con el tiempo mata células [3]. La tercera bloquea el receptor de la aldosterona, la hormona que retiene sodio y también endurece el corazón con tejido fibroso [4].',
        'La cuarta llegó por otra puerta. Los inhibidores de SGLT2 nacieron para la diabetes, y funcionaron también en quien no la tiene. Todavía no se sabe del todo por qué protegen el corazón. Ese «no se sabe» no les quita valor, porque lo que se midió fueron hospitalizaciones y muertes, no una teoría.',
      ],
    },
    {
      titulo: 'Lo que ganó cada una por separado',
      parrafos: [
        'Cada familia entró a la lista después de un ensayo grande, y casi siempre sobre lo que ya se usaba. Vale la pena verlo en orden.',
        'En 1991, el enalapril bajó las muertes en personas que tomaban el tratamiento de la época [5]. En 1999, el metoprolol succinato las bajó otra vez, agregado a lo anterior [6]. Ese mismo año lo hizo la espironolactona en personas muy enfermas [7]. Y en 2019, la dapagliflozina se sumó a todo eso y volvió a bajarlas [8].',
        'Fíjate en lo que eso significa. **Cada una ayudó a personas que ya tomaban otras.** Si hicieran lo mismo, la última no habría encontrado nada que mejorar.',
        'Es tentador poner los cuatro resultados en fila y premiar al número más bonito. No se puede. Los de la espironolactona estaban más graves, y los de la dapagliflozina ya venían mejor tratados. Un número más bajo no quiere decir que un medicamento sea mejor que otro.',
      ],
    },
    {
      titulo: 'Juntas: un cálculo, no una promesa',
      parrafos: [
        '¿Y las cuatro a la vez? Nadie ha hecho un ensayo que compare las cuatro contra ninguna. Hoy no sería ético dejar a alguien sin tratamiento. Lo que tenemos son cálculos.',
        'El más citado reunió tres ensayos. Comparó el tratamiento completo, que ya incluye sacubitrilo con valsartán, contra el antiguo, que solo tenía betabloqueador y un IECA o un ARA-II. Con el completo, las muertes de origen cardiovascular y las hospitalizaciones por insuficiencia cardíaca serían **menos de la mitad**. Para alguien de cincuenta y cinco años, los autores calcularon algo más de seis años adicionales de vida [9].',
        'Otro grupo juntó setenta y cinco ensayos por un camino distinto. También encontró que la combinación de las cuatro era la que más bajaba las muertes [10].',
        'Celmira tiene cincuenta y dos, así que esa cifra le queda cerca. Pero díselo como es. Es un promedio calculado con la suposición de que el efecto se mantiene durante años. Sirve para entender el tamaño de lo que está en juego. No sirve para prometerle una fecha a nadie.',
      ],
    },
    {
      titulo: 'Pocas dosis de todo, y pronto',
      parrafos: [
        'Durante años la costumbre fue otra. Se empezaba uno, se subía hasta la dosis plena y solo entonces llegaba el segundo. Completar los cuatro podía tomar de seis meses a un año [11].',
        'El problema es que el beneficio no espera. Con la dapagliflozina ya se notaba la diferencia a los veintiocho días [12]. Por eso la guía de 2026 pide lo contrario: **exposición temprana a las cuatro familias**, en dosis que la persona tolere, y aumentos cada una o dos semanas con control de síntomas, presión y laboratorio [1].',
        'Un ensayo de 2022 probó esa prisa bien vigilada en personas que salían del hospital. A los seis meses, quince de cada cien habían muerto o reingresado por insuficiencia cardíaca, contra veintitrés de cada cien con el cuidado habitual. Hubo más efectos adversos, aunque los graves fueron parecidos [13].',
        'Pronto no quiere decir igual para todos. A quien todavía está lleno de líquido se le saca primero ese líquido y luego se le sube el betabloqueador. A quien tiene la presión justa se le puede empezar por el inhibidor de SGLT2, que casi no la baja [1]. Lo que no se vale es que un obstáculo con una familia detenga a las otras tres.',
        'Ojo con la condición del ensayo: funcionó con visitas frecuentes y exámenes. Ningún ensayo ha demostrado que un orden sea mejor que los otros [11]. De cómo se suben las dosis se ocupa la unidad tres. Por ahora quédate con esto: dosis bajas de las cuatro suelen ser mejor plan que la dosis plena de una sola.',
      ],
    },
    {
      titulo: 'Lo que le dices a Celmira',
      parrafos: [
        'Vuelve al mostrador. Las cajas siguen en fila y ella espera que señales una.',
        'Le preguntas cómo hace el pan. «Harina, agua, sal y levadura», contesta. ¿Y cuál es la que sirve? Se ríe, porque ya entendió. La comparación cojea un poco: sin levadura no hay pan, y en cambio cada una de estas familias ayuda por sí sola. Pero la idea se sostiene. **Ninguna hace el trabajo de otra.**',
        'Después haces lo tuyo. Miras las cajas y el recibo, y compruebas que estén las cuatro familias y que ninguna se repita. La del recibo es la espironolactona. Le ayudas a saber a quién reclamar. Y le escribes al equipo que la dio de alta: «La paciente no ha empezado la espironolactona por demora en la entrega; pregunta si debe esperar». Tú no decides cuál se queda. Consigues que no pierda una familia por un papel.',
        'Ella hace la última pregunta, la que hacen todos: «¿Y cuando me sienta bien las dejo?». En un ensayo pequeño con personas ya recuperadas, casi la mitad recayó en seis meses al suspenderlas; de quienes siguieron, ninguna [14]. Se lo cuentas así. Celmira guarda juntas las tres cajas y el recibo, en la bolsa del pan. La furosemida la echa aparte. Es el mismo montón de antes, ordenado al revés.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Un corazón débil, cuatro frenos distintos',
      alt: 'Cada familia frena una parte distinta del daño, y por eso ninguna reemplaza a las otras.',
      origen: 'Un corazón que bombea poco enciende una alarma que no se apaga',
      nodos: [
        { dibujo: 'vaso', titulo: 'ARNI, IECA o ARA-II', efecto: 'Frenan la angiotensina', texto: 'Los vasos se abren y se retiene menos sodio. El ARNI, además, conserva los péptidos natriuréticos.', tono: 'normal' },
        { dibujo: 'corazon', titulo: 'Betabloqueador', efecto: 'Frena la adrenalina', texto: 'El pulso baja y el músculo trabaja con menos castigo.', tono: 'normal' },
        { dibujo: 'celula', titulo: 'Antagonista de la aldosterona', efecto: 'Bloquea su receptor', texto: 'Se retiene menos sodio y se forma menos tejido fibroso.', tono: 'normal' },
        { dibujo: 'rinon', titulo: 'Inhibidor de SGLT2', efecto: 'Actúa en el riñón', texto: 'Se elimina glucosa y sodio. No se sabe del todo por qué protege el corazón.', tono: 'normal' },
      ],
      resultado: 'Menos hospitalizaciones y menos muertes, por caminos que se suman.',
      nota: 'La furosemida no está aquí: saca el líquido acumulado, pero no frena ninguno de estos caminos.',
      fuente: 'referencias 1, 2, 3 y 4.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Riesgo de morir por cualquier causa en cuatro ensayos',
      alt: 'En los cuatro ensayos murieron menos personas con el medicamento que con placebo; los grupos eran distintos y no se pueden ordenar.',
      eje: 'Riesgo comparado con placebo; 1 significa igual',
      barras: [
        { etiqueta: 'Enalapril (1991)', valor: 0.84, min: 0.74, max: 0.95, rotulo: '0,84', tono: 'normal' },
        { etiqueta: 'Metoprolol succinato (1999)', valor: 0.66, min: 0.53, max: 0.81, rotulo: '0,66', tono: 'normal' },
        { etiqueta: 'Espironolactona (1999)', valor: 0.7, min: 0.6, max: 0.82, rotulo: '0,70', tono: 'normal' },
        { etiqueta: 'Dapagliflozina (2019)', valor: 0.83, min: 0.71, max: 0.97, rotulo: '0,83', tono: 'normal' },
      ],
      referencia: { valor: 1, texto: 'Igual que el placebo' },
      nota: 'La línea de cada barra muestra el margen de error. No es una carrera: cada ensayo incluyó a personas distintas, con el tratamiento de su época.',
      fuente: 'referencias 5, 6, 7 y 8.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato',
      titulo: 'El tamaño de lo que se pierde',
      texto: 'Es el riesgo calculado de muerte cardiovascular u hospitalización por insuficiencia cardíaca con el tratamiento completo, comparado con el antiguo. Sale de unir ensayos distintos, no de uno que las haya probado juntas [9].',
      dato: '0,38',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Las cuatro familias en una mirada',
      alt: 'Cada familia tiene sus medicamentos con evidencia, un dato que se vigila y una clase propia en esta unidad.',
      columnas: ['Familia', 'Cuáles', 'Qué se vigila primero', 'Dónde se estudia'],
      filas: [
        ['Freno de la angiotensina', 'Sacubitrilo/valsartán o IECA; ARA-II si no tolera ninguno', 'Presión, potasio y creatinina', 'Clases 8 y 9'],
        ['Betabloqueador', 'Bisoprolol, carvedilol o metoprolol succinato', 'Pulso, presión y congestión', 'Clase 10'],
        ['Antagonista de la aldosterona', 'Espironolactona o eplerenona', 'Potasio y función renal', 'Clase 11'],
        ['Inhibidor de SGLT2', 'Dapagliflozina o empagliflozina', 'Líquidos, ayunos e infección genital', 'Clase 12'],
      ],
      nota: 'El nebivolol y la finerenona tienen un lugar distinto. Se explica en las clases 10 y 11.',
      fuente: 'referencia 1.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una persona recibe enalapril y valsartán al mismo tiempo. ¿Cuántas de las cuatro familias tiene?',
      opciones: [
        { texto: 'Dos, porque son dos medicamentos con nombres y dosis diferentes.', correcta: false, retro: 'Los nombres cambian, pero los dos frenan la angiotensina. Cuenta familias, no cajas.' },
        { texto: 'Una, porque los dos frenan la angiotensina por caminos parecidos.', correcta: true, retro: 'Así es. Dos cajas de la misma familia no llenan el espacio de otra. Además, esa pareja es una duplicidad que hay que consultar con quien formula.' },
        { texto: 'Ninguna, porque desde 2026 solo cuenta sacubitrilo/valsartán.', correcta: false, retro: 'El IECA sigue en la terapia fundamental, y el ARA-II queda para quien no tolera los otros [1].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien publica: «Está probado que las cuatro familias dan seis años más de vida». ¿Qué le corriges?',
      opciones: [
        { texto: 'Que es un cálculo hecho para una edad, a partir de ensayos distintos.', correcta: true, retro: 'Exacto. La cifra es para alguien de cincuenta y cinco años, supone que el efecto dura y no viene de un ensayo que probara las cuatro juntas [9].' },
        { texto: 'Que el beneficio se midió solo en hospitalizaciones y no en muertes.', correcta: false, retro: 'También se calcularon las muertes, y bajaron. El problema de la frase es la certeza, no el desenlace.' },
        { texto: 'Que el cálculo vale únicamente para las personas que tienen diabetes.', correcta: false, retro: 'El análisis fue en personas con fracción de eyección reducida, con y sin diabetes.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira una de las cuatro de cerca', texto: 'Abre la espironolactona, la caja que Celmira no ha podido empezar, y busca qué examen acompaña su inicio.', boton: 'Ver espironolactona', ruta: '/vademecum/espironolactona' },
    { titulo: 'Practica con casos de insuficiencia cardíaca', texto: 'Lee una fórmula, cuenta familias y decide qué preguntarías al equipo tratante.', boton: 'Resolver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'Contar familias en una fórmula larga',
    enunciado: 'Un hombre de setenta y un años, con fracción de eyección de 33 %, trae siete medicamentos: losartán, carvedilol, amlodipino, furosemida, atorvastatina, ácido acetilsalicílico y omeprazol. Pregunta si con siete ya está completo.',
    pasos: [
      { titulo: 'Separa lo que alivia', accion: 'Pon aparte la furosemida.', porque: 'Trata la congestión. Hace falta mientras haya líquido, pero no ocupa el lugar de ninguna familia.' },
      { titulo: 'Busca el freno de la angiotensina', accion: 'Lo encuentras: es el losartán. Anota una pregunta: ¿por qué un ARA-II?', porque: 'La guía lo deja para quien no tolera un ARNI ni un IECA [1]. Tal vez hubo tos o hinchazón con otro, y ese dato no aparece en la fórmula.' },
      { titulo: 'Busca el betabloqueador', accion: 'Está: el carvedilol, uno de los que tienen evidencia.', porque: 'No cualquier betabloqueador sirve para esto. Lo verás en la clase 10.' },
      { titulo: 'Busca los otros dos', accion: 'No hay antagonista de la aldosterona ni inhibidor de SGLT2.', porque: 'Pueden faltar por una razón válida, como el potasio alto, o porque nadie los volvió a mirar. La fórmula sola no lo dice.' },
      { titulo: 'Escribe la pregunta', accion: 'Reúne potasio, función renal y presión, y consulta al médico si hay alguna razón para no usar las dos familias que faltan.', porque: 'Una pregunta con datos se responde. Una queja general, no.' },
    ],
    conclusion: 'Siete medicamentos y dos familias de cuatro. El número de cajas no dice si el tratamiento está completo.',
  },
  practica: {
    titulo: 'Pasar de un riesgo a personas',
    objetivo: 3,
    enunciado: 'En un ensayo con bisoprolol murieron 11,8 % de quienes lo recibieron y 17,3 % de quienes recibieron placebo, en un promedio de un año y tres meses [15]. Un colega resume: «el bisoprolol salva a una de cada tres personas».',
    preguntas: ['¿Cuántas muertes menos hubo por cada cien personas tratadas?', '¿A cuántas personas hay que tratar durante ese tiempo para evitar una muerte?', '¿Qué confundió el colega?'],
    pistas: ['Resta los dos porcentajes antes de dividir.', 'Divide cien entre esa diferencia y redondea hacia arriba.', 'Pregúntate: ¿un tercio de quiénes?'],
    solucion: [
      'Diecisiete coma tres menos once coma ocho da 5,5. Hubo cinco o seis muertes menos por cada cien personas.',
      'Cien dividido entre 5,5 da 18,2. Se redondea a diecinueve personas tratadas durante algo más de un año para evitar una muerte.',
      'El colega tomó la reducción relativa, que es de cerca de un tercio de las muertes, y la leyó como un tercio de las personas. La mayoría no habría muerto en ese plazo con ningún tratamiento.',
      'Sigue siendo un resultado grande. Decirlo bien no lo achica: lo hace creíble.',
    ],
  },
  caso: {
    titulo: 'El betabloqueador primero, lo demás en marzo',
    objetivo: 4,
    contexto: 'En una consulta de seguimiento, una mujer de sesenta años con fracción de eyección de 29 % toma enalapril, furosemida y bisoprolol en dosis baja. Tiene presión de 122 sobre 76, pulso de 72, potasio de 4,3 y filtración de 70. En la historia dice: «Subir bisoprolol a dosis plena. Reevaluar otras familias en marzo». Estamos en septiembre.',
    pregunta: '¿Qué haces con esa nota?',
    opciones: [
      { texto: 'La respetas sin comentarios, porque primero hay que llegar a la dosis plena de uno.', correcta: false, retro: 'Ese era el orden antiguo. La revisión alineada con la guía de 2026 llama a esta espera el error de secuencia más común [1].' },
      { texto: 'Le entregas a la paciente espironolactona y le pides que la empiece mientras tanto.', correcta: false, retro: 'Iniciar un tratamiento no te corresponde, y este necesita potasio y función renal vigilados desde el comienzo.' },
      { texto: 'Le consultas al médico, con estos datos, si puede adelantar las familias que faltan.', correcta: true, retro: 'Sí. Faltan dos familias, y ni la presión, ni el potasio ni la función renal parecen impedirlas. La decisión es del médico; tu aporte es que no se tome por olvido en marzo.' },
      { texto: 'Sugieres suspender el bisoprolol para darle espacio a las familias que faltan.', correcta: false, retro: 'No compiten por un cupo. Quitar una familia para poner otra deja el mismo vacío en otro lado.' },
    ],
  },
  errores: [
    { error: '«La que sirve es la que se siente».', correccion: 'La furosemida se siente porque saca líquido. Las que alargan la vida casi no se notan. Explícalo el primer día, antes de que la persona escoja sola.' },
    { error: 'Contar cajas en lugar de familias.', correccion: 'Un IECA y un ARA-II juntos son una sola familia repetida, y un riesgo. El espacio de las otras tres sigue vacío.' },
    { error: 'Esperar la dosis plena de un medicamento para empezar el siguiente.', correccion: 'La guía de 2026 pide exposición temprana a las cuatro, con dosis tolerables y aumentos vigilados [1].' },
    { error: 'Presentar los años de vida calculados como una garantía.', correccion: 'Son un promedio que sale de unir ensayos. Úsalos para mostrar cuánto importa el tratamiento, no para prometer.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la furosemida no hace parte de la terapia médica fundamental?', respuesta: 'Porque alivia la congestión, pero no modifica la enfermedad. Es necesaria mientras haya líquido acumulado y no reemplaza a ninguna de las cuatro familias.' },
    { objetivo: 2, pregunta: 'Nombra las cuatro familias y lo que frena cada una.', respuesta: 'ARNI, IECA o ARA-II, la angiotensina. Betabloqueador, la adrenalina. Espironolactona o eplerenona, la aldosterona. Inhibidor de SGLT2, el cotransportador del riñón, con un beneficio en el corazón que todavía no se explica del todo.' },
    { objetivo: 3, pregunta: '¿Por qué no puedes decir que el metoprolol es mejor que el enalapril mirando el gráfico de los cuatro ensayos?', respuesta: 'Porque los ensayos incluyeron a personas distintas, en épocas distintas y con otro tratamiento de fondo. No se compararon entre sí.' },
    { objetivo: 4, pregunta: 'En una fórmula faltan dos familias. ¿Qué datos reúnes antes de llamar?', respuesta: 'Presión, pulso, potasio y función renal, y si hubo una intolerancia anterior. Con eso preguntas si hay una razón para que falten. No las agregas.' },
    { objetivo: 1, pregunta: 'La persona se siente bien y quiere suspender. ¿Qué le explicas?', respuesta: 'Que sentirse bien puede ser el efecto del tratamiento. En personas ya recuperadas, casi la mitad recayó en seis meses al suspenderlo. Cualquier cambio se conversa con su médico.' },
  ],
  resumen: [
    'La terapia fundamental son cuatro familias: freno de la angiotensina, betabloqueador, antagonista de la aldosterona e inhibidor de SGLT2 [1].',
    'La furosemida alivia, pero no ocupa el lugar de ninguna.',
    'Cada familia bajó las muertes en personas que ya tomaban otras. Por eso se suman y no se escogen.',
    'El efecto de las cuatro juntas es un cálculo grande y convincente, no una promesa.',
    'Se empieza pronto, con dosis bajas de las cuatro. Tú cuentas familias, buscas la que falta y preguntas por qué.',
  ],
  referencias: [CRACIUN, CRUZ, BISO_INDIA, BOGIN, SOLVD, MERIT, RALES, DAPAHF,
    VADUGANATHAN_LIFE, TROMP, SHARMA, BERG, STRONG, TRED, CIBIS2],
  keywords: ['terapia médica fundamental', 'cuatro pilares insuficiencia cardíaca', 'FEVI reducida', 'betabloqueador', 'iSGLT2', 'espironolactona', 'sacubitrilo/valsartán', 'guía ESC 2026', 'farmacia clínica'],
};
