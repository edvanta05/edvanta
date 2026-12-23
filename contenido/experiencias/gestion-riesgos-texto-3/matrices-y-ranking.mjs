/**
 * Clase 16. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2, Ma 2022 y Vatanpour 2015.
 * Solo resumen: Cox 2008, Lane y Hrudey 2023 y Redmayne 2015.
 *
 * CÁLCULOS (comprobados con script).
 *   Matriz, probabilidad por impacto: A 4×3 = 12; B 2×4 = 8; C 3×4 = 12; D 4×2 = 8; E 3×2 = 6.
 *   Matriz de 25 casillas: bajo 1-4 = 8 casillas; medio 5-12 = 11; alto 15-25 = 6.
 *   Ranking, pesos 4, 4 y 2: presión 5-3-4 = 40; epilepsia 4-5-4 = 44; vitamina 5-1-2 = 28;
 *   dolor 2-2-1 = 18; diabetes 2-4-4 = 32; anticoagulante 3-5-4 = 40.
 *   Con pesos 5, 3 y 2: 42, 43, 32, 18, 30 y 38. Los tres primeros son los mismos.
 *
 * La planta de Floridablanca, sus personas, los productos y los puntajes son inventados. Escalas, pesos
 * y cortes son decisiones de esa empresa. No se nombran las marcas del estudio de Ma.
 */
import { Q9, TRS981, MA, REDMAYNE, COX, VATANPOUR, LANE } from './fuentes.mjs';

export default {
  titulo: 'Matrices de riesgo y ranking y filtrado de riesgos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy trabajamos con el cuadro de colores que casi todos hemos visto: verde, amarillo y rojo. Es rápido, es bonito y convence en cualquier reunión. Vas a aprender a construirlo bien, y también a notar cuándo te está escondiendo algo.' },
  objetivo: 'El objetivo de esta clase es que construyas una matriz de riesgo y un ranking con filtros, hagas sus cuentas y sepas defender el orden que resulte.',
  gancho: {
    titulo: 'Seis productos y tres cupos',
    texto: 'Lunes, nueve de la mañana, en una planta de Floridablanca. Van a cambiar la lámina del blíster de seis productos. La nueva es más barata y deja pasar un poco más de humedad. Consuelo, de estabilidad, solo puede estudiar tres productos a la vez. Heriberto, de ventas, ya tiene su lista. «Primero la vitamina masticable. Es la que más vendemos y la que más quejas trae». En el tablero hay una matriz de colores. Consuelo mira las casillas marcadas. Todas son amarillas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un hombre con bata lee la caja de un medicamento frente a un estante lleno.',
      pie: 'Seis productos en el mismo estante, con el mismo cambio de lámina. El riesgo no es el mismo para todos.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/medicamentos-en-pastilleros.webp', ancho: 800, alto: 380,
      alt: 'Varios pastilleros de plástico con compartimentos llenos de tabletas y cápsulas de distintos colores.',
      pie: 'Tabletas y cápsulas fuera de su blíster, en pastilleros. Al sacarlas pierden la barrera que las protege de la humedad. Unas lo resisten bien y otras no.',
      credito: { fuente: 'Ashraf AR, Rádli R, Vörösházi Z, et al. JMIR Med Inform. 2026;14:e79160, figura 3', url: 'https://doi.org/10.2196/79160', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron los títulos en inglés.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tabletas-sobre-madera-y-papel.webp', ancho: 748, alto: 276,
      alt: 'Dos imágenes de tabletas pequeñas de colores apagados. A la izquierda están sobre madera gris. A la derecha, sobre un papel café.',
      pie: 'Imágenes hechas por computador para enseñarle a un programa a reconocer tabletas. A simple vista todas parecen igual de resistentes. Lo que las separa, sus ingredientes, no se ve. Con los riesgos pasa lo mismo: dos casillas del mismo color pueden ser muy distintas.',
      credito: { fuente: 'Larios Delgado N, Usuyama N, Hall AK, et al. NPJ Digit Med. 2019;2:10, figura 5', url: 'https://doi.org/10.1038/s41746-019-0086-0', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si todas las casillas de tu matriz son amarillas, ¿qué aprendiste?',
      respuesta: 'Muy poco sobre cuál va primero. La matriz separó mal, y toca preguntar de otra manera.',
    },
    {
      pregunta: '¿Es mala idea empezar por el producto que más se vende?',
      respuesta: 'Depende de la pregunta. Para ventas puede ser buena. Para el riesgo del paciente hay que mirar qué pasa si la tableta falla.',
    },
  ],
  objetivos: [
    'Construir una matriz con escalas y zonas definidas antes de usarla.',
    'Explicar por qué una matriz puede esconder diferencias importantes.',
    'Calcular un ranking con factores, pesos y cortes.',
    'Comprobar si el orden se mantiene cuando cambian los pesos.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Matriz de riesgo', definicion: 'Una cuadrícula que cruza la probabilidad con el impacto. Cada casilla recibe un nivel, por ejemplo bajo, medio o alto [1].' },
    { icono: 'BarChart3', termino: 'Ranking de riesgos', definicion: 'Una lista ordenada. Parte la pregunta en factores, le da un número a cada uno y los reúne en un puntaje [2].' },
    { icono: 'Filter', termino: 'Filtro', definicion: 'Un peso o un corte que ajusta el ranking a lo que se quiere decidir [2]. Por ejemplo: «de treinta y cinco en adelante, estudio completo».' },
    { icono: 'Scale', termino: 'Peso', definicion: 'Cuánto vale un factor frente a los demás. Es una opinión del equipo escrita como número.' },
    { icono: 'Droplets', termino: 'Barrera a la humedad', definicion: 'Lo que hace el empaque para que el agua del aire no llegue a la tableta.' },
  ],
  mapa: {
    centro: 'Poner en orden los riesgos',
    ramas: [
      { titulo: 'Matriz', icono: 'Layers', nodos: ['Probabilidad', 'Impacto', 'Zonas escritas antes'] },
      { titulo: 'Sus límites', icono: 'AlertTriangle', nodos: ['Empates', 'Casillas muy anchas', 'Palabras ambiguas'] },
      { titulo: 'Ranking', icono: 'BarChart3', nodos: ['Factores', 'Pesos', 'Puntaje'] },
      { titulo: 'Filtro', icono: 'Filter', nodos: ['Cortes', 'Desempate', 'Prueba de pesos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un cambio pequeño que no trata a todos igual',
      parrafos: [
        'Cambiar una lámina parece poca cosa. Pero la lámina del blíster tiene un oficio: mantener el agua lejos de la tableta. Y no todas las tabletas le temen al agua de la misma manera.',
        'Un grupo de Australia lo midió. Sacó del blíster ocho marcas del mismo medicamento para la presión. Las puso en organizadores semanales, con calor y humedad de clima tropical, durante veintiocho días. **Todas cambiaron por fuera** y ganaron peso. Dos quedaron tan blandas que no se les pudo medir la dureza [3].',
        'Lo curioso es que el medicamento era el mismo. Cambiaban los otros ingredientes. Una de las marcas usa sorbitol, un azúcar que atrae mucho el agua. En un frasco abierto se volvió líquida al séptimo día [3].',
        'Con un antiepiléptico pasó algo distinto. La cantidad de medicamento se mantuvo por veintiocho días. La cubierta que lo protege del estómago, en cambio, se dañó a los ocho días en condiciones más duras [4]. Quien solo mida el contenido diría que todo está bien.',
        'Consuelo tenía esos datos sobre la mesa. Le decían algo sencillo: seis productos con la misma lámina no son seis veces el mismo riesgo. Hay que ordenarlos. La pregunta es con qué.',
      ],
    },
    {
      titulo: 'La matriz se construye antes de usarla',
      parrafos: [
        'Una matriz cruza dos preguntas. ¿Qué tan probable es? ¿Qué tan grave sería? La Organización Mundial de la Salud trae un ejemplo de cinco por cinco. Multiplica las dos respuestas y obtiene números del uno al veinticinco. También aclara que es **un ejemplo muy básico** y que cada quien debe adaptarlo [1].',
        'El equipo de Floridablanca hizo la suya en tres pasos. Primero escribió qué significa cada número. «Probabilidad cuatro: pasó en un estudio con un producto parecido». «Impacto cuatro: el paciente puede recibir menos efecto del que necesita». La palabra «probable» sola no sirve. Cada persona la entiende a su manera.',
        'El ejemplo de la OMS le pone tiempo a cada palabra. «Raro» es algo que se ve cada diez a treinta años. «Casi seguro», varias veces al año. Su columna de impacto, en cambio, habla sobre todo de inspecciones y retiros [1]. Si la copias tal cual, vas a medir el susto de la empresa. Consuelo la cambió para que hablara **del paciente**.',
        'Después pintó las zonas. Hasta cuatro, bajo. De cinco a doce, medio. De quince en adelante, alto. Eso se decide **antes** de puntuar, y la OMS lo recomienda así [1]. Si las zonas se pintan después, siempre habrá alguien que mueva la raya para que su producto quede en verde.',
        'Por último, puso los peligros del cambio. La tableta se ablanda: cuatro por tres, doce. Pierde medicamento: dos por cuatro, ocho. Sale un agujero en la lámina: tres por cuatro, doce. La impresión queda borrosa: cuatro por dos, ocho. El cambio se atrasa: tres por dos, seis.',
        'La guía también dice cuándo no confiarse. La matriz vale lo que valga la información que le pones. Y solo debería usarla alguien que entienda los juicios que lleva por dentro [1].',
      ],
    },
    {
      titulo: 'Cuando todo queda amarillo',
      parrafos: [
        'Doce, ocho, doce, ocho y seis. Los cinco peligros cayeron en la zona media. Heriberto sonrió: «Entonces no hay nada grave». Consuelo no estaba tan segura. Una letra borrosa y una tableta con menos medicamento habían sacado el mismo ocho.',
        'Ese problema tiene años de estudio. En dos mil ocho, un investigador revisó las matemáticas de las matrices. Encontró que comparan bien **solo una pequeña parte** de los riesgos, y que pueden darle el mismo color a riesgos muy distintos. En algunos casos, ordenan peor que el azar [5].',
        'Otro grupo quiso ver si eso pasaba con datos reales. Tomó las infecciones que puede transmitir una transfusión en Canadá. En la casilla de «bajo» quedaron juntos riesgos **mil veces** distintos entre sí [6]. Los autores no piden botar la matriz. Piden usarla para informar la decisión, sin dejar que decida sola [6].',
        'Y no es un problema de unos pocos. En doce plantillas para la seguridad del agua, once matrices incumplían al menos una regla básica de construcción [7].',
        'Entonces, ¿para qué sirve? Para conversar, para separar lo muy grave de lo muy leve y para mostrar el panorama en una hoja. No sirve para decidir entre dos amarillos. Para eso hay que partir la pregunta en pedazos.',
      ],
    },
    {
      titulo: 'Ranking y filtrado: partir la pregunta',
      parrafos: [
        'La guía ICH Q9 describe el ranking así: toma una pregunta grande y divídela en tantos factores como haga falta. A cada factor le das un número. Luego reúnes todo en un puntaje y aplicas filtros, que pueden ser pesos o cortes [2]. Es útil cuando los riesgos son muy variados y cuesta compararlos con una sola regla [2].',
        'La pregunta de Consuelo era: ¿qué producto estudio primero? El equipo la partió en tres. ¿Qué tanto le teme a la humedad? ¿Qué tan grave es que falle? ¿Cuánto tiempo pasa en el blíster, en clima caliente? Cada factor va del uno al cinco.',
        'Luego vinieron los pesos. Los dos primeros factores pesaban cuatro. El tercero, dos. El peso es una opinión, y por eso se escribe con su razón: «el daño y la sensibilidad mandan; el tiempo solo empeora lo que ya existe».',
        'Mira la cuenta del antiepiléptico. Sensibilidad cuatro, por cuatro, dieciséis. Gravedad cinco, por cuatro, veinte. Tiempo cuatro, por dos, ocho. Suma: **cuarenta y cuatro**. Ahora la vitamina de Heriberto. Sensibilidad cinco, veinte. Gravedad uno, cuatro. Tiempo dos, cuatro. Suma: **veintiocho**.',
        'La vitamina se ablanda más que ninguna, es cierto. Pero si se ablanda, alguien se queja. Si falla el antiepiléptico, alguien puede convulsionar. El ranking no descubrió eso. Obligó a **escribirlo**, y así dejó de ser una pelea de opiniones.',
      ],
    },
    {
      titulo: 'Los tres cupos',
      parrafos: [
        'Los cortes también estaban escritos. De treinta y cinco en adelante, estudio completo. De veinticinco a treinta y cuatro, una prueba corta. Por debajo, seguimiento de rutina. Tres productos pasaron de treinta y cinco: el antiepiléptico, el anticoagulante y el de la presión.',
        'Los dos últimos empataron en cuarenta. Ganó el anticoagulante, porque su gravedad era mayor. Esa regla de desempate también estaba escrita desde el comienzo.',
        'Heriberto hizo entonces la mejor pregunta del día: «¿Y si los pesos estuvieran mal?». Consuelo no se molestó. Cambió los pesos a cinco, tres y dos, y volvió a sumar. El orden se movió un poco, pero **los tres primeros fueron los mismos**. Si al cambiar un peso cambiara la decisión, el puntaje no sería tan firme como parece.',
        'La vitamina no quedó olvidada. Fue a la prueba corta y, por las quejas, recibió además un cambio en el almacenamiento. Heriberto salió con algo que contarles a los clientes.',
        'A los tres meses, el antiepiléptico mostró daños en la cubierta. Se quedó con la lámina vieja. La vitamina aguantó. La guía recomienda revisar el riesgo cuando aparecen datos nuevos [2], así que esa semana corrigieron el ranking. En el tablero, junto a la matriz, Heriberto escribió: «amarillo no es una respuesta».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'La matriz de cinco por cinco',
      alt: 'Matriz de ejemplo. Para cada probabilidad del 1 al 5 muestra qué impactos caen en la zona baja, media o alta, con el resultado de la multiplicación.',
      columnas: ['Probabilidad', 'Zona baja', 'Zona media', 'Zona alta'],
      filas: [
        ['5', 'Ninguna', 'Impacto 1 y 2: 5 y 10', 'Impacto 3, 4 y 5: **15, 20 y 25**'],
        ['4', 'Impacto 1: 4', 'Impacto 2 y 3: 8 y 12', 'Impacto 4 y 5: **16 y 20**'],
        ['3', 'Impacto 1: 3', 'Impacto 2, 3 y 4: 6, 9 y 12', 'Impacto 5: **15**'],
        ['2', 'Impacto 1 y 2: 2 y 4', 'Impacto 3, 4 y 5: 6, 8 y 10', 'Ninguna'],
        ['1', 'Impacto 1, 2, 3 y 4: 1, 2, 3 y 4', 'Impacto 5: 5', 'Ninguna'],
      ],
      nota: 'De 25 casillas, 8 son bajas, 11 medias y 6 altas. Los cortes son un ejemplo: hasta 4, bajo; de 5 a 12, medio; 15 o más, alto.',
      fuente: 'elaboración propia a partir del ejemplo de la OMS [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Cinco peligros y un solo color',
      alt: 'Tabla de ejemplo con cinco peligros del cambio de lámina, su probabilidad, su impacto y el puntaje. Todos quedan en la zona media.',
      columnas: ['Peligro', 'Probabilidad', 'Impacto', 'Puntaje', 'Zona'],
      filas: [
        ['La tableta se ablanda', '4', '3', '**12**', 'Media'],
        ['Sale un agujero en la lámina', '3', '4', '**12**', 'Media'],
        ['Pierde medicamento', '2', '4', '**8**', 'Media'],
        ['La impresión queda borrosa', '4', '2', '**8**', 'Media'],
        ['El cambio se atrasa', '3', '2', '**6**', 'Media'],
      ],
      nota: 'Dos ochos muy distintos: una letra que se lee mal y un paciente que recibe menos medicamento.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'El ranking de los seis productos',
      alt: 'Seis barras con puntajes de ejemplo sobre 50: epilepsia 44, anticoagulante 40, presión 40, diabetes 32, vitamina 28 y dolor 18.',
      eje: 'Puntaje sobre 50',
      barras: [
        { etiqueta: 'Para la epilepsia, con cubierta', valor: 44, rotulo: '44: 16 + 20 + 8', tono: 'alto' },
        { etiqueta: 'Anticoagulante', valor: 40, rotulo: '40: 12 + 20 + 8', tono: 'alto' },
        { etiqueta: 'Para la presión, con sorbitol', valor: 40, rotulo: '40: 20 + 12 + 8', tono: 'alto' },
        { etiqueta: 'Para la diabetes', valor: 32, rotulo: '32: 8 + 16 + 8', tono: 'alerta' },
        { etiqueta: 'Vitamina masticable', valor: 28, rotulo: '28: 20 + 4 + 4', tono: 'alerta' },
        { etiqueta: 'Para el dolor', valor: 18, rotulo: '18: 8 + 8 + 2', tono: 'bien' },
      ],
      referencia: { valor: 35, texto: 'Desde 35: estudio completo' },
      nota: 'Cada suma es sensibilidad, gravedad y tiempo, ya multiplicadas por sus pesos: 4, 4 y 2.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Tu orden aguanta una pregunta difícil?',
      alt: 'Tres preguntas para revisar un ranking: si las reglas se escribieron antes, si hay empates y si el orden cambia al mover los pesos.',
      preguntas: [
        { pregunta: '¿Los factores, pesos y cortes se escribieron antes de puntuar?', respuestas: [
          { cuando: 'No', hacer: 'Escríbelos ahora y vuelve a puntuar desde cero.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Revisa los empates.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay empates en el corte?', respuestas: [
          { cuando: 'Sí', hacer: 'Aplica la regla de desempate escrita. Aquí, la mayor gravedad.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Pasa a la prueba de los pesos.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Cambian los elegidos si mueves un poco los pesos?', respuestas: [
          { cuando: 'No', hacer: 'El orden es firme. Decide y deja constancia.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'No decidas solo con el número. Busca más datos sobre los que se mueven.', tono: 'alerta' },
        ] },
      ],
      fuente: 'elaboración propia. Es una práctica recomendada, no un requisito.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '1.000 veces',
      titulo: 'Lo que cupo en una sola casilla',
      texto: 'Con datos de transfusiones, la zona «bajo» de una matriz juntó riesgos hasta mil veces distintos [6]. El color resume, y al resumir también esconde.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El equipo ya puntuó sus riesgos y ahora discute dónde pintar la zona roja. ¿Qué problema hay?',
      opciones: [
        { texto: 'Que las zonas se deciden antes, para que nadie las mueva a su favor.', correcta: true, retro: 'Con los resultados a la vista, la raya termina donde conviene. Hay que definirla y escribir la razón antes de puntuar.' },
        { texto: 'Que la zona roja debe empezar siempre en quince, como dice la norma.', correcta: false, retro: 'Ninguna guía de esta clase fija ese número. El quince es un ejemplo, y cada empresa pone el suyo.' },
        { texto: 'Que falta agregar un cuarto color para que haya más detalle.', correcta: false, retro: 'Más colores no arreglan una raya puesta a conveniencia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Dos riesgos sacan 8 y quedan amarillos. ¿Qué puedes asegurar?',
      opciones: [
        { texto: 'Que los dos son igual de importantes.', correcta: false, retro: 'Tienen el mismo número, que es otra cosa. Cuatro por dos y dos por cuatro describen situaciones distintas.' },
        { texto: 'Que los dos se pueden aceptar sin hacer nada.', correcta: false, retro: 'El color no acepta riesgos. Lo hace una persona, con razones y mirando el daño posible.' },
        { texto: 'Que necesitas otra pregunta para saber cuál va primero.', correcta: true, retro: 'La matriz ya dio lo que podía dar. Mira el impacto o parte la pregunta en factores.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un producto tiene sensibilidad 3, gravedad 4 y tiempo 1. Los pesos son 4, 4 y 2. ¿Cuál es su puntaje?',
      opciones: [
        { texto: '8, porque se suman los tres números.', correcta: false, retro: 'Faltó multiplicar cada uno por su peso.' },
        { texto: '30, porque es 12 más 16 más 2.', correcta: true, retro: 'Tres por cuatro, doce. Cuatro por cuatro, dieciséis. Uno por dos, dos. Con los cortes de la clase, va a prueba corta.' },
        { texto: '12, porque se multiplican los tres números.', correcta: false, retro: 'Este ranking suma los factores con peso. Multiplicar es otra manera de reunirlos, y habría que decidirla antes.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'De los colores a los indicadores', texto: 'Una matriz muestra el riesgo de hoy. Un indicador te dice si mejora. Aquí ves cómo se arma uno.', boton: 'Leer sobre indicadores de calidad', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: '¿Qué se le mide a una tableta?', texto: 'Dureza, contenido y disolución: en este curso ves los ensayos que contestan las dudas de tu ranking.', boton: 'Ver el curso de control de calidad', ruta: '/curso-de-control-de-calidad-de-medicamentos' },
  ],
  ejemploResuelto: {
    titulo: 'El ranking de Consuelo, con todas las cuentas',
    enunciado: 'Seis productos cambian de lámina y solo hay tres cupos de estudio. Factores del 1 al 5: sensibilidad, gravedad y tiempo. Pesos: 4, 4 y 2. El máximo es 5×4 + 5×4 + 5×2 = 50. Todo es inventado.',
    pasos: [
      { titulo: 'Escribir las reglas', accion: 'Cortes: 35 o más, estudio completo. De 25 a 34, prueba corta. Menos de 25, seguimiento. En un empate gana la mayor gravedad.', porque: 'Si las reglas se escriben después, ya se sabe a quién favorecen.' },
      { titulo: 'Puntuar los factores', accion: 'Epilepsia 4, 5 y 4. Anticoagulante 3, 5 y 4. Presión 5, 3 y 4. Diabetes 2, 4 y 4. Vitamina 5, 1 y 2. Dolor 2, 2 y 1.', porque: 'Cada número tiene una frase al lado que lo explica.' },
      { titulo: 'Multiplicar y sumar', accion: 'Epilepsia: 16 + 20 + 8 = 44. Anticoagulante: 12 + 20 + 8 = 40. Presión: 20 + 12 + 8 = 40.', porque: 'Son los tres que pasan de 35.' },
      { titulo: 'Terminar la lista', accion: 'Diabetes: 8 + 16 + 8 = 32. Vitamina: 20 + 4 + 4 = 28. Dolor: 8 + 8 + 2 = 18.', porque: 'Los que no entran también necesitan una decisión escrita.' },
      { titulo: 'Desempatar', accion: 'Anticoagulante y presión tienen 40. Gravedad 5 contra 3. Va primero el anticoagulante.', porque: 'La regla ya estaba escrita. No hay que discutirla con los resultados en la mano.' },
      { titulo: 'Mover los pesos', accion: 'Con 5, 3 y 2 salen: epilepsia 43, presión 42, anticoagulante 38, vitamina 32, diabetes 30 y dolor 18.', porque: 'El orden cambia, pero los tres elegidos son los mismos. La decisión aguanta.' },
    ],
    conclusion: 'Los tres cupos quedaron para epilepsia, anticoagulante y presión. El número ayudó a ordenar. La decisión se sostiene por las razones escritas en cada factor.',
  },
  practica: {
    titulo: 'Cuatro bodegas y un solo ingeniero', objetivo: 4,
    enunciado: 'El ingeniero puede revisar dos bodegas este mes. Los factores van del 1 al 5: cuánto valen para el paciente los productos guardados, y cuántas veces falló la temperatura. Pesos: 3 y 2. Norte: 5 y 2. Sur: 2 y 5. Oriente: 4 y 4. Occidente: 3 y 1. Son datos inventados.',
    preguntas: [
      'Calcula el puntaje de las cuatro bodegas.',
      '¿Cuáles dos se revisan?',
      'Cambia los pesos a 2 y 3. ¿Se mantiene la decisión?',
      '¿Qué le dirías a tu jefe con ese resultado?',
    ],
    pistas: [
      'Norte es 5×3 + 2×2.',
      'Al mover los pesos, mira qué bodega entra y cuál sale.',
      'Una bodega se queda en los dos casos.',
    ],
    solucion: [
      'Con pesos 3 y 2: Norte 15 + 4 = 19. Sur 6 + 10 = 16. Oriente 12 + 8 = 20. Occidente 9 + 2 = 11.',
      'Se revisan **Oriente y Norte**.',
      'Con pesos 2 y 3: Norte 10 + 6 = 16. Sur 4 + 15 = 19. Oriente 8 + 12 = 20. Occidente 6 + 3 = 9.',
      'Ahora saldrían **Oriente y Sur**. Oriente es firme en los dos casos. El segundo cupo depende de los pesos.',
      'Dile justo eso: Oriente va seguro. Para el segundo cupo hay que hablar de qué pesa más, o conseguir otro dato, como cuánto duró cada falla en Sur.',
    ],
  },
  caso: {
    titulo: 'La raya que se corre', objetivo: 1,
    contexto: 'Tu matriz dice que de 15 en adelante el riesgo es alto y hay que actuar antes de seguir. Un cambio en la línea sacó 15. El director pide una corrección: «Pongamos el alto desde 16. Es un solo punto, y así no paramos». Nadie propone una medida nueva ni un dato nuevo.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que se cambie, porque los cortes son una decisión de la empresa y se pueden ajustar.', correcta: false, retro: 'Se pueden ajustar, pero con una razón técnica y para todos los casos. Moverlos para que pase uno es arreglar el resultado.' },
      { texto: 'Que se deje en 15 y se busque una medida que baje la probabilidad de verdad.', correcta: true, retro: 'El riesgo cambia cuando cambia algo en el proceso. Si hay una medida o un dato nuevo, se vuelve a puntuar y se explica.' },
      { texto: 'Que se baje el impacto un punto, porque así no hay que tocar los cortes.', correcta: false, retro: 'Es el mismo truco en otra casilla. El daño posible al paciente no bajó.' },
      { texto: 'Que se elimine la matriz, porque ya se sabe que no es confiable.', correcta: false, retro: 'Tiene límites, y aun así acaba de mostrar algo útil. Quitarla solo esconde el problema.' },
    ],
  },
  errores: [
    { error: 'Usar «probable» y «grave» sin definirlos.', correccion: 'Escribe una frase para cada número, con frecuencia o con ejemplos. Dos personas deben llegar al mismo número.' },
    { error: 'Pintar las zonas después de puntuar.', correccion: 'Define los cortes y su razón antes de poner el primer número [1].' },
    { error: 'Leer el color como una decisión.', correccion: 'La matriz informa. Decide una persona, con más datos que el color [6].' },
    { error: 'Copiar los pesos de otra empresa.', correccion: 'Los pesos dicen qué te importa a ti en esta pregunta. Si la pregunta cambia, revísalos.' },
    { error: 'Presentar 44 y 40 como si la diferencia fuera exacta.', correccion: 'Son opiniones convertidas en números. Mueve los pesos y mira si la decisión aguanta.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres cosas se escriben antes de usar una matriz?', respuesta: 'Qué significa cada número, dónde empieza cada zona y por qué se escogieron esos cortes.' },
    { objetivo: 2, pregunta: 'Impacto 5 y probabilidad 1. Impacto 1 y probabilidad 5. Los dos dan 5. ¿Son iguales?', respuesta: 'No. Uno es raro y muy grave. El otro es frecuente y leve. La matriz les da el mismo número.' },
    { objetivo: 3, pregunta: 'Factores 2, 3 y 5, con pesos 4, 4 y 2. ¿Cuánto da?', respuesta: 'Ocho más doce más diez: treinta. Con los cortes de la clase, va a prueba corta.' },
    { objetivo: 4, pregunta: '¿Para qué se cambian los pesos después de terminar?', respuesta: 'Para ver si la decisión depende de ellos. Si los elegidos son los mismos, el orden es más firme.' },
    { objetivo: 3, pregunta: '¿Cuándo conviene más un ranking que una matriz?', respuesta: 'Cuando hay que ordenar cosas muy distintas y dos preguntas no alcanzan para separarlas.' },
  ],
  resumen: [
    'La **matriz** cruza probabilidad e impacto. Sus palabras y sus zonas se definen antes de usarla [1].',
    'Dos riesgos con el **mismo color** pueden ser muy distintos. Úsala para informar, no para decidir sola [6].',
    'El **ranking** parte la pregunta en factores, les pone peso y los reúne en un puntaje [2].',
    'El **filtro** convierte el orden en decisiones: estudio completo, prueba corta o seguimiento.',
    'Mueve los pesos antes de confiar. **Un orden firme aguanta la pregunta.**',
  ],
  referencias: [
    TRS981('Sección 6 y Tablas 1 y 2'),
    Q9('Secciones 4.3 y 4.6 y Anexo I, I.8'),
    MA,
    REDMAYNE,
    COX,
    VATANPOUR,
    LANE,
  ],
  keywords: [
    'matriz de riesgo farmacéutica', 'ranking y filtrado de riesgos', 'matriz 5x5 probabilidad impacto', 'limitaciones de la matriz de riesgo',
    'priorizar riesgos de calidad', 'ICH Q9 ranking filtering', 'humedad y tabletas en blíster', 'pesos y puntajes de riesgo',
  ],
};
