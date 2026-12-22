/**
 * Fuentes abiertas y leídas el 21 y 22-dic-2026: ficha técnica (CIMA), MHRA,
 * ADA 2026 (sección 16), manual del ACR 2024 y KDIGO 2022 en su sitio; los
 * artículos, en PubMed.
 */
export default {
  titulo: 'Seguridad de la metformina: efectos digestivos, vitamina B12, acidosis láctica, contraste y cirugía',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. En la clase anterior vimos cómo se usa la metformina. Hoy vamos a hablar de lo que puede salir mal: el estómago, la vitamina B12, la acidosis láctica, el contraste y la cirugía. Suena a lista larga, pero no lo es. Casi todo se resuelve con una pregunta: ¿sigue, se pausa o va a urgencias? Vamos por partes.' },
  objetivo: 'El objetivo de esta clase es que puedas responder con seguridad una llamada sobre la metformina: qué molestia se espera, qué señal obliga a ir a urgencias, y cuándo se pausa y cuándo se vuelve a tomar.',
  gancho: {
    titulo: 'Tres llamadas en una mañana',
    texto: 'Suena el teléfono de la farmacia. Es Rosa: tiene vómito desde anoche y pregunta si se toma su metformina con agua. Cuelgas y vuelve a sonar. Es Julio: mañana le hacen una tomografía con contraste, y su vecino le dijo que debía suspenderla desde hace dos días. La tercera llamada es de Marta. La toma hace ocho años, siente hormigueo en los pies y ya le dijeron que «es el azúcar». Tres preguntas sobre el mismo medicamento, y cada una tiene una respuesta distinta. En esta clase vas a responderlas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Equipo de un servicio farmacéutico revisa pedidos y fórmulas en el mostrador.',
      pie: 'En el servicio farmacéutico se decide muchas veces al día: ¿sigue, se pausa o va a urgencias?',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/lengua-por-falta-de-b12.webp', ancho: 640, alto: 426,
      alt: 'Lengua con la punta y los bordes rojos y lisos, sin las papilas normales; la parte de atrás conserva su aspecto.',
      pie: 'La lengua de una mujer de 65 años que tomaba metformina hacía 15 años. La punta y los bordes están rojos y lisos, porque perdieron las papilas. Llevaba dos años con ardor, y ni antibióticos ni antifúngicos la mejoraron. Tenía muy baja la vitamina B12, y también el hierro. Al corregirlos, la lengua sanó.',
      credito: { fuente: 'Attiya N. Pan Afr Med J. 2020;37:280, figura 1', url: 'https://doi.org/10.11604/pamj.2020.37.280.19776', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/medula-por-falta-de-b12.webp', ancho: 1181, alto: 526,
      alt: 'Resonancia del cuello en dos vistas. Flechas blancas señalan una zona más clara en la parte de atrás de la médula espinal.',
      pie: 'Hasta dónde puede llegar una falta de B12 que nadie buscó. Es una resonancia del cuello de otra paciente, de 37 años, que no llegó ahí por la metformina. A la izquierda, de perfil. A la derecha, un corte transversal. Las flechas señalan la zona dañada de la médula, por donde viaja la sensibilidad. Había comenzado con adormecimiento en las piernas.',
      credito: { fuente: 'Zhang Y, Luo H, Wang X, et al. BMC Psychiatry. 2023;23:129, figura 1', url: 'https://doi.org/10.1186/s12888-023-04631-0', licencia: 'CC BY 4.0', cambios: '' },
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
        'Empecemos por lo más frecuente. Náuseas, diarrea, dolor de estómago y poco apetito aparecen sobre todo al iniciar. En la mayoría de los casos se resuelven solos [1]. ¿Qué tan frecuente es? En un ensayo, tuvo molestias relacionadas con el tratamiento el **28 %** de quienes tomaron metformina. Con placebo fue el **15 %**. La más común fue la diarrea [2]. Míralo al revés: la mayoría no tuvo problemas.',
        'Para ayudar tienes tres herramientas, en este orden. Primera, tomarla con comida. Segunda, volver al escalón anterior de la dosis. Tercera, subir más despacio.',
        'Hay una cuarta, la tableta de liberación prolongada, y conviene no prometer demasiado. En un ensayo que cita la guía KDIGO, las molestias digestivas fueron casi iguales con las dos: cerca de 24 de cada 100 personas con la inmediata y 22 con la prolongada [3]. Cuando se reunieron varios estudios, solo bajó la mala digestión [4].',
        'Y pon atención al calendario, porque el momento también informa. Si la diarrea aparece **después de meses o años de tolerarla bien**, y con la misma dosis, no culpes a la metformina sin más. Pregunta por medicamentos nuevos, infecciones, pérdida de peso o sangre en las heces. Y remite.',
      ],
    },
    {
      titulo: 'La vitamina B12 baja en silencio',
      parrafos: [
        'Volvamos a Marta: ocho años con metformina y hormigueo en los pies. ¿Es el azúcar? Puede ser. Pero hay otra causa que nadie le ha buscado.',
        'En 2022, la agencia reguladora británica cambió su advertencia. Ahora considera la falta de B12 un **efecto adverso frecuente** de la metformina: puede afectar hasta a 1 de cada 10 personas. El riesgo sube con la dosis y con los años. También sube si la dieta no tiene alimentos de origen animal, o si la persona toma omeprazol y medicamentos parecidos [5].',
        'La evidencia más sólida viene de un ensayo con placebo que duró algo más de cuatro años. Con metformina, la B12 quedó un 19 % más baja. Y por cada 100 personas tratadas hubo 7 casos más de deficiencia [6].',
        'Ahora, lo que de verdad importa en el mostrador. El hormigueo por falta de B12 se parece mucho al de la neuropatía diabética. La diferencia es que **tiene tratamiento**. Y si se demora, puede dejar secuelas [5].',
        '¿Qué propones entonces? Medirla cuando hay síntomas, como anemia o una neuropatía nueva. Considerar controles periódicos si hay factores de riesgo [5]. Y vigilarla después de cuatro años de tratamiento, como sugiere KDIGO [3]. Si está baja, se corrige la B12 y **la metformina continúa**, mientras se tolere y no haya contraindicación [5].',
      ],
    },
    {
      titulo: 'Acidosis láctica: rara, grave y casi siempre con un detonante',
      parrafos: [
        'Este es el efecto que más asusta, así que vamos a entenderlo bien. La metformina no se transforma en el cuerpo: sale por el riñón tal como entró [3]. Si el riñón falla de golpe, se acumula. Ese es el primer fallo.',
        'Faltan otros dos. El cuerpo produce más lactato cuando a los tejidos les falta oxígeno. Y el hígado, que normalmente lo limpia, puede no lograrlo. Cuando esos fallos se juntan, aparece el problema.',
        'Por eso los casos se concentran en situaciones que puedes reconocer: el riñón que empeora de pronto, una enfermedad del corazón o del pulmón, una infección generalizada, una falla del hígado y el **consumo excesivo de alcohol** [1]. Con el riñón conservado, o moderadamente reducido, es muy rara. Son de 3 a 10 casos al año por cada cien mil personas. Cuesta distinguirlo de lo que ocurre en la diabetes en general [8].',
        '¿Cómo se ve? Al principio, como cualquier malestar: dolor de estómago, calambres, mucha debilidad. El signo que debe preocuparte es la **respiración rápida y profunda**, como si a la persona le faltara el aire sin haber corrido. Ante la sospecha, deja la metformina y va a urgencias de inmediato [1]. No se espera a ver si mejora.',
        'Mira también el resto de la fórmula. Los antiinflamatorios, los diuréticos y varios medicamentos para la presión pueden reducir la función del riñón, sobre todo juntos y con deshidratación [1]. A veces la pieza que faltaba es un ibuprofeno de venta libre.',
      ],
    },
    {
      titulo: 'Enfermedad aguda: pausar hoy, reiniciar con condiciones',
      parrafos: [
        '¿Qué le dices a Rosa, la del vómito? Que hoy no la tome. Con vómito o diarrea intensos, fiebre o muy poco líquido, la ficha técnica indica **interrumpir la metformina de forma temporal** y contactar a un profesional [1]. No hay que esperar el resultado de la creatinina para hacer la pausa.',
        'Pero una buena indicación tiene dos partes: cuándo parar y cuándo volver. Esta es una regla práctica. Se reinicia cuando la persona lleva uno o dos días comiendo y bebiendo normal. Si la enfermedad fue intensa, si ya tenía enfermedad renal o si toma diuréticos, primero se repite la creatinina.',
        'Y pausar no es quedarse sin plan. Esos días se mide la glucosa con más frecuencia y se acuerda a quién llamar si sube. Si usa insulina, **no debe suspenderla por su cuenta**.',
      ],
    },
    {
      titulo: 'Contraste yodado: dos fuentes serias que no coinciden',
      parrafos: [
        'Ahora Julio, el de la tomografía. Aclaremos algo primero: el contraste no reacciona con la metformina. La preocupación es indirecta. Si el contraste daña el riñón, la metformina se acumula.',
        'La ficha europea lo resuelve con una sola regla para el contraste que va a la sangre. Se suspende antes o en el momento de la prueba. Y se reinicia **después de 48 horas**, con la función del riñón revisada y estable [1].',
        'El Colegio Americano de Radiología es menos estricto. Si la tasa de filtración es de **30 o más**, no hay una lesión reciente del riñón y el contraste es intravenoso, no pide suspenderla. Tampoco pide repetir la creatinina. Reserva la pausa de 48 horas para tres situaciones: filtración menor de 30, lesión renal aguda y ciertos cateterismos que pueden enviar émbolos al riñón [9]. Un análisis de seis estudios no encontró más daño al continuarla. Sus propios autores advierten que la calidad de esos estudios es limitada [10].',
        '¿Y tú qué haces en la farmacia? **Sigues el protocolo de la institución** que hará el examen, porque ella responde por esa persona. Lo que no respalda ninguna de las dos fuentes es lo que dijo el vecino de Julio: suspenderla dos días antes, por rutina.',
      ],
    },
    {
      titulo: 'Cirugía: el día de la operación no se toma',
      parrafos: [
        'Con la cirugía hay más acuerdo. La Asociación Americana de Diabetes recomienda **omitir la metformina el día de la operación** o del procedimiento [11]. La ficha técnica coincide para la anestesia general, espinal o epidural. Se reinicia pasadas 48 horas o cuando la persona vuelve a comer, siempre con el riñón estable [1].',
        'Aprovecha esa conversación para revisar los demás medicamentos para la diabetes. Hay uno que se pasa por alto con facilidad: los inhibidores de SGLT2. Esos no se suspenden el mismo día, sino tres o cuatro días antes [11]. Tendrán su propia clase.',
        'Recojamos las tres llamadas. Rosa pausa hoy y sabe cuándo volver. Julio sigue lo que le indique el centro donde le harán el examen. Y Marta necesita que le midan la vitamina B12.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Personas con vitamina B12 baja o en el límite',
      alt: 'A los cinco años, la vitamina B12 estaba baja o en el límite en el doble de personas con metformina que con placebo. A los trece, la diferencia era menor.',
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
      alt: 'Cada pausa tiene su momento de suspender y su condición para volver: comer y beber normal, o 48 horas con la función del riñón estable.',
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
