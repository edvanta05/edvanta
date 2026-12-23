/**
 * Clase 30. Fuentes leídas: Knudsen 2019 en texto completo; Taylor 2014 y Nakatani 2019,
 * en resumen y en las partes citadas; Fahelelbom 2016, métodos y resultados de peso;
 * Lute 2018, lo que explica la figura 7. Resolución 1403 de 2007, artículos 17 a 19;
 * Resolución 1160 de 2016, Anexo 1, numerales 1.2 y 4.4. Ni la 1403 ni el 780 ni la 1160 nombran el ciclo PHVA (búsqueda en el texto).
 *
 * El caso de Palmira y el de las etiquetas son inventados. Cálculos rehechos aparte:
 *   a mano 13/20 = 65 %; ciclo 1, 5/20 = 25 %; ciclo 2, 1/20 = 5 %; ciclo 3, 3/40 = 7,5 %.
 *   etiquetas: 20/500 = 4 %; prueba 9/500 = 1,8 %; meta 1 % = 5 de 500.
 *   pendientes: 24/60 = 40 %; prueba 2/10 = 20 %.
 *   Fahelelbom: 37/40 = 92,5 % a mano; 3/40 = 7,5 % con cortador.
 *   Knudsen: 57/72 = 79 %; 48/72 = 67 %; 26/72 = 36 %; 10/72 = 14 %; 3/72 = 4 %.
 */
import { R1160, R1403, TAYLOR, KNUDSEN, NAKATANI, FAHELELBOM, LUTE, revista } from './fuentes.mjs';


export default {
  titulo: 'Ciclo PHVA aplicado a la planta y al servicio farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. El ciclo PHVA cabe en cuatro palabras: planear, hacer, verificar y actuar. Seguramente ya lo has visto dibujado en una pared. Hoy lo bajamos de la pared y lo ponemos a trabajar con una bolsa de medias tabletas, una balanza y una predicción que salió mal.' },
  objetivo: 'Al terminar, vas a poder planear un ciclo PHVA con una meta en número, una predicción escrita y una prueba pequeña. Y vas a saber decidir qué hacer cuando el resultado no sea el que esperabas.',
  gancho: {
    titulo: 'La bolsa de las mitades',
    texto: 'Palmira, Valle del Cauca. Aleida, jefa de enfermería de un hospital, pone una bolsa transparente sobre el mostrador de la farmacia. Adentro hay medias tabletas para la presión. Unas parecen dos tercios. Otras, una cuarta parte. «¿Cuál de estas es la mitad?», pregunta. Odilia, la regente, las partió anoche con los dedos, como se ha hecho siempre. Pesa veinte. Trece se alejan más de un 10 % de lo que deberían pesar. Esa tarde encarga un cortador de tabletas y anuncia que el problema quedó resuelto. ¿Quedó resuelto?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Cuatro personas en una farmacia de hospital: una alcanza una caja del estante y tres revisan otra con lector de código y tableta.',
      pie: 'Una buena idea en el mostrador todavía es una suposición. El ciclo PHVA sirve para averiguar si funciona.',
    },
    revista('tableta-partida-mano-cortador', 2,
      'Dos medias tabletas de color naranja. El borde de la izquierda es irregular y el de la derecha es más recto.',
      'Lisinopril de 20 mg partido a mano, a la izquierda, y con cortador, a la derecha. En ese estudio, 37 de 40 mitades hechas a mano se alejaron más de un 10 % del peso medio. Con cortador fueron 3 de 40 [3]. Era un solo producto y una sola persona partía a mano. En otra tableta el resultado puede cambiar.'),
    revista('granulos-lactosa-tomografia', 5,
      'Dos cortes de gránulos sobre fondo negro, con el sólido en blanco y los poros en negro. Los de la derecha se ven un poco más compactos.',
      'Gránulos de lactosa vistos por dentro con rayos X. Lo blanco es sólido y lo negro es aire. A la izquierda llevaron menos líquido por cada parte de polvo; a la derecha, algo más. En general, con más líquido se compactaron [7]. Esto se averigua en pruebas pequeñas, no con el lote que va para el paciente.',
      'Recorte: los dos primeros cortes.'),
  ],
  activacion: [
    { pregunta: 'Recuerda la última mejora que hubo en tu trabajo. ¿Alguien escribió antes qué resultado esperaba?', respuesta: 'Casi nunca se hace. Y sin esa frase es muy fácil mirar cualquier resultado y decir que era justo lo que se buscaba.' },
    { pregunta: '¿Qué harías si una mejora tuya no funciona en la primera prueba?', respuesta: 'Muchas personas la abandonan o la esconden. En un ciclo PHVA, ese resultado es la parte más útil: te dice qué cambiar en la siguiente vuelta.' },
  ],
  objetivos: [
    'Explicar qué se hace en cada etapa del ciclo PHVA y qué debe quedar escrito.',
    'Formular una meta con número y una predicción antes de probar.',
    'Decidir entre adoptar, ajustar o abandonar una idea según los datos.',
    'Reconocer qué prueba se puede hacer en el servicio y cuál necesita antes un control de cambios en la planta.',
    'Valorar con honestidad qué tan sólida es la evidencia sobre este método.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Meta', definicion: 'Resultado que se quiere lograr, con número y fecha. «Mejorar las mitades» no es una meta.' },
    { icono: 'Crosshair', termino: 'Predicción', definicion: 'Lo que crees que va a pasar en la prueba, escrito antes de hacerla.' },
    { icono: 'TestTube', termino: 'Prueba a pequeña escala', definicion: 'Ensayo con pocos casos, en condiciones donde equivocarse no le hace daño a nadie.' },
    { icono: 'Repeat', termino: 'Ciclo encadenado', definicion: 'Vuelta que empieza con lo que enseñó la anterior. Es lo que distingue al PHVA de un intento suelto.' },
    { icono: 'LineChart', termino: 'Línea de base', definicion: 'Cómo estaba el proceso antes de tocarlo, medido igual que después.' },
  ],
  mapa: {
    centro: 'Ciclo PHVA',
    ramas: [
      { titulo: 'Planear', icono: 'Target', nodos: ['Problema con número', 'Causa probable', 'Predicción escrita'] },
      { titulo: 'Hacer', icono: 'TestTube', nodos: ['Prueba pequeña', 'Anotar lo inesperado'] },
      { titulo: 'Verificar', icono: 'Search', nodos: ['Comparar con la predicción', 'Buscar el porqué'] },
      { titulo: 'Actuar', icono: 'CheckCircle2', nodos: ['Adoptar', 'Ajustar', 'Abandonar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un cortador no es un plan',
      parrafos: [
        'El cortador llegó el martes. El miércoles, la bolsa de medias tabletas estaba otra vez en el mostrador. Se veían mejor. ¿Cuánto mejor? Nadie lo sabía, porque nadie había dicho **qué era suficiente**.',
        'Odilia hizo lo que hacemos todos: saltó del problema a la solución. Le faltaron tres preguntas. ¿Qué queremos lograr, en número? ¿Por qué creemos que esto lo va a lograr? ¿Cómo sabremos si lo logró?',
        'El ciclo PHVA son esas preguntas puestas en orden. **Planear** es decidir qué se va a probar y qué se espera. **Hacer** es probarlo en pequeño. **Verificar** es comparar lo que pasó con lo que se esperaba. **Actuar** es decidir: se adopta, se ajusta o se abandona [1].',
        'En inglés, a la tercera etapa muchos la llaman «estudiar», y la palabra ayuda. Verificar suena a poner un visto bueno. Estudiar suena a preguntarse por qué. De eso se trata.',
        'Una aclaración para quien trabaja en un servicio farmacéutico. La Resolución 1403 de 2007 obliga a corregir los problemas que se detecten y a mejorar de forma continua. Y deja que cada servicio **escoja el método que mejor le quede** [2]. PHVA es una opción buena y sencilla. Ninguna norma te la impone.',
      ],
    },
    {
      titulo: 'Planear: escribir lo que uno cree',
      parrafos: [
        'Odilia volvió a empezar, esta vez con una hoja. En la primera línea puso el punto de partida: de 20 mitades partidas a mano, 13 se alejaban más de un 10 % del peso esperado. En la segunda, la meta: **que no fueran más de 2 de cada 20, en dos semanas**.',
        'En la tercera línea vino lo raro. Escribió: «Creo que con el cortador saldrán 2 o menos, porque la cuchilla corta parejo». Eso es una predicción. Tiene un número y tiene un motivo.',
        '¿Para qué tomarse el trabajo? Porque la memoria hace trampa. Si no escribes lo que esperabas, después de ver el resultado vas a creer que era eso. **La predicción es un seguro contra uno mismo.**',
        'Es también la parte que casi todos se saltan. En una revisión de proyectos de salud que usaron este ciclo, solo 4 de 47 habían escrito una predicción de forma clara [1].',
        'Un detalle de oficio. Partir tabletas para ajustar una dosis tiene requisitos propios en el servicio farmacéutico, y no toda tableta se puede partir. Aquí usamos el caso para aprender el método. Antes de partir la primera, confirma con el inserto o con el fabricante que se puede.',
      ],
    },
    {
      titulo: 'Hacer y verificar: la predicción falló',
      parrafos: [
        'Partió 20 mitades con el cortador y las pesó. Cinco quedaron por fuera. Mucho mejor que trece y, aun así, **más del doble de lo que había predicho**.',
        'Aquí se separan dos caminos. Uno dice: «mejoramos, listo». El otro pregunta: ¿por qué cinco y no dos? Odilia tomó el segundo. Revisó las cinco mitades malas y todas tenían lo mismo. La tableta había quedado torcida en el cortador, con la ranura cruzada frente a la cuchilla.',
        'El motivo de su predicción estaba incompleto. La cuchilla cortaba parejo, sí, pero nadie había dicho cómo acomodar la tableta. Ese dato no estaba en su cabeza el lunes. Se lo enseñó la prueba.',
        '**Una predicción fallida enseña más que una acertada.** Si hubieran salido dos, habría escrito el procedimiento sin mencionar la ranura. Y la primera persona nueva la habría puesto de lado.',
        'Por eso la prueba se hace en pequeño. Veinte mitades se pesan en un cuarto de hora y ninguna llegó a un paciente. En la vida real este paso se omite con frecuencia: de 72 proyectos bien documentados, apenas 10 probaron primero a pequeña escala [4].',
      ],
    },
    {
      titulo: 'Actuar es decidir, y a veces es volver',
      parrafos: [
        'Segunda vuelta. Nueva predicción: con la ranura alineada, no más de 2 de 20. Salió 1. ¿Ahora sí, a escribir el procedimiento? Todavía no. Las dos pruebas las hizo la misma persona, de día y sin afán.',
        'Tercera vuelta. Otra compañera, turno de la noche, 40 mitades, y las instrucciones pegadas al lado. Quedaron por fuera 3 de 40. Es un 7,5 %, dentro de la meta. Entonces sí: **adoptar**. Se escribió el paso a paso, se capacitó a los tres turnos y se acordó pesar 20 mitades el primer lunes de cada mes.',
        'Mira cómo crecieron las pruebas: misma persona, mismo turno; luego otra mano y otra hora. Cada vuelta partió de lo que enseñó la anterior. Eso es encadenar.',
        'Hay ejemplos reales con más peso. En un hospital de Japón querían que nadie formulara cloruro de potasio concentrado sin diluir, porque por vena y rápido puede detener el corazón. Pusieron unas reglas, escucharon a médicos y farmacéuticos, y las corrigieron en una segunda vuelta. Las fórmulas sin diluir **llegaron a cero** en cuidados intensivos y en hospitalización [5].',
        'Actuar también puede significar abandonar. Si existe la tableta con la dosis exacta, lo mejor que puede hacer la farmacia es comprarla y guardar el cortador. Un ciclo que termina en «esto ya no hace falta» es un ciclo exitoso.',
      ],
    },
    {
      titulo: 'El mismo ciclo en la planta',
      parrafos: [
        'Vamos a una planta de medicamentos. Las cuatro etapas son las mismas. Cambia **dónde se puede probar**.',
        'En la planta, un parámetro aprobado no se mueve «para ver qué pasa» con el lote que va para la venta. La Resolución 1160 de 2016 pide un sistema para aprobar los cambios que puedan afectar la calidad [6]. Y si el cambio es significativo, el proceso se tiene que volver a validar.',
        'Entonces el «hacer» se traslada. Se prueba en el laboratorio de desarrollo, en un lote piloto, con agua, con frascos vacíos o con un protocolo aprobado. Si la idea funciona, el «actuar» no es girar la perilla. **Es presentar una solicitud de cambio con los datos en la mano.**',
        'Eso no le quita fuerza al ciclo. Se la da. Quien llega al comité con una meta, una predicción y dos pruebas sale con una decisión. Quien llega con «yo creo que así queda mejor» sale con una tarea.',
        'Hay ideas que no tocan el producto ni el proceso aprobado, como ordenar una estantería o cambiar la hora de una reunión. Esas se prueban en el sitio. Si dudas de qué lado está la tuya, pregunta a calidad antes de empezar. La pregunta cuesta un minuto.',
      ],
    },
    {
      titulo: 'Qué tan buena es la evidencia',
      parrafos: [
        'Toca ser honestos. ¿Está demostrado que el PHVA mejora la atención? Menos de lo que sugieren los afiches.',
        'Una revisión de 2019 reunió 120 proyectos publicados. Casi todos, el 98 %, contaron que habían mejorado. Pero solo 32, el 27 %, habían fijado una meta con número y la alcanzaron. De los 72 que explicaron bien sus ciclos, **3 cumplieron las cuatro condiciones básicas del método** [4]. Además, lo que sale mal se publica menos.',
        'Ojo con la conclusión. Esto no demuestra que el ciclo no sirva. Muestra que **muchas veces se usa el nombre y se deja por fuera el método**. Pintar un círculo de cuatro colores no cuesta nada. Escribir una predicción y volver a probar, sí.',
        'Son, además, proyectos de salud, sobre todo en hospitales. En la industria farmacéutica no encontramos una revisión parecida. Allí nos apoyamos en la lógica del método y en lo que pide la norma, no en un número que lo demuestre.',
        'Odilia guardó la hoja. Tiene tres columnas, una mancha de café y una frase tachada: «saldrán 2 o menos». Aleida la vio y pidió una copia. Quería usarla en su piso, con otro problema. Ahí la mejora dejó de ser un cortador.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Lo que debe quedar escrito en cada etapa',
      alt: 'Cada etapa deja un rastro: en planear la meta y la predicción, en hacer lo que pasó, en verificar la comparación y en actuar la decisión.',
      columnas: ['Etapa', 'Pregunta', 'Lo que escribió Odilia', 'Lo que se suele olvidar'],
      filas: [
        ['**Planear**', '¿Qué espero lograr y por qué?', 'De 13 de 20 a 2 de 20. Creo que la cuchilla corta parejo', 'La predicción'],
        ['**Hacer**', '¿Qué pasó al probar?', '20 mitades, una persona, turno de día', 'Lo que salió raro'],
        ['**Verificar**', '¿Se parece a lo que esperaba?', '5 de 20. Las cinco estaban torcidas', 'El porqué'],
        ['**Actuar**', '¿Adopto, ajusto o abandono?', 'Ajusto: alinear la ranura y repetir', 'La siguiente vuelta'],
      ],
      nota: 'Es un formato nuestro. Cabe en una hoja y puedes cambiarlo.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Tres vueltas del mismo ciclo',
      alt: 'Las mitades fuera de rango bajaron de 13 de 20 a mano a 5 de 20, luego 1 de 20 y por último 3 de 40 con otra persona y en otro turno.',
      hitos: [
        { cuando: 'Punto de partida', titulo: 'A mano', texto: '13 de 20 mitades fuera del 10 %.', tono: 'alto' },
        { cuando: 'Vuelta 1', titulo: 'Con cortador', texto: 'Predicción: 2 o menos. Resultado: 5 de 20. La ranura quedaba torcida.', tono: 'alerta' },
        { cuando: 'Vuelta 2', titulo: 'Ranura alineada', texto: 'Predicción: 2 o menos. Resultado: 1 de 20.', tono: 'bien' },
        { cuando: 'Vuelta 3', titulo: 'Otra persona, de noche', texto: 'Predicción: 4 de 40 o menos. Resultado: 3 de 40.', tono: 'bien' },
        { cuando: 'Cada mes', titulo: 'Seguimiento', texto: 'Se pesan 20 mitades para ver si se mantiene.', tono: 'normal' },
      ],
      fuente: 'caso construido para la clase. Las cifras son inventadas.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Dónde puedo probar mi idea?',
      alt: 'Si la idea toca producto, proceso o equipo aprobados, se prueba fuera del lote comercial y con protocolo; si no los toca, se prueba en el sitio y en pequeño.',
      preguntas: [
        { pregunta: '¿La idea puede afectar al producto o al paciente?', respuestas: [
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta antes de tocar nada.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Pruébala en el sitio, en pequeño y con predicción.', tono: 'bien' },
          { cuando: 'No sé', hacer: 'Pregunta a calidad. Mientras tanto, no la pruebes.', tono: 'alerta' },
        ] },
        { pregunta: '¿Se puede ensayar sin usar lo que va para un paciente?', respuestas: [
          { cuando: 'Sí', hacer: 'Haz el ensayo con agua, frascos vacíos o lote piloto. Con los datos, pide el cambio.', tono: 'bien' },
          { cuando: 'No', hacer: 'Primero control de cambios y protocolo aprobado. Después, la prueba.', tono: 'alto' },
        ] },
      ],
      nota: 'Es una guía nuestra para empezar la conversación, no reemplaza el procedimiento de tu empresa.',
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'Cuántos proyectos siguieron el método',
      alt: 'De 72 proyectos con ciclos bien documentados, el 79 % repitió ciclos, el 67 % midió de forma continua, el 36 % explicó su teoría y el 14 % probó en pequeño.',
      eje: 'Porcentaje de 72 proyectos de salud publicados en 2015 y 2016.',
      barras: [
        { etiqueta: 'Repitió ciclos', valor: 79, rotulo: '79 %', tono: 'normal' },
        { etiqueta: 'Midió de forma continua', valor: 67, rotulo: '67 %', tono: 'normal' },
        { etiqueta: 'Explicó por qué debía funcionar', valor: 36, rotulo: '36 %', tono: 'alerta' },
        { etiqueta: 'Probó primero en pequeño', valor: 14, rotulo: '14 %', tono: 'alto' },
        { etiqueta: 'Cumplió las cuatro', valor: 4, rotulo: '4 %', tono: 'alto' },
      ],
      fuente: 'Knudsen y colaboradores, 2019 [4]. Porcentajes calculados sobre 72 proyectos.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'La frase que no puede faltar',
      texto: '«Creo que va a pasar esto, porque…». Escríbela antes de probar, con un número adentro. Si no puedes completarla, todavía no estás planeando: estás comprando un cortador.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estas frases es una predicción útil para un ciclo PHVA?',
      opciones: [
        { texto: '«Vamos a mejorar el tiempo de entrega con el apoyo de todo el equipo».', correcta: false, retro: 'Es un deseo. No dice cuánto ni por qué, así que cualquier resultado la cumpliría.' },
        { texto: '«La espera bajará de 20 a 12 minutos, porque la fórmula llegará antes».', correcta: true, retro: 'Tiene punto de partida, número y motivo. Si sale 18, sabrás que el motivo estaba incompleto.' },
        { texto: '«Si la espera baja, mostraremos los datos en la reunión del mes».', correcta: false, retro: 'Eso anuncia qué harás después. Falta lo que esperas que pase y la razón.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Predijiste que los errores bajarían de 10 a 3 y bajaron a 6. ¿Qué haces?',
      opciones: [
        { texto: 'Lo adoptas tal como está, porque de todas maneras bajaron.', correcta: false, retro: 'Mejoró, pero algo de tu explicación no se cumplió. Si lo dejas así, esos 6 se vuelven normales.' },
        { texto: 'Lo abandonas, porque la predicción no se cumplió.', correcta: false, retro: 'Bajó casi a la mitad: hay algo que funciona. Botarlo sería perder lo que ya aprendiste.' },
        { texto: 'Buscas qué tienen en común esos 6 y pruebas otra vuelta.', correcta: true, retro: 'Ahí está la información nueva. La siguiente predicción será mejor que la primera.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'En una planta creen que secar el granulado 10 minutos menos ahorra tiempo sin afectar la tableta. ¿Por dónde empieza el «hacer»?',
      opciones: [
        { texto: 'Con el siguiente lote comercial, vigilándolo más de cerca que siempre.', correcta: false, retro: 'Vigilar no reemplaza aprobar. Si sale mal, el lote ya está hecho y puede ir para un paciente.' },
        { texto: 'Con un ensayo piloto y un protocolo, antes de pedir el cambio.', correcta: true, retro: 'Así aprendes sin arriesgar producto y llegas al control de cambios con datos.' },
        { texto: 'Con una encuesta a los operarios sobre cuánto tiempo creen necesario.', correcta: false, retro: 'Su experiencia ayuda a planear. Pero una opinión no muestra qué le pasa a la tableta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Elige qué medir en tu ciclo', texto: 'Una meta necesita un indicador. En este artículo encuentras ejemplos para el servicio farmacéutico, con su fórmula.', boton: 'Ver los indicadores', ruta: '/articulos/indicadores-servicio-farmaceutico' },
    { titulo: 'Cuando el problema ya ocurrió', texto: 'El PHVA sirve para mejorar. Si lo que tienes es una desviación, necesitas investigar la causa. Este curso te muestra cómo.', boton: 'Ver el curso', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
  ],
  ejemploResuelto: {
    titulo: 'Etiquetas torcidas: un ciclo en la planta',
    enunciado: 'En una planta de jarabes de Palmira, 20 de cada 500 frascos salen con la etiqueta torcida y hay que reprocesarlos. El equipo cree que la guía de la etiquetadora está floja. ¿Cómo se ve un ciclo PHVA completo?',
    pasos: [
      { titulo: 'Planear', accion: 'Punto de partida: 20 de 500, el 4 %. Meta: 5 de 500, el 1 %, en un mes. Predicción: «con una guía nueva saldrán 5 o menos, porque el frasco dejará de moverse».', porque: 'La frase une una causa con un número. Si falla, sabrás qué parte revisar.' },
      { titulo: 'Decidir dónde probar', accion: 'La etiquetadora está calificada, así que se consulta a calidad. Se acuerda un ensayo con 500 frascos con agua y etiquetas anuladas.', porque: 'El ensayo no usa producto ni deja etiquetas buenas sueltas, que son un riesgo de confusión.' },
      { titulo: 'Hacer', accion: 'Salen 9 torcidas de 500, el 1,8 %. Alguien anota que casi todas aparecieron al final del rollo.', porque: 'Ese detalle no estaba en el plan. Si no se anota en el momento, se pierde.' },
      { titulo: 'Verificar', accion: 'La guía ayudó: de 20 a 9. La predicción era 5 o menos. Lo que falta tiene otra causa: la tensión cambia cuando el rollo se acaba.', porque: 'Comparar con la predicción obliga a buscar la segunda causa.' },
      { titulo: 'Actuar', accion: 'Se ajusta: segunda prueba cambiando el rollo antes del final. Si cumple la meta, se presenta el cambio con los dos ensayos adjuntos.', porque: 'En la planta, adoptar pasa por el control de cambios.' },
    ],
    conclusion: 'La primera vuelta no alcanzó la meta y dejó algo mejor: la causa que nadie había visto. La segunda empieza donde terminó la primera.',
  },
  practica: {
    titulo: 'Los medicamentos que nadie reclama', objetivo: [1, 2, 3],
    enunciado: 'En un dispensario de Palmira, 24 de los últimos 60 pendientes quedaron sin reclamar, aunque el medicamento ya había llegado. El equipo cree que la gente no se entera. Propone llamar por teléfono el mismo día. Escribe una predicción: «con la llamada, solo 1 de cada 10 quedará sin reclamar». Prueban con 10 personas. Dos no reclaman: a una le entró la llamada al buzón y la otra trabaja en el horario de la farmacia.',
    preguntas: [
      '¿Cuál era el punto de partida, en porcentaje, y cuál fue el resultado de la prueba?',
      '¿Se cumplió la predicción? ¿Qué aprendieron?',
      '¿Adoptas, ajustas o abandonas? Escribe la siguiente vuelta.',
      '¿Por qué no conviene anunciar todavía que la llamada redujo los pendientes a la mitad?',
    ],
    pistas: [
      'Divide 24 entre 60. Haz lo mismo con la prueba.',
      'Las dos personas que no reclamaron tienen motivos distintos. Solo uno se arregla insistiendo con la llamada.',
      'Una buena segunda vuelta cambia una cosa y conserva lo demás.',
      'Con diez personas, una sola mueve el resultado diez puntos.',
    ],
    solucion: [
      '**Los números.** Antes: 24 de 60, el 40 %. En la prueba: 2 de 10, el 20 %. Se predijo el 10 %.',
      '**No se cumplió, y dejó dos pistas.** Hay quien no contesta y hay quien no puede venir en ese horario. «La gente no se entera» explicaba solo una parte.',
      '**Se ajusta.** Por ejemplo: llamar y, si no contesta, enviar un mensaje de texto. Predicción nueva: «de 30 personas, máximo 4 quedarán sin reclamar, porque el mensaje alcanza a quien no contesta». El horario se deja para otra vuelta, para saber qué causó qué.',
      '**Diez personas son muy pocas.** Si una más hubiera reclamado, el resultado sería 10 %; si una menos, 30 %. Por ahora la prueba dice que vale la pena seguir. Nada más.',
      'Si tu segunda vuelta era distinta, revisa que tenga número, motivo y una sola cosa nueva.',
    ],
  },
  caso: {
    titulo: '«Mejoramos un 30 %»', objetivo: [2, 5],
    contexto: 'El hospital de Palmira va a presentar sus proyectos de mejora. Un compañero de Odilia lleva el suyo: cambió el orden de los estantes y, según él, el tiempo para alistar una fórmula bajó un 30 %. No midió antes. El dato sale de lo que recuerda el equipo. No escribió qué esperaba. Le pide a Odilia que lo ayude con la diapositiva final.',
    pregunta: '¿Qué le aconseja Odilia?',
    opciones: [
      { texto: 'Presentarlo así, porque lo recuerda todo el equipo y todos coinciden.', correcta: false, retro: 'Que varios recuerden lo mismo no lo vuelve medición. Después de un cambio que gustó, la memoria suele ser generosa.' },
      { texto: 'Contar el cambio, retirar el 30 % y mostrar cómo lo medirá ahora.', correcta: true, retro: 'Es lo que se puede sostener. Puede cronometrar 20 fórmulas hoy, probar una variante con predicción escrita y volver con un número suyo.' },
      { texto: 'Cambiar «30 %» por «mejoró de forma significativa» para no discutir.', correcta: false, retro: 'Suena más serio y dice menos. Sigue sin punto de partida, y ahora ni siquiera hay un número que revisar.' },
      { texto: 'Retirar el proyecto, porque sin datos previos ya no sirve de nada.', correcta: false, retro: 'El orden nuevo puede ser útil. Falta averiguarlo, y se puede empezar esta misma semana.' },
    ],
  },
  errores: [
    { error: 'Llamar PHVA a hacer algo y contar después que salió bien.', correccion: 'Si no hubo meta ni predicción escritas antes, fue un intento. Vale, pero no es un ciclo.' },
    { error: 'Quedarse en la primera vuelta.', correccion: 'La segunda usa lo que enseñó la primera. Ahí está el valor del método [1].' },
    { error: 'Probar con todo el hospital o con el lote comercial.', correccion: 'Empieza donde equivocarse no le haga daño a nadie. En la planta, con protocolo y control de cambios [6].' },
    { error: 'Cambiar tres cosas a la vez.', correccion: 'Si mejora, no sabrás cuál sirvió. Si empeora, tampoco.' },
    { error: 'Cerrar el ciclo y no volver a mirar.', correccion: 'Deja una medición corta y periódica. En el caso son veinte mitades al mes.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué se compara en la etapa de verificar?', respuesta: 'Lo que pasó con lo que se había predicho, y se busca el porqué de la diferencia.' },
    { objetivo: 2, pregunta: 'Convierte en meta la frase «hay que reducir los pendientes».', respuesta: 'Por ejemplo: pasar del 40 % al 15 % de pendientes sin reclamar antes del 30 de junio. Sirve cualquiera con punto de partida, número y fecha.' },
    { objetivo: 3, pregunta: '¿Qué tres decisiones caben en la etapa de actuar?', respuesta: 'Adoptar, ajustar o abandonar.' },
    { objetivo: 4, pregunta: '¿Por qué no se hace la prueba con un lote comercial?', respuesta: 'Porque el producto puede llegar a un paciente y porque un cambio que afecte la calidad se aprueba antes.' },
    { objetivo: 5, pregunta: 'Alguien dice que está demostrado que el PHVA funciona. ¿Qué matizas?', respuesta: 'Que casi todos los proyectos cuentan mejoras, pero pocos fijan una meta y la alcanzan, y muy pocos aplican el método completo.' },
  ],
  resumen: [
    'El PHVA pone en orden tres preguntas: **qué quiero lograr, por qué creo que esto servirá y cómo sabré si sirvió**.',
    'Escribe la **predicción antes** de probar. Cuando falla, te muestra lo que no sabías.',
    'Prueba en pequeño y **encadena vueltas**: otra persona, otro turno, más casos.',
    'En la planta, la prueba va por fuera del lote comercial y la adopción pasa por **control de cambios** [6].',
    'La evidencia es modesta: de 72 proyectos bien documentados, **3 cumplieron el método completo** [4].',
  ],
  referencias: [
    TAYLOR,
    R1403('Artículos 17, 18 y 19'),
    FAHELELBOM,
    KNUDSEN,
    NAKATANI,
    R1160('Anexo 1, numerales 1.2 literales k y l, y 4.4'),
    LUTE,
  ],
  keywords: ['ciclo PHVA', 'mejora continua en farmacia', 'planear hacer verificar actuar', 'PDSA', 'Resolución 1403 de 2007', 'servicio farmacéutico', 'mejora de procesos farmacéuticos'],
};
