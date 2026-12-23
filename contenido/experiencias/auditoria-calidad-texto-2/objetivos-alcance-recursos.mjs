/**
 * Clase 8. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Hanskamp-Sebregts 2019 (parte 2), Almqvist 2023 y las partes citadas de la
 * Resolución 1160, ICH Q9(R1) e ICH Q10.
 * Solo resumen: Bouchard 2017. Solo resumen y figura: Galvez-Martin 2016.
 *
 * Almqvist 2023 es inspección veterinaria de carne: dos veterinarios y 400 canales. La clase lo
 * dice y no traslada sus cifras a una planta de medicamentos.
 *
 * ISO 19011:2026: de su vista pública sale que define los métodos remotos y que se pueden
 * combinar con los presenciales. Su contenido de pago no se leyó.
 *
 * La planta de Dosquebradas es inventada. Todas las horas (del gráfico, del ejemplo y de la
 * práctica) son un ejemplo nuestro, y el reparto de los quince temas en tres visitas también.
 */
import { ISO19011, R1160, Q10, Q9, HANSKAMP2, GALVEZ, ALMQVIST, BOUCHARD } from './fuentes.mjs';

export default {
  titulo: 'Establecer objetivos, alcance y recursos del programa de auditoría',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. En la clase pasada vimos para qué existe un programa. Hoy lo ponemos en papel. Vas a decidir qué quieres averiguar, hasta dónde vas a mirar y con cuántas manos y horas cuentas. Son tres decisiones que se toman antes de salir, y casi todo lo que sale mal después empezó en una de ellas.' },
  objetivo: 'El objetivo de esta clase es que escribas un objetivo que se pueda comprobar, dibujes un alcance con bordes claros y calcules si te alcanzan las horas y las personas.',
  gancho: {
    titulo: 'Dos personas, dos días, toda la planta',
    texto: 'El correo tiene una sola línea: «Faber, necesito que audites toda la planta el jueves y el viernes. Verifica que cumplimos las BPM». Faber es ingeniero industrial y trabaja en Dosquebradas, en una planta que fabrica gotas para los ojos. Lo acompaña una colega de documentación. La planta tiene bodega, laboratorio, sala limpia, acondicionamiento y turno de noche. Faber cuenta las puertas del plano y saca una cuenta sencilla: le tocan veintidós minutos por puerta. Puede contestar que sí y correr. ¿Qué otra cosa podría contestar?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre sentado frente a un computador portátil lee una hoja y sonríe.',
      pie: 'Media hora con el papel antes de aceptar el encargo puede ahorrar dos días mal gastados.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/plano-de-sala-limpia-con-puntos.webp', ancho: 725, alto: 726,
      alt: 'Plano de un área de producción con bodega, dos vestuarios, pasillo y sala limpia. Sobre el plano hay círculos de colores que marcan dónde se toman muestras de aire, superficies, paredes y partículas.',
      pie: 'Un plano también sirve para dibujar un alcance. Este es de una sala para terapias con células. Los círculos marcan puntos de muestreo: azul y rojo para el aire, verde para superficies, naranja para paredes y amarillo para partículas. Las cabinas de color rosa son la zona más protegida [5]. Se amontonan donde hay más que perder.',
      credito: { fuente: 'Galvez-Martin P, Sabata R, Verges J, et al. Stem Cells Int. 2016;2016:9783408, figura 2', url: 'https://doi.org/10.1155/2016/9783408', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/inspeccion-en-sitio-y-remota.webp', ancho: 669, alto: 360,
      alt: 'Esquema de un estudio. Cuatrocientas canales se dividen en dos grupos de doscientas. En cada grupo, un veterinario las revisa en el sitio, en verde, y otro por video, en rojo. Después el primero las vuelve a revisar por video.',
      pie: 'Así se compara mirar en persona con mirar por video. En verde, el veterinario que estaba en el sitio. En rojo, quienes vieron la grabación. Las flechas punteadas unen lo que la misma persona dijo de las dos maneras [6].',
      credito: { fuente: 'Almqvist V, Berg C, Kautto AH, et al. Acta Vet Scand. 2023;65:15, figura 1', url: 'https://doi.org/10.1186/s13028-023-00678-x', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si Faber dice que sí y recorre todo, ¿qué va a poder afirmar el viernes por la tarde?',
      respuesta: 'Que pasó por todas partes. Difícilmente podrá decir que algo funciona, porque no tuvo tiempo de comprobarlo en ningún lugar.',
    },
    {
      pregunta: '¿Cuántas horas de trabajo crees que hay detrás de una visita de un solo día?',
      respuesta: 'Muchas más que las del día. Hay que prepararla, escribir el informe y comprobar después lo que se corrigió. En esta clase harás la cuenta.',
    },
  ],
  objetivos: [
    'Escribir un objetivo de auditoría que se pueda responder al final con evidencia.',
    'Delimitar un alcance por áreas, procesos, periodo y turnos, y dejar escrito lo que queda por fuera.',
    'Escoger entre método presencial, remoto o combinado según lo que haya que comprobar.',
    'Calcular los recursos de un programa pequeño y proponer un recorte honesto cuando no alcanzan.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Objetivo', definicion: 'La pregunta que la auditoría debe poder contestar al terminar.' },
    { icono: 'Crosshair', termino: 'Alcance', definicion: 'Los bordes de la revisión: qué áreas, qué procesos, qué periodo y qué turnos entran, y cuáles no.' },
    { icono: 'Network', termino: 'Método remoto', definicion: 'Auditar sin estar en el lugar, con videollamada, cámaras o documentos compartidos. Se puede combinar con la visita [1].' },
    { icono: 'Timer', termino: 'Recursos', definicion: 'Personas, horas, dinero, equipos y espacios. La dirección los determina y los entrega [2].' },
  ],
  mapa: {
    centro: 'Antes de salir',
    ramas: [
      { titulo: 'Objetivo', icono: 'Target', nodos: ['Una pregunta', 'Contra qué se compara', 'Qué decisión permite'] },
      { titulo: 'Alcance', icono: 'Crosshair', nodos: ['Áreas y procesos', 'Periodo y turnos', 'Lo que queda por fuera'] },
      { titulo: 'Método', icono: 'Eye', nodos: ['En el sitio', 'Remoto', 'Combinado'] },
      { titulo: 'Recursos', icono: 'Timer', nodos: ['Preparar', 'Visitar', 'Informar', 'Hacer seguimiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'El objetivo es una pregunta que se puede contestar',
      parrafos: [
        '«Verificar que cumplimos las BPM» suena serio. BPM son las buenas prácticas de manufactura, y el encargo parece completo. El problema llega el viernes. ¿Cómo se contesta? Si Faber dice que sí, nadie sabrá qué miró. Si dice que no, tampoco.',
        'Prueba a convertir el encargo en pregunta. «¿Lo que hace el turno de noche al entrar a la sala limpia protege las gotas igual que lo que hace el turno de día?». Ahora hay algo que averiguar. Se sabe a dónde ir, a qué hora y a quién observar. Y cuando termine, habrá una respuesta con pruebas.',
        'Un buen objetivo tiene tres partes, y esta receta es nuestra. Dice **qué se quiere saber**. Dice **contra qué se compara**: un numeral, un procedimiento, un contrato. Y dice **qué decisión permite** tomar. Si la respuesta no cambia nada, quizá esa auditoría no haga falta.',
        'El programa tiene también su propio objetivo, más grande. La Resolución 1160 le pide servir para detectar cualquier falla en las buenas prácticas y recomendar cómo corregirla, en todos los aspectos de producción y control de calidad [3]. Ninguna visita puede con todo eso. Por eso se reparte: cada visita contesta un pedazo, y el programa responde por el conjunto.',
      ],
    },
    {
      titulo: 'El alcance: dibujar el borde',
      parrafos: [
        'Faber imprimió el plano y tomó un marcador. Encerró la sala limpia y los dos vestuarios. Afuera quedaron la bodega, el laboratorio y el acondicionamiento. Luego escribió al lado: «Turno de noche. Registros de los últimos tres meses». En cinco minutos tenía un **alcance**.',
        'Muchos se quedan en el lugar y olvidan el tiempo. ¿Qué meses se van a revisar? ¿Qué turnos? Una planta puede portarse de una manera a las diez de la mañana y de otra a las tres de la madrugada.',
        'La otra mitad del alcance es lo que no se va a mirar. Escríbelo. Si el informe calla sobre la bodega, alguien va a creer que la bodega está bien. Una línea basta: «La bodega no se revisó en esta visita; está programada para agosto».',
        '¿Y cómo saber si, sumando visitas, se cubre todo? Aquí la norma ayuda. Sus instrucciones para la autoinspección deben abarcar por lo menos quince temas [3]. Ponlos en una columna y tus visitas en otra. Si un tema queda sin visita, acabas de encontrar el hueco antes que un inspector. En la práctica, los huecos preferidos son las quejas, los retiros y el control de etiquetas, porque no tienen puerta en el plano.',
        '¿Hasta dónde abrir o cerrar el borde? La guía ICH Q9 propone que la frecuencia y el alcance de las auditorías se definan según el riesgo [4]. De eso trata la próxima clase completa. Por ahora quédate con una idea: el alcance se estrecha para mirar mejor, nunca para esconder algo.',
      ],
    },
    {
      titulo: '¿Hay que ir o se puede mirar desde lejos?',
      parrafos: [
        'La edición de 2026 de la guía ISO 19011 le da más espacio a las auditorías remotas y aclara que se pueden combinar con las presenciales [1]. Así que la pregunta ya no es si valen. Es para qué sirven.',
        'Un estudio sueco da una pista, aunque viene de otro mundo: la inspección de carne. Dos veterinarios revisaron cuatrocientas canales de cerdo, unas en persona y otras en video. Coincidieron muchísimo en casi todo. La excepción fue de uno de los dos. Al decidir si una canal completa se descartaba, cambió de opinión con más frecuencia que en lo demás [6].',
        'Hubo otros dos detalles que sirven en cualquier parte. Mirar el video tomó más del doble de tiempo que mirar en persona. Y se necesitaba un técnico en el sitio, con una rutina fija, para grabar [6]. Lo remoto no sale gratis. Mueve el esfuerzo de un lugar a otro.',
        'Con eso podemos proponer una regla de trabajo. Lo que vive en un documento se puede revisar desde lejos: registros, contratos, listas de capacitación. Lo que depende de los sentidos pide presencia: un olor a humedad, una puerta que no cierra, la cara de alguien cuando le preguntas por la limpieza. Y si la cámara la maneja quien es auditado, él decide qué ves.',
        'Faber combinó los dos. El miércoles, desde su escritorio, leyó los registros de tres meses. Llegó al jueves con cuatro preguntas escritas y no con cuarenta carpetas por abrir.',
      ],
    },
    {
      titulo: 'La cuenta que casi nadie hace',
      parrafos: [
        'La gente calcula los días de visita y para ahí. Hagamos la cuenta completa con un ejemplo inventado. Dos personas van un día entero: son dieciséis horas. Prepararla se lleva diez. Escribir y conversar el informe, seis. Volver a comprobar las correcciones, ocho. Total, cuarenta horas. La visita fue menos de la mitad.',
        'Si el calendario del año tiene tres visitas así, el programa cuesta ciento veinte horas. Alguien tiene que ponerlas, y esas personas ya tenían un trabajo. Las áreas auditadas también gastan. En el hospital neerlandés de la clase pasada, los servicios necesitaron unos cinco meses para prepararse, y más de un tercio de sus jefes dijo que ese trabajo era desproporcionado [7].',
        'La falta de tiempo no solo cansa: cambia lo que se encuentra. En Canadá les preguntaron a quienes evalúan hospitales cuál era la mayor debilidad de su método. Respondieron que el tiempo, y también la poca colaboración de algunas directivas. Los autores se preguntaron qué tan buena podía ser la información reunida con tanta prisa [8].',
        'Por eso los recursos se piden por escrito y se piden a quien puede darlos. ICH Q10 pone esa tarea en la dirección: determinar qué se necesita y proveerlo [2]. La Resolución 1160 pide personal suficiente, y agrega algo muy humano: que las responsabilidades de una persona no sean tantas que se vuelvan un riesgo para la calidad [3]. Auditar cuenta como responsabilidad. No es un favor que se hace en los ratos libres.',
        'Incluye también lo que no son horas. ¿Quién cubre el puesto mientras tanto? ¿Hay uniformes para entrar? ¿Se necesita transporte de madrugada? ¿Alguien que sepa de microbiología?',
      ],
    },
    {
      titulo: 'Cuando no alcanza, se recorta con la luz prendida',
      parrafos: [
        'Casi nunca alcanza. Entonces hay dos caminos. Uno es mirar todo por encima y firmar. El otro es mirar menos, mirarlo bien y decirlo.',
        'El orden para recortar importa. Primero se quita lo que se puede revisar desde el escritorio. Después se corre a otra fecha lo de menor riesgo. Lo último que se toca es el seguimiento, aunque es lo primero que todos quieren quitar. Una visita sin seguimiento deja el mismo problema, pero escrito.',
        'Hay un límite. La falta de recursos no cambia lo obligatorio. Los quince temas siguen ahí, y la autoinspección debe hacerse por lo menos una vez al año [3]. ICH Q9 dice algo parecido sobre el análisis de riesgos: tener pocos recursos no justifica hacerlo de una manera más informal de la que el caso pide [4]. Si después de recortar no cabe lo obligatorio, ya no es un problema de agenda. Es una decisión de la gerencia, y debe tomarla sabiendo lo que hace.',
        'Faber contestó el correo con cuatro líneas. «En dos días podemos responder bien una pregunta. Propongo esta: si el turno de noche protege la sala limpia como el de día. La bodega y el laboratorio quedan para agosto y octubre. ¿De acuerdo?». La respuesta llegó en una hora: «De acuerdo. No sabía que era tanto».',
        'El jueves llegó a las cinco de la mañana. En el vestuario del turno de noche, el dispensador de guantes estériles llevaba semanas vacío. Los operarios caminaban hasta el otro vestuario, cruzaban el pasillo ya vestidos y volvían. Nadie lo había reportado, porque de día alguien lo llenaba. Con veintidós minutos por puerta, a las diez de la mañana, Faber lo habría encontrado lleno.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'De un encargo vago a un objetivo que sirve',
      alt: 'Tres encargos poco claros se convierten en preguntas concretas, con el criterio de comparación y la decisión que permiten tomar.',
      columnas: ['Lo que llega', 'La pregunta', 'Contra qué se compara', 'Qué permite decidir'],
      filas: [
        ['«Revisa la sala limpia»', '¿El turno de noche se viste y entra como está escrito?', 'Procedimiento de ingreso', 'Si hay que cambiar el vestuario o capacitar'],
        ['«Mira cómo va la bodega»', '¿Lo rechazado se puede confundir con lo aprobado?', 'Procedimiento de almacenamiento', 'Si se separa el área con llave'],
        ['«Échale un ojo a las quejas»', '¿Las quejas del semestre llegaron a producción y cambiaron algo?', 'Procedimiento de quejas', 'Quién debe recibirlas y en qué plazo'],
      ],
      nota: 'Ejemplos nuestros. Los nombres de los procedimientos cambian en cada empresa.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Quince temas repartidos en tres visitas',
      alt: 'Reparto de ejemplo de los quince temas mínimos de la autoinspección en tres visitas del año. El último tema, los resultados anteriores, va en todas.',
      columnas: ['Visita', 'Temas de la norma que cubre'],
      filas: [
        ['Mayo. Fabricación y sala limpia', 'Personal, equipos, producción y controles en proceso, saneamiento e higiene, validación'],
        ['Agosto. Bodega y acondicionamiento', 'Instalaciones, mantenimiento, almacenamiento, control de etiquetas'],
        ['Octubre. Laboratorio y calidad', 'Control de calidad, documentación, calibración, retiros, quejas'],
        ['En las tres', 'Resultados de las autoinspecciones anteriores y sus correcciones'],
      ],
      nota: 'El reparto es un ejemplo nuestro. La norma da los temas y no dice cómo dividirlos.',
      fuente: 'Resolución 1160 de 2016, Anexo 1, numeral 8.2 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Voy, me conecto o hago las dos cosas?',
      alt: 'Flujo de tres preguntas para escoger el método: si la evidencia está en documentos, si hace falta usar los sentidos en el sitio y si la conexión permite escoger qué mirar.',
      preguntas: [
        { pregunta: '¿Lo que quiero comprobar está completo en documentos?', respuestas: [
          { cuando: 'Sí, todo', hacer: 'Puede ser remoto. Pide tú los registros por número; no aceptes solo los que te escojan.', tono: 'bien' },
          { cuando: 'No, o solo una parte', hacer: 'Revisa desde lejos lo que está escrito y sigue con la otra pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Necesito ver, oír u oler lo que pasa allí?', respuestas: [
          { cuando: 'Sí', hacer: 'Ve. Combina: documentos antes, visita después.', tono: 'alerta' },
          { cuando: 'Bastaría con una cámara', hacer: 'Pasa a la última pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Puedo pedir que la cámara vaya a donde yo diga?', respuestas: [
          { cuando: 'Sí, y la señal es buena', hacer: 'Puede ser remoto. Escribe en el informe qué se vio por cámara.', tono: 'bien' },
          { cuando: 'No', hacer: 'Programa la visita. Un recorrido escogido por otro no es evidencia suficiente.', tono: 'alto' },
        ] },
      ],
      nota: 'Es un ejemplo nuestro. Revisa si tu procedimiento o tu contrato ponen condiciones para auditar a distancia.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'A dónde se van las cuarenta horas',
      alt: 'Horas de ejemplo de una visita de un día con dos personas: preparar 10, visitar 16, informar 6 y hacer seguimiento 8.',
      eje: 'Horas de trabajo',
      barras: [
        { etiqueta: 'Preparar', valor: 10, rotulo: '10', tono: 'normal' },
        { etiqueta: 'Visitar', valor: 16, rotulo: '16', tono: 'bien' },
        { etiqueta: 'Informar', valor: 6, rotulo: '6', tono: 'normal' },
        { etiqueta: 'Hacer seguimiento', valor: 8, rotulo: '8', tono: 'alerta' },
      ],
      nota: 'Cifras inventadas para aprender a hacer la cuenta. Mide las tuyas en la próxima auditoría.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Lo que no se miró también se informa',
      texto: 'Un alcance recortado es válido si está escrito. Si no lo está, quien lea el informe creerá que todo se revisó, y tomará decisiones con esa idea.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estos objetivos se puede contestar con evidencia al terminar la visita?',
      opciones: [
        { texto: 'Determinar si las devoluciones de abril a junio se separaron como manda el procedimiento.', correcta: true, retro: 'Tiene una pregunta, un periodo y una regla con la cual comparar. Al final se responde sí, no o en qué casos.' },
        { texto: 'Fortalecer la cultura de calidad del personal que trabaja en la bodega de devoluciones.', correcta: false, retro: 'Es un buen deseo, y puede ser resultado de muchas cosas. Una visita no puede comprobar que ocurrió.' },
        { texto: 'Revisar a fondo todo lo relacionado con la bodega y sus principales oportunidades de mejora.', correcta: false, retro: '«Todo» y «a fondo» no caben juntos. No hay forma de saber cuándo se terminó.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Quieres saber si en una bodega a seis horas de camino se cumple la limpieza diaria. Te ofrecen enviarte los formatos firmados. ¿Qué haces?',
      opciones: [
        { texto: 'Aceptar los formatos y dar el punto por comprobado, para ahorrar el viaje.', correcta: false, retro: 'Los formatos muestran que alguien firmó. No muestran cómo está el piso.' },
        { texto: 'Rechazar los formatos y viajar, porque lo remoto no sirve para auditar.', correcta: false, retro: 'Sí sirve, y te ahorra tiempo de lectura. Lo que falta es completarlo con otra mirada.' },
        { texto: 'Leer los formatos antes y completar con visita o cámara dirigida por ti.', correcta: true, retro: 'Los documentos te dicen qué días mirar con más cuidado. La otra mitad de la evidencia está en el lugar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Con las cifras de ejemplo de esta clase, tienes cien horas para el año. ¿Cuántas visitas completas caben?',
      opciones: [
        { texto: 'Seis, porque cada visita son dieciséis horas de trabajo.', correcta: false, retro: 'Esa cuenta solo mira el día de la visita. Faltan la preparación, el informe y el seguimiento.' },
        { texto: 'Dos, y quedan veinte horas para lo que no estaba previsto.', correcta: true, retro: 'Cada visita completa cuesta cuarenta horas. Dos son ochenta. Las veinte restantes sirven para una visita especial corta.' },
        { texto: 'Tres, si el seguimiento se deja para el año siguiente.', correcta: false, retro: 'Así cabrían en el papel, pero nadie comprobaría si algo se corrigió. El seguimiento es parte del trabajo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Quince temas, uno por uno', texto: 'Si alguno de los temas de la autoinspección te suena lejano, el Curso de Buenas Prácticas de Manufactura los explica con calma.', boton: 'Ver el curso de BPM', ruta: '/curso-de-buenas-practicas-de-manufactura-bpm' },
    { titulo: 'Convierte una pregunta en objetivo', texto: 'Resuelve el examen de calidad farmacéutica. Después toma una pregunta que hayas fallado y escríbela como objetivo de auditoría para tu área.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Un proveedor nuevo en un año que ya estaba lleno',
    enunciado: 'En marzo, el programa de la planta de Dosquebradas tenía sus tres visitas y ciento veinte horas comprometidas. En abril, la empresa anuncia que cambiará el proveedor de los frascos goteros. Hay que evaluarlo antes de aprobarlo y no hay horas de sobra. Faber tiene que ajustar el programa sin hacer trampa.',
    pasos: [
      { titulo: 'Preguntar qué se necesita saber', accion: 'Escribe el objetivo: «¿Puede este proveedor entregar frascos limpios y sin mezclas de referencias?».', porque: 'La evaluación debe mirar el historial del proveedor y la naturaleza del material [3]. Un frasco que toca las gotas no es una caja de cartón.' },
      { titulo: 'Escoger el método', accion: 'Pide desde lejos el historial, los certificados y los registros de tres lotes. Reserva medio día de visita para ver el lavado y la separación de moldes.', porque: 'Los documentos se leen en cualquier parte. La mezcla de referencias se entiende viendo el piso.' },
      { titulo: 'Hacer la cuenta', accion: 'Calcula seis horas de preparación, ocho de visita entre dos personas, cuatro de informe y seis de seguimiento. Son veinticuatro.', porque: 'Pedir «un ratico» no permite decidir. Pedir veinticuatro horas, sí.' },
      { titulo: 'Decidir qué se mueve', accion: 'Propone pasar la revisión de documentos de la visita de octubre a modo remoto. Con eso recupera diez horas. Pide a la gerencia las otras catorce.', porque: 'Primero se ahorra donde no se pierde evidencia. Lo que falta lo pone quien tiene autoridad para hacerlo.' },
      { titulo: 'Dejar el rastro', accion: 'Actualiza el programa con la fecha, la razón del cambio y la firma de quien lo aprobó.', porque: 'Un programa que cambia con razones escritas demuestra control. Uno que cambia en silencio parece improvisado.' },
    ],
    conclusion: 'La visita se hizo en mayo. El programa pasó de tres a cuatro visitas, ninguna perdió su seguimiento y cualquiera puede leer por qué cambió.',
  },
  practica: {
    titulo: 'Contesta tú el correo', objetivo: [1, 2],
    enunciado: 'Trabajas en un laboratorio que hace tabletas. Tu jefa escribe: «Hay tres quejas por blísteres con una tableta menos. Audita acondicionamiento esta semana». Tienes un día, una compañera y los registros en una carpeta compartida. El área trabaja de seis de la mañana a diez de la noche.',
    preguntas: [
      'Escribe el objetivo como una pregunta que se pueda contestar.',
      'Define el alcance: área, periodo, turnos y qué queda por fuera.',
      '¿Qué revisarías antes, desde tu escritorio, y qué dejarías para la visita?',
    ],
    pistas: [
      'Una queja trae un número de lote. Un lote trae una fecha y un turno.',
      '¿Qué se supone que debe pasar cuando un blíster sale incompleto?',
      'La máquina no se puede oír en una carpeta compartida.',
    ],
    solucion: [
      '**Objetivo posible:** «¿El control que rechaza los blísteres incompletos se verifica como está escrito, y funcionó en los tres lotes de las quejas?».',
      '**Alcance posible:** línea de empaque de blísteres, los tres lotes y un par de lotes vecinos, y los dos turnos. Por fuera quedan la bodega y la compresión, y se escribe.',
      '**Desde el escritorio:** las tres quejas, los registros de los lotes, las verificaciones del control y los mantenimientos de la máquina. **En la visita:** ver cómo se prueba el control al comenzar el turno y qué hacen con lo rechazado.',
      'Si tu alcance es distinto, revisa dos cosas: que quepa en un día y que incluya el turno donde se hicieron esos lotes.',
    ],
  },
  caso: {
    titulo: 'La auditoría del viernes que se quiere acortar', objetivo: [2, 4],
    contexto: 'El viernes a mediodía, el jefe de producción le dice a Faber: «Ya viste el turno de noche. Pon en el informe que revisaste también el laboratorio, así cumplimos con la planta completa. Total, el laboratorio siempre está bien».',
    pregunta: '¿Qué responde Faber?',
    opciones: [
      { texto: 'Que hará un recorrido rápido por el laboratorio para poder mencionarlo en el informe.', correcta: false, retro: 'Diez minutos de paseo no prueban nada, y el informe daría a entender lo contrario. Es la versión amable del mismo problema.' },
      { texto: 'Que el informe dirá lo que se revisó, y que el laboratorio aparecerá con su fecha de octubre.', correcta: true, retro: 'El informe queda fiel a lo que pasó. Además le da al jefe lo que necesita: saber cuándo se cubrirá lo que falta.' },
      { texto: 'Que lo escribirá si el jefe de producción le firma una constancia de que está bien.', correcta: false, retro: 'Una constancia no reemplaza la evidencia. Y quien firma no es independiente de lo que afirma.' },
      { texto: 'Que cancelará el informe hasta que haya tiempo de revisar la planta completa.', correcta: false, retro: 'Lo que encontró en el vestuario es urgente. Esperar a tenerlo todo deja el riesgo andando.' },
    ],
  },
  errores: [
    { error: 'Escribir «verificar el cumplimiento de las BPM» como único objetivo.', correccion: 'Conviértelo en una pregunta con regla y decisión. Si no puedes contestarla al final, todavía no es un objetivo.' },
    { error: 'Definir el alcance solo con lugares.', correccion: 'Agrega el periodo y los turnos. El mismo vestuario puede estar bien de día y mal de noche.' },
    { error: 'Contar solo los días de visita.', correccion: 'Suma preparación, informe y seguimiento. En el ejemplo de la clase, la visita fue menos de la mitad del trabajo.' },
    { error: 'Pensar que lo remoto siempre ahorra tiempo.', correccion: 'Ahorra viaje. Mirar y organizar puede tomar más. En el estudio del video tardaron más del doble [6].' },
    { error: 'Quitar el seguimiento cuando falta tiempo.', correccion: 'Recorta alcance y muévelo de fecha. Sin seguimiento no sabrás si algo cambió.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres partes tiene el objetivo que propone esta clase?', respuesta: 'Qué se quiere saber, contra qué se compara y qué decisión permite tomar.' },
    { objetivo: 2, pregunta: '¿Por qué hay que escribir lo que quedó por fuera?', respuesta: 'Porque quien lee puede creer que lo que no se menciona está bien, y decidir con esa idea.' },
    { objetivo: 2, pregunta: '¿Cómo compruebas que tus visitas del año cubren lo mínimo que pide la norma?', respuesta: 'Pones los quince temas en una lista y anotas en qué visita se mira cada uno. Los que queden sin visita son huecos.' },
    { objetivo: 3, pregunta: 'Da un ejemplo de algo que revisarías a distancia y de algo que no.', respuesta: 'A distancia, un registro o un contrato. En el sitio, el estado de una puerta, un olor o la manera real de vestirse.' },
    { objetivo: 4, pregunta: 'No hay horas para cubrir lo obligatorio. ¿Quién decide?', respuesta: 'La dirección, que es quien asigna los recursos. A ti te toca mostrarle por escrito qué falta y qué riesgo trae.' },
  ],
  resumen: [
    'Un objetivo sirve cuando es una **pregunta** que se puede contestar con pruebas.',
    'El alcance lleva **lugar, periodo y turnos**, y dice también lo que queda por fuera.',
    'Los **quince temas** de la norma son tu lista para comprobar que el año no tiene huecos [3].',
    'Lo remoto sirve para documentos. Lo que piden los **sentidos** se mira en el sitio.',
    'La visita es solo una parte de las horas. **El seguimiento no se recorta.**',
  ],
  referencias: [
    ISO19011('Prólogo y términos de la vista previa pública. La norma completa es de pago'),
    Q10('Numeral 2.4, gestión de recursos'),
    R1160('Anexo 1, numerales 8.1, 8.2, 8.4, 8.9, 9.1 y 9.2'),
    Q9('Numeral 5.1, formalidad, y Anexo II.1, auditoría e inspección'),
    GALVEZ,
    ALMQVIST,
    HANSKAMP2,
    BOUCHARD,
  ],
  keywords: [
    'objetivos de auditoría', 'alcance de auditoría', 'recursos del programa de auditoría', 'auditoría remota',
    'auditoría híbrida', 'autoinspección BPM temas', 'cómo planear auditorías internas', 'programa anual de auditoría farmacéutica',
  ],
};
