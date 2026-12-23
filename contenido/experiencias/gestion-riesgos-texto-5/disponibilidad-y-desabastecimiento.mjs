/**
 * Clase 31. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1) con su sección 6.1, Resolución 1763 de 2026, Decreto 481 de 2004
 * y Sabogal De La Pava 2022. Leído en lo que se cita: Decretos 334 de 2022 (art. 20), 322 de 2023
 * (art. 19) y 1474 de 2023 (nuevo art. 18), Decreto 2498 de 2018 y página de Minsalud.
 * Solo resumen, más su figura 1: Hussain 2026.
 *
 * Fechas: la Resolución 1763 es del 5 de agosto de 2026. El reporte de titulares en SISCAATS se
 * implementa en seis meses; hasta entonces siguen reportando al INVIMA (art. 15, par. 2).
 * El 23 de diciembre de 2026 ese plazo no se había cumplido. Conviene revisar esta clase en 2027.
 *
 * invima.gov.co no abrió: no se citan los listados vigentes ni la guía del parágrafo 1 del art. 19.
 * El caso de Ubaté, sus personas y sus cifras son inventados. Las cuentas se comprobaron con un guion.
 */
import { HUSSAIN, Q9, SABOGAL, DESAB, D1474, D322, D334, R1763, D481, D2498 } from './fuentes.mjs';

export default {
  titulo: 'Riesgos para la disponibilidad del producto y prevención del desabastecimiento',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Llevamos varias unidades cuidando que el medicamento salga bien. Hoy la pregunta es otra: qué pasa si no sale. Un producto perfecto que no llega a la farmacia tampoco le sirve a nadie. Vas a aprender a ver ese riesgo con dos números sencillos y a saber qué te pide la norma colombiana cuando algo se atasca.' },
  objetivo: 'El objetivo de esta clase es que puedas calcular si tu producto alcanza a cubrir una interrupción, escoger medidas que la acorten sin tocar la calidad y saber qué avisar, a quién y en qué plazo.',
  gancho: {
    titulo: 'Un correo de cuatro renglones',
    texto: 'Ligia coordina calidad en un laboratorio de Ubaté, Cundinamarca. Allí fabrican una solución oral para la epilepsia que toman muchos niños. Es martes, son las siete y diez, y Efraín, el de compras, le reenvía un correo sin comentarios. Lo manda el único fabricante del principio activo. Tuvo un incendio en una de sus plantas, no hay heridos y no sabe cuándo volverá a despachar. Efraín aparece en la puerta. «Tenemos bodega llena», dice. Ligia hace una sola pregunta: «¿Llena para cuántos días?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas con uniforme revisan cajas blancas en un servicio farmacéutico. Una usa un lector de código y otra mira una tableta. Al fondo, alguien acomoda cajas en un estante.',
      pie: 'En este mostrador se nota la falta de un medicamento. Casi todo lo que pudo evitarla ocurrió mucho antes, en otro sitio.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/solucion-salina-antes-y-despues-del-huracan.webp', ancho: 708, alto: 865,
      alt: 'Dos gráficos de líneas, uno por hospital. Las bolsas pequeñas de solución salina pedidas por mes se mantienen altas hasta el mes siete y caen a cero en el mes ocho. Vuelven a subir después del mes catorce.',
      pie: 'Bolsas pequeñas de solución salina que pidieron las salas de cirugía de dos hospitales. La franja amarilla marca el huracán. La línea gris, la de más uso, cae hasta cero al segundo mes y tarda más de medio año en levantarse [3].',
      credito: { fuente: 'Hussain R, Pickle E, Lonjin T, et al. Front Med (Lausanne). 2026;12:1671978, figura 1', url: 'https://doi.org/10.3389/fmed.2025.1671978', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/causas-de-desabastecimiento-en-colombia.webp', ancho: 710, alto: 445,
      alt: 'Cuatro columnas de colores con porcentajes. En la primera, de causa principal, el bloque más grande dice 37 por ciento, problemas de manufactura. En la segunda, de causa secundaria, el más grande dice 56 por ciento, pocos proveedores.',
      pie: 'Causas de los desabastecimientos en Colombia, según los registros del INVIMA. Mira la base azul oscuro de la primera columna: problemas de manufactura. Y el bloque azul claro de la segunda: pocos proveedores [5].',
      credito: { fuente: 'Sabogal De La Pava ML, Tucker EL. J Pharm Policy Pract. 2022;15:42, figura 1', url: 'https://doi.org/10.1186/s40545-022-00439-7', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/duracion-de-los-desabastecimientos-en-colombia.webp', ancho: 787, alto: 257,
      alt: 'Gráfico de barras con la duración en días de los desabastecimientos resueltos. La barra más alta, catorce, está entre cero y noventa días. A la derecha, encerrada en un óvalo rojo, otra barra reúne nueve casos de más de mil ochenta días.',
      pie: 'Cuánto duraron los desabastecimientos que ya se resolvieron. Muchos pasaron en menos de tres meses. Pero mira el óvalo: nueve duraron más de mil ochenta días [5].',
      credito: { fuente: 'Sabogal De La Pava ML, Tucker EL. J Pharm Policy Pract. 2022;15:42, figura 3', url: 'https://doi.org/10.1186/s40545-022-00439-7', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en un producto de tu empresa. ¿Cuántas piezas suyas vienen de un solo proveedor?',
      respuesta: 'Cuenta también lo pequeño: el gotero, la etiqueta, el filtro. Una pieza barata que solo hace una fábrica puede parar una línea entera.',
    },
    {
      pregunta: 'Si hoy se detuviera esa línea, ¿qué se acabaría primero: el inventario o el problema?',
      respuesta: 'Esa es la cuenta central de la clase. Si no tienes los dos números a mano, ya encontraste algo que buscar mañana.',
    },
  ],
  objetivos: [
    'Relacionar los problemas de calidad y de manufactura con la falta de medicamentos.',
    'Comparar los días de cobertura con el tiempo de recuperación y detectar una brecha.',
    'Diferenciar escasez, desabastecimiento y medicamento vital no disponible.',
    'Decidir medidas y avisos ante una interrupción, sin bajar la calidad.',
  ],
  conceptos: [
    { icono: 'Warehouse', termino: 'Días de cobertura', definicion: 'Cuántos días puedes despachar con lo que ya tienes. Se calcula dividiendo las unidades disponibles por las que salen cada día. Es una medida de gestión de la empresa, no una exigencia.' },
    { icono: 'Timer', termino: 'Tiempo de recuperación', definicion: 'Los días que pasan desde que algo se rompe hasta que vuelves a tener producto liberado. Incluye comprar, fabricar, analizar y liberar.' },
    { icono: 'AlertTriangle', termino: 'Desabastecimiento', definicion: 'La ausencia total de un medicamento durante un tiempo prolongado, según el Ministerio de Salud [1].' },
    { icono: 'Package', termino: 'Escasez', definicion: 'Una disminución temporal de las cantidades disponibles [1]. Todavía hay, pero no alcanza bien.' },
    { icono: 'ShieldCheck', termino: 'Medicamento vital no disponible', definicion: 'Uno indispensable e irremplazable que falta porque venderlo es poco rentable [2]. Es una categoría legal, con reglas propias.' },
  ],
  mapa: {
    centro: 'Que el medicamento esté',
    ramas: [
      { titulo: 'De dónde viene la falla', icono: 'Factory', nodos: ['Proceso que varía', 'Planta y equipos', 'Proveedores y terceros'] },
      { titulo: 'Los dos números', icono: 'Calculator', nodos: ['Días de cobertura', 'Tiempo de recuperación', 'La brecha'] },
      { titulo: 'Qué palabra usar', icono: 'BookOpen', nodos: ['Escasez', 'Desabastecimiento', 'Vital no disponible'] },
      { titulo: 'Qué hacer', icono: 'CheckCircle2', nodos: ['Avisar a tiempo', 'Repartir con orden', 'No tocar la calidad'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una bolsa de suero y un huracán',
      parrafos: [
        'Septiembre de 2017. El huracán María golpea Puerto Rico. A miles de kilómetros, en Pittsburgh, los anestesiólogos operan como cualquier día. Pero hay un hilo que los une: cerca de la mitad de la solución salina de todo Estados Unidos se producía en esa isla [3].',
        'Sus hospitales compraban justo a tiempo: pedían poco y seguido, sin guardar mucho. Es una manera eficiente de trabajar mientras nada se mueve. A los dos meses, las bolsas pequeñas que usaban en cirugía llegaron a **cero**. Hubo que reprogramar, cambiar la forma de mezclar y usar otras soluciones [3].',
        'Agua estéril con sal. Eso faltó. No fue un tratamiento raro ni una molécula difícil.',
        'La guía ICH Q9 incluyó este tema en su última revisión. Dice que los problemas de **calidad y de manufactura** son una causa importante de que falten medicamentos. Y nombra tres sitios donde mirar: un proceso que varía demasiado, una planta o un equipo frágil, y los proveedores y contratistas [4].',
        'Mira la lista otra vez. Es casi el índice de este curso. Cada vez que controlaste una variación, cuidaste un equipo o evaluaste a un proveedor, estabas haciendo dos trabajos: que el lote saliera bien y que saliera.',
      ],
    },
    {
      titulo: 'Sesenta días contra noventa y cinco',
      parrafos: [
        'Volvamos a Ubaté. «Llena para cuántos días» es una división. En bodega había noventa mil frascos liberados. Salían mil quinientos por día. Noventa mil entre mil quinientos da **sesenta días de cobertura**.',
        'Efraín respiró. Dos meses es bastante. Ligia no respiró todavía, porque faltaba el otro número. ¿Cuánto tardarían en volver a tener producto si ese fabricante no regresaba? Hicieron la suma en el tablero. Encontrar y evaluar otro proveedor, cuarenta y cinco días. Traer la materia prima, veinte. Fabricar, analizar y liberar, treinta. En total, **noventa y cinco días**.',
        'Sesenta contra noventa y cinco. Durante treinta y cinco días no habría frascos. Todos esos números son un ejemplo inventado, pero la cuenta sirve igual con los tuyos.',
        'Es la misma cuenta que haces con el celular en un viaje. No importa solo cuánta batería te queda. Importa cuánto falta para el próximo enchufe. Una batería al sesenta por ciento puede ser mucha o poca.',
        'Con la brecha en el tablero, el riesgo cambió de tamaño. Una persona con epilepsia que suspende su medicamento de golpe puede volver a convulsionar. La guía pide que la formalidad de este análisis vaya a la medida del riesgo de **perder la disponibilidad** [4]. Para una crema que tiene diez equivalentes en el estante, habría bastado una nota. Para este frasco, Ligia citó al equipo completo a las nueve.',
      ],
    },
    {
      titulo: 'Lo que dejan ver doscientos veintinueve casos',
      parrafos: [
        '¿Esto pasa mucho en Colombia? Dos investigadoras revisaron los registros del INVIMA entre 2010 y 2021 y contaron **doscientos veintinueve** desabastecimientos. La causa principal solo se conocía en cincuenta y nueve. Desde ahí hay que leer con cuidado, porque del resto no se sabe [5].',
        'En esos cincuenta y nueve, lo que más pesó fueron los **problemas de manufactura**: treinta y siete de cada cien. Incluyen las dificultades con la certificación de buenas prácticas. Y cuando se anotó una causa secundaria, más de la mitad de las veces era la misma: **pocos proveedores** [5].',
        'Las dos juntas cuentan una historia. Una planta se detiene por un problema de calidad. Y como no hay otra que haga lo mismo, el problema de una empresa se vuelve el problema de un país.',
        'También midieron cuánto duraron los que se resolvieron. En promedio, un año y siete meses. Más de un tercio terminó antes de seis meses. Pero unos cuantos pasaron de tres años, y las tabletas de naloxona, un antídoto, faltaron casi **diez años** [5].',
        'Ligia pegó esa cifra en el tablero, al lado del treinta y cinco. No para asustar. Para recordar que el plan tenía que empezar mucho antes de que saliera el último frasco.',
      ],
    },
    {
      titulo: 'Tres palabras que no son lo mismo',
      parrafos: [
        'A las nueve y media, alguien de ventas dijo: «Entonces ya estamos desabastecidos». No. El Ministerio de Salud llama **escasez** a una baja temporal en las cantidades. Y llama **desabastecimiento** a la ausencia total durante un tiempo prolongado [1]. Ellos no estaban en ninguna de las dos. Estaban antes, que es donde se puede hacer algo.',
        'La tercera palabra es **vital no disponible**. Suena a sinónimo y no lo es. El Decreto 481 de 2004 la reserva para medicamentos indispensables e irremplazables que faltan porque dejan poca ganancia. Los define una sala especializada del INVIMA, y mientras están en ese listado pueden entrar o fabricarse sin registro sanitario, con otros requisitos [2]. Esa norma sigue en pie: un decreto de 2018 dispuso su permanencia [6].',
        'Ese camino ayuda a que alguien traiga lo que falta. No arregla la causa. El estudio colombiano lo dice con ejemplos: hay medicamentos que llevan años en esa lista, a la espera de que a una empresa le interese fabricarlos [5].',
        'Lo que sí le tocaba a Ligia era avisar. Según el Decreto 1474 de 2023, el titular del registro debe informar al INVIMA las situaciones que interrumpan la venta o que la impidan. Para una interrupción temporal, el plazo es de **treinta días calendario** desde el incidente. Hay que contar qué pasó, desde cuándo, cuánto puede durar y qué impacto tendría. El plan de mitigación se puede adjuntar [7].',
        'Con esa información el Instituto analiza el caso, convoca a la empresa, deja un acta con compromisos y puede emitir una alerta temprana [8]. También puede dar **prioridad** a ciertos trámites cuando hay riesgo de que falte el producto [9]. Avisar no es confesar una culpa. Es pedir ayuda mientras todavía sirve.',
        'Hay una novedad. En agosto de 2026, la Resolución 1763 creó un sistema único de alertas de abastecimiento. Los titulares van a reportar ahí su disponibilidad y sus incidencias, pero esa parte tiene seis meses para arrancar y dos más de prueba. Mientras tanto siguen reportando **directamente al INVIMA** [10]. Si estás oyendo esta clase en 2027, revisa en qué va.',
      ],
    },
    {
      titulo: 'Lo que Ligia no quiso firmar',
      parrafos: [
        'En el tablero apareció rápido una idea peligrosa. Efraín había encontrado materia prima en otro país. Llegaba en diez días. «Si la usamos sin tanta vuelta y liberamos con el certificado del proveedor, no perdemos ni un día». Nadie habló. Era tentador, y venía de buena fe.',
        'Ligia contestó con la pregunta de la primera clase: ¿qué puede salir mal y a quién? Un frasco con la dosis equivocada también deja a un niño convulsionando. La gestión de riesgos no sirve para defender lo inaceptable, ni siquiera cuando el motivo es que el producto no falte [4]. Faltar y dañar son dos riesgos. No se paga uno con el otro.',
        'Entonces buscaron tiempo en otro lado. Primero, en las salidas. De los mil quinientos frascos diarios, trescientos iban a bodegas que estaban llenando sus propios estantes. Acordaron despachar solo lo que se consumía de verdad: mil doscientos. Con eso, los noventa mil frascos alcanzaban para **setenta y cinco días**.',
        'Después, en la recuperación. Compras ya había auditado a otro fabricante dos años antes y tenía el expediente a medias. Terminarlo tomaba veinte días, no cuarenta y cinco. Revisaron qué trámite del registro sanitario exigía ese cambio y lo radicaron de una vez, con la prioridad pedida. La suma bajó a **setenta días**. Setenta y cinco contra setenta: cinco días de margen. Poco, pero del lado correcto.',
        'Avisaron al INVIMA el día seis, con el plan adjunto. El día sesenta y nueve se liberó el primer lote nuevo, con todos sus análisis. No faltó un solo frasco. En la reunión de cierre, Efraín preguntó si ya podían borrar el tablero. Ligia borró todo menos los dos números, y les puso fecha: se revisarían cada tres meses, para los cinco productos que no tienen reemplazo fácil.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'La brecha en una sola mirada',
      alt: 'La cobertura es de sesenta días y la recuperación de noventa y cinco: faltan treinta y cinco. Después del plan, la cobertura sube a setenta y cinco y la recuperación baja a setenta.',
      eje: 'Días',
      barras: [
        { etiqueta: 'Cobertura el primer día', valor: 60, rotulo: '60', tono: 'normal' },
        { etiqueta: 'Recuperación el primer día', valor: 95, rotulo: '95', tono: 'alto' },
        { etiqueta: 'Cobertura con el plan', valor: 75, rotulo: '75', tono: 'bien' },
        { etiqueta: 'Recuperación con el plan', valor: 70, rotulo: '70', tono: 'normal' },
      ],
      nota: 'Mientras la recuperación sea más larga que la cobertura, habrá días sin producto. Al comienzo eran 35. Con el plan sobran 5. El plan lo conocerás en la última sección.',
      fuente: 'ejemplo inventado del caso de Ubaté.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué avisar, a quién y cuándo',
      alt: 'Interrupción temporal: al INVIMA en máximo treinta días calendario. Retiro definitivo: al INVIMA con al menos seis meses. Disponibilidad e incidencias: al INVIMA hasta que arranque el nuevo sistema.',
      columnas: ['Situación', 'Qué pide la norma', 'Plazo'],
      filas: [
        ['Algo interrumpe la venta por un tiempo', 'Informar al INVIMA qué pasó, desde cuándo, cuánto durará y qué impacto tendrá [7]', 'Máximo 30 días calendario desde el incidente'],
        ['Se decide retirar el producto para siempre', 'Informar al INVIMA por escrito [7]', 'Al menos 6 meses antes'],
        ['Reporte de disponibilidad e incidencias', 'El nuevo sistema SISCAATS. Mientras arranca, directamente al INVIMA [10]', 'Seis meses para arrancar desde que se publicó la norma y dos más de transición'],
      ],
      nota: 'Aplica a titulares de registro sanitario. Consulta el texto vigente y el canal del INVIMA antes de reportar.',
      fuente: 'Decreto 1474 de 2023 [7] y Resolución 1763 de 2026 [10].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Se rompió algo en la cadena: ¿por dónde empiezas?',
      alt: 'Primero se compara cobertura con recuperación, luego se busca si existe reemplazo para el paciente y al final se comprueba que ninguna medida baje la calidad.',
      preguntas: [
        { pregunta: '¿La recuperación tarda más que la cobertura?', respuestas: [
          { cuando: 'No, y sobra margen', hacer: 'Vigila los dos números cada semana hasta que se normalice.', tono: 'bien' },
          { cuando: 'Sí, o el margen es estrecho', hacer: 'Convoca al equipo hoy y prepara el aviso al INVIMA.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿El paciente tiene un reemplazo que se consiga?', respuestas: [
          { cuando: 'No, o es difícil', hacer: 'Máxima prioridad y análisis completo. Reparte con orden desde ya.', tono: 'alto', sigue: true },
          { cuando: 'Sí', hacer: 'Análisis más sencillo. Avisa igual y comunica las opciones.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿La medida que propones salta un control de calidad?', respuestas: [
          { cuando: 'Sí', hacer: 'Descártala. Busca tiempo en los despachos o en los trámites.', tono: 'alto' },
          { cuando: 'No', hacer: 'Ponle responsable, fecha y revisión semanal.', tono: 'bien' },
        ] },
      ],
      nota: 'Es una ruta propuesta en esta clase. Cada empresa fija qué margen considera estrecho.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '60 y 95',
      titulo: 'Compara siempre dos números',
      texto: 'Los días que aguantas con lo que tienes y los días que tardas en volver. Uno solo no dice nada.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una planta tiene 40.000 cajas y despacha 800 por día. Si algo falla, tarda 65 días en volver a tener producto. ¿Qué pasaría?',
      opciones: [
        { texto: 'Sobrarían quince días.', correcta: false, retro: 'Haz la división: 40.000 entre 800 da 50 días de cobertura. La recuperación tarda más, así que no sobra.' },
        { texto: 'Faltaría producto durante quince días.', correcta: true, retro: 'Así es. Hay cobertura para 50 días y la recuperación toma 65. La brecha es de 15.' },
        { texto: 'No se puede saber sin conocer el precio.', correcta: false, retro: 'El precio importa para el negocio. Para la brecha bastan las unidades, la salida diaria y la recuperación.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'De un antibiótico quedan pocas unidades en el país. El fabricante espera normalizar en tres semanas. ¿Qué palabra describe mejor la situación?',
      opciones: [
        { texto: 'Escasez, porque hay menos y es temporal.', correcta: true, retro: 'Correcto. Todavía hay y se espera que pase. Si se acabara del todo por un tiempo prolongado, sería desabastecimiento.' },
        { texto: 'Vital no disponible, porque salva vidas.', correcta: false, retro: 'Salvar vidas no alcanza. Esa categoría pide que sea irremplazable, que falte por baja rentabilidad y que el INVIMA lo incluya en su listado.' },
        { texto: 'Desabastecimiento, porque no alcanza.', correcta: false, retro: 'El Ministerio usa esa palabra para la ausencia total y prolongada. Aquí todavía quedan unidades.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Cuando el arreglo pasa por el registro sanitario', texto: 'Cambiar de proveedor o de planta puede exigir un trámite. Aquí aprendes cómo funciona el registro en Colombia.', boton: 'Ver el curso de registro sanitario', ruta: '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima' },
    { titulo: 'Convierte los dos números en un indicador', texto: 'Este artículo explica cómo escoger y seguir indicadores de calidad sin ahogarte en tablas.', boton: 'Leer sobre indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
  ],
  ejemploResuelto: {
    titulo: 'El gotero que hace una sola fábrica',
    enunciado: 'Ligia aplica los dos números a otro producto: unas gotas pediátricas. El principio activo tiene tres proveedores. El gotero, uno. Hay 36.000 frascos terminados y salen 900 por día. Si el proveedor del gotero falla, conseguir y aprobar otro tomaría 50 días y volver a envasar y liberar, 20. Los datos son inventados.',
    pasos: [
      { titulo: 'Calcular la cobertura', accion: 'Divide 36.000 entre 900. Da 40 días.', porque: 'Se cuentan solo los frascos liberados. Lo que está en cuarentena todavía no se puede despachar.' },
      { titulo: 'Calcular la recuperación', accion: 'Suma 50 y 20. Da 70 días.', porque: 'La recuperación termina cuando hay producto liberado, no cuando llega el gotero.' },
      { titulo: 'Leer la brecha', accion: 'Compara 40 con 70. Faltarían 30 días de producto.', porque: 'El riesgo no estaba en el principio activo, que es lo que todos miraban. Estaba en la pieza más barata.' },
      { titulo: 'Escoger la medida', accion: 'Compara dos caminos: guardar goteros para 30 días más de producción, o aprobar desde ya un segundo proveedor. Decide hacer las dos cosas, empezando por los goteros.', porque: 'Guardar goteros cuesta poco y cubre la brecha esta misma semana. El segundo proveedor quita la dependencia, pero tarda.' },
    ],
    conclusion: 'Con goteros guardados para 30 días, la línea puede seguir envasando mientras se aprueba el reemplazo. Tres meses antes, ese gotero ni siquiera aparecía en la lista de riesgos.',
  },
  practica: {
    titulo: 'La máquina que ya no tiene repuestos', objetivo: 2,
    enunciado: 'Una planta inventada fabrica unas ampollas que usan los hospitales y que no tienen un reemplazo fácil. Hay 54.000 liberadas y salen 1.200 por día. La selladora tiene veinte años. Si se daña la pieza principal, importarla toma 60 días, y arrancar, fabricar y liberar otros 25. En el último año la máquina se detuvo cuatro veces, siempre por menos de un día.',
    preguntas: [
      'Calcula la cobertura, la recuperación y la brecha.',
      '¿Cuál de los tres sitios que nombra la guía internacional está fallando?',
      'Propón una medida para esta semana y otra para este año.',
      '¿Hay que avisar hoy al INVIMA?',
    ],
    pistas: [
      'Divide las ampollas liberadas entre las que salen cada día. Después suma los dos tiempos.',
      'Fíjate en la edad del equipo y en las cuatro paradas.',
      'La medida rápida acorta la recuperación. La de fondo quita la causa.',
      'Lee otra vez qué situaciones hay que informar. ¿Ya ocurrió una?',
    ],
    solucion: [
      '**La cuenta:** 54.000 entre 1.200 da 45 días de cobertura. La recuperación suma 60 y 25, que son 85 días. La brecha sería de **40 días**.',
      '**El sitio:** la planta y los equipos. La guía nombra las instalaciones viejas y el mantenimiento insuficiente como factores de este riesgo. Las cuatro paradas cortas son un aviso.',
      '**Esta semana:** comprar la pieza y tenerla en el almacén. Los 60 días de espera desaparecen y la recuperación baja a 25, que cabe en los 45 de cobertura. **Este año:** decidir si se renueva la selladora o se califica otra línea.',
      '**El aviso:** todavía no ha ocurrido una situación que interrumpa la venta, así que ese deber no se ha activado. Pero deja escrito quién avisará, con qué datos y por qué canal, para no improvisar el día que pase.',
    ],
  },
  caso: {
    titulo: 'La llamada del distribuidor', objetivo: 4,
    contexto: 'Va el día doce en Ubaté. Un distribuidor grande oyó el rumor y llama: quiere comprar hoy 30.000 frascos, el equivalente a veinticinco días de consumo del país. Paga de contado. Ventas está feliz. Efraín le pregunta a Ligia si hay algún problema.',
    pregunta: '¿Qué debería responder Ligia?',
    opciones: [
      { texto: 'Que no hay problema, porque el producto está liberado y el distribuidor tiene todos sus permisos al día.', correcta: false, retro: 'Es legal vender producto liberado, pero ese pedido se lleva un tercio de lo que quedaba al empezar. Otros pacientes encontrarían el estante vacío.' },
      { texto: 'Que se despache lo habitual a cada cliente, se explique por qué y se revise la cobertura cada semana.', correcta: true, retro: 'Reparte con orden y protege a quien ya toma el medicamento. Además le da al distribuidor una razón clara, que calma más que el silencio.' },
      { texto: 'Que se niegue la venta y se le diga al distribuidor que no hay ningún inconveniente con el producto.', correcta: false, retro: 'Negar lo que pasa alimenta el rumor y daña la confianza. Se puede contar la situación sin crear pánico.' },
      { texto: 'Que se detengan todos los despachos del país hasta que llegue y se analice la nueva materia prima.', correcta: false, retro: 'Eso crea hoy el desabastecimiento que se quería evitar. El plan funciona porque sigue saliendo lo que la gente consume.' },
    ],
  },
  errores: [
    { error: 'Tranquilizarse porque la bodega se ve llena.', correccion: 'Cuenta los días de cobertura y compáralos con los de recuperación. El tamaño del montón engaña.' },
    { error: 'Vigilar solo el principio activo.', correccion: 'Revisa también envases, goteros, etiquetas y equipos con repuestos lejanos. Cualquiera puede parar la línea.' },
    { error: 'Llamar «vital no disponible» a todo lo que falta.', correccion: 'Es una categoría legal con definición y listado propios [2]. Si falta por otra razón, usa escasez o desabastecimiento.' },
    { error: 'Esperar a quedarse sin producto para avisar.', correccion: 'El plazo corre desde el incidente, no desde el último frasco [7]. Avisa con el plan en la mano.' },
    { error: 'Bajar un control de calidad para que el producto no falte.', correccion: 'Busca tiempo en los despachos, en los proveedores ya evaluados o en los trámites. La calidad no se negocia ahí [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué tres sitios dice ICH Q9 que nacen los riesgos para la disponibilidad?', respuesta: 'En la variabilidad del proceso, en las instalaciones y los equipos, y en los proveedores y las actividades contratadas.' },
    { objetivo: 2, pregunta: 'Tienes 21.000 unidades, salen 700 por día y tu recuperación es de 45 días. ¿Cuál es la brecha?', respuesta: 'La cobertura es de 30 días. Faltarían 15.' },
    { objetivo: 3, pregunta: '¿Qué diferencia hay entre desabastecimiento y vital no disponible?', respuesta: 'El primero describe que un medicamento falta del todo por un tiempo prolongado. El segundo es una categoría legal: indispensable, irremplazable y ausente por baja rentabilidad.' },
    { objetivo: 4, pregunta: 'Hoy ocurre algo que va a interrumpir la venta de tu producto. ¿Qué plazo tienes para informar al INVIMA?', respuesta: 'Máximo treinta días calendario desde el incidente. Es un tope: avisar antes da más opciones.' },
    { objetivo: 1, pregunta: 'En el estudio colombiano, ¿por qué hay que leer con cuidado las causas?', respuesta: 'Porque la causa principal solo se conocía en 59 de los 229 casos. De los demás no se sabe.' },
  ],
  resumen: [
    'Un medicamento que falta también hace daño. Los problemas de **calidad y manufactura** son una causa importante [4].',
    'Compara los **días de cobertura** con el **tiempo de recuperación**. Si el segundo es mayor, ya conoces tu brecha.',
    'En Colombia, los problemas de manufactura y los **pocos proveedores** pesaron más en los casos con causa conocida [5].',
    'Una interrupción temporal se informa al INVIMA en máximo **treinta días calendario** [7]. Un retiro definitivo, con seis meses.',
    'Gana tiempo en los despachos, en los proveedores y en los trámites. **Nunca en los controles de calidad.**',
  ],
  referencias: [
    DESAB('Definiciones de escasez y desabastecimiento'),
    D481('Artículos 2 a 5'),
    HUSSAIN,
    Q9('Secciones 2, 5.1, 6.1 y Anexo II, apartado II.9'),
    SABOGAL,
    D2498('Artículo 1'),
    D1474('Artículo 4'),
    D322('Artículo 2'),
    D334('Artículo 20'),
    R1763('Artículos 5, 6, 15 y 16'),
  ],
  keywords: [
    'desabastecimiento de medicamentos Colombia', 'medicamentos vitales no disponibles', 'Decreto 1474 de 2023 desabastecimiento', 'Resolución 1763 de 2026 SISCAATS',
    'riesgo de disponibilidad ICH Q9', 'días de cobertura inventario farmacéutico', 'escasez y desabastecimiento diferencia', 'reporte al INVIMA no comercialización',
  ],
};
