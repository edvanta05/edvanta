/**
 * Clase 32, cierre del curso. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Resolución 1160 de 2016, Anexo 1 numerales 5, 6.1 a 6.3, 14.28 a 14.31, 16.4, 16.20
 * y 17.21, y Anexo 3 capítulos 15 y 16; OMS TRS 996 Anexo 4, numeral 4.11; OMS TRS 1033 Anexo 4,
 * numerales 11.9 y 12.2; OMS TRS 1025 Anexo 4, numeral 13.5. Al Azawei 2025: texto completo.
 * Yong 2015 y Chikowe 2015: resumen, figura y leyenda. Park 2026: solo resumen.
 *
 * El simulacro no lo exige ninguna norma colombiana que hayamos leído: lo recomiendan guías y expertos.
 * El orden de las cinco paradas es nuestro.
 *
 * TODO el caso de Sopó es inventado. Las cuentas:
 *   100 kg de mezcla / 0,5 g por tableta = 200.000 tabletas teóricas.
 *   Salen 94 kg de granulado (94 %); mínimo interno 97 %.
 *   Merma anotada al comprimir: 2 kg. Quedan 92 kg = 184.000 tabletas.
 *   Empacadas: 190.000 (95 % de las teóricas; mínimo interno 94 %). Sobran 6.000 = 3 kg.
 *   Tambor de granulado rechazado: 25 kg en el sistema, 22 kg en la balanza. Faltan 3 kg.
 *   Cajas de 100: 1.900 = 500 en bodega + 1.400 despachadas.
 *   Quejas del trimestre: 14; del lote: 3.
 * Las de la práctica: 10.500 etiquetas = 9.700 usadas + 300 destruidas + 400 devueltas + 100 sin explicar.
 */
import { R1160, OMSINFORME, OMSDATOS, OMSCROMA, ALAZAWEI, YONG, CHIKOWE, PARK, revista } from './fuentes.mjs';

export default {
  titulo: 'Caso integrador: simulacro de inspección BPM',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Esta es la última clase, y casi no trae teoría nueva. Trae un lote de tabletas, cinco lugares de una planta y un día completo para recorrerlos. En cada lugar aparece algo pequeño. Tu trabajo es decidir si son cinco cosas pequeñas o una sola cosa grande.' },
  objetivo: 'El objetivo de esta clase es que recorras un simulacro de inspección completo: escoger un lote, seguirlo, relacionar lo que encuentras, proteger al paciente y dejar un plan que se pueda comprobar.',
  gancho: {
    titulo: 'El lote 318',
    texto: 'Son las siete y media en una planta de tabletas de Sopó. Rigoberto llegó de otra sede para hacer de inspector por un día. Pide la lista de lotes despachados en el trimestre y señala uno sin mirar: el 318. Genoveva, la directora técnica, sonríe. Es un lote sin historia, de los que nadie recuerda. «Escogió el más aburrido», le dice. A las cuatro de la tarde, ese lote va a estar escrito en el centro de un tablero, con cinco flechas apuntándole.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de profesionales de la salud conversa alrededor de una tableta.',
      pie: 'Cada persona ve bien su parte del proceso. El simulacro sirve, sobre todo, para que las partes se sienten a la misma mesa.',
    },
    revista('numero-de-lote-y-vencimiento-ampliados', 2,
      'Un número de lote y una fecha de vencimiento grabados en un blíster, vistos con lupa. A la izquierda, el producto auténtico. A la derecha, una muestra sospechosa casi igual.',
      'Un número de lote y una fecha de vencimiento, vistos con lupa. Unos investigadores compararon así un blíster auténtico, a la izquierda, con uno sospechoso. A simple vista son iguales. La lección para tu recorrido: que el código esté bien impreso no te dice nada de lo que hay dentro [4].'),
    revista('cromatograma-con-archivo-y-hora', 3,
      'Un cromatograma de un medicamento para la malaria. Arriba se leen el nombre del archivo, la fecha y la hora en que se hizo el análisis.',
      'Un cromatograma es la gráfica que dibuja el equipo al separar las sustancias de una muestra. Este es de un medicamento contra la malaria analizado en Malaui. Mira el renglón de arriba. Dice cómo se llama el archivo, qué día y a qué hora se hizo. Con ese dato se puede buscar el original en el equipo [8].'),
  ],
  activacion: [
    {
      pregunta: '¿Por qué un inspector sigue un solo lote, si la planta hizo sesenta?',
      respuesta: 'Porque un lote atraviesa todas las áreas. Al seguirlo ves si lo que dice una encaja con lo que dice la siguiente. Los problemas suelen vivir en esos empalmes.',
    },
    {
      pregunta: 'Cinco hallazgos menores, ¿suman cinco menores?',
      respuesta: 'No siempre. Depende de si tienen relación entre sí. Guarda tu respuesta para la tarde.',
    },
  ],
  objetivos: [
    'Conducir un simulacro siguiendo un lote real por todas las áreas.',
    'Relacionar hallazgos de áreas distintas y ver si apuntan a lo mismo.',
    'Hacer una conciliación sencilla para comprobar si las cantidades cuadran.',
    'Decidir qué se protege primero y cómo se convierte lo aprendido en un plan.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Simulacro de inspección', definicion: 'Ensayo en el que alguien de confianza actúa como la autoridad. Los expertos lo recomiendan [1].' },
    { icono: 'Route', termino: 'Trazabilidad', definicion: 'Poder seguir un lote hacia atrás, hasta sus materiales, y hacia adelante, hasta quien lo recibió.' },
    { icono: 'Calculator', termino: 'Conciliación', definicion: 'Comparar lo que entró con lo que salió y explicar la diferencia. La norma la pide [2].' },
    { icono: 'Workflow', termino: 'Hallazgos relacionados', definicion: 'Varias deficiencias que, solas, no serían mayores y que juntas pueden serlo [3].' },
  ],
  mapa: {
    centro: 'Un lote cuenta la historia',
    ramas: [
      { titulo: 'Seguir', icono: 'Route', nodos: ['Un lote al azar', 'Cinco paradas'] },
      { titulo: 'Comprobar', icono: 'Search', nodos: ['Mirar', 'Preguntar', 'Restar'] },
      { titulo: 'Relacionar', icono: 'Workflow', nodos: ['¿Mismo lote?', '¿Mismos kilos?'] },
      { titulo: 'Proteger', icono: 'ShieldCheck', nodos: ['Detener', 'Avisar', 'Decidir'] },
      { titulo: 'Aprender', icono: 'RefreshCw', nodos: ['Causa', 'Plan', 'Programa'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un día con reglas claras',
      parrafos: [
        'Antes de salir de la sala, Rigoberto acordó tres reglas. Se actúa como en una visita real, con apertura, recorrido y cierre. Nadie recibe pistas. Y si aparece algo que pueda afectar a un paciente, **el ensayo se detiene y el problema se atiende**.',
        'La tercera regla parece obvia hasta que llega la hora. A veces la gente sigue «porque es un simulacro» y deja el problema para el informe.',
        'Él venía de otra sede y eso ayudaba. No conocía los atajos de la planta ni era amigo de nadie. La autoinspección sí es obligatoria [2]. El simulacro, en cambio, es una recomendación frecuente entre los expertos, aunque hay pocos estudios que midan cuánto sirve [1].',
        'Eligió cinco paradas: almacén, granulación, envase, laboratorio y quejas. Saúl, el jefe de producción, iba a su lado con el registro del lote bajo el brazo.',
      ],
    },
    {
      titulo: 'Tres paradas y nada grave',
      parrafos: [
        'En el **almacén**, detrás de una estiba, había un tambor con granulado y sin letrero. El granulado es el polvo ya agrupado en granitos, listo para volverse tableta. El almacenista lo reconoció: era del lote 317, rechazado por exceso de humedad. «La etiqueta se cayó», dijo. La norma pide que lo rechazado esté claramente identificado y en un área restringida [2]. Rigoberto anotó el hallazgo. También pidió algo que nadie esperaba: que lo pesaran. El sistema decía 25 kilos. La balanza marcó 22.',
        'En **granulación** abrieron el registro del 318. De 100 kilos de mezcla salieron 94. El límite interno era 97. Al margen, alguien había escrito «pérdida normal». La norma pide registrar e investigar cualquier desviación importante del rendimiento, que es cuánto se obtuvo frente a lo esperado [2]. Aquí estaba lo primero y faltaba lo segundo.',
        'En **envase** todo brillaba. Los códigos estaban bien impresos, y cada control tenía su hora y su firma. Se empacaron 190.000 tabletas, el 95 por ciento de las teóricas. El límite de esa etapa era 94. Saúl respiró. Rigoberto escribió el número en su libreta y lo encerró en un círculo.',
      ],
    },
    {
      titulo: 'Dos paradas más',
      parrafos: [
        'En el **laboratorio** pidieron el análisis final del lote. El informe decía 95,3 por ciento del principio activo, con un mínimo de 95. Cumplía. Rigoberto pidió ver el archivo original en el equipo, y no la hoja impresa.',
        'Había dos versiones. En la primera, el resultado era 94,8. Alguien había vuelto a medir el área de la gráfica a mano y había obtenido 95,3. Medir a mano puede ser válido, si hay un procedimiento, una autorización y una razón escrita [5]. No había razón. Tampoco se sabía quién fue, porque **cuatro personas entraban con el mismo usuario**. La Organización Mundial de la Salud dice que no deberían usarse cuentas compartidas [6].',
        'Es algo que las autoridades siguen de cerca. Un estudio revisó más de mil setecientas cartas de advertencia de Estados Unidos para contar las fallas de integridad de los datos. Es decir, cuándo un registro no era completo, original o confiable [7].',
        'La última parada fueron las **quejas**. Catorce en el trimestre, todas cerradas. Rigoberto las ordenó por número de lote. Tres eran del 318. Una señora contó que las tabletas se deshacían al sacarlas. Un droguista encontró polvo en el blíster. Una enfermera las describió como blandas. Las tres respuestas decían lo mismo: «conservación inadecuada por el usuario». Tres personas distintas las habían contestado, y ninguna supo de las otras dos.',
      ],
    },
    {
      titulo: 'La resta que nadie había hecho',
      parrafos: [
        'A las tres, el equipo tenía cinco hallazgos en cinco papeles. El gerente los leyó y se tranquilizó. «Cinco menores», dijo. «Una etiqueta, una nota, un usuario. Y envase salió perfecto».',
        'Genoveva no contestó. Pegó los papeles en el tablero y tomó una calculadora. Cada tableta pesa medio gramo. De los 94 kilos de granulado, al comprimir se perdieron 2, según el registro. Quedaban 92. Con eso se hacen **184.000 tabletas**. Y habían empacado **190.000**.',
        '«Nos sobran seis mil», dijo despacio. Que falten tabletas es común. Que sobren no lo es. Seis mil tabletas pesan tres kilos. **Al tambor sin etiqueta le faltaban tres kilos**.',
        'Nadie habló durante un rato. Granulado húmedo, tabletas que se deshacen, un resultado que solo cumplió después de repetir la medida. Todo encajaba. Pero encajar no es probar. Genoveva escribió la palabra «posible» antes de cada flecha.',
        'Por separado, cada hallazgo podía parecer menor. Sin embargo, la guía de la Organización Mundial de la Salud prevé justo este caso. Varias deficiencias que solas no son mayores **pueden serlo juntas**, y así hay que explicarlas en el informe [3]. Si además hay un riesgo importante de dañar a quien usa el producto, se habla de crítica [3].',
      ],
    },
    {
      titulo: 'Primero, las personas que ya lo tienen',
      parrafos: [
        'Rigoberto cerró la libreta. «Se acabó el simulacro», dijo. Era la tercera regla.',
        'De las 1.900 cajas del lote, 500 seguían en bodega. Se bloquearon en diez minutos. El tambor quedó bajo llave. Se guardó una copia del archivo del laboratorio, tal como estaba, con sus dos versiones. Y Saúl sacó la lista de los siete clientes que habían recibido las otras 1.400.',
        'La **persona autorizada**, que es quien responde por liberar cada lote, tenía que decidir si se retiraba. La norma exige un sistema para retirar con rapidez lo que se sabe o se presume defectuoso. También pide informar a la autoridad cuando la empresa piensa actuar por un problema serio de calidad [2].',
        'En cuatro días se supo casi todo. Un operario vio la tolva baja, encontró un tambor de granulado sin letrero y creyó que era el sobrante de ese mismo lote. Le puso tres kilos. No lo escondió. Lo contó apenas le preguntaron, y añadió: «Yo pensé que estaba ayudando». Las muestras guardadas salieron con más humedad de la permitida. Los seis kilos que faltaron en granulación se habían ido por un filtro roto del secador. Y el primer resultado del laboratorio, el de 94,8, se investigó como lo que era: un resultado por fuera del límite. Retiraron el lote e informaron al INVIMA.',
        'También revisaron los otros lotes que se fabricaron mientras el tambor estuvo ahí. La norma pide extender la investigación cuando haga falta [2]. En esos, las cantidades sí cuadraban.',
      ],
    },
    {
      titulo: 'Lo que cambió, y lo que te llevas',
      parrafos: [
        'El plan tuvo cinco acciones, y ninguna fue regañar al operario. Lo rechazado pasó a un cuarto con llave el mismo día del rechazo, porque la norma lo quiere aparte y en área restringida [2]. Cada etapa empezó a compararse con la anterior, y no solo con la teoría. Cada analista recibió su propio usuario. Las quejas se ordenan por lote cada semana. Y nadie agrega material a un lote sin que el registro lo pida.',
        'También cambió el programa de auditoría. Hasta ese año, cada área se revisaba por separado, y cada una salía bien. Ahora, una vez por trimestre, **alguien sigue un lote de principio a fin**.',
        'Cinco meses después llegó la visita real. La inspectora pidió la lista de quejas y señaló el 318. Genoveva fue por la carpeta. Adentro estaban la resta, la investigación, el retiro y las comprobaciones. La inspectora leyó durante casi una hora. Al final hizo una sola pregunta: «¿Cómo lo encontraron?». «Lo escogimos al azar», contestó Genoveva. «Y esta vez lo seguimos hasta el final».',
        'Con ese lote terminamos el curso. Empezaste preguntando qué es una auditoría. Después planeaste, entrevistaste, tomaste muestras, escribiste hallazgos y aprendiste a comprobar que una solución funciona. La norma dice qué debe cumplirse, y conviene volver a leerla siempre en su versión vigente. Lo demás lo pones tú: la curiosidad de pesar el tambor, el cuidado al preguntar y la honestidad de escribir «posible» mientras no lo sabes.',
        'Al otro lado de cada registro hay alguien que se va a tomar esa tableta sin preguntarse quién la revisó. Gracias por haber llegado hasta aquí, y por querer ser quien sí se lo pregunta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Las cinco paradas del lote 318',
      alt: 'Tabla con las cinco paradas del simulacro. En cada una hay una explicación tranquilizadora y un dato que no encaja.',
      columnas: ['Parada', 'Lo que se dijo', 'El dato que quedó suelto'],
      filas: [
        ['Almacén', '«La etiqueta se cayó»', 'El tambor pesa 22 kilos y deberían ser 25'],
        ['Granulación', '«Pérdida normal»', 'Salieron 94 kilos y el mínimo era 97'],
        ['Envase', '«Todo dentro del límite»', '190.000 tabletas empacadas'],
        ['Laboratorio', '«Cumple»', 'Cumplió en la segunda medida, sin razón escrita ni autor'],
        ['Quejas', '«Mala conservación en casa»', 'Tres quejas parecidas, todas del mismo lote'],
      ],
      nota: 'Caso y números inventados para practicar. Los límites son internos de esta planta, no de una norma.',
      fuente: 'Elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: '¿Cuántas tabletas se podían hacer?',
      alt: 'Dos barras. Con el granulado que quedaba alcanzaba para ciento ochenta y cuatro mil tabletas. Se empacaron ciento noventa mil: sobran seis mil.',
      eje: 'Miles de tabletas del lote 318',
      barras: [
        { etiqueta: 'Las que permitían 92 kilos', valor: 184, rotulo: '184', tono: 'normal' },
        { etiqueta: 'Las que se empacaron', valor: 190, rotulo: '190', tono: 'alto' },
      ],
      nota: 'Ejemplo. Las barras se parecen mucho, y por eso nadie lo notó. La diferencia solo aparece al restar.',
      fuente: 'Elaboración propia, con los números inventados del caso.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Las primeras horas',
      alt: 'Esquema de las primeras horas ante un lote sospechoso: detener lo que queda, conservar la evidencia, saber quién lo tiene y decidir sobre el retiro.',
      origen: 'Un lote distribuido que puede estar defectuoso',
      nodos: [
        { icono: 'Hand', titulo: 'Detener', efecto: 'Primero', texto: 'Bloquear lo que sigue en bodega y el material sospechoso.', tono: 'alto' },
        { icono: 'Lock', titulo: 'Conservar', efecto: 'Primero', texto: 'Registros, archivos originales y muestras guardadas.', tono: 'alto' },
        { icono: 'MapPin', titulo: 'Localizar', efecto: 'El mismo día', texto: 'Quién recibió el lote y cuántas cajas.', tono: 'alerta' },
        { icono: 'Users', titulo: 'Decidir', efecto: 'Sin demora', texto: 'La persona autorizada evalúa el retiro y se informa a la autoridad.', tono: 'alerta' },
      ],
      resultado: 'La causa completa puede tardar días. La protección no espera a la causa.',
      fuente: 'Orden propuesto por nosotros, a partir de la Resolución 1160 de 2016, Anexo 1, numerales 5 y 6 [2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'nota',
      titulo: 'Compara cada etapa con la anterior',
      texto: 'Envase comparó contra las tabletas teóricas y le dio bien. Si hubiera comparado contra lo que de verdad le entregaron, el problema se veía ese mismo día.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Encuentras un tambor sin etiqueta. El almacenista dice qué contiene y ofrece ponerle una nueva. ¿Qué haces primero?',
      opciones: [
        { texto: 'Aceptas la etiqueta nueva, porque él conoce bien su almacén.', correcta: false, retro: 'Quizá tenga razón. Pero una etiqueta puesta de memoria convierte una suposición en un dato.' },
        { texto: 'Pides que lo aparten y compruebas contenido y cantidad con los registros.', correcta: true, retro: 'Sí. Primero evitas que alguien lo use. Luego confirmas qué es y si está completo.' },
        { texto: 'Lo anotas como hallazgo menor y sigues, para no atrasar el recorrido.', correcta: false, retro: 'El tambor sigue ahí, disponible para cualquiera. Y perdiste la oportunidad de saber si le falta algo.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Antes de seguir, ordena lo que tienes. ¿Cuál es la mejor pregunta para saber si los cinco hallazgos se relacionan?',
      opciones: [
        { texto: '¿Qué persona estaba de turno en cada una de las cinco áreas?', correcta: false, retro: 'Busca un culpable antes de entender qué pasó. Puede hacer falta después, no ahora.' },
        { texto: '¿Cuántos hallazgos tuvo cada área el año pasado?', correcta: false, retro: 'Sirve para el programa anual. No te dice nada de este lote.' },
        { texto: '¿Las cantidades de una etapa explican las de la siguiente?', correcta: true, retro: 'Eso es. Los kilos y las tabletas son el hilo común. Haz la cuenta antes de leer lo que sigue.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Entiende mejor el laboratorio', texto: 'Si el cromatograma y las dos mediciones te dejaron con preguntas, este curso las explica desde el comienzo.', boton: 'Ver control de calidad', ruta: '/curso-de-control-de-calidad-de-medicamentos' },
    { titulo: 'Piensa en tu camino como auditor', texto: 'Ya recorriste el curso completo. Este artículo te cuenta qué saben hacer quienes trabajan en auditoría.', boton: 'Leer sobre las competencias', ruta: '/articulos/competencias-para-trabajar-como-auditor' },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta de Genoveva, paso a paso',
    enunciado: 'Lote 318. Mezcla inicial: 100 kilos. Peso de cada tableta: medio gramo. Granulado obtenido: 94 kilos. Pérdida anotada al comprimir: 2 kilos. Tabletas empacadas: 190.000.',
    pasos: [
      { titulo: 'Calcular lo teórico', accion: '100 kilos son 100.000 gramos. Entre 0,5 gramos por tableta, dan 200.000 tabletas.', porque: 'Es la referencia que usó envase: 190.000 de 200.000 es el 95 por ciento, dentro de su límite.' },
      { titulo: 'Calcular lo que de verdad había', accion: '94 kilos menos 2 son 92. Es decir, 92.000 gramos entre 0,5: 184.000 tabletas.', porque: 'Lo teórico ya no existía. Se habían perdido 8 kilos por el camino.' },
      { titulo: 'Restar', accion: '190.000 menos 184.000 son 6.000 tabletas de más.', porque: 'Un sobrante quiere decir que entró algo que nadie anotó, o que un dato está mal.' },
      { titulo: 'Convertir la diferencia y buscarla', accion: '6.000 tabletas por 0,5 gramos son 3.000 gramos: 3 kilos. Al tambor le faltan 25 menos 22: 3 kilos.', porque: 'Dos números de áreas distintas que coinciden no son una prueba. Son una excelente razón para investigar ya.' },
    ],
    conclusion: 'Todo estaba escrito desde hacía semanas, en cuatro registros distintos. Lo único que faltaba era ponerlos uno al lado del otro.',
  },
  practica: {
    titulo: 'Cien etiquetas', objetivo: [2, 3, 4],
    enunciado: 'Sigues un lote de jarabe. La línea recibió 10.500 etiquetas. Usó 9.700, destruyó 300 dañadas y devolvió 400. El registro dice «conciliación conforme». El lote que se empacó después en esa línea es otro jarabe, de un color parecido. La revisión de la línea entre los dos lotes tiene firma, pero no tiene hora. Hace una semana, una droguería avisó que un frasco del segundo jarabe traía la etiqueta del primero.',
    preguntas: [
      '¿Cuadran las etiquetas?',
      '¿Qué tres datos se relacionan, y qué sospechas?',
      '¿Qué haces hoy, antes de buscar la causa?',
    ],
    pistas: [
      'Suma las usadas, las destruidas y las devueltas. Compara con las recibidas.',
      'Pregúntate dónde podría haber quedado lo que falta cuando empezó el lote siguiente.',
      'Piensa en alguien que abre un frasco y lee un nombre que no es.',
    ],
    solucion: [
      '**No.** 9.700 más 300 más 400 son 10.400. Faltan 100 etiquetas, y el registro dice que está conforme.',
      '**Las 100 etiquetas, la revisión de la línea sin hora y el aviso de la droguería.** Es posible que hayan quedado etiquetas en la línea y que se usaran en el segundo jarabe. Todavía es una sospecha.',
      '**Detener lo que quede del segundo lote, saber quién lo recibió y avisar a la persona autorizada**, que evalúa el retiro. Un nombre equivocado en un frasco puede hacerle daño a alguien. Después revisas otros lotes de esa línea y buscas por qué una cuenta que no cuadraba se firmó como conforme.',
    ],
  },
  caso: {
    titulo: '«Era solo un simulacro»', objetivo: 4,
    contexto: 'Dos semanas después de un simulacro en otra planta, el gerente recibe el informe. Hay un hallazgo serio en un lote ya vendido. Propone guardarlo como «ejercicio de entrenamiento», sin abrir una investigación. «Si nadie lo vio, nadie lo va a preguntar», dice.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que está bien, porque un simulacro no es una auditoría oficial.', correcta: false, retro: 'El nombre del ejercicio no cambia lo que hay en el frasco. La empresa ya lo sabe, y eso la obliga a actuar.' },
      { texto: 'Que se espere a la próxima autoinspección para registrarlo allí.', correcta: false, retro: 'Pueden pasar meses. Mientras tanto, hay personas usando ese lote.' },
      { texto: 'Que se corrija en silencio, sin dejar nada por escrito.', correcta: false, retro: 'Sin registro no hay investigación ni forma de comprobar el arreglo. Y ocultarlo agrava el problema.' },
      { texto: 'Que se investigue hoy como cualquier defecto y se evalúe el lote.', correcta: true, retro: 'Así es. El simulacro fue el modo de encontrarlo. Desde ese momento es un posible defecto real, con todo lo que la norma pide: investigar, evaluar el retiro e informar cuando corresponde.' },
    ],
  },
  errores: [
    { error: 'Revisar cada área por separado y dar por buena la suma.', correccion: 'Sigue al menos un lote completo. Los empalmes entre áreas no salen en ninguna lista por área.' },
    { error: 'Celebrar que un número está dentro del límite sin mirar los demás.', correccion: 'Compara cada etapa con lo que recibió de la anterior. La norma pide que las cantidades se concilien [2].' },
    { error: 'Pasar de «encaja» a «está probado».', correccion: 'Escribe «posible» y busca la prueba. Protege mientras tanto.' },
    { error: 'Contestar quejas una por una sin verlas juntas.', correccion: 'Ordénalas por lote y por tipo. La norma pide revisarlas de forma periódica para descubrir lo que se repite [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué conviene seguir un lote y no solo recorrer áreas?', respuesta: 'Porque el lote conecta las áreas y deja ver lo que no encaja entre una y otra.' },
    { objetivo: 2, pregunta: '¿Cuándo varios hallazgos pequeños pueden ser uno mayor?', respuesta: 'Cuando tienen relación y juntos muestran un problema que ninguno muestra solo. En el informe se explica esa relación.' },
    { objetivo: 3, pregunta: 'Entran 50 kilos, se pierde 1 y cada tableta pesa medio gramo. ¿Cuántas tabletas se pueden hacer como máximo?', respuesta: '98.000. Son 49.000 gramos entre medio gramo.' },
    { objetivo: 3, pregunta: '¿Qué te dice un sobrante sin explicación?', respuesta: 'Que entró algo que nadie registró o que un dato está equivocado. En los dos casos se investiga.' },
    { objetivo: 4, pregunta: '¿Qué va primero, la causa o la protección?', respuesta: 'La protección. Se detiene el producto y se localiza a quien lo tiene mientras avanza la investigación.' },
  ],
  resumen: [
    'Un simulacro útil **sigue un lote real** y se detiene si aparece un riesgo para alguien.',
    'Los hallazgos pequeños se miran **juntos** antes de clasificarlos [3].',
    'Una **resta entre etapas** puede mostrar lo que cinco revisiones por área no vieron.',
    '**Primero se protege**, después se explica. Y se informa a la autoridad cuando corresponde [2].',
    'El plan mejora el proceso, y también **la forma de auditarlo**.',
  ],
  referencias: [
    ALAZAWEI,
    R1160('Anexo 1, numerales 5, 6, 8, 14.28, 16.4, 16.20 y 17.21'),
    OMSINFORME('Numeral 4.11, definiciones de deficiencia'),
    YONG,
    OMSCROMA('Numeral 13.5'),
    OMSDATOS('Numerales 11.9 y 12.2'),
    PARK,
    CHIKOWE,
  ],
  keywords: [
    'simulacro de inspección BPM', 'caso práctico auditoría farmacéutica', 'conciliación de lote', 'trazabilidad de lote',
    'rendimiento de granulación', 'integridad de datos cromatografía', 'retiro de producto del mercado', 'clasificación de hallazgos',
  ],
};
