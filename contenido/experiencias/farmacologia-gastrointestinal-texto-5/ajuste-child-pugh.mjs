/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central (ver fuentes.mjs).
 *
 * Texto completo: Weersink 2018 y sus dos tablas anexas (clase de seguridad y dosis por
 * Child-Pugh), Kletzl 2022 (tabla 1: los cinco criterios, con INR), Thüring 2020 (clase C
 * de 10 a 15) y Deng 2026. Solo el resumen: Steelandt 2015, El-Khateeb 2021 y Franz 2013.
 *
 * NO se pudieron abrir las fichas técnicas oficiales (FDA, EMA, INVIMA). Los ajustes por
 * clase salen de Weersink, un grupo de expertos de los Países Bajos, y la clase lo dice.
 * Hay que contrastarlos con la ficha vigente de cada producto.
 *
 * Tablas: Thüring usa segundos de protrombina y Kletzl usa INR. Aquí se enseña el INR.
 *
 * Cálculos propios, rehechos aparte:
 *   Crisanto: bilirrubina 2,4 (2) + albúmina 2,9 (2) + INR 1,5 (1) + ascitis leve (2) +
 *     sin encefalopatía (1) = 8, clase B.
 *   Graciliana: 1,4 (1) + 3,2 (2) + 1,3 (1) + sin ascitis (1) + sin encefalopatía (1) = 6, A.
 *   Eudoro: 3,4 (3) + 2,6 (3) + 1,8 (2) + ascitis moderada (3) + encefalopatía 1 (2) = 13, C.
 *   Rosalbina: 1,0 (1) + 3,8 (1) + INR 2,6 con warfarina (3) + 1 + 1 = 7, falsa clase B.
 *     Si el INR no contara más de 1 punto, sería 5, clase A.
 *   Metoclopramida: 10 mg × 3 = 30 mg/día; la mitad son 15 mg/día, 5 mg por toma.
 *
 * Todas las personas son ficticias.
 */
import { KLETZL, THURING, WEERSINK, KHATEEB, STEELANDT, FRANZ, DENG } from './fuentes.mjs';

export default {
  titulo: 'Ajuste de dosis según Child-Pugh: procedimiento con ficha técnica',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. La clase pasada terminó con una pregunta sin responder: ¿qué tan avanzada está la cirrosis? Hoy la respondes. Vas a sumar cinco datos, poner una letra y abrir la ficha técnica en la página correcta. Ten a la mano papel y lápiz, porque esta es una clase para hacer cuentas.' },
  objetivo: 'El objetivo de esta clase es que puedas calcular la clase Child-Pugh de una persona y usarla para decidir, fármaco por fármaco, si la dosis se queda, se baja o se cambia el medicamento.',
  gancho: {
    titulo: 'Una fórmula de cinco renglones',
    texto: 'Crisanto maneja una lancha entre Magangué y los pueblos del río. Salió ayer del hospital con el primer diagnóstico de su vida: cirrosis. Hoy su nieto trae la fórmula del alta, mojada en una esquina. Son cinco renglones: omeprazol, carvedilol, losartán, metoclopramida y tramadol. Ninguno está mal escrito. Todos son conocidos. En ningún lado dice qué tan enfermo está el hígado. Pero grapada detrás viene una hoja de laboratorio que nadie te pidió leer. Tienes ocho minutos antes de que salga la lancha. ¿Por dónde empiezas?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de profesionales de la salud revisa datos en una tableta alrededor de una mesa.',
      pie: 'El puntaje Child-Pugh mezcla exámenes y examen físico: casi siempre se completa entre varias personas.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/venas-dilatadas-en-el-abdomen.webp', ancho: 750, alto: 585,
      alt: 'Abdomen muy distendido de una persona acostada, con venas dilatadas visibles bajo la piel alrededor del ombligo.',
      pie: 'Abdomen de un hombre de 50 años con cirrosis por alcohol. Está distendido por líquido y se dibujan venas gruesas bajo la piel. Son parte de los atajos que viste en la clase anterior. Este paciente tenía además un tumor en el hígado, así que su caso es más complejo que el de la mayoría. Una ascitis así se ve; una pequeña solo aparece en la ecografía.',
      credito: { fuente: 'King SJ, Nguyen C, Brownlee MB, et al. Cureus. 2025;17(7):e88011, figura 1', url: 'https://doi.org/10.7759/cureus.88011', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/liquido-alrededor-del-higado-en-ecografia.webp', ancho: 750, alto: 409,
      alt: 'Ecografía del abdomen: una flecha roja señala una franja oscura de líquido por encima del hígado.',
      pie: 'Así se ve la ascitis en una ecografía. La flecha señala una franja negra: es líquido que rodea el hígado. El paciente, de 39 años, consultó por una ascitis cuya causa no estaba clara. La imagen dice que hay líquido, no por qué lo hay. Para sumar puntos de Child-Pugh, antes tiene que haber un diagnóstico de cirrosis.',
      credito: { fuente: 'Alotaibi MA, Al Othman AM. Cureus. 2022;14(3):e23256, figura 1', url: 'https://doi.org/10.7759/cureus.23256', licencia: 'CC BY 3.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/ascitis-en-tomografia-y-resonancia.webp', ancho: 1400, alto: 637,
      alt: 'Tomografía a la izquierda y resonancia a la derecha del abdomen de una persona con cirrosis. Una franja de líquido rodea el hígado.',
      pie: 'Tomografía y resonancia de un hombre de 28 años con cirrosis por enfermedad de Wilson, una acumulación de cobre. Llegó orientado y con ascitis moderada. Tenía bilirrubina de más de 30 mg/dL, albúmina de 2,6 e INR de 2,05. Practica con él: 3, 3, 2, 3 y 1 puntos suman 12, clase C. La cuenta es nuestra; los autores usaron otras escalas. Ningún fármaco causó su cirrosis.',
      credito: { fuente: 'Bangash AA, Bangash MA, Harris CC, et al. Front Med (Lausanne). 2026;13:1973024, figura 1', url: 'https://doi.org/10.3389/fmed.2026.1973024', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué te dice mejor cuánto trabaja un hígado: las transaminasas o la albúmina?',
      respuesta: 'La albúmina, porque el hígado la fabrica. Las transaminasas informan sobre células dañadas. Por eso el puntaje de hoy usa albúmina y no ALT ni AST.',
    },
    {
      pregunta: 'Si la ficha técnica de un fármaco no dice nada sobre el hígado, ¿significa que es seguro?',
      respuesta: 'No. Muchas veces significa que nadie lo estudió. Hoy vas a distinguir entre seguro, sin datos y desaconsejado.',
    },
  ],
  objetivos: [
    'Calcular el puntaje Child-Pugh con cinco datos y asignar la clase A, B o C.',
    'Reconocer los datos que falsean el puntaje.',
    'Buscar el ajuste hepático en una ficha técnica y traducirlo a la clase Child-Pugh.',
    'Decidir para cada fármaco si se mantiene, se ajusta o se evita, y comunicarlo.',
  ],
  conceptos: [
    { icono: 'Calculator', termino: 'Child-Pugh', definicion: 'Suma de cinco datos que gradúa la gravedad de una cirrosis. Va de 5 a 15 puntos y se expresa con una letra: A, B o C [1,2].' },
    { icono: 'Droplets', termino: 'Ascitis', definicion: 'Líquido acumulado dentro del abdomen. Hincha la barriga y sube el peso.' },
    { icono: 'Zap', termino: 'Encefalopatía hepática', definicion: 'Alteración del cerebro por la falla del hígado. Empieza con sueño cambiado e irritabilidad y puede llegar al coma [1].' },
    { icono: 'Timer', termino: 'INR', definicion: 'Medida de cuánto tarda en coagular la sangre. Sube cuando el hígado fabrica pocos factores, y también con la warfarina.' },
    { icono: 'FileText', termino: 'Ficha técnica', definicion: 'Documento oficial de un medicamento, aprobado por la autoridad sanitaria. Trae dosis, contraindicaciones, advertencias y farmacocinética.' },
  ],
  mapa: {
    centro: 'De la hoja de laboratorio a la dosis',
    ramas: [
      { titulo: 'Reunir', icono: 'ClipboardList', nodos: ['Bilirrubina', 'Albúmina', 'INR', 'Ascitis', 'Encefalopatía'] },
      { titulo: 'Sumar', icono: 'Calculator', nodos: ['A: 5 a 6', 'B: 7 a 9', 'C: 10 a 15'] },
      { titulo: 'Buscar', icono: 'FileSearch', nodos: ['Posología', 'Contraindicaciones', 'Advertencias', 'Farmacocinética'] },
      { titulo: 'Decidir', icono: 'CheckCircle2', nodos: ['Mantener', 'Ajustar', 'Evitar', 'Sin datos: consultar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres exámenes y dos miradas',
      parrafos: [
        'La hoja de Crisanto trae veinte resultados. Tú necesitas tres. La **bilirrubina** dice si el hígado está pudiendo botar por la bilis. La **albúmina** dice si está fabricando proteínas. El **INR** dice si alcanza a fabricar los factores que coagulan la sangre. Los tres hablan de trabajo hecho, no de células rotas.',
        'Los otros dos datos no salen del laboratorio. Hay que mirar y preguntar. Uno es la **ascitis**. Le preguntas al nieto y te muestra el cinturón: dos huecos más desde agosto. La epicrisis lo confirma, ascitis leve.',
        'El otro es la **encefalopatía**. No esperes a alguien dormido. El primer grado es sutil: la persona duerme mal, se irrita, tiembla o escribe distinto. En el segundo ya se pierde con las fechas [1]. Por eso conviene preguntarle a quien vive con ella. El nieto se ríe: «Mi abuelo está igual de cansón que siempre, y ayer me ganó al dominó». Sin encefalopatía.',
        'Con esos cinco datos ya puedes sumar.',
      ],
    },
    {
      titulo: 'La suma de Crisanto',
      parrafos: [
        'Cada dato recibe 1, 2 o 3 puntos. Uno es lo mejor y tres lo peor. Como son cinco, nadie saca menos de 5 ni más de 15. Los cortes no se memorizan el primer día. Se consultan en la tabla, y con la práctica se quedan solos.',
        'Vamos con los de Crisanto. Su bilirrubina es de 2,4 mg/dL, entre 2 y 3: **2 puntos**. Su albúmina es de 2,9, entre 2,8 y 3,5: **2 puntos**. El INR está en 1,5, por debajo de 1,7: **1 punto**. La ascitis es leve: **2 puntos**. Sin encefalopatía: **1 punto** [1].',
        'Suma conmigo: dos, cuatro, cinco, siete, **ocho**. De 5 a 6 es clase A, de 7 a 9 es clase B, y de 10 en adelante es clase C [1,2]. Crisanto está en **B**, una cirrosis moderada.',
        'Fíjate en lo que acaba de pasar. Hace tres minutos tenías una fórmula muda. Ahora tienes una letra, y esa letra abre la puerta de las fichas técnicas.',
      ],
    },
    {
      titulo: 'Cuando la suma sale bien y el resultado está mal',
      parrafos: [
        'La aritmética es fácil. Lo difícil es que los números hablen de verdad del hígado. Hay cuatro trampas que se repiten.',
        'La primera es la **warfarina**. Si la persona la toma, el INR sube por el medicamento y no por el hígado. Le regalas dos puntos que no tiene. La segunda es la **albúmina intravenosa**: si se la pusieron ayer en el hospital, el número de hoy está prestado.',
        'La tercera es mezclar fechas. Una bilirrubina de marzo y una albúmina de diciembre no describen a la misma persona. Los datos deben ser de los mismos días, y el puntaje se repite cuando algo cambia. La cuarta es usar el puntaje en quien no tiene cirrosis. En los Países Bajos encontraron que la mayoría de los pacientes marcados en el sistema con «insuficiencia hepática» no tenía cirrosis, y las alertas de dosis saltaban sin razón [3].',
        'Y queda un límite que no se corrige con cuidado. El Child-Pugh se creó para estimar pronóstico, no para medir cuánto fármaco depura un hígado [4]. Dos personas en clase B pueden manejar la misma tableta de forma distinta. Lo usamos porque las fichas técnicas hablan ese idioma y porque no hay nada mejor. Es una brújula, no un mapa.',
      ],
    },
    {
      titulo: 'Dónde mirar en la ficha técnica',
      parrafos: [
        'Una ficha técnica puede tener treinta páginas. Para el hígado te bastan cuatro paradas, y conviene hacerlas siempre en el mismo orden.',
        'Empieza por la **posología**, en poblaciones especiales. Ahí está el ajuste, si lo hay. Sigue con las **contraindicaciones**, porque una prohibición anula cualquier dosis. Luego las **advertencias**, donde aparecen los controles que piden. Termina en la **farmacocinética**: allí cuentan si alguien estudió el fármaco en cirrosis y cuánto subió la exposición.',
        'Las fichas suelen decir leve, moderada o grave. En los estudios, **leve** es Child-Pugh A y **moderada** es B [1]. **Grave** corresponde a C. Si la ficha solo dice «usar con precaución», no te dio una dosis: te devolvió la pregunta.',
        'Eso pasa mucho. La información de los productos sobre cirrosis suele faltar o ser confusa. Por eso un grupo holandés revisó 209 fármacos y publicó una recomendación por clase [3]. Es la fuente que usamos hoy. No reemplaza la ficha vigente en tu país: la complementa cuando se queda callada.',
        '¿Y si ninguna fuente trae el dato? Un modelo francés calcula que, para la mayoría de los fármacos, la exposición libre se multiplica por cerca de 2 en la clase A y por 3,5 en la B [5]. Sus autores proponen reducir la dosis en esa proporción cuando no hay nada más. Es un punto de partida para conversar con el médico, nunca una orden para aplicar en solitario.',
      ],
    },
    {
      titulo: 'Los cinco renglones, uno por uno',
      parrafos: [
        'Crisanto es clase B. Con esa letra, la fórmula cambia de aspecto.',
        '**Omeprazol**, 40 miligramos al día. En clase B el tope es de 20 [3]. Hay que bajarlo, y de paso preguntar por cuánto tiempo lo necesita. **Carvedilol**, a la dosis inicial habitual. En clase B se empieza con la mitad y se sube despacio [3]. **Losartán**, 50 miligramos. El grupo holandés propone empezar con 12,5 en las clases A y B, y lo considera no seguro en la C [3]. Con ascitis, además, el médico debe decidir si lo necesita.',
        '**Metoclopramida**, 10 miligramos tres veces al día. En clase B se usa la mitad [3]: serían 5 por toma. **Tramadol**, 50 miligramos cada seis horas. En clase B se empieza con 25 y no se pasan 100 cada doce horas [3]. Como viste en la clase anterior, otros autores prefieren evitarlo. Es el primero que cuestionas, porque la metoclopramida y él pueden sumar somnolencia.',
        'Cinco renglones conocidos, cinco que tocar. Ninguno era un error de escritura. A todos les faltaba la misma letra.',
      ],
    },
    {
      titulo: 'Tres minutos antes de la lancha',
      parrafos: [
        'Llamas al hospital y te contesta el médico del alta. No le lees la fórmula completa ni le das una clase. Le dices: «Crisanto, cirrosis Child-Pugh B, ocho puntos: bilirrubina 2,4, albúmina 2,9, INR 1,5, ascitis leve, sin encefalopatía. Hay cinco dosis por encima de lo recomendado para esa clase. ¿Las revisamos?».',
        'Con el puntaje desglosado, él puede corregirte si algo no cuadra. Acuerdan bajar omeprazol, carvedilol y metoclopramida. El losartán queda en pausa hasta el control, por la ascitis. El tramadol se cambia por acetaminofén con tope de 2 gramos al día [6]. Todo queda por escrito, con su nombre y la hora.',
        'No es un trámite. En un hospital suizo, el 20 % de los medicamentos que tomaban las personas con cirrosis tenía una dosis inadecuada. Los autores calcularon 94 días extra de hospital por reacciones adversas [7].',
        'Le explicas al nieto el horario nuevo y le anotas en grande tres señales para volver: más barriga, orina oscura o el abuelo confundido. Él dobla el papel y corre al muelle. En la hoja de laboratorio quedó escrito, con tu letra, «Child-Pugh B, 8 puntos», y la fecha. La próxima persona que abra esa carpeta ya no empezará de cero.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Puntaje Child-Pugh',
      alt: 'Cinco datos reciben de 1 a 3 puntos. La suma de 5 a 6 es clase A, de 7 a 9 es B y de 10 a 15 es C.',
      columnas: ['Dato', '1 punto', '2 puntos', '3 puntos', 'Crisanto'],
      filas: [
        ['Bilirrubina, mg/dL', 'Menos de 2', '2 a 3', 'Más de 3', '2,4: 2 puntos'],
        ['Albúmina, g/dL', 'Más de 3,5', '2,8 a 3,5', 'Menos de 2,8', '2,9: 2 puntos'],
        ['INR', 'Menos de 1,7', '1,7 a 2,3', 'Más de 2,3', '1,5: 1 punto'],
        ['Ascitis', 'No hay', 'Leve', 'Moderada', 'Leve: 2 puntos'],
        ['Encefalopatía', 'No hay', 'Grado 1 o 2', 'Grado 3 o 4', 'No: 1 punto'],
      ],
      nota: 'Suma: 5 a 6, clase A; 7 a 9, clase B; 10 a 15, clase C. Algunas tablas usan los segundos de protrombina en lugar del INR. No mezcles las dos.',
      fuente: 'Kletzl y colaboradores 2022, tabla 1 [1]; clase C: Thüring y colaboradores 2020 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'consejo',
      titulo: 'Escribe los puntos, no solo la letra',
      texto: '«Child-Pugh B» no se puede revisar. «8 puntos: bilirrubina 2, albúmina 2, INR 1, ascitis 2, encefalopatía 1» sí. Si mañana la ascitis desaparece, quien lea sabrá qué número cambiar.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Exposición libre calculada para la mayoría de los fármacos',
      alt: 'Frente a una persona sana, la exposición libre se duplica en la clase A y llega a 3,5 veces en la clase B.',
      eje: 'Veces frente a una persona sana',
      barras: [
        { etiqueta: 'Hígado sano', valor: 1, rotulo: '1', tono: 'bien' },
        { etiqueta: 'Child-Pugh A', valor: 2, rotulo: '2', tono: 'alerta' },
        { etiqueta: 'Child-Pugh B', valor: 3.5, rotulo: '3,5', tono: 'alto' },
      ],
      nota: 'Es la predicción típica de un modelo, no una medición. Cada fármaco puede apartarse mucho. Para la clase C el resumen no da una cifra.',
      fuente: 'Steelandt y colaboradores 2015 [5].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'El mismo fármaco en tres hígados',
      alt: 'Varios fármacos se usan con ajuste en las clases A y B y se consideran no seguros en la clase C.',
      columnas: ['Fármaco', 'Clase A', 'Clase B', 'Clase C'],
      filas: [
        ['Omeprazol', 'Máximo 20 mg al día', 'Máximo 20 mg al día', 'No seguro'],
        ['Esomeprazol', 'Sin ajuste', 'Sin ajuste', 'Máximo 20 mg al día'],
        ['Carvedilol', 'Sin ajuste', 'Iniciar con 50 %', 'Iniciar con 25 %'],
        ['Amlodipino', 'Sin ajuste', 'Iniciar con 50 %', 'Iniciar con 25 %'],
        ['Losartán', 'Iniciar con 12,5 mg', 'Iniciar con 12,5 mg', 'No seguro'],
        ['Metoclopramida', 'Sin ajuste', '50 % de la dosis', '50 % de la dosis'],
        ['Tramadol', 'Iniciar con 50 mg cada 12 h', 'Iniciar con 25 mg; máximo 100 mg cada 12 h', 'Iniciar con 25 mg; máximo 100 mg cada 12 h'],
      ],
      nota: 'Son recomendaciones de un panel de los Países Bajos, no fichas técnicas. Contrástalas con la ficha vigente del producto que dispensas.',
      fuente: 'Weersink y colaboradores 2018, tabla anexa 2 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Qué hacer con cada renglón',
      alt: 'Si la fuente lo desaconseja en esa clase, se propone otro. Si da una dosis, se ajusta. Si no hay datos, se consulta antes de entregar.',
      preguntas: [
        {
          pregunta: '¿La ficha o la recomendación lo contraindica en esta clase?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No ajustes: propón al médico otro fármaco.', tono: 'alto' },
            { cuando: 'No', hacer: 'Sigue a la dosis.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Hay una dosis para esta clase?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Compárala con la fórmula y propón el ajuste si está por encima.', tono: 'alerta' },
            { cuando: 'Dice que no necesita ajuste', hacer: 'Mantenla y vigila el efecto.', tono: 'bien' },
            { cuando: 'No hay datos', hacer: 'Sigue a la última pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Existe una alternativa con datos en cirrosis?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Propón el cambio.', tono: 'bien' },
            { cuando: 'No', hacer: 'El médico valora beneficio y riesgo; dosis baja, control temprano y registro.', tono: 'alerta' },
          ],
        },
      ],
      fuente: 'Elaboración propia a partir de las clases de seguridad de Weersink y colaboradores 2018 [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Bilirrubina 1,8 mg/dL, albúmina 3,0 g/dL, INR 1,8, sin ascitis, sin encefalopatía. ¿Qué clase es?',
      opciones: [
        { texto: 'Clase A, con 6 puntos.', correcta: false, retro: 'Revisa el INR: 1,8 está entre 1,7 y 2,3 y vale 2. La albúmina también vale 2.' },
        { texto: 'Clase B, con 7 puntos.', correcta: true, retro: 'Bilirrubina 1, albúmina 2, INR 2, ascitis 1 y encefalopatía 1. Suman 7, el primer escalón de la clase B [1].' },
        { texto: 'Clase B, con 9 puntos.', correcta: false, retro: 'La letra está bien, pero sobran 2 puntos. Lo ausente no vale 0 ni 2: vale 1.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La ficha de un fármaco dice: «No se ha estudiado en insuficiencia hepática grave». Tu paciente es clase C. ¿Cómo lo lees?',
      opciones: [
        { texto: 'Que es seguro, porque no aparece como contraindicado.', correcta: false, retro: 'La falta de estudios no es una prueba de seguridad. Solo dice que nadie lo sabe todavía.' },
        { texto: 'Que debo usar la misma dosis de la clase moderada.', correcta: false, retro: 'En la clase C la exposición puede ser mayor. Copiar la dosis de la B sería adivinar.' },
        { texto: 'Que no hay datos y conviene buscar otra opción.', correcta: true, retro: 'Grave equivale a clase C. Sin datos, se prefiere una alternativa estudiada; si no existe, decide el médico con vigilancia.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Si Crisanto fuera clase C, ¿qué cambiaría con su omeprazol?',
      opciones: [
        { texto: 'Se propondría otro fármaco, como el esomeprazol con tope.', correcta: true, retro: 'En la clase C el omeprazol figura como no seguro. El esomeprazol se admite hasta 20 mg al día [3].' },
        { texto: 'Se bajaría a 10 mg, la mitad del tope de la clase B.', correcta: false, retro: 'La recomendación para la C no es una dosis menor: es evitarlo. Una prohibición no se convierte en ajuste.' },
        { texto: 'Se mantendría en 20 mg, porque el tope es el mismo.', correcta: false, retro: 'El tope de 20 mg vale para A y B. En la C cambia la clase de seguridad.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Haz la prueba con el carvedilol', texto: 'Abre la monografía y busca qué dice del hígado. ¿En cuál de las cuatro paradas lo encontraste?', boton: 'Ver carvedilol', ruta: '/vademecum/carvedilol' },
    { titulo: 'Mide tu revisión de fórmulas', texto: 'Un examen de atención farmacéutica para practicar la detección y la comunicación de problemas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  proceso: {
    titulo: 'El procedimiento completo, en seis pasos',
    intro: 'Sirve igual para una fórmula de un renglón o de diez.',
    pasos: [
      { titulo: 'Confirma la cirrosis', detalle: 'El puntaje no se aplica a un hígado graso, a una hepatitis aguda ni a unas transaminasas altas.', icono: 'FileSearch', evidencia: 'Diagnóstico escrito en la historia o la epicrisis' },
      { titulo: 'Reúne los cinco datos', detalle: 'Bilirrubina, albúmina e INR de los mismos días. Ascitis y encefalopatía por historia y por quien convive con la persona.', icono: 'ClipboardList', evidencia: 'Los cinco datos con fecha' },
      { titulo: 'Busca lo que los falsea', detalle: 'Warfarina, albúmina intravenosa reciente, exámenes de distintas fechas.', icono: 'AlertTriangle', evidencia: 'Nota de cada dato dudoso' },
      { titulo: 'Suma y clasifica', detalle: 'De 1 a 3 puntos por dato. A de 5 a 6, B de 7 a 9, C de 10 a 15.', icono: 'Calculator', evidencia: 'Puntaje desglosado y letra' },
      { titulo: 'Busca cada fármaco', detalle: 'Posología, contraindicaciones, advertencias y farmacocinética de la ficha vigente. Si no alcanza, una recomendación publicada.', icono: 'BookOpen', evidencia: 'Fuente y fecha de consulta' },
      { titulo: 'Decide y comunica', detalle: 'Propón al médico mantener, ajustar o cambiar. Explica a la familia el horario y las señales de alarma.', icono: 'CheckCircle2', evidencia: 'Registro con nombre, hora y acuerdo' },
    ],
  },
  ejemploResuelto: {
    titulo: 'Graciliana y sus dos fórmulas',
    enunciado: 'Graciliana dirige un coro en Ciénaga y tiene cirrosis por hepatitis C ya curada. Bilirrubina 1,4 mg/dL, albúmina 3,2 g/dL, INR 1,3. Sin ascitis. Duerme bien y ensaya tres horas sin perderse. No toma anticoagulantes. Le formulan amlodipino de 10 mg al día y omeprazol de 40 mg al día. ¿Entregas?',
    pasos: [
      { titulo: 'Puntúa los exámenes', accion: 'Bilirrubina 1, albúmina 2, INR 1. Van **4**.', porque: 'Solo la albúmina sale del primer tramo: 3,2 está entre 2,8 y 3,5 [1].' },
      { titulo: 'Puntúa lo clínico', accion: 'Ascitis 1, encefalopatía 1. Total: **6 puntos**, clase **A**.', porque: 'Lo que no existe vale 1, no 0.' },
      { titulo: 'Revisa el amlodipino', accion: 'En clase A **no necesita ajuste**.', porque: 'La reducción a la mitad empieza en la B [3]. Queda vigilar la presión y la hinchazón de tobillos.' },
      { titulo: 'Revisa el omeprazol', accion: '40 mg supera el tope de **20 mg** para la clase A.', porque: 'La clase A también tiene ajustes. Leve no quiere decir sano [3].' },
    ],
    conclusion: 'Entregas el amlodipino y llamas por el omeprazol. Al médico le das la clase, el puntaje y la propuesta: 20 mg al día, o decirte por qué necesita más. A Graciliana le pides que pregunte por su letra en cada control, porque puede cambiar.',
  },
  practica: {
    titulo: 'La hoja de Eudoro', objetivo: [1, 3, 4],
    enunciado: 'Eudoro cuida una finca de mango en Tocaima y tiene cirrosis. Bilirrubina 3,4 mg/dL, albúmina 2,6 g/dL, INR 1,8. Ascitis moderada. Su esposa cuenta que duerme de día, está irritable y le tiembla la mano. No se pierde en las fechas. No toma anticoagulantes. En su fórmula hay losartán de 50 mg y metoclopramida de 10 mg tres veces al día.',
    preguntas: [
      '¿Cuál es su puntaje, dato por dato, y su clase?',
      '¿Qué propones con cada uno de los dos fármacos?',
      '¿Qué parte del relato de la esposa necesita atención hoy?',
    ],
    pistas: [
      'Usa la tabla de la sección 2. Hay tres datos que valen 3 puntos.',
      'Uno se desaconseja en su clase. El otro se ajusta.',
      'Repasa los primeros grados de la encefalopatía.',
    ],
    solucion: [
      '**El puntaje.** Bilirrubina 3, albúmina 3, INR 2, ascitis 3 y encefalopatía de grado 1, 2 puntos. Suma **13**: clase **C**.',
      '**Losartán.** En la clase C figura como no seguro [3]. No propones una dosis menor, sino que el médico valore retirarlo.',
      '**Metoclopramida.** La mitad de la dosis [3]: 5 mg por toma, 15 mg al día. Conviene preguntar además si la necesita, porque puede dar somnolencia y confundir el cuadro.',
      '**Lo de hoy.** Dormir de día, irritarse y temblar es compatible con encefalopatía de grado 1 [1]. No es mal genio. Se informa al médico el mismo día y se busca la causa: estreñimiento, infección, sangrado o un sedante nuevo.',
      'Si te dio 11, revisa si le pusiste cero a algo o si contaste la encefalopatía como ausente.',
    ],
  },
  caso: {
    titulo: 'Siete puntos sospechosos', objetivo: [2, 4],
    contexto: 'Rosalbina tiene cirrosis y una válvula cardíaca mecánica. Toma warfarina hace años. Bilirrubina 1,0 mg/dL, albúmina 3,8 g/dL, INR 2,6, sin ascitis ni encefalopatía. Un compañero sumó 7 puntos, la puso en clase B y propone bajarle a la mitad el carvedilol.',
    pregunta: '¿Qué haces con esa propuesta?',
    opciones: [
      { texto: 'La aceptas, porque la suma de los cinco datos está bien hecha.', correcta: false, retro: 'La aritmética es correcta, pero 3 de los 7 puntos vienen de la warfarina. El dato no habla de su hígado.' },
      { texto: 'La aceptas por prudencia, porque una dosis menor nunca hace daño.', correcta: false, retro: 'Una dosis insuficiente también daña. Bajar un betabloqueador sin razón puede descontrolar su enfermedad del corazón.' },
      { texto: 'La detienes y le explicas al médico que el INR está alterado.', correcta: true, retro: 'Sin ese INR, los otros cuatro datos suman 4, el mínimo posible. Lo más probable es una clase A, donde el carvedilol no necesita ajuste [3]. Lo confirma el médico.' },
      { texto: 'Pides suspender la warfarina una semana para repetir el INR.', correcta: false, retro: 'Con una válvula mecánica, dejar de anticoagular puede causar una trombosis grave. Ningún puntaje vale ese riesgo.' },
    ],
  },
  errores: [
    { error: 'Usar las transaminasas para decidir la clase.', correccion: 'ALT y AST no forman parte del puntaje. Mira bilirrubina, albúmina, INR, ascitis y encefalopatía [1].' },
    { error: 'Dar 0 puntos a lo que está normal o ausente.', correccion: 'El mínimo es 1 por dato. Un puntaje menor de 5 indica que la suma está mal.' },
    { error: 'Leer «usar con precaución» como permiso para la dosis habitual.', correccion: 'Es una advertencia sin dosis. Busca otra fuente o una alternativa mejor estudiada.' },
    { error: 'Tratar la clase como un dato fijo.', correccion: 'La clase cambia con una descompensación o con el tratamiento. Se recalcula, y con ella se revisa la fórmula.' },
    { error: 'Creer que la letra mide con exactitud cuánto depura el hígado.', correccion: 'Fue hecha para el pronóstico y refleja solo en parte la capacidad de metabolizar fármacos [4]. Después de ajustar hay que vigilar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los cinco datos del Child-Pugh?', respuesta: 'Bilirrubina, albúmina, INR, ascitis y encefalopatía.' },
    { objetivo: 1, pregunta: 'Una persona suma 9 puntos. ¿Qué clase es y qué palabra usará la ficha técnica?', respuesta: 'Clase B, que las fichas suelen llamar insuficiencia hepática moderada.' },
    { objetivo: 2, pregunta: 'Menciona dos cosas que falsean el puntaje.', respuesta: 'La warfarina, que sube el INR, y la albúmina intravenosa reciente. También sirve mezclar exámenes de fechas distintas.' },
    { objetivo: 3, pregunta: '¿En qué orden revisas la ficha técnica?', respuesta: 'Posología, contraindicaciones, advertencias y farmacocinética.' },
    { objetivo: 4, pregunta: '¿Cómo empiezas el carvedilol en una clase B y en una C?', respuesta: 'Con la mitad de la dosis en la B y con la cuarta parte en la C, y se sube despacio según la respuesta.' },
    { objetivo: 4, pregunta: '¿Qué le comunicas al médico además de la letra?', respuesta: 'El puntaje desglosado, el fármaco, la dosis formulada, la recomendada para esa clase y tu propuesta.' },
  ],
  resumen: [
    'Cinco datos, de 1 a 3 puntos cada uno: **A de 5 a 6, B de 7 a 9, C de 10 a 15** [1,2].',
    'Antes de sumar, descarta lo que engaña: **warfarina, albúmina reciente, fechas distintas** o una persona sin cirrosis.',
    'En la ficha, busca en orden: **posología, contraindicaciones, advertencias, farmacocinética**.',
    '«Sin datos» no significa **seguro**. Una contraindicación no se arregla con media dosis.',
    'Comunica el **puntaje desglosado** y repítelo cuando la persona cambie.',
  ],
  referencias: [KLETZL, THURING, WEERSINK, KHATEEB, STEELANDT, DENG, FRANZ],
  keywords: [
    'Child-Pugh', 'calcular Child-Pugh', 'ajuste de dosis hepático', 'insuficiencia hepática dosis', 'ficha técnica medicamentos', 'cirrosis medicamentos',
    'omeprazol en cirrosis', 'carvedilol en cirrosis', 'losartán en cirrosis', 'tramadol en cirrosis', 'metoclopramida dosis hepática',
    'encefalopatía hepática', 'ascitis', 'farmacología gastrointestinal',
  ],
};
