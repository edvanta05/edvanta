/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Fichas técnicas en CIMA: Ezetimiba Cinfa (4.1 y 4.2), Nilemdo con ácido bempedoico (4.1, 4.2,
 * 4.4 y los resultados de CLEAR Outcomes en 5.1), Repatha con evolocumab (4.1 y 4.2) y Leqvio
 * con inclisirán (4.1, 4.2 y 5.1). Texto en PubMed Central: Sethi 2026 (estrategia de las guías)
 * y Balasooriya 2026 (acceso desigual a estas terapias, con datos de Colombia).
 *
 * NO se abrieron: los ensayos IMPROVE-IT, FOURIER ni ODYSSEY; las cifras que se citan provienen
 * de las fichas técnicas.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Terapias no estatínicas: ezetimiba, ácido bempedoico, iPCSK9 e inclisirán',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Ya sabes qué hace una estatina y hasta dónde llega. Hoy vas a ver qué se hace cuando no alcanza o cuando la persona no la tolera. Son cuatro opciones con mecanismos distintos, precios distintos y formas de aplicarse muy distintas: desde una tableta diaria hasta una inyección cada seis meses.' },
  objetivo: 'El objetivo de esta clase es que expliques qué hace cada terapia no estatínica, cuánto baja el colesterol LDL y en quién tiene sentido proponerla.',
  gancho: {
    titulo: 'La carta que no entendió',
    texto: 'Don Ezequiel tiene 70 años, dos infartos y toma rosuvastatina en dosis alta con ezetimiba. Su último colesterol LDL fue 92, lejos de su meta. El cardiólogo le entregó una carta para la EPS pidiendo un medicamento que se inyecta cada seis meses. Él llega con la carta en la mano, asustado: «¿Me van a poner quimioterapia?». No sabe qué le recetaron, ni por qué, ni para cuánto tiempo. ¿Qué le explicas?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/coronaria-antes-y-despues-del-stent.webp', ancho: 750, alto: 375,
      alt: 'Dos imágenes de la misma arteria del corazón: en la primera el paso está interrumpido y en la segunda la sangre circula de nuevo.',
      pie: 'A la izquierda, una arteria del corazón tapada por un trombo. A la derecha, la misma arteria después del stent. Quien pasa por esto queda en el grupo de riesgo más alto, y es en estas personas donde más se usan las terapias de hoy. Es otro paciente, no don Ezequiel.',
      credito: { fuente: 'Yamaguchi S, Shimabukuro M. Cureus. 2022;14(12):e32768, figura 1', url: 'https://doi.org/10.7759/cureus.32768', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/arteria-coronaria-con-placa.webp', ancho: 750, alto: 559,
      alt: 'Corte de una arteria del corazón teñida y vista al microscopio; el hueco por donde pasa la sangre está reducido por varias placas numeradas.',
      pie: 'Una arteria del corazón cortada como una rodaja. El hueco por donde pasa la sangre quedó estrecho por varias placas de edades distintas. La marcada con el I tiene un centro muerto y una capa delgada encima. Es tejido donado, sin relación con estos medicamentos: muestra lo que se intenta frenar cuando se combinan tratamientos.',
      credito: { fuente: 'Lindeman JH, Hulsbos L, van den Bogaerdt AJ, et al. PLoS One. 2018;13(11):e0207943, figura 1', url: 'https://doi.org/10.1371/journal.pone.0207943', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si la estatina ya frena la fábrica de colesterol, ¿para qué sirve agregar otra cosa?', respuesta: 'Porque cada medicamento actúa en un punto distinto: uno frena la fábrica, otro bloquea la absorción y otro hace que el hígado retire más colesterol. Sumados, bajan mucho más.' },
    { pregunta: '¿Por qué un medicamento se inyecta cada seis meses y otro cada dos semanas?', respuesta: 'Porque uno es un anticuerpo que bloquea una proteína y el otro apaga la orden de fabricarla. Distinto mecanismo, distinta duración.' },
  ],
  objetivos: [
    'Describir el mecanismo de ezetimiba, ácido bempedoico, inhibidores de PCSK9 e inclisirán.',
    'Estimar cuánto baja el colesterol LDL cada opción.',
    'Reconocer en quién se indica cada una y qué se vigila.',
    'Explicarle a una persona, en lenguaje sencillo, qué le formularon y por qué.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'Ezetimiba', definicion: 'Bloquea la absorción del colesterol en el intestino. Se usa sola o con una estatina [1].' },
    { icono: 'Factory', termino: 'Ácido bempedoico', definicion: 'Frena la fabricación de colesterol un paso antes que la estatina. Se activa solo en el hígado, no en el músculo [2].' },
    { icono: 'Shield', termino: 'PCSK9', definicion: 'Proteína que destruye los receptores del hígado que retiran el colesterol LDL. Si se bloquea, quedan más receptores [3].' },
    { icono: 'Syringe', termino: 'Inclisirán', definicion: 'Apaga la orden genética de fabricar PCSK9 en el hígado. Se inyecta cada seis meses [4].' },
  ],
  mapa: {
    centro: 'Cuando la estatina no alcanza',
    ramas: [
      { titulo: 'En el intestino', icono: 'Filter', nodos: ['Ezetimiba', 'Tableta diaria', 'Se suma a la estatina'] },
      { titulo: 'En el hígado, antes', icono: 'Factory', nodos: ['Ácido bempedoico', 'No actúa en el músculo', 'Sube el ácido úrico'] },
      { titulo: 'Contra la PCSK9', icono: 'Shield', nodos: ['Evolocumab y alirocumab', 'Inyección cada 2 o 4 semanas', 'Bajan mucho el LDL'] },
      { titulo: 'Apagando la orden', icono: 'Syringe', nodos: ['Inclisirán', 'Dos dosis el primer año', 'Luego cada 6 meses'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro puertas distintas',
      parrafos: [
        'La estatina frena la fábrica de colesterol del hígado. Es muy eficaz, pero tiene un techo: cada vez que se duplica la dosis, el colesterol LDL baja solo un poco más. Por eso, cuando falta mucho para la meta, conviene **sumar otro mecanismo** en vez de subir y subir la dosis [5].',
        'La primera puerta está en el intestino. La **ezetimiba** bloquea la proteína que absorbe el colesterol de la comida y de la bilis [1]. Es una tableta al día, se puede tomar a cualquier hora, con o sin alimentos [1].',
        'La segunda está en el hígado, un paso antes de donde actúa la estatina. Es el **ácido bempedoico**. Tiene un detalle elegante: se activa por una enzima que existe en el hígado y no en el músculo [2]. Por eso se piensa en él cuando el músculo es el problema.',
        'La tercera y la cuarta apuntan a la misma proteína, la **PCSK9**. Esa proteína destruye los receptores con los que el hígado retira el colesterol LDL. Si hay menos PCSK9, hay más receptores y queda menos colesterol circulando [4].',
        'Los **inhibidores de PCSK9**, como el evolocumab, son anticuerpos: atrapan la proteína ya fabricada. El **inclisirán** hace otra cosa: le apaga al hígado la orden de fabricarla [4]. Por eso uno se pone cada dos o cuatro semanas y el otro, cada seis meses.',
      ],
    },
    {
      titulo: 'Cuánto baja cada uno',
      parrafos: [
        'La pregunta práctica es cuánto esperar. Las cifras cambian según el punto de partida y lo que ya esté tomando la persona.',
        'La **ezetimiba** sola baja poco, y su lugar natural es sumada a una estatina [1]. En personas con enfermedad coronaria y un síndrome coronario agudo previo, su ficha la autoriza para reducir el riesgo de nuevos eventos cuando se agrega a la estatina [1].',
        'El **ácido bempedoico** tiene algo que los demás no siempre tienen: un ensayo con desenlaces reales. En CLEAR Outcomes participaron casi catorce mil personas. Bajó el colesterol LDL un 20 por ciento frente a placebo a los seis meses. Y redujo los eventos cardiovasculares mayores: 11,7 contra 13,3 de cada cien [2].',
        'Los **inhibidores de PCSK9** son los más potentes en bajar el colesterol LDL y se usan sumados a la dosis máxima tolerada de estatina, o solos cuando esta no se tolera [3].',
        'El **inclisirán** baja alrededor de la mitad del colesterol LDL: entre 49 y 51 por ciento al mes o dos meses de la dosis, y a los seis meses sigue cerca del 53 [4]. Su calendario es cómodo: una dosis, otra a los tres meses y luego cada seis [4].',
        'Fíjate en algo importante: solo el ácido bempedoico y la ezetimiba tienen, en sus fichas, resultados de eventos citados así de directo. En los demás, la meta inmediata es el colesterol.',
      ],
    },
    {
      titulo: 'En quién tiene sentido',
      parrafos: [
        'Hay tres situaciones donde estos medicamentos aparecen.',
        'La primera: **la estatina no alcanza**. La persona está en su dosis máxima tolerada y sigue lejos de la meta. Es el caso más común, y el primer paso suele ser agregar ezetimiba [5].',
        'La segunda: **la estatina no se tolera**. Aquí entran el ácido bempedoico y, según el caso, los inhibidores de PCSK9 [2,3]. Antes de aceptar ese rótulo hay que estar seguros, y de eso trata la próxima clase.',
        'La tercera: **hipercolesterolemia familiar**. Cuando el colesterol nace alto, una sola tableta casi nunca basta. Las fichas de evolocumab e inclisirán incluyen esta indicación, y el evolocumab se autoriza incluso desde los 10 años en su forma heterocigótica [3,4].',
        'Hay una cuarta situación, menos glamorosa y muy frecuente: **el tratamiento se quedó quieto**. La persona lleva años con la misma dosis, nadie repitió el perfil de lípidos y nadie preguntó por la meta. Eso no se arregla con un medicamento nuevo, sino con una consulta y un examen.',
        'La hipercolesterolemia familiar que viste en la primera clase es el ejemplo más claro de este tercer grupo: cuando el colesterol nace alto, el tratamiento casi siempre es combinado desde el principio.',
        'Una advertencia que te ahorra problemas: con ácido bempedoico y **simvastatina**, la dosis de simvastatina no debe pasar de 20 miligramos al día, salvo casos muy puntuales, y nunca más de 40 [2].',
        'Y una realidad local. En la encuesta de siete países que incluyó a Colombia, el acceso a estos medicamentos variaba enormemente: entre el 7 y el 84 por ciento para los inhibidores de PCSK9, y desde cero hasta el 72 para el inclisirán [6]. Conseguirlos es parte del trabajo.',
      ],
    },
    {
      titulo: 'Qué se vigila en cada uno',
      parrafos: [
        'Son medicamentos seguros, pero cada uno tiene su punto de atención.',
        'Con la **ezetimiba**, poco: se vigila lo mismo que con la estatina. Si la persona toma un secuestrante de ácidos biliares, la ezetimiba se separa al menos dos horas antes o cuatro después [1].',
        'Con el **ácido bempedoico**, tres cosas. Puede **subir el ácido úrico**, y con eso desencadenar gota. Puede aumentar los niveles de las estatinas, así que se vigila lo muscular [2]. Y combinado con fibratos se han visto subidas de triglicéridos y caídas del colesterol bueno, que conviene medir [2].',
        'Con los **inhibidores de PCSK9** y el **inclisirán**, lo más frecuente son reacciones en el sitio de la inyección. Antes de empezar hay que descartar causas secundarias del colesterol alto, como una tiroides lenta o un problema renal [3].',
        'Un recordatorio sobre el frío. Las presentaciones inyectables se guardan en nevera, no en el congelador, y se sacan un rato antes de aplicarlas para que no duela tanto. Si alguien viaja o tiene cortes de energía, conviene planearlo con el servicio farmacéutico [3,4].',
        'Hay un punto de educación que te toca a ti: **ninguno reemplaza a la estatina**, salvo cuando esta está contraindicada o no se tolera. Se suman. Mucha gente entiende lo contrario y deja la tableta cuando empieza la inyección.',
      ],
    },
    {
      titulo: 'La carta de don Ezequiel',
      parrafos: [
        'Vuelve el señor de la carta. Le pidieron inclisirán. Vamos a explicárselo en su idioma.',
        '«Don Ezequiel, no es quimioterapia. Es un medicamento para el colesterol». Esa frase va primero, porque el miedo bloquea todo lo demás.',
        'Después, el mecanismo en una imagen: «Su hígado tiene unas manos que recogen el colesterol de la sangre. Hay una proteína que se las quita. Esta inyección hace que su hígado deje de fabricar esa proteína, así que le quedan más manos».',
        'Luego, el calendario: «Es una inyección ahora, otra a los tres meses y después cada seis meses» [4]. Y una aclaración crucial: «La rosuvastatina y la ezetimiba **siguen igual**. Esto se suma, no reemplaza».',
        'Y por último, el porqué: «Usted tuvo dos infartos. Su meta de colesterol es de las más bajas que existen, y con lo que toma está en 92. Esto es lo que falta para llegar» [5].',
        'Antes de que se vaya, haces dos cosas: anotas la fecha probable de la primera dosis y le pides que, mientras se autoriza, no suspenda nada. Si la EPS niega la autorización, el cardiólogo tendrá que insistir o buscar otra opción. Eso también se lo dices, para que no se quede esperando en silencio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las cuatro opciones, lado a lado',
      alt: 'Ezetimiba en el intestino, ácido bempedoico en el hígado, inhibidores de PCSK9 cada dos a cuatro semanas e inclisirán cada seis meses.',
      columnas: ['Medicamento', 'Dónde actúa', 'Cómo se usa', 'Qué esperar'],
      filas: [
        ['Ezetimiba', 'Intestino', 'Tableta al día, a cualquier hora [1]', 'Bajada modesta; suma a la estatina'],
        ['Ácido bempedoico', 'Hígado, antes que la estatina', 'Tableta al día [2]', '**20 % menos** de colesterol LDL y menos eventos [2]'],
        ['Evolocumab (iPCSK9)', 'Bloquea la proteína PCSK9', 'Inyección cada 2 semanas o mensual [3]', 'La bajada más grande'],
        ['Inclisirán', 'Apaga la orden de fabricar PCSK9', 'Inicio, a los 3 meses y cada 6 [4]', '**Cerca del 50 %** menos [4]'],
      ],
      nota: 'La disponibilidad en Colombia es desigual y casi siempre requiere autorización. Confirma el inserto aprobado por el INVIMA.',
      fuente: 'fichas técnicas de ezetimiba [1], Nilemdo [2], Repatha [3] y Leqvio [4].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La inyección no reemplaza la tableta',
      texto: 'Salvo que la estatina esté contraindicada o no se tolere, estos medicamentos se suman al tratamiento. Pregunta siempre si la persona entendió que debe seguir con lo que ya tomaba.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué vigilar en cada uno',
      alt: 'El ácido bempedoico sube el ácido úrico, los inyectables dan reacciones locales y todos exigen descartar causas secundarias.',
      columnas: ['Medicamento', 'A qué estar atento', 'Qué preguntar en el mostrador'],
      filas: [
        ['Ezetimiba', 'Poco propio; separar de los secuestrantes de ácidos biliares [1]', '¿Toma colestiramina o colestipol?'],
        ['Ácido bempedoico', '**Ácido úrico y gota**; efectos musculares junto a la estatina [2]', '¿Ha tenido gota? ¿Le duelen los músculos?'],
        ['Inhibidores de PCSK9', 'Reacciones en el sitio de la inyección [3]', '¿Sabe cómo guardar y aplicar la pluma?'],
        ['Inclisirán', 'Reacciones locales; calendario de dosis [4]', '¿Sabe cuándo es la próxima inyección?'],
      ],
      fuente: 'fichas técnicas [1,2,3,4].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Cómo se escala el tratamiento',
      alt: 'Se empieza con la estatina a la dosis tolerada, se agrega ezetimiba, se mide y, si falta, se suma una terapia contra la PCSK9 o ácido bempedoico.',
      hitos: [
        { cuando: 'Paso 1', titulo: 'Estatina', texto: 'A la intensidad que corresponde al riesgo.', tono: 'bien' },
        { cuando: 'A las 4 a 8 semanas', titulo: 'Medir', texto: 'Perfil de lípidos: ¿llegó a la meta?', tono: 'normal' },
        { cuando: 'Paso 2', titulo: 'Agregar ezetimiba', texto: 'Suele ser el primer refuerzo, por costo y comodidad.', tono: 'normal' },
        { cuando: 'Si aún falta', titulo: 'PCSK9 o bempedoico', texto: 'Según el caso, el acceso y la tolerancia a la estatina.', tono: 'alerta' },
        { cuando: 'Siempre', titulo: 'No suspender lo anterior', texto: 'Las terapias se suman; rara vez se reemplazan.', tono: 'alto' },
      ],
      fuente: 'estrategia descrita en la comparación de guías de 2026 [5] y fichas técnicas [1,2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una persona con enfermedad coronaria está en rosuvastatina de dosis alta y su colesterol LDL sigue alto. ¿Cuál suele ser el primer refuerzo?',
      opciones: [
        { texto: 'Cambiar la rosuvastatina por atorvastatina en dosis alta.', correcta: false, retro: 'Las dos alcanzan alta intensidad; el cambio por sí solo aporta poco.' },
        { texto: 'Agregar ezetimiba, que actúa en el intestino y se suma a la estatina.', correcta: true, retro: 'Es el refuerzo más accesible y su ficha incluye la reducción de eventos tras un síndrome coronario agudo [1].' },
        { texto: 'Suspender la estatina y empezar una inyección.', correcta: false, retro: 'Estas terapias se suman. La estatina solo se retira cuando está contraindicada o no se tolera.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre con gota a repetición necesita bajar más su colesterol. ¿Qué dato le cuentas al médico?',
      opciones: [
        { texto: 'Que el ácido bempedoico puede subir el ácido úrico.', correcta: true, retro: 'Está en su ficha [2]. No lo prohíbe, pero cambia la vigilancia y a veces la elección.' },
        { texto: 'Que la ezetimiba está contraindicada en la gota.', correcta: false, retro: 'No lo está; su ficha no describe ese problema [1].' },
        { texto: 'Que con gota solo pueden usarse inyecciones.', correcta: false, retro: 'No existe esa regla. La decisión depende del caso completo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira la ezetimiba por dentro', texto: 'Para qué sirve, cómo se toma y con qué se combina el refuerzo más usado.', boton: 'Consultar la ficha', ruta: '/vademecum/ezetimiba' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de nivel avanzado sobre los medicamentos del corazón, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'Explicar una inyección en tres frases',
    enunciado: 'A doña Carlota, de 64 años, con hipercolesterolemia familiar y atorvastatina más ezetimiba, le autorizaron evolocumab cada dos semanas. Nunca se ha inyectado nada y pregunta si va a tener que ir a la clínica cada quince días.',
    pasos: [
      { titulo: 'Nombra lo que es', accion: 'Le dices que es un medicamento para el colesterol que se aplica debajo de la piel.', porque: 'Quitar el miedo es el primer paso para que lo use bien.' },
      { titulo: 'Explica el mecanismo con una imagen', accion: 'Le cuentas que su hígado tiene manos que recogen colesterol y que esta inyección impide que se las quiten.', porque: 'La PCSK9 destruye los receptores de LDL del hígado [4].' },
      { titulo: 'Aclara el calendario', accion: 'Le confirmas que su esquema es cada dos semanas, y que existe también una presentación mensual.', porque: 'Ambas pautas son clínicamente equivalentes según la ficha [3].' },
      { titulo: 'Protege lo que ya tomaba', accion: 'Le repites que la atorvastatina y la ezetimiba siguen igual.', porque: 'El beneficio se construye sumando, y es el error más común.' },
      { titulo: 'Enseña lo práctico', accion: 'Le explicas la conservación en nevera, sacarla un rato antes y rotar el sitio de aplicación.', porque: 'La mayoría de los problemas de estos medicamentos son de manejo, no de seguridad.' },
    ],
    conclusion: 'Salió sabiendo qué es, cada cuánto, qué no debe dejar y cómo guardarlo. Eso es lo que decide si el tratamiento funciona.',
  },
  practica: {
    titulo: 'Dos tratamientos y un ácido úrico alto', objetivo: [2, 3],
    enunciado: 'Teodomiro, de 59 años, tuvo un infarto. No tolera ninguna estatina: con tres distintas le dio dolor muscular confirmado por su médico. Su colesterol LDL está en 150. Tiene antecedentes de dos ataques de gota y toma alopurinol.',
    preguntas: ['¿Qué dos opciones encajan en su caso?', '¿Qué cuidado especial tiene una de ellas?', '¿Qué le propones al médico?'],
    pistas: ['Piensa en lo que no actúa en el músculo y en lo que no es una tableta.', 'Revisa la ficha del bempedoico.', 'No tienes que elegir tú: tienes que aportar el dato.'],
    solucion: [
      '**Ácido bempedoico e inhibidores de PCSK9.** Los dos están autorizados en personas que no toleran las estatinas [2,3].',
      '**El ácido bempedoico puede subir el ácido úrico** y desencadenar gota [2]. Con su antecedente, eso pesa.',
      '**Le escribes al médico** que tiene gota a repetición y toma alopurinol, y que ese dato puede inclinar la balanza. También confirmas que la intolerancia quedó documentada, porque de eso depende la autorización.',
    ],
  },
  caso: {
    titulo: 'La inyección que reemplazó a la tableta', objetivo: [3, 4],
    contexto: 'Rosalbina lleva cuatro meses con inclisirán. Hoy viene por otra cosa y cuenta, de paso, que dejó la atorvastatina «porque ya le pusieron la inyección». Su cardiólogo no lo sabe. Su próxima dosis de inclisirán es en dos meses.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Nada: con la inyección cada seis meses ya está cubierta.', correcta: false, retro: 'El inclisirán se usa sumado a la estatina, salvo cuando esta no se tolera o está contraindicada [4].' },
      { texto: 'Le explicas que se suman y le ayudas a retomar la estatina, avisando a su cardiólogo.', correcta: true, retro: 'Es el malentendido más común con estos medicamentos, y se corrige con una explicación y un aviso.' },
      { texto: 'Le dices que suspenda también el inclisirán hasta que la vea el médico.', correcta: false, retro: 'Quitar las dos cosas la deja peor. Lo que falta es retomar la tableta.' },
      { texto: 'Le sugieres duplicar la atorvastatina para compensar los meses perdidos.', correcta: false, retro: 'No se compensan meses con dosis dobles, y ese cambio no se decide en el mostrador.' },
    ],
  },
  errores: [
    { error: 'Presentar estos medicamentos como el reemplazo de la estatina.', correccion: 'Se suman, salvo intolerancia o contraindicación [2,3].' },
    { error: 'Usar simvastatina en dosis altas junto con ácido bempedoico.', correccion: 'La ficha limita la simvastatina a 20 mg al día en esa combinación, y prohíbe pasar de 40 [2].' },
    { error: 'Olvidar el ácido úrico con el ácido bempedoico.', correccion: 'Puede subirlo y desencadenar gota [2].' },
    { error: 'Dar por perdida la autorización y no hacer nada.', correccion: 'El acceso es desigual [6]. Documentar la intolerancia y los valores ayuda a conseguirla.' },
    { error: 'Entregar una inyección sin explicar el calendario.', correccion: 'Con inclisirán, la segunda dosis es a los tres meses y luego cada seis [4]. Si se pierde el ritmo, cambia el esquema.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Dónde actúa la ezetimiba?', respuesta: 'En el intestino: bloquea la absorción del colesterol.' },
    { objetivo: 1, pregunta: '¿Por qué el ácido bempedoico afecta menos al músculo?', respuesta: 'Porque se activa por una enzima que está en el hígado y no en el músculo.' },
    { objetivo: 1, pregunta: '¿Qué hace la PCSK9?', respuesta: 'Destruye los receptores con los que el hígado retira el colesterol LDL de la sangre.' },
    { objetivo: 2, pregunta: '¿Cuánto baja el colesterol LDL el inclisirán?', respuesta: 'Alrededor de la mitad, y el efecto se mantiene con dosis cada seis meses.' },
    { objetivo: 2, pregunta: '¿Qué mostró el ensayo del ácido bempedoico?', respuesta: 'Un 20 por ciento menos de colesterol LDL y menos eventos cardiovasculares mayores.' },
    { objetivo: 4, pregunta: '¿Qué hay que aclarar siempre al entregar una de estas terapias?', respuesta: 'Que no reemplaza a la estatina ni a la ezetimiba: se suma.' },
  ],
  resumen: [
    'Cuando falta mucho para la meta, se **suma otro mecanismo** en vez de subir la estatina sin fin.',
    '**Ezetimiba:** tableta diaria, actúa en el intestino, es el refuerzo más accesible.',
    '**Ácido bempedoico:** no se activa en el músculo, baja un 20 % el LDL y redujo eventos; vigila el ácido úrico.',
    '**Anti-PCSK9 e inclisirán:** inyectables, las bajadas más grandes; el inclisirán va cada seis meses.',
    'Ninguno reemplaza a la estatina, salvo intolerancia o contraindicación.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Ezetimiba Cinfa 10 mg comprimidos EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/80305/FT_80305.html', url: 'https://cima.aemps.es/cima/dochtml/ft/80305/FT_80305.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Nilemdo 180 mg comprimidos recubiertos con película [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/1201425002/FT_1201425002.html', url: 'https://cima.aemps.es/cima/dochtml/ft/1201425002/FT_1201425002.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Repatha 140 mg solución inyectable en pluma precargada [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/1151016002/FT_1151016002.html', url: 'https://cima.aemps.es/cima/dochtml/ft/1151016002/FT_1151016002.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Leqvio 284 mg solución inyectable en jeringa precargada [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/1201494001/FT_1201494001.html', url: 'https://cima.aemps.es/cima/dochtml/ft/1201494001/FT_1201494001.html' },
    { cita: 'Sethi Y, Mahajan K, Banach M. Global Lipid Guidelines: More Aligned Than They Appear. Glob Heart. 2026;21(1):41.', url: 'https://doi.org/10.5334/gh.1559' },
    { cita: 'Balasooriya CM, Jennings C, Kenny E, De Bacquer D, Ray KK, Corry JP, et al. Lipid management and cardiovascular risk assessment: Physician perspectives from seven countries across five WHO Regions - insights from the INTERASPIRE study. Am J Prev Cardiol. 2026;25:101576.', url: 'https://doi.org/10.1016/j.ajpc.2026.101576' },
  ],
  keywords: ['ezetimiba', 'ácido bempedoico', 'inhibidores de PCSK9', 'evolocumab', 'inclisirán', 'terapias no estatínicas', 'colesterol LDL', 'hipercolesterolemia familiar'],
};
