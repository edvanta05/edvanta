/**
 * Jacinta y don Clímaco son ficticios, construidos para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed y PubMed Central:
 *   texto completo, leído casi todo: resumen ejecutivo de GINA 2026 (Reddel).
 *   leídos en sus partes clave: GOLD 2026 (Cazzola, revisión en Drugs) y resumen
 *     ejecutivo de GOLD 2023 (Agustí).
 * Solo resumen: GBD 2023 (Oh), PREPOCOL (Caballero 2008), asma en mayores de 40
 * años (Gonzalez-Garcia 2015), SABINA III de América Latina (Montero-Arias) y el
 * metanálisis de intervenciones del farmacéutico (Jia 2020).
 * Del informe GOLD 2027 solo se vio la ficha en PubMed (Venkatesan): no trae resumen.
 *
 * El informe completo de GINA y el de GOLD no se pudieron abrir en sus sitios. Lo
 * que se dice de GINA 2026 sale del resumen que firma la propia GINA. Lo que se dice
 * de GOLD 2026 sale de una revisión independiente, no del informe original.
 *
 * Diferencia entre versiones: GOLD 2023 hablaba de dos exacerbaciones moderadas o
 * una grave para el grupo E; la de 2026 lo hace con una sola, moderada o grave.
 *
 * El riesgo de 31 con once inhaladores o más es una asociación: quien usa tanto
 * salbutamol también suele estar más enfermo.
 */
import { GINA26, GOLD23, GOLD26, GOLD27, GBD23, PREPOCOL, ASMA40, SABINA, JIA } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: farmacoterapia del asma y la EPOC en 2026',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Empezamos en un mostrador, a la hora en que todo el mundo tiene afán, con dos personas que piden lo mismo por razones opuestas. Solo necesitas algo que ya tienes: la costumbre de preguntar una cosa más antes de entregar.' },
  objetivo: 'El objetivo de esta clase es que, cuando alguien te pida un inhalador, sepas qué dos preguntas cambian todo, qué guías usamos en el curso y hasta dónde llega tu papel.',
  gancho: {
    titulo: 'Dos manos, el mismo inhalador',
    texto: 'Pitalito, seis de la tarde, llovizna. Jacinta tiene treinta y un años, enseña danza y habla rápido. «El azul, por favor, que tengo ensayo». Es el cuarto que le ves este año. Detrás de ella espera don Clímaco, setenta, alfarero de los que hacen las chivas de barro. Pasó media vida cuidando un horno de leña. Recupera el aire antes de hablar. «Yo también vengo por el azul. A mí ya no me hace nada, pero es el que conozco». Dos cajas iguales sobre el vidrio. ¿Les entregas lo mismo y ya?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan cajas y una tableta junto a los estantes de medicamentos.',
      pie: 'El registro de lo que se entrega también es información clínica. Cuatro inhaladores de rescate en un año no son un dato de inventario.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/bronquio-tapado-de-moco-en-asma-fatal.webp', ancho: 567, alto: 209,
      alt: 'Dos cortes de pulmón al microscopio con bronquios llenos de un tapón de moco teñido de azul.',
      pie: 'Dos bronquios de personas que murieron por una crisis de asma, vistos al microscopio. El de la izquierda era de un niño de dos años; el de la derecha, de un joven de dieciocho. Lo azul es moco. El hueco por donde debía pasar el aire está tapado. Son los casos más graves: la mayoría de las crisis no termina así, pero esta es la razón para no tratar el asma como una molestia.',
      credito: { fuente: 'Malmström K, Lohi J, Sajantila A, et al. Respir Res. 2017;18:94, figura 4', url: 'https://doi.org/10.1186/s12931-017-0575-0', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles c y d.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/pulmon-con-enfisema-por-alfa-1.webp', ancho: 698, alto: 418,
      alt: 'Tomografía de tórax: los dos pulmones se ven muy oscuros, con zonas donde el tejido desapareció.',
      pie: 'Tomografía de un hombre de sesenta y ocho años con enfisema. Las zonas muy negras son sitios donde el tejido del pulmón se destruyó y solo quedó aire. Abajo, a la izquierda de la imagen, lo blanco es una neumonía. En él había tabaco y además una causa heredada, la falta de alfa-1 antitripsina, que se encontró tarde. No todos los enfisemas se reparten así.',
      credito: { fuente: 'Ragnoli B, Pochetti P, Veselagu X, et al. Diagnostics (Basel). 2026;16(9):1329, figura 2', url: 'https://doi.org/10.3390/diagnostics16091329', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si una persona respira mejor cinco minutos después de usar su inhalador de rescate, ¿quiere decir que su enfermedad está controlada?',
      respuesta: 'No. Quiere decir que el bronquio se abrió. Lo que lo cerró puede seguir ahí. Guarda esa diferencia, porque atraviesa el curso completo.',
    },
    {
      pregunta: '¿Se te ocurre un dato que tú tengas en el computador de la farmacia y el médico, en la consulta, no?',
      respuesta: 'La frecuencia con que la persona reclama o compra cada inhalador. Ese dato detecta tanto el exceso del de rescate como la ausencia del de base.',
    },
  ],
  objetivos: [
    'Diferenciar, en palabras sencillas, qué obstruye el aire en el asma y qué lo obstruye en la EPOC.',
    'Explicar por qué el salbutamol solo no es tratamiento de base en ninguna de las dos.',
    'Reconocer qué guías usa el curso, qué cambió en 2026 y qué límites tienen.',
    'Decidir qué preguntas hacer y cuándo remitir desde el servicio farmacéutico.',
  ],
  conceptos: [
    { icono: 'Waves', termino: 'Asma', definicion: 'Enfermedad con silbido, ahogo, opresión o tos que van y vienen, junto con un flujo de aire que también varía [1].' },
    { icono: 'Wind', termino: 'EPOC', definicion: 'Enfermedad pulmonar obstructiva crónica. Daño de los bronquios, de los alvéolos o de ambos, que deja una obstrucción persistente y muchas veces progresiva [2].' },
    { icono: 'Zap', termino: 'Inhalador de rescate', definicion: 'El que alivia en minutos. El clásico es el salbutamol, un agonista beta-2 de acción corta o SABA. Abre el bronquio, pero no trata la inflamación [1].' },
    { icono: 'ShieldCheck', termino: 'Tratamiento de base', definicion: 'El que se usa para prevenir. En asma tiene que incluir un corticoide inhalado [1]. En EPOC son los broncodilatadores de acción larga [3].' },
    { icono: 'AlertTriangle', termino: 'Exacerbación', definicion: 'Un empeoramiento que obliga a cambiar el tratamiento. En EPOC es moderada si necesita corticoide o antibiótico, y grave si lleva a urgencias o a hospitalizar [3].' },
  ],
  mapa: {
    centro: 'El curso',
    ramas: [
      { titulo: 'Asma', icono: 'Waves', nodos: ['Varía', 'Base con corticoide inhalado', 'Nunca solo salbutamol'] },
      { titulo: 'EPOC', icono: 'Wind', nodos: ['Persiste', 'Base con broncodilatador largo', 'Tabaco y humo de leña'] },
      { titulo: 'Las dos juntas', icono: 'Split', nodos: ['Manda la seguridad del asma', 'El corticoide no puede faltar'] },
      { titulo: 'Las guías', icono: 'BookOpen', nodos: ['GINA 2026', 'GOLD 2026', 'Cambian cada año'] },
      { titulo: 'Tu papel', icono: 'UserCheck', nodos: ['Contar inhaladores', 'Ver la técnica', 'Remitir con datos'] },
    ],
  },
  secciones: [
    {
      titulo: 'El derrumbe y la banca',
      parrafos: [
        'Si has viajado por el sur del Huila en invierno, conoces dos maneras de que se tape una carretera. La primera es el derrumbe. Cae la tierra, se forma el trancón y, unas horas después, pasa la máquina y vuelve el paso. La segunda es peor. El río se comió la banca. Ya no hay tierra que quitar, porque lo que falta es la vía.',
        'El asma se parece al derrumbe. El bronquio se inflama, se aprieta y se llena de moco. Luego se abre, solo o con tratamiento. Por eso los síntomas cambian de un día a otro. **La palabra que define al asma es variable**: varía lo que la persona siente y varía el aire que logra sacar [1].',
        'La EPOC se parece a la banca. Años de humo dañan los bronquios pequeños y destruyen las paredes de los alvéolos, los saquitos donde se cambia el aire. **La palabra que la define es persistente** [2]. Los medicamentos amplían un poco el carril que queda, y eso se nota al caminar. Pero no reconstruyen la montaña.',
        'Ninguna comparación es perfecta, y esta falla en un punto que importa. Una vía con derrumbes todos los inviernos termina por perder la banca. A algunas personas con asma les pasa algo parecido: con los años les queda una obstrucción que ya no cede del todo [1]. Por eso habrá quien tenga rasgos de las dos.',
      ],
    },
    {
      titulo: 'Mucha gente, poco diagnóstico',
      parrafos: [
        '¿De cuántas personas hablamos? En 2023 había en el mundo cerca de 569 millones con enfermedades respiratorias crónicas. Ese año murieron por ellas 4,2 millones [4]. Entre las causas de la EPOC, el tabaco sigue en el primer lugar.',
        'Miremos la casa. Un estudio en cinco ciudades colombianas hizo espirometría a más de cinco mil adultos desde los cuarenta años. **Casi nueve de cada cien tenían EPOC, y menos de tres de cada cien tenían el diagnóstico de un médico** [5]. El riesgo no venía solo del cigarrillo. También del humo de leña de diez años o más, y de haber tenido tuberculosis.',
        'Con el asma pasa algo parecido. En ese mismo grupo la tenía el nueve por ciento, y siete de cada diez no lo sabían [6]. Los datos ya tienen sus años, pero describen lo que ves en el mostrador: gente que resuelve el ahogo por su cuenta, sin nombre y sin examen.',
        'Don Clímaco es uno de ellos. Le preguntas quién le formuló el azul. «Un compadre. A él le servía».',
      ],
    },
    {
      titulo: 'El azul alivia, y ahí está la trampa',
      parrafos: [
        'El salbutamol funciona. En minutos afloja el músculo del bronquio y la persona siente que se curó. Ese es el problema: se siente como un tratamiento completo.',
        'En asma, debajo del apretón casi siempre hay inflamación. Si solo se afloja el músculo, la inflamación sigue trabajando. Usar salbutamol con regularidad, así sea una o dos semanas, vuelve el bronquio más irritable y hace que el mismo salbutamol sirva menos [1]. La persona responde como respondería cualquiera: usa más.',
        'Por eso la GINA, que es la Iniciativa Global para el Asma, lo dice sin rodeos. **Nadie con asma debería tratarse solo con salbutamol**. Toda persona con asma necesita un corticoide inhalado, todos los días o pegado a cada rescate [1]. Recibir tres o más inhaladores de rescate en un año se asocia a más crisis. Con once o más, el riesgo de morir por asma fue treinta y una veces mayor. Es una asociación, y quien usa tanto también suele estar más enfermo. Pero sirve de alarma.',
        'Jacinta lleva cuatro. No es rara: en seis países de América Latina, casi cuatro de cada diez personas con asma recibían tres o más al año. Y a una de cada seis se lo vendieron sin fórmula [7].',
        'En EPOC la razón es otra. El azul dura unas horas y el ahogo dura todo el día. La base son los broncodilatadores de acción larga, que sostienen el bronquio abierto [3]. Con solo el de rescate, don Clímaco lleva años tapando huecos donde hacía falta pavimentar.',
      ],
    },
    {
      titulo: 'Dos libros que se reescriben cada año',
      parrafos: [
        'En este curso te vas a encontrar dos siglas a toda hora. GINA para el asma. GOLD para la EPOC. Son grupos internacionales que revisan la evidencia y publican un informe nuevo cada año. No son leyes ni reemplazan las normas de Colombia. Son el mejor punto de partida que tenemos.',
        '¿Qué trae 2026? En asma se mantiene la ruta: corticoide inhalado para todos y, desde los doce años, la preferencia por una combinación con formoterol, que alivia y desinflama en la misma inhalación [1]. En EPOC cambió un número que vas a usar mucho. Antes hacían falta dos crisis moderadas en un año para considerar a alguien de alto riesgo. **Ahora basta una** [2,3].',
        'También debes saber qué leímos. De GINA usamos el resumen que publican sus propios autores. El informe original de GOLD no lo pudimos abrir. Lo que decimos de 2026 viene de una revisión independiente, y lo anterior, del resumen oficial de 2023.',
        'Y una advertencia que envejece rápido. Al cerrar 2026 ya se había anunciado el informe GOLD de 2027 [8]. Cuando lo abras, no empieces de cero. Busca primero qué cambió.',
      ],
    },
    {
      titulo: 'Lo que cabe en tres minutos de mostrador',
      parrafos: [
        'Vuelve a las dos cajas. No vas a diagnosticar a nadie, ni a cambiarle la fórmula. Vas a preguntar. La primera: **«¿El ahogo va y viene, o está siempre?»**. La segunda: **«¿Qué más usa, aparte de este?»**.',
        '«Va y viene», dice Jacinta. «En los ensayos y de madrugada. Tenía uno café, de todos los días, pero lo dejé porque con este se me pasa». Ahí está todo. Lo cambiante, la noche, y el medicamento que desinflama guardado en un cajón. Le explicas por qué el azul le está sirviendo cada vez menos. Le consigues cita para esta semana y anotas sus cuatro inhaladores en una hoja para el médico.',
        '«Siempre», dice don Clímaco. «Antes era en la subida del horno. Ahora es amarrándome los zapatos». Más de cuarenta años de humo, un ahogo que avanza y ni una sola espirometría, el examen que mide cuánto aire sale y qué tan rápido. Lo remites con esas tres frases. No le quitas el azul: mientras lo valoran, es lo único que tiene.',
        'Antes de que se vayan, haces algo que toma medio minuto. Les pides que te muestren cómo lo usan. Al reunir doce ensayos, las intervenciones de farmacéuticos mejoraron la técnica y la adherencia en personas con asma o EPOC [9]. No es un detalle: un medicamento que se queda en la lengua no trata un bronquio.',
        'Los dos salen a la misma llovizna. Ella, con una cita. Él, con la orden que nadie le había pedido. El resto del curso responde lo que viene después: cómo se confirma cada enfermedad, qué hace cada inhalador, cuándo se sube o se baja, y cómo se acompaña a alguien que va a respirar con esto toda la vida.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Asma y EPOC, lado a lado',
      alt: 'Tabla comparativa: en el asma los síntomas y el flujo varían y la base es un corticoide inhalado; en la EPOC la obstrucción persiste y la base son broncodilatadores de acción larga.',
      columnas: ['Pregunta', 'Asma', 'EPOC'],
      filas: [
        ['¿Cómo es el ahogo?', 'Va y viene; empeora de noche, con el ejercicio o con un desencadenante', 'Está casi siempre y avanza con los años'],
        ['¿Qué hay debajo?', 'Bronquio irritable, casi siempre inflamado', 'Bronquios pequeños dañados, alvéolos destruidos'],
        ['¿Qué dice la espirometría?', 'Cambia de un día a otro; puede salir normal', 'Obstrucción que sigue ahí después del broncodilatador'],
        ['¿Cuál es la base?', 'Corticoide inhalado, siempre', 'Broncodilatadores de acción larga'],
        ['¿Y el salbutamol?', 'Nunca como único tratamiento', 'Alivio, no base'],
      ],
      nota: 'Son los cuadros típicos. Hay personas con rasgos de las dos, y en ellas el corticoide inhalado no puede faltar.',
      fuente: 'Reddel et al., 2026 [1]; Agustí et al., 2023 [2]; Cazzola et al., 2026 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'EPOC en cinco ciudades de Colombia: la que hay y la que se conoce',
      alt: 'Gráfico de barras: 8,9 por ciento de los adultos desde 40 años tenía EPOC por espirometría y solo 2,8 por ciento tenía diagnóstico médico. Por ciudades fue de 6,2 en Barranquilla a 13,5 en Medellín.',
      eje: 'Porcentaje de adultos de 40 años o más',
      barras: [
        { etiqueta: 'Con espirometría', valor: 8.9, rotulo: '8,9 %', tono: 'alto' },
        { etiqueta: 'Con diagnóstico médico', valor: 2.8, rotulo: '2,8 %', tono: 'alerta' },
        { etiqueta: 'Barranquilla, la más baja', valor: 6.2, rotulo: '6,2 %', tono: 'normal' },
        { etiqueta: 'Medellín, la más alta', valor: 13.5, rotulo: '13,5 %', tono: 'normal' },
      ],
      nota: 'Estudio publicado en 2008, con 5.539 personas. No dice cuánta EPOC hay hoy.',
      fuente: 'Caballero et al., 2008 [5].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Alguien pide un inhalador de rescate',
      alt: 'Flujo: si no puede hablar de corrido va a urgencias; si no, se cuentan los inhaladores del año y se busca el tratamiento de base; tres o más, o sin base, se remite con los datos.',
      preguntas: [
        { pregunta: '¿Le cuesta decir una frase completa, está morado o confundido?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya. No esperes a que termine la fila.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue con las preguntas.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Cuántos de rescate lleva este año?', respuestas: [
          { cuando: 'Tres o más', hacer: 'Remite pronto y envía el conteo por escrito.', tono: 'alto' },
          { cuando: 'Uno o dos', hacer: 'Mira qué más usa.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Tiene un tratamiento de base y lo usa?', respuestas: [
          { cuando: 'No tiene, o lo dejó', hacer: 'Pregunta por qué, explica para qué sirve y remite.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Pídele que te muestre la técnica y corrige lo que haga falta.', tono: 'bien' },
        ] },
      ],
      nota: 'El corte de tres al año viene de estudios en asma. En EPOC no hay un número así de claro: ahí la pregunta útil es si tiene un broncodilatador de acción larga.',
      fuente: 'Elaborado con la referencia 1.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Asma sin corticoide inhalado es asma sin tratar',
      texto: 'El alivio rápido no mide el control. Una persona con asma que solo usa salbutamol necesita valoración, aunque diga que se siente bien.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre de 58 años cuenta que el ahogo empezó hace seis años al subir escaleras y que hoy lo siente al bañarse. No tiene días buenos. ¿A cuál de las dos historias se parece más?',
      opciones: [
        { texto: 'A la de la banca, porque persiste y avanza', correcta: true, retro: 'Así es. Suena a EPOC, y por eso hay que pedir la espirometría. La historia orienta, pero no confirma.' },
        { texto: 'A la del derrumbe, porque empezó con esfuerzo', correcta: false, retro: 'El ejercicio puede disparar el asma, pero el asma tiene días buenos y días malos. Aquí el ahogo no se va.' },
        { texto: 'A ninguna, porque a esa edad es el corazón', correcta: false, retro: 'El corazón también ahoga y hay que pensarlo. Pero la edad sola no decide, y descartar el pulmón sin medirlo es un error.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Encuentras un artículo de 2024 que pide dos crisis moderadas en un año para hablar de EPOC de alto riesgo. ¿Qué haces con ese dato?',
      opciones: [
        { texto: 'Lo uso, porque una guía no cambia en dos años', correcta: false, retro: 'Justo ese número cambió. Las dos guías publican informe cada año.' },
        { texto: 'Lo descarto entero, porque ya venció', correcta: false, retro: 'El artículo puede servir en lo demás. Lo que hay que actualizar es ese corte.' },
        { texto: 'Lo leo con su fecha y aplico el corte de 2026', correcta: true, retro: 'Eso es. Era correcto cuando se escribió. Desde 2026 basta una crisis moderada o grave.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'El azul, por dentro',
      texto: 'Revisa cómo actúa el salbutamol, cuánto dura y qué efectos debes anticipar.',
      boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol',
    },
    {
      titulo: 'Mide desde dónde arrancas',
      texto: 'Haz el examen de asma y EPOC antes de seguir. Guarda el resultado y repítelo cuando termines las unidades.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-asma-y-epoc',
    },
  ],
  ejemploResuelto: {
    titulo: 'Leer un historial de entregas',
    enunciado: 'Revisas el registro de una mujer de 44 años con asma. En los últimos doce meses reclamó cinco inhaladores de salbutamol y dos de budesonida con formoterol, que le formularon para uso diario y duran un mes cada uno. «Estoy bien», dice, «cuando me ahogo me aplico». ¿Qué ves?',
    pasos: [
      { titulo: 'Cuenta el de rescate', accion: 'Cinco en un año. Pasa de tres.', porque: 'Desde tres inhaladores al año aumentan las crisis y las visitas a urgencias [1].' },
      { titulo: 'Cuenta el de base', accion: 'Dos meses cubiertos de doce. Es cerca del 17 %.', porque: '2 ÷ 12 = 0,17. Tiene la fórmula correcta y casi no la usa. Es un problema distinto a no tenerla.' },
      { titulo: 'Junta las dos cuentas', accion: 'El de rescate está ocupando el lugar del de base.', porque: 'Ella siente alivio con uno y no siente nada con el otro. Es lógico que se quede con el que se nota.' },
      { titulo: 'Pregunta antes de regañar', accion: '«¿Qué pasó con el otro inhalador?».', porque: 'Puede ser el precio, el miedo al corticoide, la entrega o que nadie le explicó. Cada causa tiene una salida diferente.' },
      { titulo: 'Remite con la cuenta hecha', accion: 'Envías los dos números y la razón que ella dio.', porque: 'Con ese dato, el médico no le sube la dosis a un tratamiento que no se está usando.' },
    ],
    conclusion: 'No hizo falta un aparato. El registro de la farmacia contó una historia que «estoy bien» estaba tapando.',
  },
  practica: {
    titulo: 'Las dos fórmulas de la misma casa', objetivo: [2, 4],
    enunciado: 'Una mujer recoge los medicamentos de su familia. Su hijo de 19 años tiene asma y solo le formularon salbutamol, «cuando lo necesite». Lleva dos en el año. Su suegro, de 73, tiene EPOC confirmada con espirometría y también usa solo salbutamol, seis veces al día.',
    preguntas: [
      '¿Qué le falta a cada tratamiento?',
      '¿A cuál remites?',
      '¿Qué le dices a ella hoy?',
    ],
    pistas: [
      'Piensa en la base de cada enfermedad: no es la misma.',
      'El hijo no llega a tres inhaladores. ¿Eso basta para quedarse tranquilo?',
      'Ninguna respuesta incluye suspender ni agregar por tu cuenta.',
    ],
    solucion: [
      'Al hijo le falta un corticoide inhalado. Toda persona con asma debe recibirlo, aunque tenga pocos síntomas [1]. Al suegro le falta un broncodilatador de acción larga [3].',
      'A los dos. En el hijo, tener menos de tres al año no lo protege: el problema es que use salbutamol solo. En el suegro, seis aplicaciones diarias dicen que el efecto se le acaba y vuelve a empezar.',
      'Que ninguno suspenda el azul mientras los ven. Que ese inhalador alivia, pero no es el tratamiento completo. Y que lleven a la cita la cuenta de lo que han usado.',
    ],
  },
  caso: {
    titulo: 'Un sábado sin médico', objetivo: [2, 4],
    contexto: 'Una universitaria de 22 años, con asma desde niña, pide dos inhaladores de salbutamol «para no volver en un tiempo». Habla sin problema y no se ve ahogada. En el registro hay tres entregas desde julio. No usa nada más.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le entrego los dos, porque hoy no tiene ninguna molestia', correcta: false, retro: 'Hoy está bien porque el asma varía. Con cinco inhaladores en medio año y sin corticoide, le estarías facilitando justo lo que la pone en riesgo.' },
      { texto: 'No le entrego ninguno hasta que traiga la nota del médico', correcta: false, retro: 'La dejas sin alivio un fin de semana. Si tiene una crisis, eso también es un riesgo. Negar el rescate no trata el asma.' },
      { texto: 'Le entrego uno, le explico el riesgo y le consigo una cita pronta', correcta: true, retro: 'Correcto. No queda desprotegida y sale con lo que le falta: una valoración para recibir un tratamiento con corticoide inhalado. Las reglas de entrega de tu servicio también aplican.' },
    ],
  },
  errores: [
    { error: 'Pensar que el salbutamol «ya no sirve» y ofrecer otro parecido.', correccion: 'Que alivie menos es una señal de la enfermedad o de la técnica, no de la marca. Se remite, no se reemplaza.' },
    { error: 'Llamar leve a un asma con pocos síntomas y quedarse tranquilo.', correccion: 'Quienes tienen síntomas de vez en cuando también sufren crisis graves, y aparecen con frecuencia entre los casos fatales [1].' },
    { error: 'Dar por hecho que quien no fuma no puede tener EPOC.', correccion: 'En Colombia el humo de leña y la tuberculosis también se asociaron a la enfermedad [5].' },
    { error: 'Citar «la GOLD» o «la GINA» sin decir el año.', correccion: 'Cambian cada año, y hay cortes que se movieron en 2026. El año hace parte de la cita.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué palabra define al asma y cuál a la EPOC?', respuesta: 'Al asma, variable. A la EPOC, persistente.' },
    { objetivo: 2, pregunta: '¿Por qué el alivio del salbutamol puede engañar?', respuesta: 'Porque afloja el músculo del bronquio, pero no trata la inflamación. La persona se siente bien mientras la enfermedad sigue.' },
    { objetivo: 2, pregunta: '¿Desde cuántos inhaladores de rescate al año aumentan las crisis de asma?', respuesta: 'Desde tres. Aun con menos, el salbutamol solo no es tratamiento para el asma.' },
    { objetivo: 3, pregunta: '¿Qué cambió en 2026 para considerar de alto riesgo a una persona con EPOC?', respuesta: 'Basta una exacerbación moderada o grave en el último año. Antes se pedían dos moderadas o una grave.' },
    { objetivo: 4, pregunta: '¿Cuáles son las dos preguntas del mostrador?', respuesta: '«¿El ahogo va y viene, o está siempre?» y «¿qué más usa, aparte de este?».' },
  ],
  resumen: [
    'El asma varía; la EPOC persiste. Esa diferencia orienta, pero el diagnóstico se confirma con espirometría.',
    'En asma no puede faltar el corticoide inhalado. En EPOC, la base son los broncodilatadores de acción larga.',
    'Tres inhaladores de rescate o más en un año son una alarma, y tú eres quien puede contarlos.',
    'Las guías cambian cada año: cita siempre la versión.',
    'Preguntar, revisar la técnica y remitir con datos es tratamiento. Cambiar la fórmula no te corresponde.',
  ],
  referencias: [GINA26, GOLD23, GOLD26, GBD23, PREPOCOL, ASMA40, SABINA, GOLD27, JIA],
  keywords: ['asma', 'EPOC', 'GINA 2026', 'GOLD 2026', 'salbutamol', 'corticoide inhalado', 'inhalador de rescate', 'servicio farmacéutico', 'Colombia'],
};
