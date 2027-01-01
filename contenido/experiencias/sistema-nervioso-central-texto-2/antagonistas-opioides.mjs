/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Fichas técnicas en CIMA: Naloxona Kern Pharma 0,4 mg/ml (4.2 y 4.4: vías, duración de 45
 * minutos a 4 horas, necesidad de vigilancia y dosis repetidas, perfusión) y Relistor
 * (metilnaltrexona, 4.1 y 4.4: indicación en estreñimiento por opioides y advertencias).
 * Texto en PubMed Central: Fischer 2025 (metaanálisis de programas comunitarios de naloxona,
 * con las cifras de supervivencia) y London 2025 (programa hospitalario de entrega de kits).
 *
 * NO se abrieron: la ficha de la naltrexona oral (en CIMA solo hay prospecto), así que la
 * clase la describe sin cifras. Tampoco se abrió normativa colombiana sobre naloxona.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Antagonistas opioides: naloxona, naltrexona y antagonistas periféricos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta clase trata del medicamento que revierte una intoxicación por opioides en minutos, y de dos parientes suyos que hacen cosas muy distintas. También verás por qué revertir no es el final del problema, sino el comienzo de unas horas de vigilancia.' },
  objetivo: 'El objetivo de esta clase es que diferencies los tres tipos de antagonista opioide y expliques qué hacer después de revertir una intoxicación.',
  gancho: {
    titulo: 'Despertó, y eso no bastó',
    texto: 'Un hombre de 34 años llega inconsciente, respirando seis veces por minuto, con las pupilas puntiformes. Le ponen naloxona y en dos minutos abre los ojos, se incorpora y quiere irse. El equipo respira aliviado. Una hora y media después vuelve a quedarse dormido y vuelve a respirar mal. Nadie cometió un error de dosis: lo que pasó es que la naloxona dura menos que el opioide que la persona había tomado. Entender eso salva vidas.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/kits-de-naloxona-entregados-por-ano.webp', ancho: 661, alto: 442,
      alt: 'Gráfica de líneas en amarillo que sube de menos de 100 kits en 2019 a más de 700 en 2024.',
      pie: 'Kits de naloxona entregados cada año por los servicios de urgencias de un sistema hospitalario en Estados Unidos, en inglés. La curva sube de menos de 100 en 2019 a más de 700 en 2024. No es un dato colombiano: muestra cómo cambia el acceso cuando el kit se entrega antes del alta en vez de dejarlo en una fórmula.',
      credito: { fuente: 'London KS, Patel S, Lockstein D, et al. West J Emerg Med. 2025;26(6):1605–10, figura 1', url: 'https://doi.org/10.5811/westjem.47387', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/supervivencia-tras-naloxona-en-la-comunidad.webp', ancho: 702, alto: 1693,
      alt: 'Gráfico de muchas líneas horizontales, una por estudio, con cuadrados y rombos agrupados cerca del extremo derecho de la escala.',
      pie: 'Resumen de decenas de estudios sobre programas comunitarios de naloxona, en inglés. Cada línea es un estudio y los rombos son el resumen de cada grupo. Casi todos se apiñan en el extremo derecho, es decir, en supervivencias muy altas tras recibir naloxona.',
      credito: { fuente: 'Fischer LS, Asher A, Stein R, et al. BMC Public Health. 2025;25:1135, figura 2', url: 'https://doi.org/10.1186/s12889-025-22210-8', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si la naloxona revierte el efecto, ¿por qué no se deja a la persona irse a casa?', respuesta: 'Porque su efecto dura menos que el de muchos opioides y la depresión respiratoria puede volver.' },
    { pregunta: '¿Se puede quitar el estreñimiento por opioides con un antagonista sin perder la analgesia?', respuesta: 'Sí, con uno que no entre al cerebro: actúa en el intestino y deja intacto el efecto contra el dolor.' },
  ],
  objetivos: [
    'Describir qué hace la naloxona y cuánto dura su efecto.',
    'Explicar por qué hace falta vigilancia después de revertir.',
    'Diferenciar naloxona, naltrexona y antagonistas periféricos.',
    'Reconocer el papel del farmacéutico en el acceso a la naloxona.',
  ],
  conceptos: [
    { icono: 'Ban', termino: 'Naloxona', definicion: 'Antagonista de acción rápida y corta. Revierte la depresión respiratoria por opioides [1].' },
    { icono: 'Hourglass', termino: 'Duración corta', definicion: 'El efecto de la naloxona va de 45 minutos a 4 horas según la dosis y la vía [1].' },
    { icono: 'CalendarClock', termino: 'Naltrexona', definicion: 'Antagonista oral de acción prolongada. No se usa en la urgencia, sino en tratamientos de mantenimiento.' },
    { icono: 'Donut', termino: 'Antagonista periférico', definicion: 'Bloquea los receptores del intestino sin entrar al cerebro. Trata el estreñimiento por opioides [2].' },
  ],
  mapa: {
    centro: 'Antagonistas opioides',
    ramas: [
      { titulo: 'En la urgencia', icono: 'Siren', nodos: ['Naloxona', 'Vía intravenosa o intramuscular', 'Dosis repetidas', 'Perfusión si hace falta'] },
      { titulo: 'En el intestino', icono: 'Donut', nodos: ['Metilnaltrexona', 'No entra al cerebro', 'Conserva la analgesia'] },
      { titulo: 'A largo plazo', icono: 'CalendarClock', nodos: ['Naltrexona', 'Dependencia de opioides', 'Dependencia de alcohol'] },
      { titulo: 'Lo que tú aportas', icono: 'HandHelping', nodos: ['Reconocer la intoxicación', 'Explicar las señales', 'Insistir en la vigilancia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué hace la naloxona',
      parrafos: [
        'La naloxona se pega al receptor mu y no lo activa. Como tiene mucha afinidad, **desplaza al opioide** que estaba ocupándolo y revierte sus efectos.',
        'Eso incluye lo que importa: la respiración vuelve. También vuelve el dolor, y en quien usa opioides a diario pueden aparecer síntomas de retirada desagradables.',
        'Su ficha indica que se puede administrar por vena, por músculo o en perfusión continua. La vía intravenosa da el efecto más rápido y es la de los casos agudos; la intramuscular empieza más lento pero dura más, y se reserva para cuando la vena no es posible [1].',
        'Un detalle que confunde: la naloxona no distingue entre un opioide recetado y uno ilegal. Revierte a cualquiera que ocupe el receptor mu. Tampoco hace nada frente a una intoxicación por benzodiacepinas o alcohol, que son depresores con otro mecanismo.',
        'Hay además presentaciones nasales, pensadas para que alguien sin formación sanitaria pueda usarlas. No están disponibles en todos los países.',
        'Conviene decir algo sobre las dosis. En una persona que usa opioides a diario, revertir de golpe con una dosis alta provoca un síndrome de retirada brusco: agitación, vómito, dolor. Por eso en la práctica se busca la dosis que devuelve la respiración, no la que despierta del todo.',
        'Lo esencial para una clase de farmacología es esto: la naloxona **no cura nada**. Compra tiempo. Durante ese tiempo hay que sostener la respiración y vigilar.',
      ],
    },
    {
      titulo: 'El reloj que nadie mira',
      parrafos: [
        'Aquí está el punto que explica el caso del comienzo, y es el dato que más vale recordar de toda la clase.',
        'La ficha de la naloxona lo dice con todas las letras: su duración de acción **oscila entre 45 minutos y 4 horas**, según la dosis y la vía [1].',
        'Y añade la advertencia clave: como algunos opioides duran más que ella, entre ellos la metadona, los pacientes **deben mantenerse en vigilancia continua**, con dosis repetidas si hace falta [1].',
        'Para esos casos la ficha contempla la **perfusión continua**, es decir, goteo sostenido en lugar de una sola inyección [1].',
        'Traducido: revertir no es resolver. Si el opioide dura ocho horas y la naloxona dura una, en algún momento el receptor vuelve a quedar libre para el opioide que todavía circula.',
        'Hay una consecuencia práctica que se olvida: quien acompaña a la persona debe saberlo. Si la familia cree que el episodio terminó, nadie vigilará esa segunda caída, que suele ocurrir cuando todos se han relajado.',
        'Esto es más grave con las formas de liberación prolongada y con los parches, porque siguen entregando medicamento mientras la persona parece estar bien.',
      ],
    },
    {
      titulo: 'Los otros dos antagonistas',
      parrafos: [
        'La palabra antagonista confunde porque cubre tres medicamentos muy distintos.',
        'La **naltrexona** se toma por boca y dura mucho. No sirve para una urgencia: sirve para mantener bloqueado el receptor en programas de tratamiento de la dependencia de opioides y de alcohol. Ponérsela a alguien que está usando opioides provoca un síndrome de retirada muy intenso.',
        'Los **antagonistas periféricos** son el caso más elegante de la farmacología del dolor. La metilnaltrexona bloquea los receptores opioides del intestino pero casi no atraviesa la barrera que protege el cerebro. Resultado: el intestino se mueve otra vez y la analgesia se conserva.',
        'Su ficha es precisa sobre cuándo usarla: está indicada para el estreñimiento inducido por opioides **cuando la respuesta a los laxantes no ha sido suficiente** [2]. No es el primer paso, y no se ha estudiado en estreñimiento de otra causa [2].',
        'Esa misma ficha pide suspender el tratamiento y consultar si aparece diarrea intensa o persistente [2].',
        'Existen también antagonistas periféricos por vía oral, y algunas presentaciones combinan un opioide con un antagonista en la misma cápsula, para que actúe en el intestino y no en el cerebro. La idea es la misma: separar lo que el opioide hace donde queremos de lo que hace donde estorba.',
        'Así que ante un estreñimiento por opioides, el orden es claro: primero el laxante, desde el inicio; y solo si eso falla, el antagonista periférico.',
      ],
    },
    {
      titulo: 'La naloxona fuera del hospital',
      parrafos: [
        'La discusión mundial sobre naloxona ya no es si funciona, sino **quién la tiene a mano cuando ocurre la intoxicación**.',
        'Un metaanálisis revisó 44 estudios de programas comunitarios y encontró supervivencias muy altas tras recibir naloxona. Cerca del 98 por ciento cuando el programa atendía directamente a personas que usan drogas. Del 95 por ciento cuando entregaba el kit a familiares o a la comunidad. Y del 92 por ciento cuando quien administraba era la policía [3].',
        'Hay un matiz importante: esos datos vienen sobre todo de países con una epidemia de opioides sintéticos, y los programas incluyen formación, no solo el kit.',
        'Esas cifras no vienen de ensayos controlados, sino de programas reales que reportan qué pasó, así que hay que leerlas con prudencia. Pero el mensaje se sostiene: **la naloxona funciona en manos de gente sin formación sanitaria**.',
        'La imagen que abre la clase muestra la otra mitad del problema: el acceso. En ese sistema hospitalario, entregar el kit antes del alta llevó las entregas de menos de 100 al año a más de 700 [4].',
        'En Colombia, el panorama es distinto al norteamericano y los opioides sintéticos ilegales no tienen la misma presencia. Pero sí hay intoxicaciones: accidentales en casa, por confusión de dosis, por sumar sedantes, en niños que encuentran un parche usado.',
        'Hay además un grupo que casi nunca se nombra: las personas que salen de una desintoxicación o de una hospitalización larga. Perdieron tolerancia, y la dosis que antes toleraban puede intoxicarlas.',
        'Decir «aquí eso no pasa» es cómodo y falso. La pregunta útil es si la naloxona está donde tiene que estar.',
      ],
    },
    {
      titulo: 'Qué haces tú',
      parrafos: [
        'Cuatro cosas, y ninguna exige ser quien pone la inyección.',
        'Antes de la lista, una idea de fondo: en esta clase el papel del farmacéutico no es administrar un antídoto, sino acortar los tiempos. Reconocer antes, avisar antes y evitar un alta prematura cambia el desenlace tanto como el medicamento.',
        '**Reconocer el cuadro.** Somnolencia profunda, respiración lenta y pupilas puntiformes en alguien que usa opioides es una intoxicación hasta que se demuestre lo contrario.',
        '**Explicar las señales a la familia.** Cuando entregas un opioide potente, la familia debe saber qué vigilar y cuándo llamar. Esa conversación vale más que cualquier folleto.',
        '**Insistir en la vigilancia después de revertir.** Si alguien recibió naloxona, no se va a casa porque despertó. Ese dato lo puedes aportar tú [1].',
        '**Poner el estreñimiento en su sitio.** Laxante desde el primer día; el antagonista periférico solo si el laxante no bastó [2].',
        'Y volviendo al hombre del comienzo: su recaída no fue mala suerte. Fue farmacocinética. Si alguien hubiera dicho en voz alta «la naloxona dura menos que lo que tomó», esa hora y media se habría vigilado en lugar de celebrarse.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Tres antagonistas, tres usos',
      alt: 'La naloxona revierte en urgencias, la naltrexona mantiene bloqueado el receptor y la metilnaltrexona trata el estreñimiento.',
      columnas: ['Medicamento', 'Dónde actúa', 'Para qué se usa'],
      filas: [
        ['**Naloxona**', 'Cerebro y resto del cuerpo; acción rápida y **corta** [1]', 'Revertir la intoxicación aguda'],
        ['Naltrexona', 'Cerebro; acción prolongada', 'Mantenimiento en dependencia de opioides o alcohol'],
        ['**Metilnaltrexona**', 'Intestino; **no entra al cerebro**', 'Estreñimiento por opioides que no cedió con laxantes [2]'],
      ],
      fuente: 'fichas técnicas de la naloxona [1] y de la metilnaltrexona [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Despertar no es estar fuera de peligro',
      texto: 'La naloxona dura entre 45 minutos y 4 horas. Varios opioides duran más, la metadona entre ellos. Por eso la ficha pide vigilancia continua y dosis repetidas si hacen falta, y contempla la perfusión continua.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Sospechas una intoxicación por opioides',
      alt: 'Se reconocen los signos, se activa la urgencia, se sostiene la respiración y se vigila después de revertir.',
      preguntas: [
        { pregunta: '¿Respira muy lento, no despierta y tiene pupilas puntiformes?', respuestas: [
          { cuando: 'Sí', hacer: 'Activar la urgencia de inmediato: es una intoxicación hasta que se demuestre lo contrario.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Vigilar y revisar qué medicamentos y sedantes tomó.', tono: 'bien' },
        ] },
        { pregunta: 'Mientras llega la ayuda, ¿alguien sostiene la respiración y la posición?', respuestas: [
          { cuando: 'No', hacer: 'Pedir ayuda y abrir la vía aérea: la naloxona compra tiempo, no respira por la persona.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Informar qué opioide, qué dosis y desde cuándo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: 'Tras revertir, ¿se planeó la vigilancia?', respuestas: [
          { cuando: 'No', hacer: 'Recordar que el efecto dura entre 45 minutos y 4 horas, menos que varios opioides [1].', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Dejar por escrito qué vigilar y cuándo volver a consultar.', tono: 'bien' },
        ] },
      ],
      fuente: 'ficha técnica de la naloxona [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Alguien intoxicado con metadona despierta tras recibir naloxona y pide irse. ¿Qué planteas?',
      opciones: [
        { texto: 'Que puede irse: el antídoto ya actuó y está despierto.', correcta: false, retro: 'La metadona dura mucho más que la naloxona, así que la depresión respiratoria puede volver.' },
        { texto: 'Que necesita vigilancia y posiblemente más dosis.', correcta: true, retro: 'La ficha pide vigilancia continua y dosis repetidas, e incluso perfusión continua [1].' },
        { texto: 'Que se repita la naloxona ahora y luego se vaya.', correcta: false, retro: 'Una dosis más no cambia el problema de fondo, que es la diferencia de duración.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer con cáncer sigue estreñida pese a dos laxantes bien usados. ¿Qué opción corresponde?',
      opciones: [
        { texto: 'Suspender el opioide por unos días, para que el intestino se recupere solo.', correcta: false, retro: 'Dejaría el dolor sin control y no es una decisión de mostrador.' },
        { texto: 'Plantear un antagonista periférico.', correcta: true, retro: 'Es justo su indicación: estreñimiento por opioides con respuesta insuficiente a laxantes [2].' },
        { texto: 'Usar naloxona oral en dosis bajas en casa.', correcta: false, retro: 'No es ese su uso, y podría revertir la analgesia.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa un opioide del día a día', texto: 'Qué vigilar al entregar tramadol y qué explicar a la familia.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Un parche usado y un niño',
    enunciado: 'Una mujer llama angustiada: su hijo de tres años se pegó en el brazo un parche de fentanilo usado que encontró en la basura. El niño está somnoliento pero responde.',
    pasos: [
      { titulo: 'Retirar la fuente', accion: 'Le indicas quitar el parche de inmediato y lavar la zona solo con agua.', porque: 'Mientras esté puesto, sigue entrando medicamento.' },
      { titulo: 'Activar la urgencia', accion: 'Le dices que vaya ya a urgencias, sin esperar a ver si mejora.', porque: 'Un parche usado conserva medicamento suficiente para intoxicar a un niño.' },
      { titulo: 'Vigilar la respiración', accion: 'Le explicas qué mirar en el camino: que respire bien y responda.', porque: 'La depresión respiratoria es lo que mata, no la somnolencia en sí.' },
      { titulo: 'Avisar que puede recaer', accion: 'Le adviertes que, aunque le pongan el antídoto y despierte, debe quedarse en observación.', porque: 'La naloxona dura entre 45 minutos y 4 horas, menos que el fentanilo del parche [1].' },
      { titulo: 'Cerrar el círculo', accion: 'Le explicas cómo desechar los parches: doblados sobre sí mismos y fuera del alcance de niños.', porque: 'Evita que el accidente se repita en esa casa o en otra.' },
    ],
    conclusion: 'La llamada duró tres minutos e hizo dos cosas: acortó el tiempo hasta la urgencia y evitó que lo mandaran a casa demasiado pronto.',
  },
  practica: {
    titulo: 'El alta demasiado temprana', objetivo: [1, 2],
    enunciado: 'Un hombre de 58 años, con oxicodona de liberación prolongada por dolor de espalda, tomó por error dos comprimidos juntos y además había bebido. Lo reanimaron con naloxona y despertó bien. A los 40 minutos, el servicio plantea darle salida.',
    preguntas: ['¿Qué objeción planteas?', '¿Qué dato la respalda?', '¿Qué más adviertes?'],
    pistas: ['Piensa en cuánto dura cada cosa.', 'Está escrito en la ficha.', 'Hay un segundo depresor en la historia.'],
    solucion: [
      '**Que es muy pronto para el alta.** El comprimido de liberación prolongada sigue entregando medicamento durante horas, mucho más de lo que dura la naloxona.',
      '**La propia ficha de la naloxona**: su efecto dura entre 45 minutos y 4 horas, y pide vigilancia continua con dosis repetidas cuando el opioide dura más [1].',
      '**Que el alcohol suma depresión respiratoria.** Conviene revisar también por qué tomó dos comprimidos: si fue confusión del horario, el problema volverá a ocurrir.',
    ],
  },
  caso: {
    titulo: 'Naloxona en casa', objetivo: [4],
    contexto: 'La familia de un paciente con dosis altas de opioides en casa pregunta si tiene sentido tener naloxona disponible y si no es peligroso.',
    pregunta: '¿Qué les respondes?',
    opciones: [
      { texto: 'Que no, porque solo el personal de salud debe manejarla.', correcta: false, retro: 'Los programas comunitarios muestran supervivencias muy altas con naloxona administrada por familiares [3].' },
      { texto: 'Que tenerla puede ayudar, con formación y sin reemplazar la urgencia.', correcta: true, retro: 'Funciona en manos no sanitarias, pero siempre acompañada de llamar a la urgencia y vigilar [3].' },
      { texto: 'Que sí, y que con ella ya no hace falta ir a urgencias.', correcta: false, retro: 'El efecto es corto: la persona debe ser evaluada y vigilada igualmente [1].' },
      { texto: 'Que es peligrosa porque puede causar adicción.', correcta: false, retro: 'Un antagonista no produce euforia ni dependencia.' },
    ],
  },
  errores: [
    { error: 'Dar de alta a alguien porque despertó con naloxona.', correccion: 'Su efecto dura entre 45 minutos y 4 horas, menos que varios opioides [1].' },
    { error: 'Pensar que la naloxona respira por la persona.', correccion: 'Compra tiempo; la vía aérea y la respiración hay que sostenerlas.' },
    { error: 'Usar naltrexona en una intoxicación aguda.', correccion: 'Es de acción prolongada y para mantenimiento, no para la urgencia.' },
    { error: 'Saltar al antagonista periférico sin haber usado laxantes.', correccion: 'Su indicación es tras respuesta insuficiente al laxante [2].' },
    { error: 'Suponer que las intoxicaciones solo ocurren en otros países.', correccion: 'También ocurren por error de dosis, suma de sedantes o parches usados.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace la naloxona en el receptor?', respuesta: 'Se une con mucha afinidad y no lo activa, desplazando al opioide.' },
    { objetivo: 1, pregunta: '¿Qué vía da el efecto más rápido?', respuesta: 'La intravenosa; la intramuscular empieza más lento pero dura más.' },
    { objetivo: 2, pregunta: '¿Cuánto dura su efecto?', respuesta: 'Entre 45 minutos y 4 horas, según dosis y vía.' },
    { objetivo: 2, pregunta: '¿Qué se hace cuando el opioide dura más que la naloxona?', respuesta: 'Vigilancia continua, dosis repetidas y, si hace falta, perfusión continua.' },
    { objetivo: 3, pregunta: '¿Para qué sirve un antagonista periférico?', respuesta: 'Para el estreñimiento por opioides sin quitar la analgesia.' },
    { objetivo: 4, pregunta: '¿Qué muestran los programas comunitarios de naloxona?', respuesta: 'Supervivencias muy altas incluso cuando la administra alguien sin formación sanitaria.' },
  ],
  resumen: [
    'La naloxona **desplaza al opioide** del receptor y revierte la depresión respiratoria [1].',
    'Dura **de 45 minutos a 4 horas**: menos que varios opioides, así que hay que vigilar [1].',
    'La **naltrexona** es de acción prolongada y sirve para mantenimiento, no para urgencias.',
    'Los **antagonistas periféricos** tratan el estreñimiento sin quitar la analgesia [2].',
    'En la comunidad, la naloxona **funciona en manos no sanitarias** [3].',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Naloxona Kern Pharma 0,4 mg/ml solución inyectable y para perfusión EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/54276/FT_54276.html', url: 'https://cima.aemps.es/cima/dochtml/ft/54276/FT_54276.html' },
    { cita: 'Agencia Europea de Medicamentos. Ficha técnica: Relistor 12 mg/0,6 ml solución inyectable (bromuro de metilnaltrexona) [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/08463001/FT_08463001.html', url: 'https://cima.aemps.es/cima/dochtml/ft/08463001/FT_08463001.html' },
    { cita: 'Fischer LS, Asher A, Stein R, Becasen J, Doreson A, Mermin J, et al. Effectiveness of naloxone distribution in community settings to reduce opioid overdose deaths among people who use drugs: a systematic review and meta-analysis. BMC Public Health. 2025;25:1135.', url: 'https://doi.org/10.1186/s12889-025-22210-8' },
    { cita: 'London KS, Patel S, Lockstein D, Rashid J, Goodstein D, Pacitti R, et al. Development of a Low-Barrier, Reimbursable Take-Home Naloxone Program at a Regional Health System. West J Emerg Med. 2025;26(6):1605-10.', url: 'https://doi.org/10.5811/westjem.47387' },
  ],
  keywords: ['naloxona', 'antagonistas opioides', 'naltrexona', 'metilnaltrexona', 'intoxicación por opioides', 'depresión respiratoria', 'estreñimiento por opioides', 'programas comunitarios de naloxona'],
};
