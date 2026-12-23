/**
 * Clase 6. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Decreto 335 de 2022; Decreto 677 de 1995, arts. 103 a 125; Ley 9 de
 * 1979, arts. 575 a 582; Resolución 1403 de 2007, art. 22; Newton 2011, apartado de
 * dihidroartemisinina con piperaquina, figuras 14 y 15.
 *
 * invima.gov.co no abrió: la clase no describe formatos, tarifas ni guías que solo estén
 * allí, y lo dice cuando manda a consultarlos. Tampoco se pudo comprobar en el
 * normograma si alguna norma posterior modificó el Decreto 335.
 *
 * No se citan los plazos de descargos del Decreto 677: el Decreto 335 remite las
 * sanciones a la Ley 1437 de 2011, que no se abrió.
 *
 * El caso de San Andrés es inventado. Las cajas de las imágenes son reales.
 */
import { D335, D677, LEY9, R1403, NEWTON } from './fuentes.mjs';

export default {
  titulo: 'La inspección INVIMA: certificaciones, actas y medidas sanitarias',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Con esta clase cierras la primera unidad del Curso de Auditoría de Calidad Farmacéutica, y te damos la bienvenida a la visita que más nervios produce. Suena el citófono, preguntan por ti y dicen una sola palabra: INVIMA. Vas a ver qué ocurre antes, durante y después. Cuando se entiende el recorrido, la visita deja de ser una tormenta y se parece más a un viaje con paradas conocidas.' },
  objetivo: 'El objetivo de esta clase es que comprendas el camino de una visita de certificación, leas un acta sin perder ningún compromiso y distingas una medida sanitaria de una sanción.',
  gancho: {
    titulo: 'Dos papeles sobre la misma mesa',
    texto: 'Sharon es química farmacéutica y dirige la central de mezclas de un hospital de San Andrés. Allí preparan nutriciones y ajustan dosis para recién nacidos. Hoy termina la visita para renovar su certificado. Son las cinco de la tarde y hay dos papeles sobre la mesa. El primero dice «cumple condicionado». El segundo ordena no usar doce cajas de un medicamento que nadie esperaba discutir. Su jefe entra y pregunta: «¿Nos sancionaron?». Sharon mira los dos papeles. Sabe que la respuesta es no. También sabe que tiene poco tiempo para explicar por qué.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/regulacion.webp', ancho: 860, alto: 815,
      alt: 'Una mujer sentada en un escritorio de madera sostiene una carpeta abierta y un esfero. Detrás hay una biblioteca.',
      pie: 'La visita empieza mucho antes de que alguien toque la puerta. Empieza cuando se lee la guía con calma.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/caja-autentica-con-holograma.webp', ancho: 600, alto: 721,
      alt: 'Caja desplegada de un medicamento contra la malaria, blanca y azul. Un círculo rojo señala un holograma cuadrado sobre la cara principal.',
      pie: 'La caja auténtica de un medicamento para la malaria. El círculo rojo señala su holograma. Mírala con calma: el azul, las letras, el orden de los datos [5].',
      credito: { fuente: 'Newton PN, Green MD, Mildenhall DC, et al. Malar J. 2011;10:352, figura 14', url: 'https://doi.org/10.1186/1475-2875-10-352', licencia: 'CC BY 2.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/caja-falsificada-sin-holograma.webp', ancho: 600, alto: 694,
      alt: 'Caja muy parecida a la anterior, sin holograma. Un círculo rojo señala el texto de la composición, que mezcla palabras en francés y en inglés.',
      pie: 'La falsa. No tiene holograma. En el círculo dice «Composition par tablet», mitad francés y mitad inglés. En la auténtica dice «per tablet». Una letra. Dentro no estaban los dos principios activos contra la malaria. Había sildenafilo, un medicamento para la disfunción eréctil [5].',
      credito: { fuente: 'Newton PN, Green MD, Mildenhall DC, et al. Malar J. 2011;10:352, figura 15', url: 'https://doi.org/10.1186/1475-2875-10-352', licencia: 'CC BY 2.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿«Cumple condicionado» te suena a aprobado o a reprobado?',
      respuesta: 'Es un «sí, pero». Se puede seguir trabajando mientras se corrige lo que quedó pendiente, y hay un plazo para pedir que lo verifiquen. Si se deja pasar, se convierte en un «no cumple».',
    },
    {
      pregunta: 'La autoridad ordenó no usar doce cajas. ¿Eso prueba que son falsas?',
      respuesta: 'No. Prueba que hay una duda seria y que se prefirió detenerlas mientras se aclara. La medida protege primero e investiga después.',
    },
  ],
  objetivos: [
    'Ordenar los pasos de un trámite de certificación, desde la solicitud hasta el certificado.',
    'Leer el concepto de un acta y decidir qué hacer en los tres meses siguientes.',
    'Distinguir una medida sanitaria de seguridad de una sanción.',
    'Actuar bien cuando la autoridad congela o decomisa un producto.',
  ],
  conceptos: [
    { icono: 'BadgeCheck', termino: 'Certificado de buenas prácticas', definicion: 'El acto con que el INVIMA reconoce que un lugar cumple los requisitos para manufactura, laboratorio o elaboración. Dice para qué actividades sirve [1].' },
    { icono: 'FileText', termino: 'Acta de visita', definicion: 'El documento donde quedan los hallazgos y el concepto de la autoridad al terminar la visita [1].' },
    { icono: 'ShieldCheck', termino: 'Medida sanitaria de seguridad', definicion: 'Una orden inmediata y temporal para evitar un daño. No es un castigo y se levanta cuando desaparece la causa [2].' },
    { icono: 'Gavel', termino: 'Sanción', definicion: 'La consecuencia de haber incumplido, decidida al final de un proceso. Puede ir de una amonestación al cierre definitivo [3].' },
  ],
  mapa: {
    centro: 'La visita, de principio a fin',
    ramas: [
      { titulo: 'Antes', icono: 'ClipboardList', nodos: ['Solicitud', 'Autoevaluación con la guía', 'Fecha de visita'] },
      { titulo: 'Durante', icono: 'Eye', nodos: ['Recorrido', 'Registros', 'Acta'] },
      { titulo: 'El concepto', icono: 'Stamp', nodos: ['Cumple', 'Cumple condicionado', 'No cumple'] },
      { titulo: 'Si hay riesgo', icono: 'ShieldCheck', nodos: ['Congelar', 'Decomisar', 'Suspender', 'Clausurar'] },
      { titulo: 'Después', icono: 'CalendarClock', nodos: ['Corregir', 'Pedir la verificación', 'Conservar la evidencia'] },
    ],
  },
  secciones: [
    {
      titulo: 'La visita se gana antes de que empiece',
      parrafos: [
        'La central de Sharon necesita un certificado de **buenas prácticas de elaboración**. Es el que corresponde a los servicios farmacéuticos que preparan o ajustan medicamentos, y lo expide el INVIMA [4]. Una fábrica necesita el de manufactura. Un laboratorio de control de calidad, el de laboratorio. El trámite de los tres está en el Decreto 335 de 2022 [1].',
        'Lo primero no es llamar a pedir fecha. Es tomar la guía de inspección y **autoevaluarse**. Ese documento, ya diligenciado, acompaña la solicitud. El decreto lo dice con una franqueza que ayuda: quien llena la autoevaluación está diciendo que ya se encuentra listo [1].',
        'Por eso conviene llenarla caminando y no desde la silla. Sharon la hizo con dos personas de su equipo durante una semana. En cada pregunta anotó el documento que la respalda. Donde no lo encontró, no escribió «sí». Escribió una tarea.',
        'Después corren los plazos. El INVIMA revisa los papeles en quince días hábiles. Si falta algo, lo pide, y el solicitante tiene veinte días hábiles para responder. Si no contesta, se entiende que desistió. La visita se programa dentro de los noventa días siguientes a tener todo completo [1].',
        'Para renovar, la solicitud debe llegar al menos cinco días hábiles antes del vencimiento [1]. Ese es el límite, no el consejo. Sharon la radicó cuatro meses antes. En una isla, una autoclave dañada puede esperar repuesto tres semanas.',
        '¿Y cuánto dura un certificado? No hay una sola respuesta. El decreto dice que cada norma fija la suya, y que la renovación dura lo mismo [1]. Búscalo en la norma de tu actividad y en el propio documento. Después anota la fecha donde la vean al menos dos personas.',
      ],
    },
    {
      titulo: 'El día de la visita: menos discurso, más evidencia',
      parrafos: [
        'La visita puede ser presencial, virtual o una mezcla de las dos [1]. En cualquiera pasa lo mismo: alguien pregunta, alguien muestra y alguien escribe. Tu trabajo es que esas tres cosas coincidan.',
        'Responde lo que te preguntan. Si no sabes, dilo y ve a buscarlo. Adivinar una vez cuesta la confianza de todo el día. Y no contestes por otra persona. Si la pregunta es para quien prepara las mezclas, deja que responda, aunque lo diga menos bonito que tú.',
        'Una persona del equipo debería anotar todo: qué pidieron, a qué hora, qué se entregó y qué quedó pendiente. No es desconfianza. A las cinco de la tarde nadie recuerda lo que se prometió a las nueve.',
        'Si no estás de acuerdo con algo, el momento es ese y el tono es sereno. Muestra el documento que lo aclara. Si no lo tienes a la mano, pregunta cómo dejar tu observación por escrito. Discutir de memoria no ayuda. Traer el registro correcto, casi siempre.',
        'Ese día la inspectora encontró dos cosas. El control de la cabina donde se preparan las nutriciones estaba vencido hacía tres semanas. Y en un estante había doce cajas de un antibiótico comprado de urgencia, con un rótulo que no se parecía al de siempre. Nadie supo decir quién lo vendió.',
      ],
    },
    {
      titulo: 'Tres palabras que cambian los meses siguientes',
      parrafos: [
        'Al cerrar, el acta lleva un concepto. **Cumple** significa que se cumplieron todos los requisitos. El certificado sale después, en un acto que se expide dentro de los quince días hábiles siguientes [1].',
        '**No cumple** significa que no se reunieron los requisitos y que el riesgo no permite esperar. No es el final. Se puede empezar un trámite nuevo [1].',
        '**Cumple condicionado** es el que más se malinterpreta. Quedan pendientes escritos en el acta, pero se puede seguir trabajando. Hay hasta tres meses, contados desde la fecha del acta, para pedir que verifiquen lo corregido. El INVIMA tiene entonces dos meses para dar el concepto definitivo [1].',
        'Fíjate en el verbo: **pedir**. No basta con arreglar. Si nadie solicita la verificación, el INVIMA emite el «no cumple» por su cuenta [1]. Se puede perder un certificado con la cabina reparada y el correo sin enviar.',
        'También puede ocurrir que solo una parte cumpla. El concepto favorable cubre entonces esa parte, siempre que las fallas no crucen todo el sistema [1]. Por eso, cuando alguien te muestre un certificado, no mires solo la fecha. Mira qué actividades nombra.',
      ],
    },
    {
      titulo: 'La medida sanitaria: primero proteger, después averiguar',
      parrafos: [
        'Quedan las doce cajas. La inspectora ordenó no usarlas y las selló en una caja aparte. Eso es una **congelación**: el producto queda quieto mientras se decide qué hacer con él. Puede durar hasta sesenta días hábiles [2].',
        'Es una de cinco medidas. Las otras son clausurar el lugar, suspender una actividad, decomisar un producto y destruirlo o desnaturalizarlo. Todas se cumplen de inmediato y son temporales [2,3]. Buscan impedir un daño. No esperan a que todo esté demostrado. Las puede ordenar el INVIMA y también la secretaría de salud [2].',
        '¿No es exagerado detener un medicamento por un rótulo? Compara las dos cajas de las imágenes. Iban a enviarse de China a África. La falsa se delataba por un holograma ausente y una letra cambiada. Las tabletas no tenían nada contra la malaria y sí sildenafilo [5]. Alguien con malaria habría creído que se estaba tratando.',
        'Esa medida deja su propio papel, distinto del acta de la visita. Debe llevar el lugar, los nombres, las circunstancias, la clase de medida y las normas que se habrían violado. Una copia se queda con quien atendió [2]. Sharon la leyó completa antes de firmar. Corrigieron juntas el número de lote, que tenía dos cifras invertidas.',
      ],
    },
    {
      titulo: 'Medida no es sanción',
      parrafos: [
        'Ahora Sharon puede responderle a su jefe. «No nos sancionaron. Nos dejaron un plazo y nos quitaron de las manos algo que podía hacer daño».',
        'La **medida** mira hacia adelante: evita que algo pase. Se levanta cuando se comprueba que la causa desapareció. La **sanción** mira hacia atrás: responde a lo que se incumplió. Llega después de un proceso y puede ser una amonestación, una multa, un decomiso, la cancelación de un registro o el cierre [2,3].',
        'Que sean distintas no las hace ajenas. Cuando se aplica una medida, la autoridad debe iniciar el proceso sancionatorio [2]. Por eso lo que hagas al día siguiente importa mucho. Una causa bien investigada y corregida es la mejor evidencia que puedes llevar. Y guarda copia de cada documento que entregues, con la fecha en que lo hiciste.',
        'Hay una línea que nunca se cruza: mover, usar, regalar o botar lo que quedó congelado. Ni siquiera para «ordenar». Tampoco se repite el acta con letra más bonita. Lo que está escrito se responde con hechos nuevos, no con papeles viejos mejorados.',
        'En San Andrés, la cabina se revisó en doce días. Sharon pidió la verificación al mes, no a los tres. Las cajas resultaron ser de un lote auténtico, rotulado para otro país y vendido por alguien que no estaba autorizado. No volvieron a la farmacia. Desde entonces hay una regla corta pegada junto al teléfono: «Aunque sea urgente, ¿quién vende?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'El camino de una certificación',
      alt: 'Línea de tiempo con seis pasos: autoevaluación, revisión de la solicitud, programación, visita con acta, acto administrativo y renovación, con sus plazos.',
      hitos: [
        { cuando: 'Antes de pedir', titulo: 'Autoevaluación', texto: 'Se diligencia la guía de inspección y se corrige lo que falte.', tono: 'normal' },
        { cuando: '15 días hábiles', titulo: 'Revisión de la solicitud', texto: 'Si falta algo, hay 20 días hábiles para responder. Se pueden prorrogar una vez.', tono: 'alerta' },
        { cuando: 'Hasta 90 días', titulo: 'Programación', texto: 'Se fija la fecha. Se puede aplazar una sola vez, con 7 días hábiles de anticipación si el lugar está en Colombia.', tono: 'normal' },
        { cuando: 'El día de la visita', titulo: 'Acta con concepto', texto: 'Cumple, cumple condicionado o no cumple.', tono: 'alto' },
        { cuando: '15 días hábiles después', titulo: 'Acto administrativo', texto: 'El certificado dice qué actividades cubre. Contra él hay recursos.', tono: 'bien' },
        { cuando: 'Antes de vencer', titulo: 'Renovación', texto: 'Mínimo cinco días hábiles antes. En la práctica, varios meses.', tono: 'alerta' },
      ],
      fuente: 'Decreto 335 de 2022, artículos 3 a 11 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cinco medidas y lo que significan en tu día',
      alt: 'Tabla con las cinco medidas sanitarias de seguridad, qué ocurre con cada una y qué hacer.',
      columnas: ['Medida', 'Qué ocurre', 'Qué haces tú'],
      filas: [
        ['Congelación', 'El producto no se vende ni se usa mientras se decide', 'Lo cuentas, lo separas, lo rotulas y nadie lo toca'],
        ['Decomiso', 'La autoridad retiene el producto', 'Compruebas que el acta diga producto, lote y cantidad'],
        ['Destrucción o desnaturalización', 'El producto se elimina para que nadie lo use', 'Guardas la constancia de lo eliminado'],
        ['Suspensión', 'Se detiene una actividad o un servicio, total o parcialmente', 'Activas el plan para que ningún paciente quede sin atención'],
        ['Clausura temporal', 'Se cierra el lugar, todo o una parte', 'Avisas, trasladas lo urgente y trabajas en la causa'],
      ],
      nota: 'La última columna es consejo nuestro. Las instrucciones que manda cumplir son las del acta.',
      fuente: 'Ley 9 de 1979, artículo 576, y Decreto 677 de 1995, artículo 104 [2,3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '3 meses',
      titulo: 'Para pedir que verifiquen lo corregido',
      texto: 'El plazo corre desde la fecha del acta, no desde que terminas de corregir [1]. Escribe esa fecha en tres calendarios: el tuyo, el de tu jefe y el de quien te reemplaza.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un laboratorio recibió «cumple condicionado» el 10 de marzo. Corrigió todo en abril y archivó las evidencias. Hoy es 20 de junio y nadie ha escrito al INVIMA. ¿Qué pasó?',
      opciones: [
        { texto: 'Está tranquilo: corrigió dentro del plazo y puede mostrarlo en la próxima visita.', correcta: false, retro: 'Corregir era la mitad. La otra mitad era solicitar la verificación.' },
        { texto: 'El certificado se renovó solo, porque los pendientes ya no existen.', correcta: false, retro: 'La autoridad no tiene cómo saberlo si nadie se lo cuenta. El concepto definitivo no llega solo.' },
        { texto: 'Se venció el plazo para pedir la verificación, y el concepto pasa a «no cumple».', correcta: true, retro: 'Así es. Un correo a tiempo valía tanto como la reparación.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Cuál de estas situaciones es una sanción y no una medida sanitaria?',
      opciones: [
        { texto: 'Se cierra un área mientras se corrige una contaminación.', correcta: false, retro: 'Es temporal y evita un daño. Se levanta al desaparecer la causa.' },
        { texto: 'Se impone una multa al terminar un proceso por incumplimiento.', correcta: true, retro: 'Correcto. Mira hacia atrás y llega después de un proceso.' },
        { texto: 'Se ordena no vender un lote mientras se analiza una muestra.', correcta: false, retro: 'Es una congelación. Protege mientras se averigua.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Quieres preparar a tu equipo?', texto: 'Este artículo explica qué es una auditoría y cómo se desarrolla. Sirve para conversarlo con quienes van a recibir la visita.', boton: 'Leer con el equipo', ruta: '/articulos/que-es-una-auditoria-y-como-se-realiza' },
    { titulo: 'Cierra la unidad con un examen', texto: 'Ya tienes las palabras, los tipos, las normas y la visita. Mide cuánto se quedó contigo y vuelve a la clase que lo necesite.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Del acta a un plan que quepa en una hoja',
    enunciado: 'El acta de Sharon tiene un pendiente: «No se evidencia control vigente de la cabina de flujo laminar». Es 4 de noviembre y su jefe pide un plan para mañana.',
    pasos: [
      { titulo: 'Poner la fecha que manda', accion: 'Escribe arriba: «Límite para pedir la verificación: 4 de febrero». Debajo pone la suya: 5 de diciembre.', porque: 'El plazo se cuenta desde el acta. Una fecha propia más temprana deja espacio para un repuesto que no llega [1].' },
      { titulo: 'Proteger a los pacientes primero', accion: 'Mientras la cabina se controla, pasa las nutriciones a la segunda cabina, que está al día. Revisa además lo preparado en esas tres semanas.', porque: 'El acta habla de un papel vencido. El riesgo es de los recién nacidos que recibieron esas mezclas.' },
      { titulo: 'Buscar por qué pasó', accion: 'Descubre que el recordatorio llegaba al correo de alguien que se retiró en julio.', porque: 'Si solo se hace el control, en un año vuelve a vencerse.' },
      { titulo: 'Definir la evidencia', accion: 'Anota lo que enviará: el informe del control, la evaluación de las mezclas y el nuevo aviso, que llega a dos personas y a un cargo.', porque: 'Quien verifica no estuvo allí. Los documentos deben contar la historia solos.' },
    ],
    conclusion: 'La hoja tiene una fecha límite, una acción inmediata, una causa y tres evidencias. El jefe la entendió en dos minutos.',
  },
  practica: {
    titulo: 'Lee el acta con lápiz', objetivo: [1, 2],
    enunciado: 'Recibes esta acta de una visita de renovación: «Concepto: cumple condicionado. Pendientes: 1. No hay registro de limpieza del 3 y el 4 de mayo. 2. El procedimiento de recepción cita una norma derogada. Fecha: 15 de mayo». El certificado vence el 30 de mayo. En la oficina alguien propone parar todo hasta que haya certificado nuevo.',
    preguntas: [
      '¿Hay que parar? ¿Por qué?',
      '¿Hasta cuándo se puede pedir la verificación?',
      '¿Qué harías con el registro de limpieza que falta?',
    ],
    pistas: [
      'Recuerda qué permite el concepto condicionado cuando se trata de una renovación.',
      'El reloj empezó el día del acta.',
      'Lo que no se escribió ese día no se puede escribir hoy como si fuera ese día.',
    ],
    solucion: [
      '**No hay que parar por el concepto.** En una renovación, «cumple condicionado» permite continuar las actividades mientras se resuelven los pendientes.',
      '**Hasta el 15 de agosto**, tres meses después del acta. Conviene hacerlo en junio.',
      'No se rellena. Se deja constancia de que falta, se averigua si la limpieza se hizo, se evalúa qué se fabricó esos días y se corrige la causa.',
      'El segundo pendiente parece menor. Úsalo para revisar los demás procedimientos: donde hay una norma derogada, suele haber más.',
    ],
  },
  caso: {
    titulo: 'Una llamada desde el piso', objetivo: [3, 4],
    contexto: 'Tres días después de la visita llaman a Sharon desde hospitalización. Hay una paciente con una infección grave y se acabó el antibiótico. En la farmacia solo quedan las doce cajas congeladas. «Yo las veo iguales a las de siempre», dice el médico. «Firmo lo que haga falta».',
    pregunta: '¿Qué debe hacer Sharon?',
    opciones: [
      { texto: 'Entregar una caja con la firma del médico, porque la vida de la paciente está por encima de un papel.', correcta: false, retro: 'No se sabe qué contiene. Darle a una paciente grave un producto dudoso puede dejarla sin tratamiento. Una firma no cambia lo que hay en la caja.' },
      { texto: 'Negarse, explicar que hay una medida vigente y colgar para no comprometer al hospital.', correcta: false, retro: 'La primera parte es correcta. Pero la paciente sigue sin antibiótico, y resolver eso también es su trabajo.' },
      { texto: 'Mantener las cajas quietas, buscar ya el antibiótico en otra institución y acordar una alternativa con el médico.', correcta: true, retro: 'Respeta la medida y atiende la urgencia. Además conviene avisar a la autoridad que el producto es necesario, para que lo tenga en cuenta al decidir.' },
      { texto: 'Abrir una caja, revisar el color y el olor, y usarla si todo parece normal y no está vencida.', correcta: false, retro: 'La caja falsa de la imagen también parecía normal a primera vista. Y abrir un producto congelado incumple la medida.' },
    ],
  },
  errores: [
    { error: 'Celebrar el «cumple condicionado» y archivar el acta.', correccion: 'Es un permiso con fecha de vencimiento. Si no se pide la verificación en tres meses, pasa a «no cumple» [1].' },
    { error: 'Decir que un sello de congelación ya es una condena.', correccion: 'Es una medida temporal para prevenir. La responsabilidad se define en un proceso [2].' },
    { error: 'Buscar el trámite en el Decreto 549 de 2001.', correccion: 'Quedó derogado el 30 de junio de 2022. Hoy se consulta el Decreto 335 [1].' },
    { error: 'Llenar los registros que faltan antes de que llegue la visita.', correccion: 'Un vacío se explica. Un registro inventado destruye la confianza en todos los demás.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué documento muestra que un lugar ya se siente listo para la visita?', respuesta: 'La autoevaluación con la guía de inspección, que acompaña la solicitud.' },
    { objetivo: 2, pregunta: '¿Desde cuándo se cuentan los tres meses del «cumple condicionado»?', respuesta: 'Desde la fecha del acta de visita. En ese tiempo hay que solicitar la verificación, no solo corregir.' },
    { objetivo: 3, pregunta: '¿Cuándo se levanta una medida sanitaria?', respuesta: 'Cuando se comprueba que desapareció la causa que la originó.' },
    { objetivo: 4, pregunta: '¿Qué datos compruebas en el acta de una medida antes de firmarla?', respuesta: 'Lugar, nombres, circunstancias, clase de medida, normas señaladas y, si hay producto, su lote y cantidad. Y que te dejen copia.' },
    { objetivo: 1, pregunta: 'Te muestran un certificado vigente. ¿Qué más miras?', respuesta: 'Qué actividades, áreas o ensayos cubre. Puede estar vigente y no incluir lo que necesitas.' },
  ],
  resumen: [
    'La visita se prepara con la **autoevaluación**. Llenarla es decir «estoy listo» [1].',
    'El **acta** trae el concepto. «Cumple condicionado» da tres meses para **pedir** la verificación [1].',
    'La **medida sanitaria** protege de inmediato y es temporal. La **sanción** llega después de un proceso [2,3].',
    'Un producto congelado **no se toca**. La urgencia del paciente se resuelve por otro camino.',
    'Un certificado vale para lo que nombra: mira siempre **qué actividades** cubre.',
  ],
  referencias: [
    D335('Artículos 2 a 6, 9 a 11, 13 y 17'),
    D677('Artículos 103 a 111 y 125'),
    LEY9('Artículos 576 y 577'),
    R1403('Artículo 22, numeral 3'),
    NEWTON,
  ],
  keywords: [
    'inspección INVIMA', 'acta de visita INVIMA', 'cumple condicionado', 'medidas sanitarias de seguridad',
    'Decreto 335 de 2022', 'certificado BPM INVIMA', 'congelación y decomiso de medicamentos', 'sanción sanitaria Colombia',
  ],
};
