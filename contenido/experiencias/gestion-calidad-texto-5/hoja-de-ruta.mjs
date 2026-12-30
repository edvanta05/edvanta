/**
 * Clase 35, cierre del curso. Leído en las partes citadas: Decreto 780 de 2016, artículos
 * 2.5.3.10.12 y 2.5.3.10.14; Resolución 1403 de 2007, artículos 17 a 19; Resolución 1160
 * de 2016, Anexo 1, numerales 1.2, 1.3, 8.1 a 8.7 y 10; preguntas y respuestas
 * Q8/Q9/Q10 (R5), sección 3, preguntas 1 y 4; ICH Q10 completa. Solo el resumen: Barris
 * 2025 y 2026, Boukhaldi 2026. ISO 9001:2026: solo su página pública.
 *
 * El plan de doce meses es una propuesta de esta clase. Ninguna norma fija ese plazo.
 * El de Barris 2025 (cerca de un año, ocho etapas) es el recorrido de una sola farmacia,
 * sin comparación.
 *
 * El caso de Florencia y sus cifras son inventados. Cálculos propios:
 *   48 puntos revisados: 19 cumplen (39,6 %), 17 a medias (35,4 %), 12 no (25,0 %).
 *   práctica: 6 horas semanales × 4 semanas = 24; 10 + 6 + 5 + 3 = 24.
 */
import { D780, R1403, R1160, Q10, QA, ISO9001, BARRIS, BARRIS2, BOUKHALDI, ASHRAF, revista } from './fuentes.mjs';


export default {
  titulo: 'Hoja de ruta para implementar o fortalecer un SGC farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la última clase del Curso de Gestión de Calidad Farmacéutica. Ya conoces las piezas: normas, modelos, procesos, datos, cambios y personas. Hoy las ponemos en orden, con fechas. Al final vas a tener algo tuyo: un plan de cuatro semanas para empezar en el sitio donde trabajas.' },
  objetivo: 'Al terminar, vas a poder armar una hoja de ruta de doce meses para un sistema de gestión de calidad: por dónde empezar, qué dejar para después y cómo saber si avanza.',
  gancho: {
    titulo: '«Lo necesito en tres meses»',
    texto: 'Florencia, Caquetá. Doña Ofir tiene tres droguerías y una bodega pequeña. Una clínica le ofrece un contrato grande, con una condición: «sistema de calidad certificado». Ese mismo día contrata a Jaider, químico farmacéutico, y le entrega una oficina, un computador y una frase: «Usted sabe de eso. Lo necesito en tres meses». Encima del escritorio hay una cotización de otra persona: «Kit completo, 40 procedimientos listos, solo cambie el logo». Jaider se asoma a la bodega. Un auxiliar parte tabletas con un cuchillo de cocina. **¿Por dónde empezarías tú?**',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Un equipo de trabajo del área de la salud reunido alrededor de una mesa.',
      pie: 'Un sistema de calidad lo empieza una persona. Ninguna lo sostiene sola.',
    },
    revista('treinta-medicamentos-cuadricula', 2,
      'Treinta tabletas y cápsulas de distintos colores y formas, cada una en una casilla sobre una cuadrícula en centímetros.',
      'Treinta medicamentos ordenados sobre una cuadrícula, para enseñarle a un programa a reconocerlos [6]. Antes de que la máquina aprendiera nada, alguien tuvo que saber qué había, ponerlo en su sitio y medirlo igual cada vez. Un diagnóstico es eso: **ver lo que tienes antes de decidir lo que falta**.'),
    revista('certificados-enmarcados', 5,
      'Varios certificados enmarcados cuelgan en una pared.',
      'Certificados en la pared de un hospital, en un artículo sobre mejora en farmacia. Es la parte que se ve. Lo que no cabe en el marco es el trabajo de cada turno para merecerlo, y el que viene al día siguiente de colgarlo.',
      'Recorte: solo la pared con los certificados.'),
  ],
  activacion: [
    { pregunta: 'De todo el curso, ¿qué caso se parece más al sitio donde trabajas?', respuesta: 'Quédate con él. Suele señalar por dónde empezar tu plan.' },
    { pregunta: 'Sin mirar apuntes: ¿qué diferencia hay entre tener un sistema de calidad y tener un certificado?', respuesta: 'El sistema es lo que se hace todos los días. El certificado es la opinión de un tercero que vino a mirarlo.' },
  ],
  objetivos: [
    'Distinguir entre tener un sistema, cumplir la norma y tener un certificado.',
    'Hacer un diagnóstico que empiece por lo que puede dañar a un paciente.',
    'Ordenar un plan de doce meses con entregas pequeñas.',
    'Escoger qué no hacer todavía, y explicar por qué.',
    'Escribir tu propio plan de cuatro semanas.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Hoja de ruta', definicion: 'Orden y fechas de lo que se va a construir. Se corrige cada mes.' },
    { icono: 'Search', termino: 'Diagnóstico', definicion: 'Comparar lo que se hace con lo que se debe hacer. En los libros aparece como análisis de brechas.' },
    { icono: 'Flag', termino: 'Primera victoria', definicion: 'Arreglo pequeño y visible de las primeras semanas. Demuestra que esto va en serio.' },
    { icono: 'Award', termino: 'Certificación', definicion: 'Un organismo independiente revisa tu sistema frente a una norma, como ISO 9001, y da su concepto.' },
    { icono: 'ClipboardCheck', termino: 'Autoinspección', definicion: 'Revisión que la empresa se hace a sí misma para encontrar fallas antes que otros. En la fabricación es obligatoria [1].' },
  ],
  mapa: {
    centro: 'Tu sistema, paso a paso',
    ramas: [
      { titulo: 'Mirar', icono: 'Search', nodos: ['Caminar el proceso', 'Qué exige la norma', 'Qué daña al paciente'] },
      { titulo: 'Decidir', icono: 'Flag', nodos: ['Política corta', 'Dueños', 'Tres o cuatro metas'] },
      { titulo: 'Construir', icono: 'Wrench', nodos: ['Procedimientos usados', 'Desviaciones', 'Cambios', 'Capacitación'] },
      { titulo: 'Comprobar', icono: 'ClipboardCheck', nodos: ['Indicadores', 'Autoinspección', 'Revisión de la dirección'] },
      { titulo: 'Sostener', icono: 'RefreshCw', nodos: ['Mejorar', 'Escuchar', 'Volver a mirar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres palabras que se confunden',
      parrafos: [
        'Jaider no contestó que sí ni que no. Preguntó: «¿Qué certificado pide la clínica?». Doña Ofir no sabía. Llamaron. La persona de la clínica tampoco estaba segura. Quedaron en averiguarlo.',
        'Esa llamada les ahorró meses, porque hay tres cosas distintas con nombres parecidos.',
        '**Tener un sistema** es una obligación. En Colombia, todo servicio o establecimiento farmacéutico debe desarrollar, mantener, revisar y perfeccionar un sistema de gestión de calidad [2]. Doña Ofir lo debía desde antes de la clínica.',
        '**Cumplir** es lo que comprueba la autoridad cuando visita. Mira los requisitos del tipo de establecimiento.',
        '**Certificarse** suele ser voluntario. ISO 9001 se puede certificar, y su edición vigente es la de 2026 [3]. ICH Q10 no: el propio consejo que la escribió aclara que **no existe un programa de certificación de Q10** [4]. Si alguien te lo ofrece, ya sabes algo de quien lo ofrece.',
        '¿Se puede en tres meses? Se puede tener una carpeta. Un sistema necesita tiempo para equivocarse, darse cuenta y corregir. Y eso no viene en el kit.',
      ],
    },
    {
      titulo: 'Mes 1: caminar antes de escribir',
      parrafos: [
        'La primera semana, Jaider no abrió el computador. Siguió una caja. La vio llegar en moto, esperar en el piso, subir al estante, bajar, abrirse, pasar por el cuchillo de cocina y salir en una bolsa. Anotó cada parada.',
        'Con ese recorrido en la mano sí abrió la norma. Hizo una lista de 48 puntos y marcó cada uno: 19 se cumplían, 17 a medias y 12 no.',
        'Doce faltas asustan. La tentación es empezar por la primera de la lista. Él hizo otra pregunta: **¿cuál de estas puede lastimar a alguien esta semana?** Salieron tres. La nevera sin registro de fin de semana. Los vencidos, en una caja abierta junto a los buenos. Y las tabletas partidas en bolsa sin nombre ni lote.',
        'Las tres se arreglaron antes de escribir la política. Costaron un termómetro con memoria, una caja con llave y unas etiquetas. Ciro, el auxiliar, estrenó un cortador de tabletas.',
        'Una revisión sobre hospitales que implementaron ISO 9001 propone un orden parecido: mirar las brechas, avanzar por partes y evaluar [5]. También cuenta qué frena: la falta de dinero, la resistencia y la dificultad de adaptar la norma. Y qué empuja: que dirijan con ganas, que la gente participe y que haya apoyo de afuera.',
      ],
    },
    {
      titulo: 'Meses 2 a 4: decidir poco y claro',
      parrafos: [
        'Aquí muchos planes mueren de abundancia. Veinte objetivos, treinta indicadores, un comité para cada cosa.',
        'Jaider le pidió a doña Ofir **tres decisiones**. Qué promete la empresa, en palabras que Ciro pueda repetir. Quién responde por cada proceso, con nombre. Y cuánto tiempo a la semana va a tener la gente para esto. La última fue la más difícil, y también la que mostró si iba en serio.',
        'Los procesos no hay que inventarlos. La norma del servicio ya los nombra: selección, adquisición, recepción y almacenamiento, distribución y dispensación, entre otros [2]. Empezaron por los cinco que tocan todos los días.',
        'Escogieron cuatro medidas. Fórmulas entregadas completas. Temperatura registrada sin huecos. Vencidos encontrados en el estante. Días que tarda en contestarse un reporte. La Resolución 1403 pide indicadores que midan eficiencia, eficacia y efectividad [7]. No pide cuarenta.',
        'En una planta el orden cambia poco y el peso cambia mucho. Allí la alta dirección tiene la **responsabilidad principal** de que el sistema exista y funcione [1], y Q10 describe qué se espera de ella [8].',
      ],
    },
    {
      titulo: 'Meses 5 a 9: que se use',
      parrafos: [
        'El primer procedimiento que escribieron fue el de recepción. Lo redactó quien recibe. Jaider le puso orden y una sola regla: si no cabe en dos páginas, se está contando de más.',
        'Lo dejaron funcionar un mes. Fallaron dos cosas, se corrigió y salió la segunda versión. Después vino el siguiente. Así, uno tras otro, hasta completar nueve. **Nueve que se usan** les sirven más que cuarenta con el logo cambiado.',
        'En paralelo empezó lo que hace que un sistema esté vivo. Un cuaderno de reportes con respuesta en ocho días. Una hoja para los cambios, aunque fuera pasar la nevera de pared. Capacitaciones de veinte minutos, y a la semana siguiente alguien mirando si lo aprendido se hacía.',
        'En agosto apareció el desánimo. Es normal: la novedad pasó y los resultados todavía no se ven. Aquí ayuda mostrar un antes y un después. En enero encontraban unos catorce vencidos al mes en el estante. En agosto, dos.',
        'Quienes fabrican tienen más piezas que montar: seguimiento del proceso y el producto, acciones correctivas y preventivas, cambios y revisión de la dirección. Son los **cuatro elementos** de Q10 [8]. El consejo es el mismo. Que uno funcione antes de estrenar el otro.',
      ],
    },
    {
      titulo: 'Meses 10 a 12: mirarse al espejo',
      parrafos: [
        'En octubre se revisaron ellos mismos. Una persona de la droguería dos revisó la uno. Encontró once cosas y, para sorpresa de todos, nadie se ofendió.',
        'En fabricación, la autoinspección se hace por lo menos **una vez al año** [1]. En el servicio, la norma pide evaluar los procesos y corregir lo que se aparte [7]. La mirada de un compañero de otra sede es una forma barata de lograrlo.',
        'En noviembre, doña Ofir se sentó dos horas a mirar los datos y salió con tres decisiones, cada una con dueño y fecha. Ahora sí tenía sentido hablar del certificado. La clínica, por fin, había contestado: aceptaba ISO 9001, o una visita de su propio equipo mientras tanto.',
        '¿Es realista un año? Hay un ejemplo publicado. Una farmacia española tardó **cerca de un año**, en ocho etapas, para certificarse. En las auditorías siguientes, sus incumplimientos pasaron de cinco a dos [9]. Es una sola farmacia, sin otra con la cual compararla: muestra que se puede y no promete que a ti te tome lo mismo.',
        'Otro trabajo siguió a dos farmacias ya certificadas durante cinco años. En cinco de ocho indicadores, sus resultados fueron distintos. En errores de dispensación, no [10]. El mismo sello, dos realidades. El certificado dice que hay un sistema. **No dice qué tan bueno eres.**',
      ],
    },
    {
      titulo: 'Lo que te llevas',
      parrafos: [
        'La clínica hizo la visita en diciembre. Alguien le preguntó a Ciro qué hacía si encontraba la nevera caliente. Contestó sin mirar a Jaider: «La cierro, aparto lo que hay, lo anoto y llamo. Y me contestan». Esa última frase valió el contrato.',
        'Eso es un sistema. Una persona, sola, que sabe qué hacer y confía en que alguien va a responder.',
        'Empezaste este curso con una cadena de decisiones pequeñas en Medellín, donde cada quien hizo bien lo suyo y nadie miró el conjunto. Pasaste por normas, modelos, mapas e indicadores. Conociste a Eugenia, que sabía cuándo estaba lista la mezcla **por el sonido del motor**. A Emilse, con sus tres meses de nevera en cinco grados exactos. A Oneida, a las tres de la mañana, con un frasco en la mano.',
        'Todos tenían un dato que el sistema no tenía. Tu trabajo, desde mañana, es que ese dato encuentre camino.',
        'La norma te pide desarrollar el sistema, mantenerlo, revisarlo y perfeccionarlo [2]. Fíjate en el último verbo. No hay un día en que esto quede terminado. Hay un día en que empieza, y puede ser el lunes. **Escoge una cosa. Una.** Y cuando funcione, vuelve por la siguiente.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Doce meses en Florencia',
      alt: 'El plan empieza por mirar y arreglar lo urgente, sigue con pocas decisiones, luego uso real y al final revisión; el certificado llega después.',
      hitos: [
        { cuando: 'Mes 1', titulo: 'Mirar', texto: 'Recorrido, 48 puntos y tres arreglos urgentes.', tono: 'alerta' },
        { cuando: 'Meses 2 a 4', titulo: 'Decidir', texto: 'Promesa, dueños, cinco procesos y cuatro medidas.', tono: 'normal' },
        { cuando: 'Meses 5 a 9', titulo: 'Usar', texto: 'Nueve procedi\u00ADmientos, reportes con respuesta, cambios por escrito.', tono: 'normal' },
        { cuando: 'Mes 10', titulo: 'Revisarse', texto: 'Una sede mira a la otra. Once hallazgos.', tono: 'alerta' },
        { cuando: 'Mes 11', titulo: 'Revisión de la dirección', texto: 'Dos horas, tres decisiones.', tono: 'normal' },
        { cuando: 'Mes 12', titulo: 'Mostrar', texto: 'Visita de la clínica. El certificado se decide con datos.', tono: 'bien' },
      ],
      nota: 'Propuesta nuestra. Ninguna norma colombiana fija estos plazos. Lo que ya es obligatorio, como la cadena de frío, no espera su turno en el plan.',
      fuente: 'caso construido para la clase.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'El diagnóstico de Jaider',
      alt: 'De 48 puntos, 19 se cumplían, 17 a medias y 12 no; solo tres de los doce podían dañar a alguien esa semana, y por esos se empezó.',
      eje: 'Puntos revisados, de 48',
      barras: [
        { etiqueta: 'Se cumplen', valor: 19, rotulo: '19', tono: 'bien' },
        { etiqueta: 'A medias', valor: 17, rotulo: '17', tono: 'alerta' },
        { etiqueta: 'No se cumplen', valor: 12, rotulo: '12', tono: 'alto' },
        { etiqueta: 'De esos doce, los urgentes', valor: 3, rotulo: '3', tono: 'alto' },
      ],
      nota: 'Un diagnóstico útil termina en una lista corta. El número total sirve para comparar contigo dentro de un año.',
      fuente: 'datos inventados para la clase.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'La misma ruta en una planta y en un servicio',
      alt: 'Los pasos son los mismos en una planta y en un servicio; cambian la norma, el peso de cada pieza y quién visita.',
      columnas: ['Paso', 'En una planta', 'En un servicio o droguería'],
      filas: [
        ['Norma de partida', 'Resolución 1160 de 2016 [1]', 'Decreto 780 de 2016 y Resolución 1403 de 2007 [2,7]'],
        ['Primer recorrido', 'Seguir un lote, de la materia prima al despacho', 'Seguir una caja, de la recepción al paciente'],
        ['Primeras urgencias', 'Contaminación, mezclas de productos, equipos sin calificar', 'Cadena de frío, vencidos, entregas equivocadas'],
        ['Medidas para empezar', 'Lotes a la primera, desviaciones repetidas, quejas', 'Entregas completas, temperatura, tiempo de respuesta'],
        ['Modelo que ayuda', 'ICH Q10, como recomendación [8]', 'ISO 9001, si alguien lo pide o te conviene'],
      ],
      nota: 'Orientación nuestra. Los requisitos completos están en cada norma.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Una pregunta por unidad',
      alt: 'Cada unidad del curso deja una pregunta para revisar tu sistema: conjunto, norma, modelo, datos y vida diaria.',
      columnas: ['Unidad', 'La pregunta que te llevas', 'Si la respuesta es no'],
      filas: [
        ['1. Fundamentos', '¿Alguien mira el conjunto, además de su parte?', 'Sigue una caja o un lote de principio a fin'],
        ['2. Normas', '¿Sabemos qué nos obliga y qué solo se recomienda?', 'Haz una lista con norma, artículo y vigencia'],
        ['3. Modelos', '¿Un solo evento se registra una sola vez?', 'Junta los formatos que piden lo mismo'],
        ['4. Procesos y datos', '¿Cada número lleva a una decisión?', 'Quita el que nadie usa'],
        ['5. Mejora y personas', '¿Quien avisa recibe respuesta?', 'Empieza por aquí. Es lo más barato'],
      ],
      nota: 'Resumen nuestro. Imprímelo y contéstalo con tu equipo.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Antes de pagar por un certificado',
      texto: 'Pregunta tres cosas: **qué norma** piden, **quién** lo expide y **para qué** lo necesitan. Q10 no se certifica [4]. Y ningún sello reemplaza las visitas ni los requisitos de la autoridad sanitaria.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una empresa te ofrece «certificación ICH Q10 en 30 días». ¿Qué respondes?',
      opciones: [
        { texto: 'Que sirve, si el auditor tiene experiencia en industria.', correcta: false, retro: 'La experiencia no crea un programa que no existe. Q10 no tiene certificación.' },
        { texto: 'Que no existe, y que ofrezcan un diagnóstico si quieren.', correcta: true, retro: 'Una asesoría para acercarte a Q10 puede ser útil. Un certificado de Q10, no.' },
        { texto: 'Que 30 días es muy poco y conviene pedir 90.', correcta: false, retro: 'El problema no es el plazo. Ni en 90 días ni en 900 hay un certificado oficial de Q10.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En tu diagnóstico faltan la política de calidad, el organigrama y la alarma de la nevera de insulinas. ¿Por cuál empiezas?',
      opciones: [
        { texto: 'Por la política, porque todo lo demás depende de ella.', correcta: false, retro: 'En el papel va primero. En la vida real, la insulina que se calienta esta noche no espera una política.' },
        { texto: 'Por el organigrama, para saber quién hace qué.', correcta: false, retro: 'Hace falta y viene pronto. Pero hoy nadie se enferma por no tenerlo.' },
        { texto: 'Por la nevera, y lo otro queda con fecha en el plan.', correcta: true, retro: 'Primero lo que puede dañar a alguien. Lo demás no se olvida: se programa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 1,
      pregunta: 'Dos farmacias tienen el mismo certificado. ¿Qué puedes concluir?',
      opciones: [
        { texto: 'Que las dos tienen un sistema que alguien externo revisó.', correcta: true, retro: 'Eso y no más. Para saber cómo trabajan, hay que mirar sus resultados.' },
        { texto: 'Que las dos atienden con una calidad muy parecida.', correcta: false, retro: 'En el estudio de dos farmacias certificadas, más de la mitad de los indicadores fueron distintos.' },
        { texto: 'Que las dos cumplen todo lo que pide la autoridad.', correcta: false, retro: 'Certificarse y cumplir la norma sanitaria son cosas aparte. La segunda la verifica la autoridad.' },
      ],
    },
  ],
  proceso: {
    titulo: 'La hoja de ruta, lista para copiar',
    intro: 'Siete pasos que puedes adaptar. Cada uno termina en algo que se pueda mostrar.',
    pasos: [
      { titulo: 'Aclara para qué', detalle: 'Obligación, contrato o mejora. Pregunta qué piden exactamente.', icono: 'Target', evidencia: 'Una frase firmada por quien dirige' },
      { titulo: 'Camina el proceso', detalle: 'Sigue una caja o un lote. Anota paradas, esperas y trucos.', icono: 'MapPin', evidencia: 'Un dibujo de una hoja' },
      { titulo: 'Compara con la norma', detalle: 'Marca lo que se cumple, lo que va a medias y lo que falta.', icono: 'Scale', evidencia: 'Lista con norma y artículo' },
      { titulo: 'Arregla lo que lastima', detalle: 'Dos o tres cosas, este mes, sin esperar documentos.', icono: 'ShieldCheck', evidencia: 'Foto o dato de antes y después' },
      { titulo: 'Decide lo mínimo', detalle: 'Promesa, dueños, pocos procesos y pocas medidas.', icono: 'Flag', evidencia: 'Una página' },
      { titulo: 'Construye y usa', detalle: 'Un procedimiento a la vez, escrito por quien lo hace. Reportes con respuesta.', icono: 'Wrench', evidencia: 'Registros llenos por la gente' },
      { titulo: 'Revisa y vuelve a empezar', detalle: 'Autoinspección, revisión de la dirección y plan del año siguiente.', icono: 'RefreshCw', evidencia: 'Decisiones con dueño y fecha' },
    ],
  },
  acciones: [
    { despuesDe: 5, titulo: 'Prepárate para que te miren', texto: 'Antes de una auditoría de certificación conviene saber qué revisan, en qué orden y cómo contestar.', boton: 'Leer la guía de auditoría', ruta: '/articulos/como-preparar-auditoria-certificacion' },
    { titulo: 'Sigue con auditoría de calidad', texto: 'Ya sabes construir el sistema. El paso natural es aprender a revisarlo, el tuyo y el de otros.', boton: 'Ver el curso de auditoría', ruta: '/curso-de-auditoria-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De un hallazgo a una línea del plan',
    enunciado: 'En la lista de Jaider aparece esto: «Punto 31. No hay evidencia de seguimiento a los medicamentos próximos a vencer». Así escrito, nadie sabe qué hacer el lunes. ¿Cómo se convierte en una línea que se pueda cumplir?',
    pasos: [
      { titulo: 'Tradúcelo a lo que pasa', accion: '«Nos enteramos de que algo se venció cuando ya está vencido». Unas 14 unidades al mes.', porque: 'La gente se mueve por un hecho. «No hay evidencia de seguimiento» no le quita el sueño a nadie.' },
      { titulo: 'Escribe cómo se ve resuelto', accion: '«Ninguna unidad vencida en el estante en la revisión del último viernes».', porque: 'Se comprueba en veinte minutos y no depende de opiniones.' },
      { titulo: 'Escoge la acción más pequeña', accion: 'Una cinta de color en lo que vence en tres meses, puesta por quien acomoda.', porque: 'Funciona sin comprar programa. Si no alcanza, después se piensa en algo mayor.' },
      { titulo: 'Ponle dueño y fecha', accion: 'Ciro, desde el lunes 3, en la droguería uno. En un mes se decide si pasa a las otras.', porque: 'Probar en una sede permite equivocarse barato.' },
      { titulo: 'Decide qué registro queda', accion: 'Una hoja mensual: fecha, unidades vencidas y firma.', porque: 'Es la evidencia que faltaba. Ahora sale del trabajo y no se inventa la víspera de la visita.' },
    ],
    conclusion: 'El punto 31 pasó de reproche a tarea. Haz esto con tus tres primeros hallazgos y ya tienes el corazón del plan.',
  },
  practica: {
    titulo: 'Tu plan de cuatro semanas', objetivo: [2, 3, 4, 5],
    enunciado: 'Ahora te toca. Piensa en el sitio donde trabajas, donde haces práctica o donde compras tus medicamentos. Tienes seis horas a la semana durante cuatro semanas: 24 en total. Escribe el plan en una hoja.',
    preguntas: [
      '¿Qué caja o qué lote vas a seguir, y qué día?',
      '¿Qué tres cosas podrían lastimar a alguien? Escoge una.',
      '¿Cómo se verá resuelta, con un número o un hecho?',
      '¿En qué se van las 24 horas?',
      'Nombra dos cosas que no vas a hacer todavía, y por qué.',
    ],
    pistas: [
      'Escoge algo que ocurra todos los días. Lo raro enseña menos.',
      'Pregúntale a quien lleva más tiempo ahí qué le preocupa.',
      'Si tu meta tiene la palabra «mejorar», le falta el número.',
      'Reserva horas para contar los resultados. Casi todos las olvidan.',
    ],
    solucion: [
      'No hay una respuesta única. Este fue el plan de Jaider para su primer mes, por si te sirve de medida.',
      '**Seguir:** una caja de insulina, el martes, desde la moto hasta la bolsa del paciente. **Escoger:** la nevera, porque el fin de semana nadie la mira.',
      '**Resuelto se ve así:** cuatro fines de semana con registro completo y un aviso probado, de verdad, un sábado.',
      '**Las 24 horas:** 10 para caminar y anotar, 6 para la lista contra la norma, 5 para el arreglo de la nevera y 3 para mostrarle a todo el equipo lo que encontró.',
      '**Lo que no hizo:** la política de calidad y el manual. Los dejó para el segundo mes, con fecha. Explicó por qué, para que nadie creyera que se le habían olvidado.',
      'Revisa el tuyo con tres preguntas. ¿Se puede empezar el lunes? ¿Alguien notará la diferencia en un mes? ¿Cabe en una hoja? Si las tres son sí, ya tienes una hoja de ruta.',
    ],
  },
  caso: {
    titulo: 'El kit de los cuarenta procedimientos', objetivo: [1, 3, 4],
    contexto: 'Mes cinco. Doña Ofir está nerviosa: llevan tres procedimientos y la clínica volvió a llamar. El vendedor del kit rebajó el precio y promete «todo listo este viernes». Ella le dice a Jaider: «Compremos los cuarenta, los firmamos y después los vamos ajustando».',
    pregunta: '¿Qué le propones?',
    opciones: [
      { texto: 'Comprarlo y firmarlo, para calmar a la clínica mientras avanzan.', correcta: false, retro: 'Firmar cuarenta documentos que nadie sigue crea cuarenta incumplimientos. Y una visita los encuentra en la primera pregunta a Ciro.' },
      { texto: 'Rechazarlo y pedirle paciencia hasta completar los nueve.', correcta: false, retro: 'Tienes razón en el fondo y la dejas sin nada para la clínica. Un plan también tiene que cuidar a quien lo paga.' },
      { texto: 'Mostrarle a la clínica el plan, los arreglos hechos y las fechas.', correcta: true, retro: 'Es verdad, se puede comprobar y da confianza. Si quieren usar un modelo del kit como borrador, que lo reescriba quien hace el trabajo.' },
      { texto: 'Contratar al vendedor para que implemente todo él solo.', correcta: false, retro: 'El apoyo de afuera ayuda. Pero un sistema que solo entiende el asesor se va con él.' },
    ],
  },
  errores: [
    { error: 'Empezar por los documentos.', correccion: 'Empieza por caminar el proceso y arreglar lo que lastima. El papel viene después y sale mejor.' },
    { error: 'Creer que el certificado reemplaza la norma.', correccion: 'El sistema es obligatorio con o sin sello [2]. La certificación suele ser una decisión aparte.' },
    { error: 'Querer todo al mismo tiempo.', correccion: 'Un procedimiento a la vez, probado antes del siguiente.' },
    { error: 'Dejar el sistema en manos de una sola persona.', correccion: 'Si Jaider se va mañana, ¿sigue? Dueños con nombre en cada proceso, y una dirección que decide.' },
    { error: 'Dar por terminado el sistema con la primera auditoría.', correccion: 'Revisar y perfeccionar también está en la norma [2]. Agenda la siguiente vuelta.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es obligatorio en Colombia para un servicio farmacéutico: el sistema o el certificado ISO?', respuesta: 'El sistema de gestión de calidad. La certificación ISO 9001 suele ser voluntaria o exigida por un cliente.' },
    { objetivo: 2, pregunta: '¿Con qué pregunta ordenó Jaider sus doce faltas?', respuesta: 'Cuál podía lastimar a alguien esa semana.' },
    { objetivo: 3, pregunta: 'Di los momentos del plan en orden.', respuesta: 'Mirar, decidir, usar, revisarse, revisión de la dirección y mostrar.' },
    { objetivo: 4, pregunta: '¿Por qué nueve procedimientos podían ser mejores que cuarenta?', respuesta: 'Porque los escribió quien hace el trabajo, se probaron y se usan. Los otros solo tendrían el logo.' },
    { objetivo: 5, pregunta: '¿Cuál es la primera cosa de tu plan, y qué día empieza?', respuesta: 'La que escribiste en la práctica. Si no tiene día, ponle uno ahora.' },
  ],
  resumen: [
    'Tener un **sistema** es obligatorio. El **certificado** es la mirada de un tercero, y Q10 no se certifica [4].',
    'Camina primero, compara después y **arregla lo que lastima** antes de escribir manuales.',
    'Decide poco: una promesa, dueños con nombre, pocos procesos y **pocas medidas**.',
    'Un año es un plazo razonable para empezar bien. No es una promesa ni un final.',
    'El sistema funciona cuando quien está solo **sabe qué hacer y confía en que le van a contestar**.',
  ],
  referencias: [
    R1160('Anexo 1, numerales 1.2, 1.3, 8.4 y 10.1'),
    D780('Artículos 2.5.3.10.12 y 2.5.3.10.14'),
    ISO9001,
    QA('Sección 3, preguntas 1 y 4'),
    BOUKHALDI,
    ASHRAF,
    R1403('Artículos 17, 18 y 19'),
    Q10('Numerales 1.6, 2, 3.2 y 4'),
    BARRIS,
    BARRIS2,
  ],
  keywords: ['implementar un sistema de gestión de calidad', 'hoja de ruta SGC', 'ISO 9001:2026 farmacia', 'diagnóstico de calidad', 'Decreto 780 de 2016', 'Resolución 1403 de 2007', 'plan de calidad farmacéutico'],
};
