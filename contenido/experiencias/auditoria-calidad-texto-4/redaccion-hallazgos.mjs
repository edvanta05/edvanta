/**
 * Clase 21. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Normas: Resolución 1160 de 2016, Anexo 1: 15.4 (documentos sin expresiones ambiguas), 15.8
 *   (registros al momento), 15.46 y 15.47 (registro de limpieza y de uso de los equipos),
 *   15.48 (procedimiento de limpieza que debe seguirse), 16.15, 16.17 y 16.18; y 8.5 (reporte).
 * Resúmenes leídos: Rathore 2022, Tsosie 2026, Brehaut 2016.
 *
 * Límites que la clase dice en voz alta:
 *   La 1160 no define «no conformidad», «observación» ni «oportunidad de mejora». Las tres
 *   definiciones de la clase son práctica de la profesión y cada empresa debe escribir las suyas.
 *   Criterio, evidencia y brecha: práctica de la profesión. No se atribuye a la ISO 19011, que no se leyó.
 *
 * Inventado: Aleyda, la planta de Duitama, la tableteadora 2, los lotes y las fechas
 *   (el 6 de noviembre de 2026 es viernes y el 10 es martes).
 */
import { R1160, APG, BREHAUT, RATHORE, TSOSIE, revista } from './fuentes.mjs';

export default {
  titulo: 'Redacción de hallazgos: no conformidad, observación y oportunidad de mejora',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenidos otra vez al Curso de Auditoría de Calidad Farmacéutica. Hoy se escribe. Vas a tomar una frase que todos hemos leído alguna vez, «falta de compromiso del personal», y la vas a desarmar hasta que diga algo que se pueda comprobar y arreglar. Ten papel cerca, porque al final te toca escribir a ti.' },
  objetivo: 'El objetivo de esta clase es que escribas un hallazgo que otra persona pueda comprobar sin llamarte, y que sepas decir si es una no conformidad, una observación o una oportunidad de mejora.',
  gancho: {
    titulo: 'Una pregunta en tinta verde',
    texto: '«Falta de compromiso del personal con la limpieza de los equipos». Aleyda la escribió un martes a las seis de la tarde, cansada, después de su primer día como auditora interna en una planta de tabletas de Duitama. El miércoles, el jefe de producción le devolvió la hoja. No venía furioso. Había subrayado una palabra y puesto al lado, en tinta verde, una sola pregunta: «¿Y cómo mido el compromiso?». Aleyda la leyó tres veces. No supo qué contestar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/tipo-plantillas.webp', ancho: 845, alto: 815,
      alt: 'Un hombre de bata blanca escribe a mano en un cuaderno, sobre un escritorio.',
      pie: 'Lo que anotas de pie, frente a la máquina, casi siempre vale más que lo que redactas cansado por la tarde.',
    },
    revista('residuos-en-una-superficie-metalica', 3,
      'Dibujo de un corte de metal visto de lado. Sobre la superficie hay capas y puntos: restos de pasta de pulir, óxido, humedad, partículas sólidas y rayas finas.',
      'Así dibujan unos investigadores lo que puede quedar sobre una pieza metálica que a simple vista está limpia: restos del producto anterior, humedad, polvo fino y óxido [4]. Por eso «se ve limpio» es una impresión, y un registro de limpieza es una evidencia.'),
    revista('ibuprofeno-pegado-al-punzon', 3,
      'Cinco fotos redondas de la punta de un punzón, oscura y llena de puntos blancos de ibuprofeno pegado. La cantidad y el tamaño de los puntos cambian de una a otra.',
      'Punta de un punzón después de comprimir ibuprofeno. El número es la cantidad de horas que la pieza llevaba limpia antes de usarse: 0, 1, 4, 24 y 72. No quedan iguales [4]. Una superficie recién lavada sigue cambiando.',
      'Paneles reordenados en dos filas y sin el rótulo lateral.'),
  ],
  activacion: [
    {
      pregunta: 'Recuerda la última queja que escribiste, a un banco o a una empresa de internet. ¿Qué parte sirvió para que te atendieran?',
      respuesta: 'Seguramente la fecha, el valor y el número de contrato. El enojo te desahogó, pero nadie pudo buscarlo en un sistema.',
    },
    {
      pregunta: 'Si no puedes escribir «falta de compromiso», ¿qué viste exactamente para pensarlo?',
      respuesta: 'Esa es la pregunta que rescata un mal hallazgo. Detrás de casi toda opinión hay un hecho que se quedó sin escribir.',
    },
  ],
  objetivos: [
    'Separar en un hallazgo la regla, la evidencia y la distancia entre las dos.',
    'Reescribir una opinión como un hecho que otra persona pueda comprobar.',
    'Distinguir una no conformidad, una observación y una oportunidad de mejora.',
    'Detectar causas, adjetivos y nombres propios que no deben ir en el texto del hallazgo.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Criterio', definicion: 'La regla con la que comparas: una norma, un procedimiento de la empresa o un contrato. Se cita con su numeral.' },
    { icono: 'AlertTriangle', termino: 'No conformidad', definicion: 'Hay una regla y no se cumplió. Tienes las dos partes y puedes mostrarlas.' },
    { icono: 'Eye', termino: 'Observación', definicion: 'Hoy se cumple, pero viste algo que podría llevar a un incumplimiento si nadie hace nada.' },
    { icono: 'Lightbulb', termino: 'Oportunidad de mejora', definicion: 'Se cumple y no hay señal de peligro. Solo encontraste una manera más sencilla o más segura de hacerlo.' },
  ],
  mapa: {
    centro: 'Un hallazgo que se entiende solo',
    ramas: [
      { titulo: 'Lo que lleva', icono: 'FileCheck', nodos: ['Criterio con numeral', 'Evidencia con fecha y lugar', 'La brecha, en una frase'] },
      { titulo: 'Lo que no lleva', icono: 'Search', nodos: ['Adjetivos', 'La causa', 'Nombres de personas', 'La solución'] },
      { titulo: 'Cómo se llama', icono: 'Tag', nodos: ['No conformidad', 'Observación', 'Oportunidad de mejora'] },
      { titulo: 'La prueba final', icono: 'UserCheck', nodos: ['¿Otra persona lo encuentra?'] },
    ],
  },
  secciones: [
    {
      titulo: 'El compromiso no tiene unidades',
      parrafos: [
        'La pregunta de la tinta verde es justa. Una temperatura se mide en grados y una demora, en horas. El compromiso no. Si no se mide, el jefe no puede saber si faltaba, ni demostrar el mes siguiente que ya no falta.',
        'Además, la frase acusa. «El personal» son siete operarios. ¿Los siete? ¿Todos los días? Uno de ellos lleva doce años lavando esa máquina. Cuando la lea, dejará de escuchar en la tercera palabra.',
        'El manual colombiano de buenas prácticas pide que los documentos estén **libres de expresiones ambiguas** y que sean fáciles de verificar [1]. Lo dice de los documentos de la planta. El reporte de una autoinspección es uno de ellos. Sería raro exigirle claridad a un operario y permitirnos la niebla a nosotros.',
        'También hay una razón práctica. Quien recibe un hallazgo tiene que hacer algo con él. Un grupo de investigadores que estudia cómo dar este tipo de resultados aconseja hablar de **acciones concretas**, que estén en manos de quien recibe el mensaje [2]. Nadie puede ir a la bodega y traer más compromiso.',
      ],
    },
    {
      titulo: 'Como cuando reclamas un recibo de la luz',
      parrafos: [
        'Imagina que el recibo te llegó por el doble. Si llamas a decir que la empresa es un desastre, te pondrán música. Si dices «mi contador marca 4.310 y el recibo dice 4.710», alguien abre el caso. Diste **lo que debía ser, lo que encontraste y la diferencia**.',
        'Un hallazgo tiene esas mismas tres piezas. La regla se llama **criterio**. Lo que encontraste es la **evidencia**. La diferencia es la **brecha**, y se cuenta en una frase. Los auditores trabajan así hace mucho: se compara la evidencia con el criterio, y de ahí sale el hallazgo [3].',
        'Si te falta el criterio, tienes un gusto personal. Quizá prefieres los rótulos azules, pero nadie incumplió nada. Si te falta la evidencia, tienes una sospecha. Puede ser buena, y te sirve para volver a mirar. Todavía no se escribe.',
        'La brecha es la pieza que más se olvida. Muchos hallazgos copian el numeral, pegan la foto y dejan que el lector adivine. **Dilo tú**: qué faltó, dónde y cuánto.',
      ],
    },
    {
      titulo: 'Aleyda vuelve a la tableteadora',
      parrafos: [
        'El jueves, Aleyda no corrige la frase. Baja a la planta. Se para frente a la tableteadora 2 y trata de recordar qué fue lo que la molestó el martes.',
        'Era el cuaderno de la máquina. Ahí se anota cada uso, en orden. El viernes 6 de noviembre terminó un lote de un analgésico. La línea siguiente es del martes 10, a las 7:20, y ya es otro producto. Entre las dos **no hay una sola palabra sobre limpieza**. En la máquina cuelga un rótulo que dice «Limpio», sin fecha y sin firma.',
        'La norma pide exactamente eso que no está. Los equipos principales deben tener registro de su limpieza, con la fecha y con la identidad de quien la hizo [1].',
        '¿Y por qué importa la fecha? Porque el metal limpio también cambia. Unos investigadores lavaron punzones, que son las piezas que aprietan el polvo para formar la tableta. Vieron que la superficie recién limpia empezaba a cambiar en minutos y seguía durante horas. En algunos productos cambiaba también lo que se quedaba pegado [4]. La norma ya lo tiene en cuenta: el tiempo que un equipo puede esperar limpio debe definirse con datos [1]. Sin fecha, ese reloj no existe.',
        'Entonces pasa Wbeimar, el operario del viernes. «Yo la lavé», dice. «Lo que pasa es que el cuaderno estaba en calidad, para revisión». Aleyda le cree. Aun así, **creer no es lo mismo que poder mostrar**. Lo que sí cambia es lo que va a escribir. Ya no puede decir que la máquina estaba sucia. Nunca lo supo.',
      ],
    },
    {
      titulo: 'Tres nombres para tres situaciones',
      parrafos: [
        'Con el hecho en la mano toca ponerle nombre. Aquí una advertencia: la Resolución 1160 pide un reporte con resultados, conclusiones y recomendaciones, pero **no define estas tres palabras** [1]. Son costumbre de la profesión, y cambian de una empresa a otra. Por eso tu procedimiento debe decir qué significa cada una en tu casa.',
        'Aleyda encontró tres cosas ese martes. La del cuaderno es una **no conformidad**: hay regla y no se cumplió. La segunda también es del cuaderno. Le quedan dos hojas y nadie ha pedido otro. Hoy todo está registrado. En una semana, los operarios anotarán en papelitos. Eso es una **observación**.',
        'La tercera es que el cuaderno vive en una repisa, a treinta pasos de la máquina. Se cumple igual. Pero con un gancho al lado del tablero, anotar tomaría diez segundos. Es una **oportunidad de mejora**. La empresa puede tomarla o dejarla, y no pasa nada.',
        'Hay una tentación en la que cae casi todo el mundo, y suele venir del cariño. El jefe es amable, la planta se esforzó, y uno baja la no conformidad a oportunidad para no dañar el ambiente. Es un favor que sale caro. **Lo opcional se deja para después**. Si alguien incumplió una regla, dilo con respeto, pero dilo por su nombre.',
        'El error contrario también existe. Convertir en no conformidad algo que no te gusta, sin una regla que lo respalde, le enseña a la gente a defenderse de ti.',
      ],
    },
    {
      titulo: 'Lo que se queda por fuera',
      parrafos: [
        'La versión nueva de Aleyda ocupa cuatro renglones: «La tableteadora 2 no tiene registro de limpieza entre el lote que terminó el 6 de noviembre y el que empezó el 10, a las 7:20. El rótulo del equipo dice “Limpio”, sin fecha ni firma. La Resolución 1160, Anexo 1, numeral 15.46, pide registrar la limpieza con la fecha y la persona que la hizo».',
        'Está la máquina, están los lotes y está la regla. Pero lo más interesante es lo que ya no dice.',
        'No habla de compromiso ni de un control deficiente. **Los adjetivos son conclusiones sin prueba**. Tampoco dice que el operario no sabe, porque eso sería una causa y nadie la ha buscado. Si la escribes hoy, mañana tendrás una capacitación que no arregla nada.',
        'No aparece el nombre de Wbeimar. Dice «el operario del turno», y el registro mostrará quién era si alguna vez hace falta. Y no ordena la solución. Aleyda pensó en el gancho, claro. Lo dejó aparte, como idea. El área conoce su máquina mejor que ella y debe encontrar su propia salida.',
        'Antes de entregar hizo una última prueba. Le pasó la hoja a una compañera de almacén que no estuvo en la visita. «Encuéntramelo», le pidió. La compañera volvió en ocho minutos con el cuaderno abierto en la página correcta.',
        'El jefe de producción leyó la nueva versión de pie. Esta vez no sacó el bolígrafo verde. «Esto sí lo puedo arreglar», dijo. Y añadió algo que Aleyda no esperaba: «Revisemos también la 1 y la 3». En fallas como esta conviene mirar alrededor. Entre las cartas de advertencia que la autoridad de Estados Unidos envió a fabricantes entre 2010 y 2020, **una de cada cinco tenía problemas con los documentos** [5].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Las tres piezas, con la tableteadora 2',
      alt: 'Esquema que parte de una nota de auditoría y se divide en criterio, evidencia y brecha, para llegar a un hallazgo comprobable.',
      origen: 'Lo que Aleyda anotó frente a la máquina',
      nodos: [
        { icono: 'Scale', titulo: 'Criterio', efecto: '¿Qué debía pasar?', texto: 'La limpieza se registra con fecha y con quién la hizo. Resolución 1160, Anexo 1, numeral 15.46.', tono: 'normal' },
        { icono: 'Eye', titulo: 'Evidencia', efecto: '¿Qué encontré?', texto: 'Cuaderno de la tableteadora 2: lote terminado el 6 de noviembre, otro iniciado el 10 a las 7:20. Rótulo «Limpio», sin fecha.', tono: 'normal' },
        { icono: 'Flag', titulo: 'Brecha', efecto: '¿Cuál es la distancia?', texto: 'Entre los dos lotes no hay registro de limpieza.', tono: 'alerta' },
      ],
      resultado: 'Un hallazgo que cualquiera puede ir a comprobar, sin discutir con nadie.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Cómo lo llamo?',
      alt: 'Tres preguntas seguidas: si hay una regla, si hoy se incumple y si puede llegar a incumplirse. Según la respuesta se elige el nombre.',
      preguntas: [
        { pregunta: '¿Hay una regla que hable de esto y puedo mostrar lo que vi?', respuestas: [
          { cuando: 'No tengo las pruebas', hacer: 'Vuelve a mirar o pregunta. Todavía no se escribe.', tono: 'alerta' },
          { cuando: 'Tengo el hecho, pero no hay regla', hacer: 'No es una no conformidad. Pregúntate si de todos modos hay un riesgo o una idea útil.', tono: 'normal', sigue: true },
          { cuando: 'Sí, tengo las dos cosas', hacer: 'Compara una con otra.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hoy se está incumpliendo la regla?', respuestas: [
          { cuando: 'Sí', hacer: 'No conformidad. Escribe criterio, evidencia y brecha.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue con la última pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Lo que vi puede terminar en un incumplimiento o en un daño?', respuestas: [
          { cuando: 'Sí, si nadie hace nada', hacer: 'Observación. Cuenta qué viste y hacia dónde va.', tono: 'alerta' },
          { cuando: 'No, solo podría ser mejor', hacer: 'Oportunidad de mejora. La empresa decide.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Antes y después de la tinta verde',
      alt: 'Tabla con cuatro frases vagas, el problema de cada una y una versión que sí se puede comprobar.',
      columnas: ['Lo que se escribe con cansancio', 'Qué le pasa', 'Cómo queda'],
      filas: [
        ['«Falta de compromiso del personal»', 'Juzga y no se puede medir', '«Entre el lote del 6 y el del 10 de noviembre no hay registro de limpieza de la tableteadora 2»'],
        ['«Registros incompletos»', '¿Cuáles? ¿Cuántos?', '«De 20 registros de octubre, a 3 les falta la hora de inicio»'],
        ['«El operario no está capacitado»', 'Es una causa sin investigar', '«El operario del turno usó la versión 2 del procedimiento. La vigente es la 4»'],
        ['«Se debe comprar otro cuaderno»', 'Es una solución, no un hallazgo', '«Al cuaderno le quedan dos hojas. No hay solicitud de reemplazo»'],
      ],
      nota: 'Los números y las fechas son inventados. Al lado de cada versión va el numeral de la norma o del procedimiento.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'La prueba del desconocido',
      texto: 'Entrega tu hallazgo a alguien que no estuvo en la visita y pídele que encuentre la evidencia. Si vuelve con ella, está bien escrito. Si vuelve con preguntas, ahí tienes lo que falta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '«El 3 de octubre, la nevera de reactivos marcaba 11 grados». ¿Qué le falta a esta frase para ser un hallazgo?',
      opciones: [
        { texto: 'La foto del termómetro, para que nadie la discuta.', correcta: false, retro: 'Ayuda, pero ya hay evidencia: fecha, equipo y lectura.' },
        { texto: 'La regla: a cuánto debía estar y dónde lo dice.', correcta: true, retro: 'Eso es. Quizá esos reactivos aguantan 15 grados y no pasó nada. Sin criterio no hay con qué comparar.' },
        { texto: 'La explicación de por qué se calentó.', correcta: false, retro: 'Esa es la causa. Se busca después, con calma y con la gente del área.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Aleyda duda entre dos frases. ¿Cuál puede sostener con lo que vio?',
      opciones: [
        { texto: '«La tableteadora 2 se usó sucia el 10 de noviembre, a las 7:20».', correcta: false, retro: 'No lo sabe. Nadie miró la máquina antes del arranque, y el operario dice que sí la lavó.' },
        { texto: '«No hay registro de limpieza entre los dos lotes».', correcta: true, retro: 'Correcto. Dice solo lo que puede mostrar, y alcanza para que el problema se tome en serio.' },
        { texto: '«La tableteadora 2 se limpió, según informó el operario».', correcta: false, retro: 'Lo que contó Wbeimar vale y se anota. Pero esa frase borra la brecha: falta el registro que pide la norma.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La calibración de una balanza vence en cuatro días y nadie la ha programado. Hoy está vigente. ¿Cómo lo llamas?',
      opciones: [
        { texto: 'No conformidad, porque va a vencerse.', correcta: false, retro: 'Todavía no ha pasado. Hoy la regla se cumple.' },
        { texto: 'Observación, porque va camino de incumplir.', correcta: true, retro: 'Así es. Y conviene decirlo ese mismo día, sin esperar al informe.' },
        { texto: 'Oportunidad de mejora, porque hoy cumple con la regla.', correcta: false, retro: 'Una oportunidad se puede dejar para después. Esto no aguanta una semana.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Escribir también es de auditores', texto: 'Mirar bien es la mitad del oficio. Este artículo cuenta qué otras habilidades se piden y cómo se practican.', boton: 'Ver las competencias', ruta: '/articulos/competencias-para-trabajar-como-auditor' },
    { titulo: 'Practica con otras frases', texto: 'En el examen de calidad farmacéutica encontrarás situaciones para decidir si hay incumplimiento. Trata de decir el criterio en voz alta antes de responder.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'De la opinión al hallazgo, paso a paso',
    enunciado: 'En la bodega de la misma planta, un compañero de Aleyda escribe: «Pésimo control de las fechas en materias primas». Ella le pregunta qué vio. Él recuerda dos tambores de almidón con la fecha de reanálisis vencida, en el estante de aprobados. El procedimiento de la planta, PR-014, dice en el punto 6 que esos tambores pasan a cuarentena el mismo día. Los datos son inventados.',
    pasos: [
      { titulo: 'Rescatar el hecho', accion: 'Dos tambores de almidón. Lote, código de estante, fecha de reanálisis en la etiqueta y día de la visita.', porque: '«Pésimo» no lleva a ningún estante. Un código de ubicación, sí.' },
      { titulo: 'Buscar la regla más cercana', accion: 'Procedimiento PR-014, punto 6: al vencer el reanálisis, pasa a cuarentena ese día.', porque: 'La regla de la propia casa suele ser la más clara. Nadie discute lo que su empresa firmó.' },
      { titulo: 'Contar cuántos se miraron', accion: 'Se revisaron 30 tambores y 2 estaban así.', porque: 'Dos de dos y dos de treinta cuentan historias distintas. Quien lee merece saberlo.' },
      { titulo: 'Escribir la brecha', accion: '«2 de 30 tambores revisados tenían vencida la fecha de reanálisis y seguían en el estante de aprobados».', porque: 'Una sola frase, sin adjetivos. La diferencia se ve.' },
      { titulo: 'Elegir el nombre', accion: 'No conformidad. Hay regla y no se cumplió.', porque: 'Que sean pocos no lo convierte en observación. La cantidad ayudará a medir la gravedad, y eso es la clase que viene.' },
    ],
    conclusion: 'Queda así: «El 12 de noviembre, en el estante B4, 2 de 30 tambores revisados tenían vencida la fecha de reanálisis y seguían como aprobados. El PR-014, punto 6, pide pasarlos a cuarentena el mismo día». Se entiende sin conocer a nadie.',
  },
  practica: {
    titulo: 'La balanza sin firma', objetivo: [1, 2, 4],
    enunciado: 'Visitas el área de pesaje. A las 10:15 ves que la balanza B-07 tiene en la pantalla un residuo blanco. En el cuaderno, la verificación diaria del 18 de noviembre está sin firma. Las de los otros 17 días del mes están firmadas. El procedimiento PR-009, punto 4, pide firmarla antes del primer pesaje. Ese día hubo tres pesajes. Alguien del área te dice: «Es que el muchacho nuevo es muy distraído».',
    preguntas: [
      'Escribe el hallazgo en no más de cuatro frases.',
      '¿Qué haces con el residuo de la pantalla?',
      '¿Qué haces con el comentario sobre el muchacho?',
    ],
    pistas: [
      'Empieza por el equipo y la fecha. Termina con la regla.',
      'Pregúntate con qué regla compararías ese residuo y si sabes qué es.',
      'Un comentario puede ser una pista para mirar mejor. Rara vez es una evidencia.',
    ],
    solucion: [
      'Una versión posible: «En el cuaderno de la balanza B-07 falta la firma de la verificación diaria del **18 de noviembre**. Ese día se registraron tres pesajes. El PR-009, punto 4, pide firmarla antes del primero. Se revisaron 18 días y es el único caso».',
      'El residuo se mira ese mismo día con el área: qué es, cuándo se limpió y qué dice el procedimiento. **Si aparece una regla incumplida, es otro hallazgo**. No se mezclan dos en uno.',
      'El comentario no se escribe. Señala a una persona y supone una causa. Puede servirte para preguntar cómo se entrena a quien llega.',
    ],
  },
  caso: {
    titulo: 'El favor', objetivo: [3, 4],
    contexto: 'Seis meses después, Aleyda audita el laboratorio. De 12 frascos de reactivo abiertos, 5 no tienen la fecha de apertura que pide el procedimiento. La jefa es una persona querida y está a punto de presentar su plan de trabajo. Le dice: «Ponlo como oportunidad de mejora. Igual lo vamos a arreglar».',
    pregunta: '¿Qué hace Aleyda?',
    opciones: [
      { texto: 'Lo deja como oportunidad de mejora, porque hay voluntad de arreglarlo.', correcta: false, retro: 'La voluntad es una gran noticia y puede decirse en la reunión. Pero hay una regla y 5 de 12 frascos no la cumplen.' },
      { texto: 'Lo escribe como no conformidad y cuenta que el área ya empezó a corregirlo.', correcta: true, retro: 'Las dos cosas son ciertas y caben en el mismo informe. Así el arreglo queda reconocido y también se comprobará.' },
      { texto: 'Lo escribe como no conformidad y agrega que la jefa pidió cambiarlo.', correcta: false, retro: 'El nombre está bien. El resto expone a una persona y no ayuda a poner fecha en los frascos.' },
    ],
  },
  errores: [
    { error: 'Escribir la causa dentro del hallazgo.', correccion: '«Por falta de capacitación» cierra la investigación antes de abrirla. Deja el hecho solo y que la causa se busque después.' },
    { error: 'Usar «siempre», «nunca» o «todos».', correccion: 'Di cuántos miraste y en cuántos lo viste. Con una excepción que te muestren, el «siempre» se cae y arrastra lo demás.' },
    { error: 'Juntar tres problemas en un mismo párrafo.', correccion: 'Cada uno tendrá su causa, su responsable y su fecha. Si van juntos, se arregla uno y se cierran los tres.' },
    { error: 'Copiar el numeral completo y no decir qué pasó.', correccion: 'La norma ya está publicada. Lo que solo tú tienes es lo que viste ese día.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres piezas de un hallazgo?', respuesta: 'El criterio, la evidencia y la brecha. Es decir, qué debía pasar, qué encontraste y cuál es la diferencia.' },
    { objetivo: 2, pregunta: '¿Cómo arreglas «desorden en el área»?', respuesta: 'Vuelve a lo que viste: qué objeto, dónde, cuándo y qué regla dice que no debía estar ahí.' },
    { objetivo: 3, pregunta: '¿Qué separa una observación de una oportunidad de mejora?', respuesta: 'El riesgo. En la observación hay algo que puede terminar mal si se deja. En la oportunidad, no.' },
    { objetivo: 3, pregunta: '¿Dónde se define qué es una no conformidad en tu empresa?', respuesta: 'En su procedimiento de auditorías. La Resolución 1160 no trae esa definición.' },
    { objetivo: 4, pregunta: '¿Por qué no poner el nombre del operario?', respuesta: 'Porque el hallazgo habla de un proceso. El registro ya guarda quién lo hizo, y el nombre solo despierta defensa.' },
  ],
  resumen: [
    'Un hallazgo compara **lo que debía pasar con lo que encontraste** y dice la distancia en una frase.',
    'La **no conformidad** incumple hoy. La **observación** va camino de incumplir. La **oportunidad** solo podría ser mejor.',
    'Esos nombres los define tu procedimiento. La norma colombiana pide el reporte, pero no trae las definiciones [1].',
    'Adjetivos, causas, nombres y soluciones **se quedan por fuera**.',
    'Si alguien que no estuvo puede encontrar la evidencia, está bien escrito.',
  ],
  referencias: [
    R1160('Anexo 1, numerales 8.5, 15.4, 15.46, 15.47, 16.15 y 16.18'),
    BREHAUT,
    APG('Evidencias, criterios y hallazgos. La guía es anterior a la edición de 2026'),
    TSOSIE,
    RATHORE,
  ],
  keywords: [
    'redacción de hallazgos de auditoría', 'no conformidad', 'observación de auditoría', 'oportunidad de mejora',
    'criterio y evidencia de auditoría', 'registro de limpieza de equipos', 'Resolución 1160 numeral 15.46', 'informe de autoinspección',
  ],
};
