/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Fichas técnicas en CIMA: Atorvastatina Cinfa 20 mg (secciones 4.1, 4.2, 4.4, 4.5 y 4.8) y
 * Rosuvastatina Cinfa. Texto en PubMed Central: Sethi 2026 (metas y estrategia de las guías)
 * y Bytyçi 2022 (prevalencia de intolerancia). Imágenes: Young 2022 y casos ya usados en el curso.
 *
 * NO se abrieron: las guías ESC/EAS originales ni los ensayos de estatinas; el beneficio se
 * describe de forma cualitativa, sin cifras que no estén en las fuentes abiertas.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Estatinas: mecanismo, intensidad y uso clínico',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. En la clase anterior viste por qué se baja el colesterol LDL y hasta dónde. Hoy toca el medicamento que hace casi todo ese trabajo: la estatina. Vas a entender cómo funciona, por qué no todas son iguales y qué significa que una dosis sea de alta intensidad. También vas a saber qué responder cuando alguien te diga que «la estatina daña el hígado».' },
  objetivo: 'El objetivo de esta clase es que expliques cómo actúa una estatina, diferencies las intensidades y acompañes su inicio con los controles correctos.',
  gancho: {
    titulo: 'La tableta que se volvió la mitad',
    texto: 'Doña Fidelina tiene 66 años y un infarto hace un año. Salió del hospital con atorvastatina de 80 miligramos. Hoy trae una fórmula de 20 y te cuenta, orgullosa, la historia: le dolían las piernas, se lo dijo a un médico en una consulta por otra cosa y él le bajó la dosis sin pedirle exámenes. Hace tres meses de eso. Las piernas siguen igual. Y nadie le ha repetido el perfil de lípidos. ¿Qué pasó aquí, y qué puedes hacer tú?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/coronaria-casi-cerrada.webp', ancho: 547, alto: 526,
      alt: 'Imagen de una arteria del corazón dibujada con contraste; una flecha señala un punto donde el vaso casi desaparece.',
      pie: 'Esto es lo que una estatina intenta evitar. La flecha señala una arteria del corazón cerrada en más del 95 por ciento. Es de una mujer de 30 años, sin relación con este caso ni con el uso de estatinas. A lado y lado la sangre pasa; en ese punto, apenas un hilo.',
      credito: { fuente: 'Pallangyo P, Bhalia S, Longopa G, et al. J Investig Med High Impact Case Rep. 2020;8:2324709620918552, figura 3', url: 'https://doi.org/10.1177/2324709620918552', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/arterias-del-corazon-con-obstrucciones.webp', ancho: 1400, alto: 1320,
      alt: 'Arterias del corazón vistas con contraste; dos flechas de colores señalan puntos estrechados.',
      pie: 'Las arterias del corazón de un hombre de 49 años con diabetes. La flecha amarilla marca el tronco principal muy enfermo y la azul, otro punto tapado. Él terminó en cirugía. Ya tomaba medicamentos: bajan el riesgo, no lo borran.',
      credito: { fuente: 'Khan A, Elmobark M, Chen X, et al. Cureus. 2026;18(10):e117717, figura 2', url: 'https://doi.org/10.7759/cureus.117717', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/placas-coronarias-vistas-con-luz.webp', ancho: 673, alto: 998,
      alt: 'Dos cortes de arterias del corazón vistos por dentro: en el primero la grasa ocupa un cuarto de la pared y la cubierta es gruesa; en el segundo ocupa casi la mitad y la cubierta es delgada.',
      pie: 'Dos arterias del corazón vistas por dentro. Arriba, la grasa ocupa un cuarto del contorno y la capa que la cubre es gruesa. Abajo, hay más grasa y la capa es delgada: esa es la que se rompe. Una estatina busca que la placa se parezca más a la primera. Son dos ejemplos de un estudio sobre glucosa, no de personas con estatinas.',
      credito: { fuente: 'Suzuki K, Takano H, Kubota Y, et al. PLoS One. 2016;11(12):e0167645, figura 2', url: 'https://doi.org/10.1371/journal.pone.0167645', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si el colesterol viene de la comida, ¿por qué un medicamento actúa en el hígado?', respuesta: 'Porque buena parte del colesterol la fabrica el propio hígado. La estatina frena esa fábrica, y entonces el hígado retira más colesterol de la sangre.' },
    { pregunta: '¿Por qué a dos personas con el mismo colesterol les dan dosis distintas?', respuesta: 'Porque lo que se elige no es la cifra, sino cuánto hay que bajarla. De ahí viene la idea de intensidad.' },
  ],
  objetivos: [
    'Explicar cómo una estatina baja el colesterol LDL.',
    'Clasificar los tratamientos por intensidad y saber para qué sirve esa clasificación.',
    'Indicar los controles que acompañan el inicio y el seguimiento.',
    'Responder las dudas y los mitos más frecuentes sobre las estatinas.',
  ],
  conceptos: [
    { icono: 'Factory', termino: 'HMG-CoA reductasa', definicion: 'Enzima con la que el hígado fabrica colesterol. La estatina la bloquea [1].' },
    { icono: 'Gauge', termino: 'Intensidad', definicion: 'Cuánto baja el colesterol LDL un tratamiento. Depende de la estatina y de la dosis.' },
    { icono: 'Activity', termino: 'Transaminasas', definicion: 'Enzimas del hígado que se miden en sangre. Con estatinas pueden subir de forma leve y pasajera [1].' },
    { icono: 'Dumbbell', termino: 'Creatina quinasa', definicion: 'Enzima que sube cuando el músculo se daña. Se llama CK y se pide cuando hay síntomas [1].' },
  ],
  mapa: {
    centro: 'Estatina',
    ramas: [
      { titulo: 'Cómo actúa', icono: 'Factory', nodos: ['Frena la fábrica del hígado', 'El hígado retira más LDL', 'También estabiliza la placa'] },
      { titulo: 'Cuál y cuánto', icono: 'Gauge', nodos: ['Alta intensidad tras un infarto', 'Moderada en otros casos', 'La dosis se ajusta por la meta'] },
      { titulo: 'Qué se controla', icono: 'TestTube', nodos: ['Perfil de lípidos', 'Transaminasas', 'CK solo con síntomas'] },
      { titulo: 'Qué se enseña', icono: 'UserCheck', nodos: ['No suspender por cuenta propia', 'Avisar dolor muscular', 'Evitar la toronja'] },
    ],
  },
  secciones: [
    {
      titulo: 'Apagar la fábrica para vaciar la calle',
      parrafos: [
        'Una idea sorprende a mucha gente: la mayor parte del colesterol no viene de la comida. Lo fabrica el cuerpo, sobre todo el hígado.',
        'Para fabricarlo, el hígado usa una enzima con nombre largo, la **HMG-CoA reductasa**. La estatina la bloquea [1]. Eso, por sí solo, no explica su efecto.',
        'Lo interesante viene después. Al producir menos colesterol, la célula del hígado nota que le falta y **saca más receptores** a su superficie, como manos que atrapan partículas de LDL de la sangre. El resultado es que la sangre queda más limpia.',
        'Por eso la estatina actúa donde importa: no en el plato, sino en la circulación. Y por eso una dieta impecable a veces no basta.',
        'Conviene saber también por dónde sale cada una. La atorvastatina se transforma en el hígado por la enzima CYP3A4, la misma que usan muchos antibióticos y antimicóticos [1]. La rosuvastatina casi no depende de esa vía. Esa diferencia explica buena parte de las interacciones que verás, y es un motivo frecuente para cambiar de estatina en lugar de suspenderla.',
        'Hay un efecto más, que no se ve en el examen. La estatina **estabiliza la placa**: la vuelve menos inflamada y con una tapa más resistente. Eso ayuda a explicar por qué el beneficio empieza antes de que la placa cambie de tamaño.',
      ],
    },
    {
      titulo: 'No todas pegan igual',
      parrafos: [
        'En Colombia vas a ver sobre todo atorvastatina, rosuvastatina, simvastatina, pravastatina y lovastatina. No son intercambiables.',
        'Lo que las ordena es la **intensidad**: cuánto baja el colesterol LDL ese tratamiento. Es una combinación de la estatina y la dosis. Una dosis alta de atorvastatina o de rosuvastatina es de alta intensidad. Las dosis medianas de esas mismas, o la simvastatina, son de intensidad moderada.',
        'Guarda esta regla: **después de un infarto o un ataque cerebral se busca alta intensidad**, porque hay que bajar mucho y rápido [2]. En personas sin enfermedad, con riesgo intermedio, suele bastar la intensidad moderada.',
        'La ficha de la atorvastatina lo dice de otro modo: la dosis se individualiza según el colesterol LDL inicial, el objetivo y la respuesta. Empieza en 10 miligramos, se ajusta cada cuatro semanas o más y llega hasta 80 al día [1].',
        'Dos detalles prácticos. La atorvastatina y la rosuvastatina duran mucho, así que se pueden tomar a cualquier hora; la simvastatina es mejor en la noche. Y la rosuvastatina necesita ajuste cuando el riñón funciona mal [3], mientras que la atorvastatina no [1].',
        'Volvamos a doña Fidelina. Pasó de 80 a 20 miligramos: de alta intensidad a moderada. En alguien con un infarto reciente, eso no es un ajuste menor.',
      ],
    },
    {
      titulo: 'Qué se mide y cuándo',
      parrafos: [
        'Las estatinas necesitan pocos controles, pero esos pocos importan.',
        '**Antes de empezar:** perfil de lípidos y pruebas de función hepática [1]. En algunas personas se mide también la CK. Son las que tienen enfermedad del riñón, tiroides lenta, antecedentes personales o familiares de enfermedad muscular, problemas musculares previos con una estatina o un fibrato, enfermedad del hígado, consumo importante de alcohol o edad avanzada [1].',
        '**Después:** perfil de lípidos a las cuatro a ocho semanas, porque la respuesta se ve a las dos semanas y el efecto máximo llega hacia las cuatro [1]. Con eso se sabe si la persona llegó a su meta o si hay que subir la dosis o combinar.',
        '**Hígado:** las transaminasas pueden subir. En los estudios, las elevaciones importantes, de más de tres veces el valor normal, ocurrieron en menos de 1 de cada 100 personas, fueron dependientes de la dosis y **se revirtieron en todas** [1]. Si suben de forma persistente por encima de ese umbral, la ficha pide reducir la dosis o retirar la estatina [1].',
        '**Músculo:** la CK no se mide de rutina en quien está bien. Se mide cuando hay dolor, debilidad o calambres sin explicación [1].',
      ],
    },
    {
      titulo: 'Las preguntas que llegan al mostrador',
      parrafos: [
        '«¿Es verdad que daña el hígado?» Lo que ocurre casi siempre es un ascenso leve de las enzimas, que se corrige [1]. Por eso se mide antes de empezar y luego según el criterio médico. Lo que sí importa es el alcohol: con consumo alto, la precaución es real [1].',
        '«¿Y la memoria? ¿Y la diabetes?» Se han descrito quejas de memoria, casi siempre reversibles. Sobre el azúcar sí hay un efecto: las estatinas pueden subirlo un poco y facilitar el diagnóstico de diabetes en quien ya estaba al límite. En personas de alto riesgo, el beneficio sobre el corazón pesa más. No es razón para suspender por cuenta propia.',
        '«¿La puedo dejar si ya me bajó el colesterol?» No. Si se suspende, el colesterol vuelve a subir en pocas semanas. El tratamiento mantiene el efecto mientras se toma.',
        '«¿Puedo tomar jugo de toronja?» Con atorvastatina, no en grandes cantidades. Un vaso cambia poco, pero más de un litro al día multiplicó su concentración por dos y medio [1]. Con rosuvastatina el problema no existe.',
        '«¿Y si mejor tomo algo natural?» La levadura roja de arroz contiene una sustancia casi idéntica a la lovastatina. No es inocua: puede dar los mismos efectos musculares, su cantidad varía entre productos y no se controla igual. Si alguien la está tomando junto con su estatina, hay que contarlo en la consulta.',
        'Hay una pregunta que haces tú: **¿le duelen los músculos?** Un 9 por ciento de las personas reporta intolerancia a las estatinas en el conjunto de los estudios [4]. De eso trata la próxima clase, y la respuesta casi nunca es dejar el tratamiento.',
      ],
    },
    {
      titulo: 'Volver con doña Fidelina',
      parrafos: [
        'Ahora puedes ordenar su caso. Tres cosas quedaron sueltas.',
        'Primero, **le bajaron la intensidad sin medir nada**. No hay CK, no hay perfil de lípidos nuevo y nadie revisó si el dolor coincidía con el inicio de la estatina.',
        'Segundo, **el dolor sigue**. Eso ya es información: si fuera por la estatina, lo esperable es que mejorara al bajar la dosis o suspenderla unas semanas.',
        'Tercero, **tuvo un infarto hace un año**. Su meta es de las más exigentes [2], y con 20 miligramos es poco probable que la alcance.',
        'Entonces haces tres cosas, en este orden. Le preguntas cómo es el dolor, desde cuándo, si es en las dos piernas y si hace algo nuevo. Le pides que lleve su examen más reciente. Y llamas o escribes a quien la controla, con una frase corta: «Infarto hace un año, pasó de atorvastatina 80 a 20 por dolor muscular, sin exámenes; el dolor continúa. ¿Pueden revisar la dosis y pedir CK y perfil de lípidos?».',
        'A ella le explicas lo que no le han dicho: que bajar la dosis no fue malo en sí, pero quedó a medio camino. Que su tableta no es «para el examen», sino para que no se repita lo del año pasado. Y que si el dolor no es de la estatina, hay que buscar de dónde viene.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las estatinas que vas a ver',
      alt: 'Atorvastatina y rosuvastatina alcanzan alta intensidad; simvastatina y pravastatina son moderadas, con distintas interacciones y ajustes.',
      columnas: ['Estatina', 'Intensidad que alcanza', 'Para tener en cuenta'],
      filas: [
        ['Atorvastatina', 'Moderada a **alta**', 'Pasa por CYP3A4: ojo con claritromicina, azoles, ritonavir y toronja [1]'],
        ['Rosuvastatina', 'Moderada a **alta**', 'Poca interacción por CYP3A4; se ajusta si el riñón funciona mal'],
        ['Simvastatina', 'Baja a moderada', 'Muchas interacciones; con amiodarona, máximo 20 mg al día'],
        ['Pravastatina', 'Baja a moderada', 'Menos interacciones; útil cuando hay muchos medicamentos'],
        ['Lovastatina', 'Baja a moderada', 'Comparte las interacciones de la simvastatina'],
      ],
      nota: 'Confirma siempre la presentación disponible y el inserto aprobado por el INVIMA.',
      fuente: 'ficha técnica de la atorvastatina [1]; la estrategia por intensidad sigue la comparación de guías de 2026 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Dolor muscular con orina oscura',
      texto: 'Dolor o debilidad muscular intensos, sobre todo con orina color cocacola o con poca orina, no esperan: valoración médica el mismo día y medición de CK. Es raro, y es lo que no se puede pasar por alto.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'El calendario de una estatina',
      alt: 'Antes de empezar se piden lípidos e hígado; a las cuatro a ocho semanas se repite el perfil; la CK solo se mide con síntomas.',
      columnas: ['Momento', 'Qué se pide', 'Para qué'],
      filas: [
        ['Antes de la primera tableta', 'Perfil de lípidos y transaminasas; CK si hay factores de riesgo', 'Tener el punto de partida [1]'],
        ['A las 4 a 8 semanas', 'Perfil de lípidos', 'Ver si llegó a la meta; el efecto máximo aparece hacia la cuarta semana [1]'],
        ['Cada vez que hay síntomas', 'CK y revisión de medicamentos nuevos', 'Separar el daño real de otras causas [1]'],
        ['En el control anual', 'Perfil de lípidos y adherencia', 'Mantener la meta en el tiempo [2]'],
      ],
      fuente: 'ficha técnica de la atorvastatina [1] y comparación de guías [2].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Alguien quiere dejar su estatina',
      alt: 'Primero se descarta un síntoma grave, luego se busca el motivo real y después se propone una alternativa al médico.',
      preguntas: [
        { pregunta: '¿Tiene dolor o debilidad muscular intensos, u orina oscura?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica hoy y medición de CK.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar por qué la quiere dejar.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El motivo es que «ya se normalizó» el examen?', respuestas: [
          { cuando: 'Sí', hacer: 'Explicar que el efecto dura mientras se toma y revisar su meta.', tono: 'alerta' },
          { cuando: 'No, son molestias', hacer: 'Anotar cuáles, desde cuándo y qué medicamentos nuevos hay.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay un medicamento nuevo que interactúe?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar a quien formuló: puede cambiarse la estatina o el otro medicamento.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Proponer valoración para ajustar dosis o cambiar de estatina, sin suspender por cuenta propia.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer salió del hospital tras un infarto con rosuvastatina de dosis alta. Su hermana le ofrece la simvastatina que a ella «le sirve». ¿Qué le dices?',
      opciones: [
        { texto: 'Que puede cambiarla sin problema, porque las dos son estatinas y hacen exactamente lo mismo.', correcta: false, retro: 'Pertenecen al mismo grupo, pero no bajan el colesterol en la misma medida.' },
        { texto: 'Que su tratamiento es de alta intensidad y ese cambio la dejaría corta.', correcta: true, retro: 'Después de un infarto se busca bajar mucho el colesterol LDL [2]. Cambiar de estatina no es cambiar de marca.' },
        { texto: 'Que tome las dos en días alternos para que le rinda.', correcta: false, retro: 'Eso no existe como esquema y complica el seguimiento y la adherencia.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Alguien te dice que suspendió la atorvastatina porque leyó que «destruye el hígado». ¿Cuál es la respuesta correcta?',
      opciones: [
        { texto: 'Que es cierto, y que lo mejor es esperar a hablar con el médico antes de retomarla.', correcta: false, retro: 'No es cierto en esos términos, y dejarlo así alimenta el miedo.' },
        { texto: 'Que lo habitual es una subida leve y reversible, y que se puede medir.', correcta: true, retro: 'Las elevaciones de más de tres veces el valor normal fueron menos del 1 por ciento y revirtieron en todos los pacientes [1].' },
        { texto: 'Que tome media tableta para proteger el hígado.', correcta: false, retro: 'Partir la dosis por miedo la aleja de su meta y no previene nada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa la atorvastatina en detalle', texto: 'Dosis, interacciones y cuidados de la estatina que más vas a entregar.', boton: 'Consultar la ficha', ruta: '/vademecum/atorvastatina' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de nivel avanzado sobre los medicamentos del corazón, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'Primera estatina de don Eleázar',
    enunciado: 'Don Eleázar, de 58 años, tuvo un infarto hace dos semanas. Sale con atorvastatina de dosis alta, aspirina, clopidogrel, bisoprolol y un inhibidor de la bomba de protones. Nunca había tomado estatinas y pregunta hasta cuándo debe tomarla.',
    pasos: [
      { titulo: 'Explica el para qué', accion: 'Le dices que esta tableta es para que no se repita lo que le pasó, y que no se suspende cuando el examen mejore.', porque: 'El efecto dura mientras se toma y el beneficio se construye con los años [2].' },
      { titulo: 'Confirma los exámenes iniciales', accion: 'Preguntas si le tomaron lípidos y pruebas del hígado en el hospital.', porque: 'Son el punto de partida de todo el seguimiento [1].' },
      { titulo: 'Programa el control', accion: 'Le anotas que necesita perfil de lípidos en cuatro a ocho semanas.', porque: 'La respuesta máxima aparece hacia la cuarta semana [1].' },
      { titulo: 'Revisa su lista', accion: 'Compruebas que ninguno de sus medicamentos sea un inhibidor potente del CYP3A4.', porque: 'Esas combinaciones suben la concentración de atorvastatina y el riesgo muscular [1].' },
      { titulo: 'Enseña una sola alarma', accion: 'Le explicas que avise dolor o debilidad muscular sin causa, y que vaya a urgencias si la orina se pone oscura.', porque: 'Es lo raro pero grave, y él es quien lo nota primero [1].' },
    ],
    conclusion: 'Cinco minutos en el mostrador le dieron a don Eleázar lo que casi nunca viene en la fórmula: la razón, la fecha del control y la única alarma que no puede ignorar.',
  },
  practica: {
    titulo: 'Un antibiótico para la neumonía', objetivo: [4,3],
    enunciado: 'Celestina, de 70 años, toma atorvastatina de 40 miligramos desde hace tres años. Hoy le formularon claritromicina por diez días para una neumonía. Se siente bien y nunca ha tenido molestias musculares.',
    preguntas: ['¿Cuál es el problema?', '¿Qué dice la ficha de la atorvastatina?', '¿Qué propones?'],
    pistas: ['Piensa en la enzima que elimina la atorvastatina.', 'Hay una tabla de interacciones en la ficha.', 'No se trata solo de vigilar.'],
    solucion: [
      '**La claritromicina frena la eliminación de la atorvastatina.** Es un inhibidor potente del CYP3A4 y su concentración sube varias veces [1].',
      '**La ficha pide evitar esa combinación cuando sea posible** y, si no se puede, usar la dosis más baja posible con vigilancia clínica [1].',
      '**Llamas antes de entregar.** Propones otro antibiótico, si el cuadro lo permite, o suspender la estatina mientras dura el tratamiento, según decida el médico. A ella le explicas que no es un error de nadie: son dos fórmulas correctas que no se llevan bien.',
    ],
  },
  caso: {
    titulo: 'Diez años sin control', objetivo: [2,4],
    contexto: 'Rigoberto, de 63 años, lleva una década con simvastatina de 20 miligramos. Nunca le han repetido el perfil de lípidos. El año pasado le pusieron un stent. Hoy pide su caja de siempre y dice que no quiere cambios porque «nunca le ha dado nada».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregar su caja: lleva diez años tolerándola bien.', correcta: false, retro: 'La tolerancia no es el problema. Después de un stent, esa intensidad probablemente se queda corta.' },
      { texto: 'Recomendarle que duplique la dosis por su cuenta mientras consigue cita.', correcta: false, retro: 'El cambio de dosis lo decide quien formula, y además puede necesitar otra estatina u otro medicamento.' },
      { texto: 'Entregar y proponerle una valoración pronta con perfil de lípidos.', correcta: true, retro: 'No se le deja sin tratamiento, pero se activa lo que falta: medir y ajustar la intensidad [2].' },
      { texto: 'Cambiarle la simvastatina por atorvastatina de la misma concentración.', correcta: false, retro: 'Cambiar de estatina es una decisión médica, y la misma cifra en miligramos no significa la misma intensidad.' },
    ],
  },
  errores: [
    { error: 'Tratar las estatinas como equivalentes entre sí.', correccion: 'Lo que importa es la intensidad: la estatina y la dosis juntas.' },
    { error: 'Pedir CK de rutina a quien está sin síntomas.', correccion: 'Se mide antes de empezar en quienes tienen factores de riesgo, y después solo si hay molestias [1].' },
    { error: 'Suspender la estatina por una subida leve de transaminasas.', correccion: 'La ficha habla de reducir o retirar cuando el aumento persiste por encima de tres veces el valor normal [1].' },
    { error: 'Entregar un inhibidor potente del CYP3A4 sin revisar la estatina.', correccion: 'Claritromicina, azoles y antivirales del VIH suben su concentración y el riesgo muscular [1].' },
    { error: 'Bajar la dosis ante cualquier molestia y no volver a medir.', correccion: 'Si no se repite el perfil de lípidos, la persona queda lejos de su meta sin que nadie lo note.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué enzima bloquea una estatina?', respuesta: 'La HMG-CoA reductasa, con la que el hígado fabrica colesterol.' },
    { objetivo: 1, pregunta: '¿Por qué baja el colesterol de la sangre?', respuesta: 'Porque el hígado saca más receptores y retira más partículas de LDL.' },
    { objetivo: 2, pregunta: '¿Qué intensidad se busca después de un infarto?', respuesta: 'Alta intensidad, para bajar mucho y rápido el colesterol LDL.' },
    { objetivo: 3, pregunta: '¿Cuándo se repite el perfil de lípidos al empezar?', respuesta: 'Entre la cuarta y la octava semana, cuando ya se alcanzó la respuesta máxima.' },
    { objetivo: 3, pregunta: '¿Cuándo se mide la CK?', respuesta: 'Antes de empezar en quienes tienen factores de riesgo, y después solo si hay dolor o debilidad muscular.' },
    { objetivo: 4, pregunta: '¿Qué le respondes a quien teme por su hígado?', respuesta: 'Que lo habitual es una subida leve y reversible de las enzimas, y que se puede medir.' },
  ],
  resumen: [
    'La estatina **frena la fábrica de colesterol del hígado**, y así el hígado retira más LDL de la sangre.',
    'Lo que se elige no es la marca: es la **intensidad**. Después de un infarto se busca alta intensidad.',
    'Controles: lípidos e hígado al empezar, lípidos a las **cuatro a ocho semanas**, y CK solo si hay síntomas.',
    'Las elevaciones importantes de transaminasas son poco frecuentes y **reversibles**.',
    'El efecto dura mientras se toma. Suspenderla por cuenta propia devuelve el colesterol a donde estaba.',
  ],
  referencias: [
{ cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Atorvastatina Cinfa 20 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/69536/FT_69536.html', url: 'https://cima.aemps.es/cima/dochtml/ft/69536/FT_69536.html' },
    { cita: 'Sethi Y, Mahajan K, Banach M. Global Lipid Guidelines: More Aligned Than They Appear. Glob Heart. 2026;21(1):41.', url: 'https://doi.org/10.5334/gh.1559' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Rosuvastatina Cinfa 20 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/80214/FT_80214.html', url: 'https://cima.aemps.es/cima/dochtml/ft/80214/FT_80214.html' },
    { cita: 'Bytyçi I, Penson PE, Mikhailidis DP, Wong ND, Hernandez AV, Sahebkar A, et al. Prevalence of statin intolerance: a meta-analysis. Eur Heart J. 2022;43(34):3213-23.', url: 'https://doi.org/10.1093/eurheartj/ehac015' },
  ],
  keywords: ['estatinas', 'atorvastatina', 'rosuvastatina', 'intensidad de estatinas', 'HMG-CoA reductasa', 'transaminasas y estatinas', 'interacciones de estatinas', 'colesterol LDL'],
};
