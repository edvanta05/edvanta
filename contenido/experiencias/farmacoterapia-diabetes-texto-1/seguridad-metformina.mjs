/**
 * Fuentes abiertas y leídas el 21 y 22-dic-2026: ficha técnica (CIMA), MHRA,
 * ADA 2026 (sección 16), manual del ACR 2024 y KDIGO 2022 en su sitio; los
 * artículos, en PubMed.
 */
export default {
  titulo: 'Seguridad de la metformina: efectos digestivos, vitamina B12, acidosis láctica, contraste y cirugía',
  estiloCitas: 'vancouver',
  duracion: 25,
  gancho: {
    titulo: 'Tres llamadas en una mañana',
    texto: 'Contestas el teléfono de la farmacia. Rosa tiene vómito desde anoche y pregunta si toma su metformina con agua. Julio tiene mañana una tomografía con contraste y su vecino le dijo que debía suspenderla desde hace dos días. Marta la toma hace ocho años, siente hormigueo en los pies y ya le dijeron que «es el azúcar». Las tres preguntas son sobre el mismo medicamento y cada una tiene una respuesta distinta. En esta clase vas a responderlas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Equipo de un servicio farmacéutico revisa pedidos y fórmulas en el mostrador.',
      pie: 'En el servicio farmacéutico se decide muchas veces al día: ¿sigue, se pausa o va a urgencias?',
    },
    {
      tipo: 'lamina', despuesDe: 3, src: '/img/clases/seguridad-metformina.svg', ancho: 600, alto: 600,
      alt: 'Figura humana con las señales de alarma: respiración rápida y profunda, dolor abdominal, calambres y debilidad, y orina muy poco.',
      pie: 'Señales de alarma en quien toma metformina. La respiración rápida y profunda es la que obliga a ir de inmediato a urgencias [1].',
    },
  ],
  activacion: [
    {
      pregunta: '¿A cuál de las tres personas le responderías primero?',
      respuesta: 'A Rosa. Con vómito puede deshidratarse en horas, y eso reduce la función del riñón, que es por donde sale la metformina. Julio tiene un día para organizarse. Marta necesita un examen, pero no hoy mismo.',
    },
    {
      pregunta: '¿La acidosis láctica por metformina es frecuente?',
      respuesta: 'No. Es muy rara. Por eso el reto no es temerle al fármaco, sino reconocer las pocas situaciones en las que el riesgo sube de verdad.',
    },
  ],
  objetivos: [
    'Prevenir los efectos digestivos y distinguir los que obligan a buscar otra causa.',
    'Decidir a quién medir la vitamina B12 y qué hacer con el resultado.',
    'Reconocer los signos y los desencadenantes de la acidosis láctica.',
    'Indicar cuándo se pausa y cuándo se reinicia la metformina en enfermedad aguda, contraste y cirugía.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Acidosis láctica', definicion: 'Acumulación de ácido láctico en la sangre: pH menor de 7,35 y lactato mayor de 5 mmol/l [1].' },
    { icono: 'Activity', termino: 'Lesión renal aguda', definicion: 'Caída rápida de la función del riñón, en horas o días. Puede ocurrir en alguien con una TFG previa normal.' },
    { icono: 'Microscope', termino: 'Vitamina B12', definicion: 'Nutriente que necesitan los nervios y la sangre. Se obtiene de alimentos de origen animal y se absorbe en el intestino.' },
    { icono: 'CalendarClock', termino: 'Pausa programada', definicion: 'Suspensión con fecha de inicio y condición de reinicio. Sin la segunda parte, se convierte en abandono.' },
  ],
  mapa: {
    centro: 'Seguridad de la metformina',
    ramas: [
      { titulo: 'Digestivo', icono: 'Pill', nodos: ['Frecuente al inicio', 'Subir despacio', 'Si aparece tarde, investigar'] },
      { titulo: 'Vitamina B12', icono: 'Microscope', nodos: ['Dosis y años', 'Hormigueo o anemia', 'Medir y tratar'] },
      { titulo: 'Acidosis láctica', icono: 'AlertTriangle', nodos: ['Muy rara', 'Riñón, hipoxia, alcohol', 'Urgencias'] },
      { titulo: 'Pausas', icono: 'CalendarClock', nodos: ['Enfermedad aguda', 'Contraste', 'Cirugía'] },
    ],
  },
  secciones: [
    {
      titulo: 'El intestino protesta al comienzo',
      parrafos: [
        'Náuseas, diarrea, dolor abdominal y pérdida de apetito aparecen sobre todo al iniciar, y en la mayoría de los casos se resuelven solos [1]. En un ensayo, tuvo efectos adversos relacionados con el tratamiento el **28 %** de quienes tomaron metformina y el **15 %** de quienes tomaron placebo; el más común fue la diarrea [2]. Visto al revés, la mayoría no tuvo problemas.',
        'Tienes tres herramientas, en este orden: tomarla con comida, volver al escalón anterior y subir más despacio. La liberación prolongada es la cuarta. En un ensayo citado por KDIGO, los eventos digestivos fueron casi iguales con las dos presentaciones: 23,8 % con la inmediata y 22,3 % con la prolongada [3]. Un metanálisis solo encontró menos dispepsia [4].',
        'El momento también informa. Si la diarrea aparece **después de meses o años de buena tolerancia** y con la misma dosis, no la atribuyas a la metformina sin más. Pregunta por otros medicamentos nuevos, infecciones, pérdida de peso o sangre en las heces, y remite.',
      ],
    },
    {
      titulo: 'La vitamina B12 baja en silencio',
      parrafos: [
        'En 2022 la agencia reguladora británica (MHRA) reclasificó la deficiencia de B12 como un **efecto adverso frecuente**: puede afectar hasta a 1 de cada 10 personas. El riesgo sube con la dosis, con los años de uso y con otros factores que ya reducen la B12, como una dieta sin alimentos de origen animal o el uso de omeprazol y similares [5].',
        'La evidencia más sólida viene de un ensayo con placebo: después de 4,3 años con 850 mg tres veces al día, la B12 fue un 19 % más baja y hubo 7 casos más de deficiencia por cada 100 personas [6]. El dato clínico que importa es este: el hormigueo por falta de B12 se parece mucho a la neuropatía diabética, pero **tiene tratamiento**, y si se demora puede dejar secuelas [5].',
        'La MHRA aconseja medirla cuando hay síntomas, como anemia o neuropatía nueva, y considerar controles periódicos si hay factores de riesgo [5]. KDIGO sugiere vigilarla después de cuatro años de tratamiento [3]. Si está baja, se corrige la B12 y **la metformina continúa** mientras se tolere y no haya contraindicación [5].',
      ],
    },
    {
      titulo: 'Acidosis láctica: rara, grave y casi siempre con un detonante',
      parrafos: [
        'La metformina no se transforma: sale por el riñón tal como entró [3]. Si el riñón falla de golpe, se acumula. Y si además el cuerpo produce más lactato, como ocurre cuando falta oxígeno en los tejidos, o el hígado no logra eliminarlo, aparece el problema.',
        'Por eso los casos se concentran en situaciones reconocibles: empeoramiento agudo del riñón, enfermedad cardiorrespiratoria, sepsis, insuficiencia hepática y **consumo excesivo de alcohol** [1]. Con la función renal conservada o moderadamente reducida, la frecuencia es de unos 3 a 10 casos por cada 100.000 personas al año, difícil de distinguir de la que tienen las personas con diabetes en general [8].',
        'Los primeros síntomas son poco específicos: dolor abdominal, calambres y mucha debilidad. El signo que debe preocuparte es la **respiración rápida y profunda**. Ante la sospecha, la persona deja la metformina y va a urgencias de inmediato [1]. No se espera a ver si mejora.',
        'Mira también la fórmula completa. Los antiinflamatorios (AINE), los inhibidores de la ECA, los ARA II y los diuréticos pueden reducir la función del riñón, sobre todo juntos y con deshidratación [1]. Un ibuprofeno de venta libre puede ser la pieza que faltaba.',
      ],
    },
    {
      titulo: 'Enfermedad aguda: pausar hoy, reiniciar con condiciones',
      parrafos: [
        'Con vómito o diarrea intensos, fiebre o poca ingesta de líquidos, la ficha técnica indica **interrumpir la metformina de forma temporal** y contactar a un profesional [1]. No hay que esperar el resultado de la creatinina para hacer la pausa.',
        'Una buena indicación tiene dos partes: cuándo parar y cuándo volver. Una regla práctica es reiniciar cuando la persona come y bebe normal desde hace uno o dos días. Si la enfermedad fue intensa, si ya tenía enfermedad renal o si toma diuréticos, primero se repite la creatinina.',
        'Pausar no significa quedarse sin plan. Durante esos días se mide la glucosa con más frecuencia y se acuerda a quién llamar si sube. Si usa insulina, **no debe suspenderla por su cuenta**.',
      ],
    },
    {
      titulo: 'Contraste yodado: dos fuentes serias que no coinciden',
      parrafos: [
        'El contraste no reacciona con la metformina. La preocupación es indirecta: si el contraste daña el riñón, la metformina se acumula. La ficha europea resuelve el riesgo con una regla única para el contraste intravascular: suspender antes o en el momento de la prueba y reiniciar **después de 48 horas**, con función renal revisada y estable [1].',
        'El Colegio Americano de Radiología (ACR) es menos estricto. Si la TFG es de **30 o más**, no hay lesión renal aguda y el contraste es intravenoso, considera que no hace falta suspenderla ni repetir la creatinina. Reserva la pausa de 48 horas para la TFG menor de 30, la lesión renal aguda y los cateterismos que pueden enviar émbolos al riñón [9]. Un metanálisis de seis estudios no encontró más daño renal al continuarla, aunque sus autores advierten que la calidad de los estudios es limitada [10].',
        '¿Qué haces en la farmacia? **Sigues el protocolo de la institución** que hará el examen, porque responde por esa persona. Lo que no tiene respaldo en ninguna de las dos fuentes es suspenderla dos días antes por rutina.',
      ],
    },
    {
      titulo: 'Cirugía: el día de la operación no se toma',
      parrafos: [
        'La ADA recomienda **omitir la metformina el día de la cirugía** o del procedimiento [11]. La ficha técnica coincide para la anestesia general, espinal o epidural, y permite reiniciarla pasadas 48 horas o cuando la persona vuelve a comer, siempre con función renal estable [1].',
        'Aprovecha la conversación para revisar los demás medicamentos para la diabetes. Los inhibidores de SGLT2 se suspenden 3 o 4 días antes, no el mismo día [11], y esa diferencia se pasa por alto con facilidad. La estudiarás en su propia clase.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Personas con vitamina B12 baja o en el límite',
      alt: 'A los 5 años, 19,1 % con metformina y 9,5 % con placebo. A los 13 años, 20,3 % con metformina y 15,6 % en el grupo de placebo.',
      eje: 'Porcentaje de participantes con B12 de 298 pg/mL o menos.',
      barras: [
        { etiqueta: '5 años, metformina', valor: 19.1, rotulo: '19,1 %', tono: 'alerta' },
        { etiqueta: '5 años, placebo', valor: 9.5, rotulo: '9,5 %', tono: 'normal' },
        { etiqueta: '13 años, metformina', valor: 20.3, rotulo: '20,3 %', tono: 'alerta' },
        { etiqueta: '13 años, placebo', valor: 15.6, rotulo: '15,6 %', tono: 'normal' },
      ],
      nota: 'Los participantes tenían prediabetes al comenzar y tomaban 850 mg dos veces al día. Cada año de uso aumentó un 13 % la probabilidad de deficiencia.',
      fuente: 'estudio DPPOS, Aroda y colaboradores [7].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Qué tiene que fallar para que se acumule el lactato',
      alt: 'Tres fallos que favorecen la acidosis láctica: el riñón no elimina la metformina, los tejidos sin oxígeno producen más lactato y el hígado no lo limpia.',
      nodos: [
        { dibujo: 'rinon', titulo: 'Riñón', efecto: 'No elimina', texto: 'Deshidratación, lesión renal aguda o TFG menor de 30: la metformina se acumula.', tono: 'alto' },
        { dibujo: 'pulmon', titulo: 'Oxígeno', efecto: 'Falta en los tejidos', texto: 'Sepsis, choque, falla cardíaca o respiratoria aguda: se produce más lactato.', tono: 'alto' },
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'No limpia', texto: 'Insuficiencia hepática o alcohol en exceso: el lactato no se elimina.', tono: 'alto' },
      ],
      resultado: 'Un solo fallo ya obliga a revisar la metformina. Dos o más a la vez son una urgencia.',
      fuente: 'elaborado con la ficha técnica [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'La pausa por enfermedad, de principio a fin',
      alt: 'Al empezar los síntomas se pausa la metformina; durante la enfermedad se hidrata y mide glucosa; al recuperarse come y bebe normal; después se reinicia, con creatinina si hubo riesgo.',
      hitos: [
        { cuando: 'Primer síntoma', titulo: 'Pausar', texto: 'Vómito, diarrea intensa, fiebre o no puede beber.' },
        { cuando: 'Mientras dura', titulo: 'Vigilar', texto: 'Líquidos, glucosa más seguida y signos de alarma.' },
        { cuando: 'Come y bebe normal', titulo: 'Revisar', texto: 'Creatinina si fue intensa o hay enfermedad renal.' },
        { cuando: '1 o 2 días después', titulo: 'Reiniciar', texto: 'La dosis de antes, si la TFG lo permite.' },
      ],
      nota: 'Los tiempos de reinicio son una regla práctica, no una norma. Acuérdalos con el médico tratante.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Pausas de la metformina en una sola tabla',
      alt: 'Tabla con el momento de suspender y la condición para reiniciar la metformina en enfermedad aguda, contraste según dos fuentes y cirugía.',
      columnas: ['Situación', 'Cuándo se suspende', 'Cuándo se reinicia'],
      filas: [
        ['Vómito, diarrea intensa, fiebre', 'Con el primer síntoma [1]', 'Al comer y beber normal; con creatinina si hubo riesgo'],
        ['Contraste intravascular, ficha europea', 'Antes o en el momento de la prueba [1]', 'A las 48 horas, con función renal estable [1]'],
        ['Contraste intravenoso y TFG de 30 o más, ACR', 'No hace falta [9]', 'No aplica'],
        ['Contraste y TFG menor de 30 o lesión renal aguda, ACR', 'Antes o en el momento de la prueba [9]', 'A las 48 horas, con función renal normalizada [9]'],
        ['Cirugía', 'El día de la cirugía [1,11]', 'A las 48 horas o al volver a comer, con función renal estable [1]'],
      ],
      nota: 'Con una TFG menor de 30 la metformina ya estaba contraindicada: la prueba es la ocasión para corregirlo, no solo para pausarla.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Va a urgencias hoy mismo',
      texto: 'Persona con metformina que respira rápido y profundo, está muy débil o somnolienta, tiene dolor abdominal intenso o no orina. No se maneja por teléfono.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Marta lleva ocho años con 2.000 mg al día y tiene hormigueo en los pies desde hace tres meses. ¿Qué propones?',
      opciones: [
        { texto: 'Explicarle que es neuropatía diabética y que debe mejorar su glucosa.', correcta: false, retro: 'Puede serlo, pero darlo por hecho cierra la puerta a una causa tratable.' },
        { texto: 'Pedir vitamina B12 y hemograma sin suspender la metformina.', correcta: true, retro: 'Tiene dosis alta, muchos años de uso y un síntoma compatible. Si la B12 está baja, se corrige y la metformina continúa.' },
        { texto: 'Suspender la metformina y ver si el hormigueo desaparece.', correcta: false, retro: 'Se queda sin tratamiento y la B12 sigue baja: suspender el fármaco no repone la vitamina.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Rosa, con vómito desde anoche, dice: «No como casi nada, así que la metformina me puede bajar el azúcar. ¿Por eso la dejo?». ¿Qué le aclaras?',
      opciones: [
        { texto: 'Sí, el riesgo principal es que le dé una hipoglucemia por no comer.', correcta: false, retro: 'La metformina sola casi nunca causa hipoglucemia. La conducta es correcta, pero el motivo es otro.' },
        { texto: 'La debe dejar, pero porque deshidratada puede acumularla.', correcta: true, retro: 'Entender el motivo le permite aplicar la regla la próxima vez, también si tiene diarrea o fiebre.' },
        { texto: 'No la debe dejar, porque la enfermedad sube el azúcar.', correcta: false, retro: 'La glucosa puede subir y hay que medirla, pero continuar la metformina con deshidratación es el riesgo mayor.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con el riñón en juego', texto: 'En el caso de enfermedad renal crónica decides qué medicamentos se ajustan, cuáles se suspenden y qué se vigila.', boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
    { titulo: 'Comprueba cuánto recuerdas', texto: 'Diez preguntas de diabetes tipo 2 con la explicación de cada respuesta. No necesitas cuenta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'La tomografía de Julio',
    enunciado: 'Julio tiene 66 años, toma metformina de 1.000 mg cada 12 horas y mañana le harán una tomografía de abdomen con contraste intravenoso. Su TFG de hace dos semanas es de 52 ml/min/1,73 m². Está bien, sin vómito ni fiebre. Su vecino le dijo que debía suspenderla dos días antes. ¿Qué le respondes?',
    pasos: [
      { titulo: 'Descarta que haya algo agudo', accion: 'Preguntas por vómito, diarrea, fiebre, poca orina o medicamentos nuevos. No hay nada.', porque: 'Una enfermedad aguda cambia todo: habría que pausarla aunque no existiera la tomografía.' },
      { titulo: 'Confirma la vía y la TFG', accion: 'Es intravenoso y su TFG es de 52, reciente.', porque: 'Son los dos datos que separan a las personas de mayor y menor riesgo en la clasificación del ACR [9].' },
      { titulo: 'Compara las dos fuentes', accion: 'La ficha europea pide suspenderla antes o en el momento y esperar 48 horas [1]. El ACR no lo considera necesario [9].', porque: 'Conocer la diferencia te permite explicarle por qué dos profesionales pueden decirle cosas distintas sin que ninguno se equivoque.' },
      { titulo: 'Aplica el protocolo del centro', accion: 'Llamas: su protocolo sigue la ficha. Julio toma la dosis de esta noche, omite la de mañana y las siguientes, y se hace una creatinina a las 48 horas.', porque: 'Un plan con fecha evita los dos errores comunes: suspenderla demasiado pronto y no volver a tomarla.' },
    ],
    conclusion: 'Julio no necesitaba suspenderla dos días antes. La pausa y el momento de la creatinina quedan escritos, con la condición para volver a tomarla.',
  },
  practica: {
    titulo: 'Escribe el plan para una cirugía', objetivo: [3, 4],
    enunciado: 'Hombre de 59 años con diabetes tipo 2. Toma metformina de 850 mg cada 12 horas, enalapril e hidroclorotiazida. Le operarán la rodilla el jueves con anestesia espinal. Su TFG es de 68. Te cuenta que desde ayer toma ibuprofeno de 400 mg cada 8 horas porque la rodilla le duele mucho.',
    preguntas: [
      '¿Qué hace con la metformina el miércoles, el jueves y después?',
      '¿Qué problema ves en la fórmula completa y qué propones?',
      '¿Qué signos le pides vigilar después de la cirugía?',
    ],
    pistas: [
      'La anestesia espinal está incluida en la regla de la ficha técnica. Revisa la fila «Cirugía» de la tabla.',
      'Cuenta cuántos de sus medicamentos pueden reducir la función del riñón.',
      'Piensa en deshidratación, poca orina y respiración.',
    ],
    solucion: [
      '**Metformina.** El miércoles la toma normal. El jueves no la toma [1,11]. La reinicia a las 48 horas o cuando vuelva a comer, si la creatinina de control está estable [1].',
      '**Fórmula completa.** Enalapril, hidroclorotiazida e ibuprofeno juntos pueden reducir la función renal, más aún con ayuno y pérdida de líquidos. Propones al médico cambiar el ibuprofeno por un analgésico que no afecte el riñón, como acetaminofén, y confirmas con el equipo quirúrgico qué hacer con los otros dos.',
      '**Signos de alarma.** Orinar poco, vómito que no cede, mucha debilidad o respiración rápida y profunda: consulta inmediata y sin metformina.',
      'Si tu plan solo decía «suspender la metformina», le faltan dos piezas: la condición para reiniciarla y el ibuprofeno.',
    ],
  },
  caso: {
    titulo: 'Fin de semana en la finca', objetivo: [3, 4],
    contexto: 'Un hijo llama desde una vereda. Su mamá tiene 71 años, diabetes tipo 2 y una TFG de 48. Toma metformina de 850 mg cada 12 horas y losartán. Lleva dos días con diarrea y vómito. Hoy casi no ha orinado, está somnolienta y respira rápido. Su glucometría marca 168 mg/dL.',
    pregunta: '¿Qué le indicas?',
    opciones: [
      { texto: 'Suspender la metformina y llevarla ahora mismo a urgencias.', correcta: true, retro: 'Deshidratación, poca orina, somnolencia y respiración rápida: puede ser acidosis láctica u otra urgencia, y ninguna se resuelve en casa [1]. Pide que lleven todos los medicamentos.' },
      { texto: 'Suspender la metformina, dar suero oral y volver a llamar mañana.', correcta: false, retro: 'Sería razonable en un cuadro leve. Aquí ya hay signos de gravedad y esperar un día puede costar mucho.' },
      { texto: 'Mantener la metformina, porque una glucosa de 168 indica que está controlada.', correcta: false, retro: 'La glucosa no mide el riesgo: puede ser casi normal en una acidosis láctica. Con dos días de pérdidas, la metformina se está acumulando.' },
      { texto: 'Pedir una creatinina para el lunes y decidir la dosis con el resultado.', correcta: false, retro: 'El examen es útil, pero hoy y en urgencias. Los síntomas ya deciden la conducta.' },
    ],
  },
  errores: [
    { error: 'Decir «suspéndala por el examen» sin fecha de regreso.', correccion: 'Escribe las dos partes: desde cuándo y con qué condición la reinicia.' },
    { error: 'Suspenderla por rutina dos días antes del contraste.', correccion: 'Ninguna de las dos fuentes lo pide. La ficha indica antes o en el momento de la prueba [1].' },
    { error: 'Quitar la metformina porque la B12 está baja.', correccion: 'Se repone la B12 y se continúa si la tolera [5].' },
    { error: 'Atribuir a la metformina una diarrea que empieza a los dos años.', correccion: 'Busca otra causa: medicamentos nuevos, infección o enfermedad intestinal.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Diarrea nueva después de tres años con la misma dosis. ¿Culpas a la metformina?', respuesta: 'No de entrada. Lo habitual es que aparezca al inicio. Busca otra causa y remite.' },
    { objetivo: 1, pregunta: '¿Cuáles son las primeras tres medidas si hay molestias al inicio?', respuesta: 'Tomarla con comida, volver al escalón anterior y subir más despacio.' },
    { objetivo: 2, pregunta: '¿A quién le medirías la vitamina B12?', respuesta: 'A quien tiene anemia, hormigueo o neuropatía nueva, y a quien lleva varios años o tiene factores de riesgo.' },
    { objetivo: 3, pregunta: '¿Qué signo respiratorio hace sospechar acidosis?', respuesta: 'Respiración rápida y profunda en alguien enfermo que toma metformina. Requiere urgencias.' },
    { objetivo: 4, pregunta: 'Contraste intravenoso con TFG de 60: ¿qué dicen la ficha europea y el ACR?', respuesta: 'La ficha pide suspenderla antes o en el momento y esperar 48 horas. El ACR no lo considera necesario. Sigue el protocolo del centro.' },
    { objetivo: 4, pregunta: '¿Se toma la metformina el día de la cirugía?', respuesta: 'No. Se reinicia a las 48 horas o al volver a comer, con función renal estable.' },
  ],
  resumen: [
    'Las molestias digestivas son **del comienzo**: comida, escalón anterior y más despacio. Si aparecen tarde, busca otra causa.',
    'Mide la **B12** si hay anemia, hormigueo o años de uso. Si está baja, repónla sin suspender la metformina.',
    'La acidosis láctica es muy rara y suele tener un **detonante**: riñón, falta de oxígeno, hígado o alcohol.',
    'Toda pausa lleva **dos fechas**: cuándo se suspende y con qué condición se reinicia.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Metformina Cinfa 850 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS-CIMA. [citado 22 dic 2026].', url: 'https://cima.aemps.es/cima/dochtml/ft/68167/FT_68167.html' },
    { cita: 'Garber AJ, Duncan TG, Goodman AM, Mills DJ, Rohlf JL. Efficacy of metformin in type II diabetes: results of a double-blind, placebo-controlled, dose-response trial. Am J Med. 1997;103(6):491-7.', url: 'https://doi.org/10.1016/s0002-9343(97)00254-4' },
    { cita: 'Kidney Disease: Improving Global Outcomes (KDIGO) Diabetes Work Group. KDIGO 2022 clinical practice guideline for diabetes management in chronic kidney disease. Kidney Int. 2022;102(5S):S1-S127.', url: 'https://doi.org/10.1016/j.kint.2022.06.008' },
    { cita: 'Abrilla AA, Pajes ANNI, Jimeno CA. Metformin extended-release versus metformin immediate-release for adults with type 2 diabetes mellitus: a systematic review and meta-analysis of randomized controlled trials. Diabetes Res Clin Pract. 2021;178:108824.', url: 'https://doi.org/10.1016/j.diabres.2021.108824' },
    { cita: 'Medicines and Healthcare products Regulatory Agency. Metformin and reduced vitamin B12 levels: new advice for monitoring patients at risk [Internet]. London: MHRA; 20 jun 2022 [citado 22 dic 2026].', url: 'https://www.gov.uk/drug-safety-update/metformin-and-reduced-vitamin-b12-levels-new-advice-for-monitoring-patients-at-risk' },
    { cita: 'de Jager J, Kooy A, Lehert P, Wulffelé MG, van der Kolk J, Bets D, et al. Long term treatment with metformin in patients with type 2 diabetes and risk of vitamin B-12 deficiency: randomised placebo controlled trial. BMJ. 2010;340:c2181.', url: 'https://doi.org/10.1136/bmj.c2181' },
    { cita: 'Aroda VR, Edelstein SL, Goldberg RB, Knowler WC, Marcovina SM, Orchard TJ, et al. Long-term metformin use and vitamin B12 deficiency in the Diabetes Prevention Program Outcomes Study. J Clin Endocrinol Metab. 2016;101(4):1754-61.', url: 'https://doi.org/10.1210/jc.2015-3754' },
    { cita: 'Inzucchi SE, Lipska KJ, Mayo H, Bailey CJ, McGuire DK. Metformin in patients with type 2 diabetes and kidney disease: a systematic review. JAMA. 2014;312(24):2668-75.', url: 'https://doi.org/10.1001/jama.2014.15298' },
    { cita: 'American College of Radiology Committee on Drugs and Contrast Media. ACR manual on contrast media 2024: Metformin [Internet]. Reston (VA): ACR; 2024 [citado 22 dic 2026].', url: 'https://geiselmed.dartmouth.edu/radiology/wp-content/uploads/sites/47/2024/08/ACR-contrast-2024.pdf' },
    { cita: 'Kao TW, Lee KH, Chan WP, Fan KC, Liu CW, Huang YC. Continuous use of metformin in patients receiving contrast medium: what is the evidence? A systematic review and meta-analysis. Eur Radiol. 2022;32(5):3045-55.', url: 'https://doi.org/10.1007/s00330-021-08395-7' },
    { cita: 'American Diabetes Association Professional Practice Committee for Diabetes. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2026. Diabetes Care. 2026;49(Suppl 1):S339-S355.', url: 'https://doi.org/10.2337/dc26-S016' },
  ],
  keywords: [
    'metformina efectos secundarios', 'metformina diarrea', 'metformina vitamina B12', 'metformina acidosis láctica síntomas',
    'metformina contraste yodado', 'metformina antes de cirugía', 'suspender metformina tomografía', 'metformina vómito y diarrea',
  ],
};
