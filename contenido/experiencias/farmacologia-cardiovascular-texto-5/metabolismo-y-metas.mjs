/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Sethi 2026 (comparación de las guías de lípidos y sus metas) y
 * Balasooriya 2026 (encuesta INTERASPIRE, incluye Colombia). Fichas técnicas en CIMA:
 * atorvastatina Cinfa y Leqvio. Casos de las imágenes: Young 2022 y Chamli 2023.
 *
 * NO se abrieron: el texto original de las guías ESC/EAS 2019 ni su actualización de 2025;
 * las metas se citan a través de la comparación publicada en Global Heart.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Introducción a la unidad: metabolismo lipídico y metas de colesterol LDL',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Empieza la última unidad y trata del colesterol. Antes de hablar de estatinas conviene entender dos cosas: qué hace el colesterol malo dentro de la arteria y por qué una misma cifra significa cosas distintas en dos personas. Con eso vas a poder explicar, en treinta segundos y en el mostrador, por qué a alguien le bajan la meta aunque se sienta perfecto.' },
  objetivo: 'El objetivo de esta clase es que expliques cómo se transporta el colesterol, por qué el LDL daña la arteria y cómo se fija la meta de cada persona.',
  gancho: {
    titulo: 'Dos resultados, el mismo número',
    texto: 'Hoy llegan dos personas con el mismo examen: colesterol LDL en 100. Zoraida tiene 44 años, ningún antecedente y vino por una gripa. Don Baldomero tiene 68, un infarto hace ocho meses y dos stents. A ella el médico le dijo que estaba bien. A él le subieron la dosis de atorvastatina y le agregaron otra tableta. Don Baldomero está molesto: «Si tengo el mismo número que ella, ¿por qué a mí me llenan de pastillas?». Es una buena pregunta. Vamos a responderla.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/xantoma-en-el-tendon-de-aquiles.webp', ancho: 714, alto: 459,
      alt: 'Parte de atrás de los dos tobillos de una persona, con bultos grandes y redondeados sobre los tendones de Aquiles.',
      pie: 'Mira los dos tendones de Aquiles: están abultados. No es una lesión de deporte, es colesterol depositado en el tendón. Se llama xantoma y aparece cuando el colesterol lleva años muy alto. Es de una mujer de 67 años con hipercolesterolemia familiar en su forma más grave.',
      credito: { fuente: 'Young L, Brown EE, Martin SS. JACC Case Rep. 2022;4(23):101666, figura 3', url: 'https://doi.org/10.1016/j.jaccas.2022.10.005', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/arco-corneal-por-colesterol.webp', ancho: 714, alto: 693,
      alt: 'Primer plano de un ojo con un anillo blanquecino en el borde de la parte de color.',
      pie: 'Ese anillo claro alrededor del iris es grasa depositada en la córnea. Se llama arco corneal. En una persona mayor es común y no dice mucho. Antes de los 45 años sí apunta a una hipercolesterolemia familiar. Es la misma mujer de la imagen anterior.',
      credito: { fuente: 'Young L, Brown EE, Martin SS. JACC Case Rep. 2022;4(23):101666, figura 2', url: 'https://doi.org/10.1016/j.jaccas.2022.10.005', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/xantomas-en-rodillas-y-codos.webp', ancho: 709, alto: 572,
      alt: 'Cuatro fotos: bultos amarillentos en las rodillas, un grupo de nódulos en un codo, un ojo con anillo claro y una vista con lente de aumento del tejido amarillo.',
      pie: 'Una niña de quince años con la forma más grave de hipercolesterolemia familiar. En A, placas amarillas en las rodillas. En B, nódulos en el codo. En C, el anillo en el ojo. En D, la misma lesión vista con lente de aumento. Llegó a dermatología por las manchas, no por el corazón.',
      credito: { fuente: 'Chamli A, Zaouak A, Frioui R, et al. Clin Case Rep. 2023;11(3):e7024, figura 1', url: 'https://doi.org/10.1002/ccr3.7024', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si el colesterol es necesario para vivir, ¿por qué se trata como un enemigo?', respuesta: 'Porque el problema no es el colesterol en sí, sino cuánto hay circulando y cuánto tiempo lleva ahí. Lo que sobra se mete en la pared de la arteria.' },
    { pregunta: '¿Por qué dos personas con la misma cifra reciben tratamientos distintos?', respuesta: 'Porque la meta depende del riesgo de cada una. Quien ya tuvo un infarto necesita cifras mucho más bajas que alguien sin ningún antecedente.' },
  ],
  objetivos: [
    'Describir cómo viajan las grasas en la sangre y qué hacen el LDL y el HDL.',
    'Explicar por qué el daño depende de la cifra y del tiempo acumulado.',
    'Relacionar el riesgo de una persona con su meta de colesterol LDL.',
    'Reconocer las señales de una hipercolesterolemia familiar.',
  ],
  conceptos: [
    { icono: 'Truck', termino: 'Lipoproteína', definicion: 'Paquete que transporta grasas por la sangre. Por fuera lleva proteínas, porque la grasa sola no viaja en agua.' },
    { icono: 'AlertTriangle', termino: 'Colesterol LDL', definicion: 'El que lleva colesterol hacia los tejidos. Cuando sobra, entra en la pared de la arteria. Es el objetivo del tratamiento [1].' },
    { icono: 'HeartPulse', termino: 'Aterosclerosis', definicion: 'Acumulación de grasa e inflamación dentro de la pared arterial, que forma una placa y estrecha el paso.' },
    { icono: 'Dna', termino: 'Hipercolesterolemia familiar', definicion: 'Enfermedad genética que mantiene el colesterol muy alto desde el nacimiento [2].' },
    { icono: 'Target', termino: 'Meta de colesterol LDL', definicion: 'Cifra a la que se quiere llegar, según el riesgo de esa persona [1].' },
  ],
  mapa: {
    centro: 'Colesterol y arteria',
    ramas: [
      { titulo: 'Cómo viaja', icono: 'Truck', nodos: ['LDL lleva', 'HDL devuelve', 'Triglicéridos aparte'] },
      { titulo: 'Qué daña', icono: 'AlertTriangle', nodos: ['Cuánto hay', 'Cuántos años', 'Inflamación de la placa'] },
      { titulo: 'Quién corre más riesgo', icono: 'Users', nodos: ['Infarto o ataque cerebral previos', 'Diabetes', 'Enfermedad del riñón', 'Hipercolesterolemia familiar'] },
      { titulo: 'Hasta dónde bajar', icono: 'Target', nodos: ['Riesgo muy alto: lo más bajo', 'Bajar al menos a la mitad', 'Combinar si no alcanza'] },
    ],
  },
  secciones: [
    {
      titulo: 'Camiones por una carretera',
      parrafos: [
        'Las grasas no se disuelven en agua, y la sangre es casi toda agua. Para viajar necesitan un transporte. Ese transporte son las **lipoproteínas**: un paquete con grasa adentro y proteínas por fuera.',
        'Imagina una carretera con dos tipos de camiones. Unos llevan carga del hígado hacia los tejidos: son las **LDL**, el llamado colesterol malo. Otros recogen lo que sobra y lo devuelven al hígado: son las **HDL**, el colesterol bueno.',
        'Hay un tercer grupo, los **triglicéridos**, que son la grasa de reserva y la que llega con la comida. Suben mucho con el alcohol, el azúcar y la diabetes sin control. Cuando están muy altos pueden inflamar el páncreas.',
        'Hay un detalle que conviene tener claro. Lo que entra en la pared de la arteria son **partículas**, no gramos de grasa [1]. Por eso dos personas con el mismo colesterol LDL pueden tener riesgos distintos: lo que cuenta es cuántos paquetes circulan. Cuando los triglicéridos están altos, el número de paquetes se calcula mejor con el colesterol no HDL, que es el total menos el bueno.',
        'El colesterol en sí no es malo. Con él el cuerpo fabrica membranas, hormonas y vitamina D. El problema aparece cuando hay más camiones de los que la carretera necesita.',
      ],
    },
    {
      titulo: 'Cómo una cifra se vuelve una placa',
      parrafos: [
        'Cuando hay demasiadas partículas de LDL, algunas se meten debajo del recubrimiento interno de la arteria. Allí quedan atrapadas y se oxidan.',
        'El cuerpo responde como ante una infección: manda células de defensa. Esas células se comen la grasa, se llenan y se quedan. Así nace la **placa**: grasa, células y una tapa de tejido que la cubre.',
        'La placa crece despacio, durante años, sin doler. Puede estrechar la arteria y causar angina. Pero lo más peligroso no es el estrechamiento. Es que la tapa se rompa. Entonces se forma un coágulo de golpe, y eso es un infarto.',
        'Una parte del colesterol la fabrica el propio hígado y otra llega con la comida. Por eso la alimentación ayuda, pero muchas veces no alcanza: el hígado sigue produciendo. En la hipercolesterolemia familiar pasa algo distinto todavía: el hígado no logra retirar de la sangre lo que ya circula [2].',
        'Aquí está la idea que explica todo lo demás. El daño depende de **cuánto LDL hay y de cuántos años lleva ahí**. Por eso las guías actuales insisten en empezar antes, bajar más y mantenerlo bajo mucho tiempo [1].',
        'Las imágenes de esta clase muestran el extremo visible de ese proceso: cuando el colesterol se desborda, se deposita en los tendones, en la piel y en el ojo.',
      ],
    },
    {
      titulo: 'La misma cifra, dos significados',
      parrafos: [
        'Volvamos a Zoraida y a don Baldomero. Los dos tienen el LDL en 100. ¿Por qué el tratamiento es distinto?',
        'Porque la pregunta no es «¿cuánto tengo?», sino «¿cuánto riesgo tengo de que me pase algo en los próximos años?». Esa es la lógica de las guías [1].',
        'Zoraida no tiene enfermedad conocida, es joven y no fuma. Su riesgo es bajo. Para ella la prioridad es la alimentación, el ejercicio y repetir el control.',
        'Don Baldomero ya tuvo un infarto. Su arteria ya habló. Está en el grupo de **riesgo muy alto**, y ahí las guías buscan el colesterol LDL **por debajo de 55 miligramos por decilitro**, y además que baje al menos a la mitad del valor inicial [1]. Su 100 no es un buen número: está casi al doble de su meta.',
        'Las guías europeas, las estadounidenses y las de otros países difieren en detalles, pero coinciden en lo esencial: cuanto más alto es el riesgo, más bajo debe quedar el colesterol LDL, y conviene lograrlo pronto [1]. Para el nivel más extremo de riesgo, varias ya hablan de bajar incluso de 40 [1].',
      ],
    },
    {
      titulo: 'Las señales que se ven por fuera',
      parrafos: [
        'Casi siempre el colesterol alto no se siente ni se ve. Hay una excepción: cuando es muy alto y viene de familia.',
        'Vale la pena detenerse aquí, porque es el tipo de hallazgo que un farmacéutico puede ver antes que nadie. La persona viene por otra cosa, se arremanga, y ahí están los bultos. Nadie se los había mirado.',
        'La **hipercolesterolemia familiar** es un problema genético. El hígado no retira bien el LDL de la sangre, y la persona nace con cifras altísimas. No es rara: hay que buscarla.',
        'Deja huellas que puedes ver sin ningún examen. **Bultos en los tendones**, sobre todo en el de Aquiles y en los nudillos. **Placas amarillas** en codos, rodillas o párpados. Y un **anillo claro en el borde del iris**, que antes de los 45 años es específico de esta enfermedad, mientras que en una persona mayor es común y poco informativo [3].',
        'Hay otra señal que no se ve pero se pregunta: infartos o muertes súbitas tempranas en la familia, antes de los 55 años en hombres o de los 60 en mujeres.',
        'Si ves algo de eso, no se trata de alarmar. Se trata de decir una frase: «Esto conviene que lo revise su médico, y también sus hermanos y sus hijos». En el caso de la imagen, la niña de quince años llegó a dermatología por unas manchas en las rodillas.',
      ],
    },
    {
      titulo: 'Del laboratorio al mostrador',
      parrafos: [
        'Un dato para que no te sorprenda: la mayoría de las personas de alto riesgo **no está en su meta**. Eso lo muestran los registros de varios países [1].',
        'En una encuesta a médicos de siete países, entre ellos Colombia, alrededor de 6 de cada 10 decían buscar menos de 55 en quien tiene enfermedad coronaria [4]. Es la meta correcta, pero no es unánime. Y el acceso a los medicamentos nuevos variaba muchísimo de un país a otro [4].',
        'Ese dato no es un reproche a nadie. Muestra que el problema casi nunca es el diagnóstico, sino el seguimiento: la dosis que no se subió, el control que no se repitió, la tableta que se dejó sin avisar.',
        'Tu papel empieza ahí. Cuando alguien te muestre un resultado, no mires solo el número: pregunta por el antecedente. ¿Infarto? ¿Ataque cerebral? ¿Diabetes? ¿Enfermedad del riñón? Eso cambia la lectura.',
        'Hay una pregunta que ordena la conversación: **¿esta persona ya tuvo un evento?** Si la respuesta es sí, su meta es de las más bajas y el tratamiento casi nunca es una sola tableta. Si es no, el médico calcula su riesgo con la edad, la presión, el cigarrillo, la diabetes y los antecedentes de familia.',
        'Y hay una frase que vas a repetir mucho: **«no es para el colesterol, es para la arteria»**. Mucha gente abandona la estatina porque «ya se le normalizó el examen». La meta no es normalizar un papel. Es evitar el siguiente infarto.',
        'A don Baldomero le explicas justo eso. Que su cifra es la misma que la de Zoraida, pero su arteria no. Que en él se busca menos de 55 porque ya hubo un evento, y que por eso se suben dosis y se combinan medicamentos. Se queda pensando y dice: «O sea que no es por el examen, es por lo que ya me pasó». Exacto.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Quién lleva qué',
      alt: 'El LDL lleva colesterol a los tejidos, el HDL lo devuelve al hígado y los triglicéridos son grasa de reserva.',
      columnas: ['Transporte', 'Qué hace', 'Qué significa que esté alto'],
      filas: [
        ['**LDL**', 'Lleva colesterol del hígado a los tejidos', 'Más partículas entrando en la pared de la arteria'],
        ['HDL', 'Devuelve colesterol al hígado', 'Se asocia con menos riesgo; subirlo con medicamentos no ha demostrado beneficio'],
        ['Triglicéridos', 'Grasa de reserva y de la comida', 'Se relaciona con alcohol, azúcar y diabetes; muy altos, inflaman el páncreas'],
        ['Colesterol no HDL', 'Todo el colesterol que puede dañar', 'Es útil cuando los triglicéridos están altos'],
      ],
      fuente: 'elaborado para la clase; las metas y el papel del LDL siguen la comparación de guías publicada en 2026 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'A dónde hay que llegar',
      alt: 'Cuanto mayor es el riesgo, más bajo debe quedar el colesterol LDL: menos de 55 en riesgo muy alto y menos de 40 en riesgo extremo.',
      columnas: ['Situación de la persona', 'Hacia dónde apuntan las guías', 'Qué se usa'],
      filas: [
        ['Infarto, ataque cerebral o enfermedad de las arterias', '**Menos de 55 mg/dL** y bajar al menos a la mitad', 'Estatina potente, casi siempre con otro medicamento'],
        ['Riesgo extremo, con eventos repetidos', 'Varias guías bajan a **menos de 40**', 'Combinación desde el comienzo'],
        ['Diabetes o enfermedad del riñón, según la gravedad', 'Metas intermedias, individualizadas', 'Estatina y, si no alcanza, combinación'],
        ['Sin enfermedad y con riesgo bajo', 'No hay una cifra única', 'Alimentación, ejercicio y control'],
      ],
      nota: 'Las cifras provienen de la comparación de guías europeas, estadounidenses, de India y del panel internacional [1]. En Colombia, confirma con la guía vigente del Ministerio de Salud y con lo que indique el médico tratante.',
      fuente: 'Sethi y colaboradores, Global Heart, 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Tres señales que valen una remisión',
      texto: 'Bultos en los tendones, placas amarillas en la piel o un anillo claro en el ojo antes de los 45 años. Con cualquiera de ellas, pide perfil de lípidos y valoración médica, y pregunta por la familia.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Lo que pasa en la arteria, año tras año',
      alt: 'El LDL entra en la pared, se oxida, lo rodean células de defensa, crece una placa y, si la tapa se rompe, se forma un coágulo.',
      hitos: [
        { cuando: 'Años sin síntomas', titulo: 'Entra el LDL', texto: 'Las partículas que sobran se cuelan bajo el recubrimiento interno.', tono: 'normal' },
        { cuando: 'Meses a años', titulo: 'Llega la inflamación', texto: 'Las células de defensa se llenan de grasa y se quedan ahí.', tono: 'alerta' },
        { cuando: 'Años', titulo: 'Crece la placa', texto: 'Puede estrechar la arteria y dar angina con el esfuerzo.', tono: 'alerta' },
        { cuando: 'En minutos', titulo: 'Se rompe la tapa', texto: 'Se forma un coágulo. Eso es el infarto.', tono: 'alto' },
        { cuando: 'Con tratamiento', titulo: 'Se estabiliza', texto: 'Bajar el LDL frena el crecimiento y hace la tapa más resistente.', tono: 'bien' },
      ],
      fuente: 'elaborado para la clase, con el marco de la comparación de guías de 2026 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Alguien te dice: «Me cuido hace tres meses y mi colesterol bajó, ya puedo dejar la pastilla». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que sí, porque el examen ya está en el rango normal del laboratorio.', correcta: false, retro: 'El rango del laboratorio no es su meta. Y si suspende, el colesterol vuelve a subir en semanas.' },
        { texto: 'Que el daño depende de los años acumulados, y que esa decisión la toma su médico.', correcta: true, retro: 'La idea de las guías es bajar y mantener bajo mucho tiempo [1]. Suspender borra lo ganado.' },
        { texto: 'Que la deje y repita el examen en seis meses.', correcta: false, retro: 'Seis meses sin tratamiento en alguien que lo necesita es tiempo perdido, y nadie vigila mientras tanto.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un hombre de 38 años viene por otra cosa y le notas un anillo claro en el borde del iris. ¿Qué haces?',
      opciones: [
        { texto: 'Nada, porque ese anillo en el ojo es un hallazgo normal con la edad.', correcta: false, retro: 'Es común en personas mayores. Antes de los 45 años, no.' },
        { texto: 'Le sugieres un perfil de lípidos y le preguntas por infartos en su familia.', correcta: true, retro: 'Es una de las señales de hipercolesterolemia familiar [2], y el hallazgo también sirve para estudiar a sus parientes.' },
        { texto: 'Le recomiendas una dieta sin grasa y control en un año.', correcta: false, retro: 'Si hay una causa genética, la dieta sola no alcanza, y un año es demasiado tiempo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la atorvastatina', texto: 'Para qué sirve, cuidados e interacciones de la estatina más usada en Colombia.', boton: 'Consultar la ficha', ruta: '/vademecum/atorvastatina' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas sobre los medicamentos del corazón, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'Leer un perfil de lípidos sin perderse',
    enunciado: 'Doña Herminia, de 61 años, con diabetes tipo 2, trae su examen: colesterol total 232, LDL 148, HDL 42 y triglicéridos 210. No ha tenido infarto. Pregunta cuál número es el importante.',
    pasos: [
      { titulo: 'Empieza por el LDL', accion: 'Le señalas el 148 y le explicas que ese es el que daña la arteria.', porque: 'Es el objetivo de casi todo el tratamiento [1].' },
      { titulo: 'Mira el contexto, no solo la cifra', accion: 'Anotas que tiene diabetes desde hace años.', porque: 'La diabetes sube el riesgo y, con él, baja la meta.' },
      { titulo: 'Fíjate en los triglicéridos', accion: 'Le preguntas si ayunó y cómo está su control de azúcar.', porque: 'Suben con el azúcar alto, el alcohol y la comida reciente.' },
      { titulo: 'No persigas el HDL', accion: 'Le explicas que no existe una pastilla que lo suba y eso baje el riesgo.', porque: 'Subirlo con medicamentos no ha demostrado beneficio.' },
      { titulo: 'Cierra con lo que sigue', accion: 'Le dices que su médico definirá la meta y el tratamiento, y que lleve este examen a la consulta.', porque: 'La meta depende del riesgo total, y eso lo valora quien la atiende.' },
    ],
    conclusion: 'No hizo falta explicarle cinco números. Bastó uno, su contexto y una frase: el objetivo es la arteria, no el papel.',
  },
  practica: {
    titulo: 'La familia de Bernardo', objetivo: [4,3],
    enunciado: 'Bernardo tiene 41 años y vino por un dolor de espalda. Cuenta, de paso, que su papá murió de un infarto a los 49 y que a él le dijeron «el colesterol alto» hace años, sin tratamiento. Le notas unos bultos duros en los tendones de los dos tobillos. Dice que cree que es por jugar fútbol.',
    preguntas: ['¿Qué sospechas?', '¿Qué dos datos la apoyan?', '¿Qué haces y qué le dices?'],
    pistas: ['Piensa en lo que se hereda.', 'Uno lo ves, el otro te lo contó.', 'No es solo él.'],
    solucion: [
      '**Hipercolesterolemia familiar.** Es un problema genético que mantiene el colesterol muy alto desde el nacimiento.',
      '**Los xantomas y la historia familiar.** Los bultos en los tendones son depósitos de colesterol [2], y la muerte de su padre antes de los 55 años refuerza la sospecha.',
      '**Lo remites con un perfil de lípidos.** Le explicas que esos bultos probablemente no son del fútbol, y que si se confirma, sus hermanos y sus hijos también deben revisarse. No le anuncias un diagnóstico: le abres la puerta.',
    ],
  },
  caso: {
    titulo: 'La meta de don Baldomero', objetivo: [4],
    contexto: 'Don Baldomero tuvo un infarto hace ocho meses y tiene dos stents. Su colesterol LDL está en 100 con atorvastatina. Viene a decirte que su vecina, sin ningún antecedente, tiene el mismo valor y no toma nada. Quiere suspender la estatina.',
    pregunta: '¿Qué le explicas?',
    opciones: [
      { texto: 'Que tiene razón: con el mismo número, el tratamiento debería ser el mismo.', correcta: false, retro: 'La cifra se interpreta según el riesgo. Él ya tuvo un evento; su vecina no.' },
      { texto: 'Que en su caso la meta es mucho más baja y por eso le ajustan el tratamiento.', correcta: true, retro: 'En riesgo muy alto se busca menos de 55 y bajar al menos a la mitad del valor inicial [1]. Su 100 está lejos.' },
      { texto: 'Que puede bajar la dosis a la mitad y repetir el examen en seis meses.', correcta: false, retro: 'Eso lo aleja de la meta y nadie lo decidió clínicamente.' },
      { texto: 'Que el examen ya no importa porque tiene stents.', correcta: false, retro: 'Importa más que antes. Los stents no quitan la enfermedad de la arteria.' },
    ],
  },
  errores: [
    { error: 'Leer el perfil de lípidos solo contra el rango del laboratorio.', correccion: 'El rango no es la meta. La meta depende del riesgo de la persona [1].' },
    { error: 'Pensar que sin síntomas no hay enfermedad.', correccion: 'La placa crece durante años en silencio.' },
    { error: 'Buscar subir el colesterol bueno con medicamentos.', correccion: 'Esa estrategia no ha demostrado reducir eventos. El objetivo es el LDL.' },
    { error: 'Explicar el tratamiento como «para normalizar el examen».', correccion: 'Se trata de evitar el siguiente infarto, y eso exige mantenerlo bajo durante años.' },
    { error: 'Ver bultos en los tendones y pensar en lesión deportiva.', correccion: 'Son una señal de hipercolesterolemia familiar [2]: ameritan perfil de lípidos y revisión de la familia.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace el colesterol LDL?', respuesta: 'Lleva colesterol del hígado a los tejidos. Cuando sobra, entra en la pared de la arteria.' },
    { objetivo: 1, pregunta: '¿Qué son los triglicéridos?', respuesta: 'La grasa de reserva y la de la comida. Muy altos, pueden inflamar el páncreas.' },
    { objetivo: 2, pregunta: '¿De qué depende el daño de la arteria?', respuesta: 'De cuánto colesterol LDL hay y de cuántos años lleva circulando alto.' },
    { objetivo: 3, pregunta: '¿Qué meta buscan las guías en riesgo muy alto?', respuesta: 'Menos de 55 miligramos por decilitro, y bajar al menos a la mitad del valor inicial.' },
    { objetivo: 4, pregunta: 'Nombra dos señales visibles de hipercolesterolemia familiar.', respuesta: 'Bultos de colesterol en los tendones y un anillo claro en el ojo antes de los 45 años.' },
    { objetivo: 4, pregunta: '¿Por qué importa la familia en este diagnóstico?', respuesta: 'Porque es genético: hermanos, hijos y padres pueden tenerlo sin saberlo.' },
  ],
  resumen: [
    'El **LDL** es el transporte que daña la arteria. El objetivo del tratamiento es bajarlo.',
    'El daño depende de **cuánto y por cuántos años**. Por eso se empieza temprano y no se suspende.',
    'La **meta depende del riesgo**: en riesgo muy alto se busca menos de 55 y bajar al menos a la mitad.',
    'Bultos en los tendones, placas amarillas o anillo en el ojo antes de los 45 años: piensa en **hipercolesterolemia familiar** y estudia a la familia.',
    'En el mostrador: no es para el examen, es para la arteria.',
  ],
  referencias: [
{ cita: 'Sethi Y, Mahajan K, Banach M. Global Lipid Guidelines: More Aligned Than They Appear. Glob Heart. 2026;21(1):41.', url: 'https://doi.org/10.5334/gh.1559' },
    { cita: 'Chamli A, Zaouak A, Frioui R, Fenniche S, Hammami H. Familial homozygous hypercholesterolemia with arcus cornea and xanthomas: A rare but serious entity. Clin Case Rep. 2023;11(3):e7024.', url: 'https://doi.org/10.1002/ccr3.7024' },
    { cita: 'Young L, Brown EE, Martin SS. Homozygous Familial Hypercholesterolemia: Luck Meets Opportunity Meets Knowledge. JACC Case Rep. 2022;4(23):101666.', url: 'https://doi.org/10.1016/j.jaccas.2022.10.005' },
    { cita: 'Balasooriya CM, Jennings C, Kenny E, De Bacquer D, Ray KK, Corry JP, et al. Lipid management and cardiovascular risk assessment: Physician perspectives from seven countries across five WHO Regions - insights from the INTERASPIRE study. Am J Prev Cardiol. 2026;25:101576.', url: 'https://doi.org/10.1016/j.ajpc.2026.101576' },
  ],
  keywords: ['metabolismo lipídico', 'colesterol LDL', 'metas de colesterol', 'hipercolesterolemia familiar', 'xantomas tendinosos', 'arco corneal', 'aterosclerosis', 'perfil de lípidos'],
};
