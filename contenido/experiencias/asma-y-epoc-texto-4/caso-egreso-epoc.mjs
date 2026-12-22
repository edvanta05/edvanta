/**
 * Unidad 4, clase 26. Caso integrador: el egreso después de una exacerbación.
 *
 * Fuentes: lo que se recomienda al salir se tomó de Agustí y otros y de Cazzola y
 * otros, que resumen GOLD 2026 y se leyeron completos. De las revisiones y estudios
 * de reingreso, riesgo cardiovascular, paquetes de alta, rehabilitación, flujo
 * inspiratorio y plan de acción se leyó el resumen de PubMed.
 *
 * Diferencias entre fuentes: Agustí dice que agregar corticoide inhalado «debe
 * considerarse» al egreso; Cazzola lo da por recomendado tras una exacerbación
 * grave. La clase usa la forma prudente. La guía europea y estadounidense de 2017
 * pide empezar la rehabilitación en tres semanas; GOLD 2026, en cuatro.
 *
 * PRIMUS es observacional y lo pagó AstraZeneca: se dice en el texto.
 * El desenlace de EXACOS incluye la muerte por cualquier causa.
 * Cálculo propio: cuántas dosis entregar y cuándo se acaban.
 * La historia de la señora Ospino y las demás son ficticias.
 */
import { REINGRESO, PAQUETES, COHORTECO, AGUSTI, CAZZOLA, PRIMUS, FLUJOINS, EXACOS, REHABPOST, LINDENAUER, PLANACCION, ERSATS } from './fuentes.mjs';

export default {
  titulo: 'Caso: paciente con EPOC al egreso de una hospitalización por exacerbación',
  estiloCitas: 'vancouver',
  duracion: '22 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Con esta clase cierra la unidad, y casi no hay teoría nueva. Hay una señora, su hija y una bolsa con seis medicamentos. Vas a usar lo que ya sabes para que el hospital no se repita. Ten papel a mano: vas a comparar dos listas, igual que en la vida real.',
  },
  objetivo: 'Al terminar vas a poder conciliar los medicamentos de una persona con EPOC que sale del hospital, detectar lo que falta, sobra o se repite, y organizar sus primeras semanas en casa.',
  gancho: {
    titulo: 'La seño Ospino vuelve a casa',
    texto: 'En su cuadra de Montería todos le dicen «la seño». La señora Ospino fue madre comunitaria veintinueve años. Tiene sesenta y nueve y cocinó con leña buena parte de su vida. Nunca fumó. Ayer salió del hospital, después de seis días por una exacerbación de EPOC. Entra a tu farmacia del brazo de su hija, que pone una bolsa sobre el mostrador. «Aquí está lo de antes y lo de ahora», dice la hija. «¿Se toma todo?». La seño se ríe bajito. «En mi casa no se entregaba un niño hasta que alguien le cogiera la mano. A mí me soltaron en la puerta».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija revisan una tableta en la mesa, junto a un cuaderno y un organizador de pastillas.',
      pie: 'La conciliación termina en esta mesa, no en el hospital. Pregunta siempre quién más ayuda con los medicamentos y habla también con esa persona.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/bicicleta-estatica-despues-de-exacerbacion.webp', ancho: 750, alto: 1005,
      credito: { fuente: 'Waghe VR, Lalwani L, Chilhate PK. Cureus. 2024;16(3):e55537, figura 3', url: 'https://doi.org/10.7759/cureus.55537', licencia: 'CC BY 4.0', cambios: 'Se recortó la parte superior para no mostrar el rostro.' },
      alt: 'Una persona pedalea en una bicicleta estática dentro de un hospital. No se le ve el rostro.',
      pie: 'Un trabajador de cincuenta y seis años en India, durante su rehabilitación por una exacerbación. Pedalear con supervisión no es un premio para cuando se cure. Es parte del tratamiento.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/musculo-del-pecho-en-epoc.webp', ancho: 792, alto: 264,
      credito: { fuente: 'Lee KR, Baek K, Kim JY, et al. Diagnostics (Basel). 2026;16(11):1645, figura 2', url: 'https://doi.org/10.3390/diagnostics16111645', licencia: 'CC BY 4.0' },
      alt: 'Corte de tomografía del tórax con los músculos del pecho coloreados de verde a ambos lados.',
      pie: 'En verde, los músculos del pecho de un hombre con EPOC. En ese estudio, quienes tenían más músculo murieron menos. Es una asociación: no prueba que ganar músculo alargue la vida. Sí recuerda que la EPOC no vive solo en el pulmón.',
    },
  ],
  activacion: [
    { pregunta: 'La hija pregunta si se toma todo lo de la bolsa. ¿Qué necesitas saber antes de responder?', respuesta: 'Qué tomaba antes, qué le formularon al salir y qué está usando de verdad. Son tres listas, y casi nunca coinciden.' },
    { pregunta: 'De cada cien personas con EPOC que salen del hospital, ¿cuántas crees que vuelven en un mes?', respuesta: 'Unas dieciocho, por cualquier causa. En tres meses, unas treinta y una.' },
  ],
  objetivos: [
    'Comparar la lista previa con la del egreso y encontrar omisiones, duplicados y medicamentos sin motivo.',
    'Justificar el tratamiento de mantenimiento al egreso con las exacerbaciones y los eosinófilos.',
    'Comprobar que la persona puede usar el inhalador que le formularon después de una crisis.',
    'Reconocer el riesgo cardiovascular de los primeros días y las señales que obligan a consultar.',
    'Organizar las primeras semanas: plan de acción, controles, rehabilitación y vacunas.',
  ],
  conceptos: [
    { icono: 'ClipboardCheck', termino: 'Conciliación', definicion: 'Comparar lo que tomaba, lo que le formularon y lo que usa. Cada diferencia se explica o se corrige con quien formuló.' },
    { icono: 'RefreshCw', termino: 'Reingreso', definicion: 'Volver a hospitalizarse poco después de salir. En la EPOC, muchas veces no es por el pulmón.' },
    { icono: 'Layers', termino: 'Duplicidad', definicion: 'Dos medicamentos que hacen lo mismo con nombres distintos. En la EPOC pasa mucho entre el nebulizador y el inhalador nuevo.' },
    { icono: 'Package', termino: 'Paquete de alta', definicion: 'Lista corta de cosas que se hacen siempre antes y después de salir: técnica, plan escrito, cita y rehabilitación.' },
    { icono: 'Wind', termino: 'Flujo inspiratorio', definicion: 'Fuerza con que la persona toma aire. Un inhalador de polvo seco la necesita para soltar el medicamento.' },
  ],
  mapa: {
    centro: 'Egreso por EPOC',
    ramas: [
      { titulo: 'Conciliar', icono: 'ClipboardCheck', nodos: ['Lo que falta', 'Lo que se repite', 'Lo que no tiene motivo'] },
      { titulo: 'Mantenimiento', icono: 'Layers', nodos: ['Dos broncodilatadores', 'Corticoide según eosinófilos'] },
      { titulo: 'Inhalador', icono: 'Wind', nodos: ['¿Tiene fuerza?', 'Demostrar y corregir', 'Enjuagar la boca'] },
      { titulo: 'Corazón', icono: 'Activity', nodos: ['Riesgo mayor la primera semana', 'No suspender lo cardiovascular'] },
      { titulo: 'Seguimiento', icono: 'CalendarClock', nodos: ['Llamada temprana', 'Cita antes de un mes', 'Rehabilitación', 'Vacunas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Nadie sale hasta que alguien lo recibe',
      parrafos: [
        'La seño tenía una regla. A la salida no bastaba con abrir la puerta. Ella miraba quién venía, le entregaba la maleta y le contaba cómo había estado el día. Solo entonces soltaba la mano del niño.',
        'El egreso de un hospital es esa puerta. Adentro alguien pone los medicamentos a la hora. Afuera, de un día para otro, todo depende de la persona y de una hoja. Por eso el mes que sigue es tan delicado. En un análisis de 28 estudios, 18 de cada cien personas con EPOC volvieron al hospital en treinta días. En noventa fueron 31 [1].',
        'No todas vuelven por el pulmón. Pesan la falla cardiaca, la diabetes, la enfermedad renal y las hospitalizaciones anteriores [1]. Una bolsa de medicamentos mal entendida empeora cualquiera de ellas.',
        '¿Se puede hacer algo? Sí, aunque sin exagerar. Los paquetes de alta redujeron los reingresos más o menos una quinta parte. No se demostró que bajaran la mortalidad, y los ensayos tenían fallas [2]. Es una ayuda modesta que está a tu alcance hoy.',
      ],
    },
    {
      titulo: 'Tres listas sobre el mostrador',
      parrafos: [
        'Vacías la bolsa. Haces tres columnas: antes, egreso y lo que de verdad usa. Antes del hospital, la seño tomaba losartán para la presión y se aplicaba salbutamol con ipratropio cuando se ahogaba. Nada de acción larga.',
        'No es un caso raro. En una cohorte colombiana de personas con EPOC, casi cuatro de cada diez usaban ipratropio y tres de cada diez salbutamol [3]. Son medicamentos de rescate. Alivian un rato y no previenen la siguiente crisis.',
        'Ahora la hoja del egreso. Un inhalador de polvo seco con tres medicamentos: fluticasona, umeclidinio y vilanterol. Salbutamol cuando lo necesite. Ipratropio nebulizado cada seis horas. Prednisona, le quedan dos días. Omeprazol. Y ya.',
        'Mira con calma y vas a encontrar tres problemas. El primero: no aparece el losartán. ¿Lo suspendieron o se les olvidó? El segundo: el umeclidinio del inhalador nuevo y el ipratropio bloquean el mismo receptor. Juntos y por horario suman boca seca, estreñimiento y dificultad para orinar, sin sumar mucho alivio. El tercero: nadie escribió para qué es el omeprazol ni hasta cuándo.',
        'Ninguno se resuelve tachando la hoja por tu cuenta. Los tres los anotas, con una propuesta, y llamas a quien formuló.',
      ],
    },
    {
      titulo: 'Por qué tres medicamentos y no dos',
      parrafos: [
        'La hija desconfía. «¿No es mucho, si antes no usaba nada de eso?». Es una buena pregunta y merece una respuesta completa.',
        'Una hospitalización pone a la seño en el grupo E de la clasificación ABE. Eso pide dos broncodilatadores de acción larga desde ya, y no el rescate a solas [4]. Lo de sumar corticoide inhalado depende de más cosas. GOLD 2026 dice que debe considerarse al salir. Pesa a favor haber estado hospitalizada, y pesan mucho los eosinófilos [4].',
        'En la hoja del egreso hay un hemograma de hace cuatro meses, cuando estaba estable: 340 por microlitro. Ese es el que sirve. El que le tomaron durante la crisis, con prednisona encima, puede salir falsamente bajo. Con más de 300 el beneficio del corticoide inhalado es más probable. Así que tres tiene sentido.',
        '¿Y si hubiera tenido 60? Entonces la duda sería razonable. El beneficio sería incierto, y la neumonía que puede traer el corticoide pesaría más [5].',
        'Un estudio en Estados Unidos encontró que demorar la triple terapia después de una hospitalización se asoció con más crisis. Vale conocerlo, y vale saber que lo pagó el fabricante de una de ellas y que no fue un ensayo [6]. Lo que sí es claro es que la persona no debe quedar semanas sin mantenimiento.',
      ],
    },
    {
      titulo: 'Un inhalador que necesita fuerza',
      parrafos: [
        'Le pides a la seño que te muestre cómo lo usa. Lo abre bien. Lo carga bien. Y toma aire como quien huele una flor.',
        'Ese inhalador es de polvo seco. El polvo solo se desprende si la persona aspira fuerte y hondo. Después de una crisis no todos pueden. En un hospital español midieron la fuerza al entrar: tres de cada diez usuarios de polvo seco no llegaban a la necesaria. Al salir todavía eran 17 de cada cien, y el problema era más frecuente en las mujeres [7].',
        'Lo practican. «Vacíe el aire. Selle los labios. Ahora aspire como si el jugo estuviera espeso». Al tercer intento suena distinto. Pero se cansa. Esto también va en la llamada: quizá convenga un inhalador de niebla o uno presurizado con cámara mientras se recupera.',
        'Le enseñas dos cosas más. Enjuagarse la boca y escupir después de cada uso, para evitar hongos. Y distinguir los colores: uno es de todos los días aunque se sienta bien; el otro, solo para el ahogo.',
      ],
    },
    {
      titulo: 'Las semanas que siguen',
      parrafos: [
        'La primera alerta no es del pulmón. En España siguieron a más de veinticuatro mil personas con EPOC. En los siete días después de empezar una exacerbación moderada o grave, el riesgo de un evento grave del corazón o el cerebro, o de morir, fue unas diez veces mayor [8]. Por eso el losartán importa tanto. Y por eso un dolor en el pecho o una debilidad de un lado no esperan a la cita.',
        'Después viene moverse. Quien ha estado seis días en cama pierde músculo, y sin músculo todo ahoga más. La rehabilitación tras una exacerbación mejoró la calidad de vida y la distancia que la gente camina, con evidencia sólida. También hubo menos reingresos, aunque no en todos los estudios [9]. GOLD la recomienda dentro de las cuatro semanas siguientes al egreso [4].',
        'Casi nadie la recibe a tiempo. Entre casi doscientas mil personas de Estados Unidos, solo 1,5 de cada cien la empezó en los primeros tres meses [10]. Pregunta si la remitieron. Si no, pídelo.',
        'Falta el papel de la nevera: un plan de acción. Dice qué hace en un día normal, qué hace si amanece peor y cuándo sale para urgencias. Con una explicación breve, estos planes redujeron las hospitalizaciones [11]. Agrega las vacunas pendientes y el humo. En la casa de la seño todavía se cocina con leña los domingos.',
        'Una última cosa. La vecina le ofreció una bala de oxígeno prestada. No la necesita: salió saturando 94 % sin ayuda. El oxígeno en casa es para quien tiene el oxígeno muy bajo en reposo, comprobado con gases [4].',
      ],
    },
    {
      titulo: 'Alguien le cogió la mano',
      parrafos: [
        'Llamas al hospital con todo en una hoja. El losartán se había quedado por fuera: lo reinician. El ipratropio por horario se retira y queda el salbutamol para el ahogo. El omeprazol era para esos días de hospital: se suspende con la prednisona. Y cambian el inhalador de polvo por uno presurizado, con budesonida, formoterol y glicopirronio. Ese lo puede usar con cámara.',
        'La bolsa pasó de seis medicamentos a cuatro, y en dos días serán tres. La hija los escribe en un cuaderno, con la hora al lado.',
        'La llamas al tercer día. La seño contesta: durmió mejor, el nuevo inhalador no la cansa y le mide la presión un nieto. La cita con el médico es en dos semanas y la rehabilitación empieza en tres [4,12].',
        'Mes y medio después vuelve caminando sola. Cuenta que en la casa ya compraron estufa de gas. Y trae una queja: en la rehabilitación la ponen a pedalear. «A mis años», dice, y se le nota el orgullo. Le recuerdas que antes de cuatro meses hay que revisar todo de nuevo: cómo está, qué usa y si los tres medicamentos se quedan.',
        'La unidad termina aquí, con lo más sencillo y lo que más se olvida. Elegir bien el medicamento es la mitad. La otra es que, al otro lado de la puerta, haya alguien esperando.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La conciliación de la seño Ospino',
      alt: 'Tabla que compara seis medicamentos antes y al egreso, el problema encontrado y lo que se propuso.',
      columnas: ['Medicamento', 'Antes', 'Egreso', 'Problema', 'Lo que propones'],
      filas: [
        ['Losartán', 'Sí', 'No aparece', 'Omisión sin explicación', 'Preguntar si se suspendió a propósito. Medir la presión hoy'],
        ['Triple en polvo seco', 'No', 'Sí', 'Le falta fuerza al aspirar', 'Revisar técnica y consultar otro dispositivo'],
        ['Ipratropio', 'Si se ahogaba', 'Cada 6 horas', 'Repite el efecto del umeclidinio', 'Retirar el horario'],
        ['Salbutamol', 'Si se ahogaba', 'Si se ahoga', 'Ninguno', 'Conservar y contar cuántas veces lo usa'],
        ['Prednisona', 'No', 'Quedan 2 días', 'La hija creía que era para siempre', 'Escribir la fecha de la última toma'],
        ['Omeprazol', 'No', 'Sin fecha final', 'No dice para qué es', 'Preguntar el motivo y cuándo termina'],
      ],
      nota: 'Caso ficticio. La columna «lo que propones» se consulta con quien formuló; no se aplica por cuenta propia.',
    },
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Cuántos vuelven al hospital',
      alt: 'Dos barras: 18 de cada cien personas con EPOC reingresan en 30 días y 31 de cada cien en 90 días.',
      eje: 'Personas con EPOC que reingresan por cualquier causa, por cada cien',
      barras: [
        { etiqueta: 'A los 30 días', valor: 18, rotulo: '18 %', tono: 'alerta' },
        { etiqueta: 'A los 90 días', valor: 31, rotulo: '31 %', tono: 'alto' },
      ],
      nota: 'Las dos cifras salen de grupos de estudios distintos. Aun así, el primer mes concentra buena parte del riesgo.',
      fuente: 'Metaanálisis de 28 estudios, 2023 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'El calendario que se pega en la nevera',
      alt: 'Seis momentos después del egreso: día uno, día tres, primera semana, primer mes, tres a cuatro meses y siempre.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Conciliar', texto: 'Tres listas, una llamada y la técnica del inhalador.', tono: 'alto' },
        { cuando: 'Día 3', titulo: 'Llamar', texto: '¿Está usando lo que quedó? ¿Durmió? ¿Cuántas veces usó el rescate?', tono: 'alerta' },
        { cuando: 'Primera semana', titulo: 'Cuidar el corazón', texto: 'Dolor en el pecho, palpitaciones o debilidad de un lado: urgencias.', tono: 'alto' },
        { cuando: 'Antes de un mes', titulo: 'Cita y rehabilitación', texto: 'Control médico y primera sesión de ejercicio supervisado.', tono: 'normal' },
        { cuando: '12 a 16 semanas', titulo: 'Revisar todo', texto: 'Síntomas, crisis, tratamiento y si el corticoide inhalado sigue teniendo sentido.', tono: 'normal' },
        { cuando: 'Siempre', titulo: 'Prevenir', texto: 'Sin humo, vacunas al día y actividad física.', tono: 'bien' },
      ],
      nota: 'La llamada del tercer día es sugerencia nuestra. Los demás plazos son de GOLD 2026 [4,5].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'La omisión no se ve',
      texto: 'Un duplicado salta a la vista. Un medicamento que falta, no. Por eso se empieza por la lista de antes y se pregunta, uno por uno, qué pasó con él.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un señor sale con un inhalador diario de tiotropio y con ipratropio cada ocho horas por horario. ¿Qué planteas al médico?',
      opciones: [
        { texto: 'Que se suspenda el tiotropio, porque el ipratropio es más antiguo.', correcta: false, retro: 'El de acción larga es el mantenimiento. Quitarlo lo dejaría sin prevención.' },
        { texto: 'Que se separen dos horas para que no se encuentren.', correcta: false, retro: 'Separarlos no evita que sumen efectos: los dos bloquean el mismo receptor.' },
        { texto: 'Que se repite el efecto y se revise el ipratropio por horario.', correcta: true, retro: 'Es una duplicidad. Lo habitual es conservar el de acción larga y dejar otro rescate.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Después de una exacerbación, una mujer aspira débil con su inhalador de polvo seco aunque conoce los pasos. ¿Cuál es la mejor propuesta?',
      opciones: [
        { texto: 'Decirle que use dos dosis seguidas para compensar.', correcta: false, retro: 'Eso cambia la dosis sin consultarlo y no arregla la falta de fuerza.' },
        { texto: 'Avisar y proponer otro dispositivo mientras se recupera.', correcta: true, retro: 'La fuerza suele mejorar con los días, pero necesita recibir el medicamento desde hoy.' },
        { texto: 'Esperar al control del mes para ver si ya aspira mejor.', correcta: false, retro: 'Ese es el mes de más riesgo. Pasarlo sin que le llegue el tratamiento es justo lo que hay que evitar.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Al cuarto día del egreso, un hombre con EPOC llama. Tiene opresión en el pecho y sudor frío. Dice que «debe ser el pulmón otra vez». ¿Qué le dices?',
      opciones: [
        { texto: 'Que llame a emergencias ya: puede ser el corazón.', correcta: true, retro: 'En la primera semana el riesgo cardiovascular está muy alto. Esa combinación no espera.' },
        { texto: 'Que use el rescate y lo llame de nuevo en una hora.', correcta: false, retro: 'Una hora puede costarle el corazón. El salbutamol no trata un infarto.' },
        { texto: 'Que adelante el control médico para mañana temprano.', correcta: false, retro: 'Los síntomas piden atención inmediata, no una cita.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Haz tu primera conciliación', texto: 'Abre el caso de falla cardiaca y arma las tres columnas: antes, egreso y lo que usa. Muchas personas con EPOC también la tienen.', boton: 'Ir al caso', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
    { titulo: 'Mide lo que aprendiste en la unidad', texto: 'Resuelve el examen avanzado de asma y EPOC. Anota los temas que fallaste y vuelve a esas clases.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-asma-y-epoc' },
  ],
  ejemploResuelto: {
    titulo: '¿Hasta cuándo le alcanza?',
    enunciado: 'El inhalador nuevo de la seño trae 120 inhalaciones. Le formularon dos en la mañana y dos en la noche. Se lo entregas hoy, 3 de marzo. El control médico es el 17 de marzo y la fórmula siguiente se demora unos cinco días en autorizarse.',
    pasos: [
      { titulo: 'Gasto diario', accion: '2 más 2 son 4 inhalaciones al día.', porque: 'Se cuentan inhalaciones, no aplicaciones. Es el error más común.' },
      { titulo: 'Duración', accion: '120 entre 4 son 30 días.', porque: 'Si empieza hoy en la mañana, el último día completo es el 1 de abril.' },
      { titulo: 'Fecha para renovar', accion: '1 de abril menos 5 días: a más tardar el 27 de marzo.', porque: 'Un inhalador vacío puede seguir disparando gas. No siempre se nota que se acabó.' },
      { titulo: 'Aprovecha la cita', accion: 'Anota en el cuaderno: «El 17, pedir la fórmula del inhalador».', porque: 'El control cae antes de la fecha límite. Así no se queda sin mantenimiento en el mes de más riesgo.' },
    ],
    conclusion: 'Una fecha escrita en un cuaderno evita que el mejor tratamiento del mundo se termine un domingo sin que nadie se dé cuenta.',
  },
  practica: {
    titulo: 'El turno de Lizcano',
    objetivo: [1, 2, 5],
    enunciado: 'Lizcano, de setenta y tres años, manejó un bus en Bucaramanga hasta que se pensionó. Fumó hasta la semana pasada. Sale tras cinco días de hospital por una exacerbación, la segunda del año. Antes usaba tiotropio diario, metoprolol y atorvastatina. En la hoja del egreso están tiotropio, salbutamol si se ahoga y cinco días de prednisona, que ya terminó. Un hemograma de hace seis meses, estable, muestra eosinófilos de 410. No hay cita, ni remisión a rehabilitación, ni nota sobre los otros dos medicamentos.',
    preguntas: [
      '¿Qué se omitió en la lista?',
      '¿Es suficiente el mantenimiento que lleva?',
      '¿Qué le organizas para el primer mes?',
      '¿Cómo aprovechas que lleva una semana sin fumar?',
    ],
    pistas: [
      'Empieza por la lista de antes y busca cada medicamento en la nueva.',
      'Dos crisis con un solo broncodilatador, y un número por encima de 300.',
      'Piensa en llamada, cita, ejercicio, vacunas y plan escrito.',
    ],
    solucion: [
      'Faltan el metoprolol y la atorvastatina, sin explicación. Es urgente aclararlo: suspender de golpe un betabloqueador puede ser peligroso, y esta es la semana de más riesgo para el corazón [8].',
      'Parece corto. Tuvo dos crisis, una con hospital, con un solo broncodilatador. Con 410 eosinófilos hay razones para proponer la triple terapia [4]. Lo planteas a quien formuló, con los datos.',
      'Una llamada al tercer día, una cita antes de un mes, remisión a rehabilitación, vacunas pendientes y un plan de acción escrito. Revisas también la técnica del inhalador.',
      'Le reconoces la semana y le preguntas qué ha sido lo más difícil. Le ofreces apoyo y medicamentos para dejar de fumar con su médico. Es lo que más cambia el rumbo de la enfermedad.',
    ],
  },
  caso: {
    titulo: 'La hoja perfecta',
    objetivo: [3, 5],
    contexto: 'Arboleda, de sesenta y seis años, sale de una hospitalización por EPOC con todo en orden: triple terapia, rescate, cita y rehabilitación. A los nueve días la hija llama: está igual de ahogada que en el hospital. Le pides que describa cómo usa el inhalador. «Lo aspira todas las mañanas, suavecito para no toser», responde. Es de polvo seco. No tiene dolor, fiebre ni confusión, y habla en frases completas.',
    pregunta: '¿Qué haces primero?',
    opciones: [
      { texto: 'Pedir que le agreguen otra tanda de prednisona de inmediato.', correcta: false, retro: 'Antes de sumar un corticoide sistémico hay que saber si el tratamiento actual está llegando al pulmón.' },
      { texto: 'Citarla hoy para ver la técnica y avisar a su médico.', correcta: true, retro: 'Correcto. Con polvo seco, aspirar suave es casi no usarlo. Se corrige, se valora si necesita otro dispositivo y el médico decide si hay que verla antes.' },
      { texto: 'Explicarle que la recuperación tarda semanas y que espere.', correcta: false, retro: 'Es cierto que tarda, pero aquí hay una causa posible y corregible. Esperar la deja sin tratamiento.' },
    ],
  },
  errores: [
    { error: 'Revisar solo la hoja del egreso.', correccion: 'Las omisiones aparecen al compararla con lo que tomaba antes y con lo que usa de verdad.' },
    { error: 'Dejar ipratropio por horario junto con un anticolinérgico de acción larga.', correccion: 'Bloquean el mismo receptor. Se consulta para dejar uno solo por horario.' },
    { error: 'Guiarse por eosinófilos tomados durante la crisis.', correccion: 'La prednisona los baja. Sirve más un conteo de cuando estaba estable.' },
    { error: 'Pensar que todo ahogo o dolor de esos días es la EPOC.', correccion: 'El riesgo de un evento grave del corazón o de morir es mucho mayor en la primera semana [8].' },
    { error: 'Dejar la rehabilitación para cuando se sienta bien.', correccion: 'El mejor momento son las primeras cuatro semanas. Se siente mejor gracias a ella, no antes [4,9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres listas se comparan al egreso?', respuesta: 'Lo que tomaba antes, lo que le formularon al salir y lo que está usando de verdad.' },
    { objetivo: 2, pregunta: '¿Qué dos datos apoyan la triple terapia al salir?', respuesta: 'La exacerbación con hospitalización y los eosinófilos altos, de 300 o más, medidos cuando estaba estable.' },
    { objetivo: 3, pregunta: '¿Qué compruebas con un inhalador de polvo seco?', respuesta: 'Que aspire fuerte y hondo. Si no puede tras la crisis, se consulta otro dispositivo.' },
    { objetivo: 4, pregunta: '¿Qué señales de la primera semana van a urgencias?', respuesta: 'Dolor u opresión en el pecho, palpitaciones, debilidad de un lado, confusión o un ahogo que empeora.' },
    { objetivo: 5, pregunta: '¿Qué debe quedar organizado para el primer mes?', respuesta: 'Plan de acción escrito, control médico, rehabilitación y vacunas pendientes.' },
    { objetivo: 5, pregunta: '¿Quién necesita oxígeno en casa?', respuesta: 'Quien tiene el oxígeno muy bajo en reposo, comprobado con gases. No se usa prestado ni por precaución.' },
  ],
  resumen: [
    'El mes después del egreso es el de más riesgo. Casi una de cada cinco personas vuelve.',
    'Compara tres listas. Lo que falta es más difícil de ver que lo que sobra.',
    'Nadie con EPOC sale solo con rescate. El corticoide inhalado se decide con crisis y eosinófilos.',
    'Mira cómo aspira. Tras una crisis puede faltarle fuerza para el polvo seco.',
    'Deja escrito el plan, la cita, la rehabilitación y las señales del corazón.',
  ],
  referencias: [REINGRESO, PAQUETES, COHORTECO, AGUSTI, CAZZOLA, PRIMUS, FLUJOINS, EXACOS, REHABPOST, LINDENAUER, PLANACCION, ERSATS],
  keywords: ['egreso por EPOC', 'conciliación de medicamentos', 'reingreso por EPOC', 'triple terapia al egreso', 'rehabilitación pulmonar', 'plan de acción EPOC'],
};
