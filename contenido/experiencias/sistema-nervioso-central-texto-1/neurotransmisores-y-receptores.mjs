/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Texto en PubMed Central: Zhang 2024 (síntesis del GABA, receptores GABA-A y GABA-B, sitios de
 * unión), Andersen 2025 (ciclo glutamato/GABA-glutamina y papel de los astrocitos) y Alexander
 * 2023, la guía concisa de farmacología de canales iónicos de la IUPHAR. Ficha técnica en CIMA:
 * Rivotril 0,5 mg comprimidos, para el ejemplo de las benzodiacepinas.
 *
 * NO se abrieron textos de neuroanatomía; la división por neurotransmisores y los ejemplos de
 * medicamentos que actúan en cada uno se presentan como marco general del curso.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Neurotransmisores y receptores: dianas de los fármacos del SNC',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta clase es el plano del edificio. Si entiendes qué hace cada neurotransmisor y qué tipo de receptor tiene, casi todos los medicamentos del curso se vuelven predecibles: sabrás por qué uno actúa en segundos y otro tarda semanas, y por qué unos se pueden suspender de golpe y otros no.' },
  objetivo: 'El objetivo de esta clase es que relaciones cada neurotransmisor con su receptor y con los medicamentos que actúan sobre él.',
  gancho: {
    titulo: 'La misma pregunta, tres veces en un día',
    texto: 'En un solo turno te preguntan tres cosas. Doña Jacinta quiere saber por qué su antidepresivo «todavía no le hace nada» después de diez días. Un muchacho pregunta por qué el clonazepam de su mamá «sí funciona de una». Y un señor con Parkinson cuenta que su medicamento le dura menos que antes. Son tres preguntas distintas. Tienen una sola respuesta de fondo, y está en el tipo de receptor que toca cada medicamento.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/receptor-gaba-a-y-sus-subunidades.webp', ancho: 694, alto: 582,
      alt: 'Esquema de un receptor GABA-A: una subunidad atravesando la membrana y, abajo, el receptor visto de frente y desde arriba, con el poro de cloro en el centro.',
      pie: 'El receptor sobre el que actúan las benzodiacepinas. En B se ve el conjunto, con cinco piezas alrededor de un poro central por donde entra cloro. En C, visto desde arriba: los puntos verdes marcan dónde se une el GABA y el azul, dónde se unen las benzodiacepinas. Son sitios distintos, y eso explica cómo funcionan.',
      credito: { fuente: 'Zhang Q, Zhu L, Li H, et al. PeerJ. 2024;12:e18712, figura 5', url: 'https://doi.org/10.7717/peerj.18712', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/astrocitos-reciclan-glutamato-y-gaba.webp', ancho: 709, alto: 550,
      alt: 'Esquema de tres células: una neurona de GABA, un astrocito en el centro y una neurona de glutamato, con flechas que muestran el reciclaje entre ellas.',
      pie: 'El astrocito, en verde, recoge el glutamato y el GABA que las neuronas liberaron y los devuelve convertidos en glutamina. Las neuronas los vuelven a fabricar con ella. Si este circuito falla, se desequilibra el freno y el acelerador del cerebro.',
      credito: { fuente: 'Andersen JV. J Neurochem. 2025;169(3):e70029, figura 1', url: 'https://doi.org/10.1111/jnc.70029', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué un medicamento actúa en segundos y otro tarda semanas?', respuesta: 'Porque unos abren un canal de inmediato y otros ponen en marcha cambios lentos dentro de la célula. El tipo de receptor decide el tiempo.' },
    { pregunta: 'Si el GABA frena y el glutamato acelera, ¿qué pasa cuando se rompe ese equilibrio?', respuesta: 'Hacia un lado aparecen convulsiones y agitación; hacia el otro, sedación y depresión respiratoria. Casi toda la neurofarmacología se mueve en ese eje.' },
  ],
  objetivos: [
    'Nombrar los neurotransmisores principales y la función general de cada uno.',
    'Diferenciar los receptores que son canales de los que actúan por señales internas.',
    'Explicar por qué unos medicamentos actúan rápido y otros tardan semanas.',
    'Anticipar los efectos adversos a partir del receptor que toca un medicamento.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Receptor ionotrópico', definicion: 'Es un canal: cuando el neurotransmisor se une, se abre y pasan iones. Actúa en milisegundos [1].' },
    { icono: 'Radio', termino: 'Receptor metabotrópico', definicion: 'No es un canal. Al activarse pone en marcha señales dentro de la célula. Es más lento y más duradero [2].' },
    { icono: 'Shield', termino: 'GABA', definicion: 'El principal freno del cerebro. Se fabrica a partir del glutamato [2].' },
    { icono: 'Flame', termino: 'Glutamato', definicion: 'El principal acelerador. En exceso daña la neurona [3].' },
    { icono: 'Puzzle', termino: 'Modulador alostérico', definicion: 'Sustancia que se une en un sitio distinto al del neurotransmisor y potencia su efecto. Así actúan las benzodiacepinas [2].' },
  ],
  mapa: {
    centro: 'Dianas del SNC',
    ramas: [
      { titulo: 'Freno y acelerador', icono: 'Scale', nodos: ['GABA frena', 'Glutamato acelera', 'Los astrocitos reciclan'] },
      { titulo: 'Monoaminas', icono: 'Sparkles', nodos: ['Serotonina', 'Noradrenalina', 'Dopamina'] },
      { titulo: 'Tipos de receptor', icono: 'Zap', nodos: ['Canal: milisegundos', 'Señal interna: minutos', 'Cambios lentos: semanas'] },
      { titulo: 'Qué explica', icono: 'Lightbulb', nodos: ['Inicio del efecto', 'Tolerancia', 'Síndrome de retirada', 'Efectos adversos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un idioma con pocas palabras',
      parrafos: [
        'El cerebro tiene unos ochenta mil millones de neuronas, y se comunican casi todas con un puñado de sustancias. Esas sustancias son los **neurotransmisores**.',
        'Dos llevan casi todo el tráfico. El **glutamato** es el acelerador: la mayoría de las señales excitadoras del cerebro son suyas. El **GABA** es el freno, y de hecho se fabrica a partir del glutamato, mediante una enzima que le quita un trozo a la molécula [2].',
        'Detrás vienen las **monoaminas**: serotonina, noradrenalina y dopamina. No llevan el tráfico, lo regulan: ánimo, atención, movimiento, recompensa. De ellas se ocupa buena parte de la psiquiatría.',
        'Conviene saber también de dónde salen. El GABA y el glutamato están por todo el cerebro, en casi cada circuito. Las monoaminas, en cambio, nacen en núcleos pequeños del tronco cerebral y desde ahí proyectan fibras a casi todas partes. Por eso un medicamento que toca monoaminas produce efectos tan repartidos.',
        'Y están la **acetilcolina**, clave en memoria y en el movimiento voluntario, la **histamina**, que mantiene despierto, y los **opioides** propios del cuerpo, que modulan el dolor.',
        'Hay un principio que conviene fijar desde ahora: **ningún neurotransmisor es bueno o malo**. Lo que importa es dónde actúa, cuánto y por cuánto tiempo. La dopamina que permite caminar es la misma que, en exceso y en otra zona, produce alucinaciones.',
        'Esa lista corta explica por qué un medicamento para una cosa afecta otras. Si bloqueas histamina para la alergia, también quitas la vigilia. Si bloqueas dopamina para una psicosis, también tocas el movimiento.',
      ],
    },
    {
      titulo: 'Dos tipos de puerta',
      parrafos: [
        'Un neurotransmisor no hace nada por sí solo: depende del receptor donde cae. Y hay dos clases, con comportamientos muy distintos.',
        'Los **ionotrópicos** son canales. El neurotransmisor se une, el canal se abre y entran iones [1]. Todo ocurre en milisegundos. El receptor GABA-A es así: deja entrar cloro, la neurona se vuelve más difícil de activar y aparece la calma [2].',
        'Los **metabotrópicos** no son canales. Al activarse ponen en marcha una cadena de señales dentro de la célula [2]. Tardan más, duran más y pueden cambiar hasta qué genes se expresan. El receptor GABA-B funciona así [2].',
        'Mira la imagen del receptor GABA-A. Lo forman cinco piezas alrededor de un poro central, y la combinación de piezas cambia de una zona del cerebro a otra [2]. Esa variedad es la razón por la que se pueden diseñar medicamentos más selectivos.',
        'Esa diferencia también explica los tiempos del tratamiento. Cuando un medicamento actúa sobre un canal, el efecto llega y se va con la concentración en sangre. Cuando actúa por señales internas, puede seguir cambiando cosas dentro de la célula mucho después.',
        'Hay un detalle en esa misma imagen que vale toda la clase: el GABA y las benzodiacepinas **se unen en sitios distintos** [2]. Por eso una benzodiacepina no abre el canal por su cuenta: solo hace que el GABA del propio cuerpo funcione mejor. Es un modulador, no un interruptor.',
      ],
    },
    {
      titulo: 'Por qué unos actúan ya y otros tardan',
      parrafos: [
        'Ahora podemos responderle a las tres personas del comienzo.',
        'El **clonazepam** actúa de inmediato porque trabaja sobre un canal. El efecto empieza con la primera dosis, y por eso también aparecen rápido la somnolencia y la torpeza [4].',
        'El **antidepresivo** de doña Jacinta sube la serotonina disponible en horas, pero la mejoría tarda semanas. Lo que cambia con el tiempo no es la cantidad de serotonina: son las adaptaciones lentas que siguen a esa señal, del tipo que solo hacen los receptores metabotrópicos [2].',
        'El **medicamento para el Parkinson** le dura menos porque el problema no está solo en el receptor: las neuronas que fabrican dopamina siguen perdiéndose, y cada vez hay menos capacidad de guardar y liberar.',
        'Lo mismo explica la tolerancia. Cuando un canal recibe estímulo constante, la célula se adapta: cambia el número de receptores o su sensibilidad. Por eso una dosis que servía deja de servir, y por eso suspender de golpe deja al cerebro sin el freno al que se había acostumbrado [4].',
        'De ahí sale una regla útil: **rápido entra, rápido sale**. Lo que actúa sobre canales suele dar alivio inmediato, tolerancia con el tiempo y síndrome de retirada si se suspende de golpe. Lo que actúa por señales lentas tarda en servir y también en dejar de servir.',
      ],
    },
    {
      titulo: 'Las células que sostienen el circuito',
      parrafos: [
        'Falta un personaje que casi nunca aparece en las clases y que decide mucho: el **astrocito**.',
        'Cuando una neurona libera glutamato, alguien tiene que retirarlo rápido de la sinapsis. Ese alguien es el astrocito. Lo recoge, lo convierte en **glutamina** y se lo devuelve a la neurona, que vuelve a fabricar glutamato o GABA con él [3].',
        'Mira el esquema: el astrocito, en el centro, atiende a las dos neuronas, la que frena y la que acelera [3]. Ese reciclaje está pegado al metabolismo energético de la célula: si falta energía, falla el circuito.',
        'Ese reciclaje también explica por qué el cerebro gasta tanta energía. Buena parte del gasto no es «pensar»: es recoger neurotransmisores, convertirlos y devolverlos, miles de veces por segundo [3].',
        'Importa por dos razones. Primero, porque cuando el glutamato se queda fuera demasiado tiempo, daña la neurona; es lo que ocurre en un ataque cerebral. Segundo, porque la falla de este ciclo se relaciona con enfermedades neurológicas [3].',
        'Y tiene una lectura práctica: no todos los medicamentos del cerebro actúan sobre receptores. Algunos, como ciertos antiepilépticos, actúan sobre canales de sodio o de calcio, o sobre el transporte de estas sustancias.',
      ],
    },
    {
      titulo: 'Predecir el efecto adverso',
      parrafos: [
        'Aquí está la utilidad diaria de todo lo anterior. Si sabes qué receptor toca un medicamento, puedes anticipar qué va a sentir la persona.',
        '**Potencia el GABA**, como una benzodiacepina: sueño, torpeza, caídas, y con opioides, depresión respiratoria [4].',
        '**Bloquea dopamina**, como un antipsicótico: temblor, rigidez, inquietud y aumento de prolactina.',
        '**Bloquea acetilcolina**, como muchos antihistamínicos viejos y algunos antidepresivos: boca seca, estreñimiento, retención de orina, visión borrosa y confusión en personas mayores.',
        'Hay una combinación que merece atención aparte: varios medicamentos que bloquean acetilcolina y además dan sueño conviven en la misma lista de una persona mayor sin que nadie los sume. Ese conjunto se asocia con caídas, confusión y hospitalizaciones.',
        '**Bloquea histamina**: sueño y aumento de peso. **Sube serotonina**: náuseas, problemas sexuales y riesgo de síndrome serotoninérgico si se suman varios.',
        'Esto también sirve al revés. Cuando alguien llega con un síntoma nuevo, la pregunta es qué receptor podría explicarlo y qué medicamento de su lista lo toca. Muchas veces el síntoma no es una enfermedad nueva: es el efecto previsible de algo que empezó la semana pasada.',
        'Con esa tabla mental, la conversación cambia. A doña Jacinta le explicas por qué su antidepresivo necesita semanas y por qué no debe dejarlo en la primera mala semana. Al muchacho le cuentas que el clonazepam de su mamá funciona distinto, y que esa rapidez es también su riesgo: su ficha advierte sobre tolerancia y sobre lo que pasa al suspenderlo de golpe [4].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Quién hace qué',
      alt: 'El glutamato acelera, el GABA frena, las monoaminas regulan y la acetilcolina y la histamina tienen funciones propias.',
      columnas: ['Neurotransmisor', 'Función principal', 'Medicamentos que lo tocan'],
      filas: [
        ['**Glutamato**', 'Acelerador del cerebro', 'Antiepilépticos, ketamina, memantina'],
        ['**GABA**', 'Freno del cerebro', 'Benzodiacepinas, anestésicos, algunos antiepilépticos'],
        ['Serotonina', 'Ánimo, ansiedad, sueño, náusea', 'Antidepresivos, triptanes, antieméticos'],
        ['Noradrenalina', 'Alerta, atención, respuesta al estrés', 'Antidepresivos duales, estimulantes'],
        ['Dopamina', 'Movimiento, motivación, recompensa', 'Antipsicóticos, antiparkinsonianos'],
        ['Acetilcolina', 'Memoria y movimiento voluntario', 'Anticolinérgicos, medicamentos para demencia'],
        ['Histamina', 'Mantener despierto', 'Antihistamínicos, algunos antipsicóticos'],
      ],
      fuente: 'elaborado para la clase; el GABA y su síntesis, según la revisión de 2024 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Canal o señal interna',
      alt: 'Los receptores canal actúan en milisegundos y los metabotrópicos tardan más pero duran más.',
      columnas: ['Qué se compara', 'Receptor canal (ionotrópico)', 'Receptor de señal interna (metabotrópico)'],
      filas: [
        ['Qué hace', 'Se abre y pasan iones [1]', 'Activa señales dentro de la célula [2]'],
        ['Cuánto tarda', 'Milisegundos', 'Segundos a minutos, con cambios de días'],
        ['Ejemplo', 'GABA-A, con su poro de cloro [2]', 'GABA-B y los receptores de monoaminas [2]'],
        ['Qué medicamento', 'Benzodiacepinas, anestésicos', 'Antidepresivos, antipsicóticos'],
        ['Qué se nota', 'Efecto inmediato; tolerancia y retirada', 'Efecto que tarda semanas en llegar'],
      ],
      fuente: 'guía concisa de canales iónicos de la IUPHAR [1] y revisión del GABA [2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Sumar frenos es el error más frecuente',
      texto: 'Una benzodiacepina con un opioide, con alcohol o con otro sedante potencia el mismo freno. En personas mayores basta con dos para que aparezcan caídas o confusión; con opioides, el riesgo es la depresión respiratoria.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Predecir qué va a sentir la persona',
      alt: 'Según el receptor que toque el medicamento, se anticipan sueño, temblor, boca seca o náuseas.',
      preguntas: [
        { pregunta: '¿El medicamento potencia el GABA o frena el glutamato?', respuestas: [
          { cuando: 'Sí', hacer: 'Advertir sueño, torpeza y caídas; revisar otros sedantes.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mirar si toca dopamina.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Bloquea dopamina?', respuestas: [
          { cuando: 'Sí', hacer: 'Vigilar temblor, rigidez, inquietud y cambios hormonales.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mirar si bloquea acetilcolina o histamina.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Bloquea acetilcolina o histamina?', respuestas: [
          { cuando: 'Sí', hacer: 'Advertir boca seca, estreñimiento, sueño y confusión en mayores.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Si sube serotonina, explicar náuseas y el inicio lento.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado para la clase.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una benzodiacepina se une al receptor GABA-A en un sitio distinto al del GABA. ¿Qué significa eso?',
      opciones: [
        { texto: 'Que abre el canal por su cuenta, sin necesidad de GABA.', correcta: false, retro: 'No lo abre sola: necesita que el GABA del propio cuerpo esté actuando [2].' },
        { texto: 'Que potencia el efecto del GABA que ya existe.', correcta: true, retro: 'Es un modulador alostérico: aumenta la respuesta al GABA propio, no la reemplaza [2].' },
        { texto: 'Que bloquea el receptor y por eso calma.', correcta: false, retro: 'Si lo bloqueara, quitaría el freno y causaría lo contrario: excitación.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Doña Jacinta lleva diez días con su antidepresivo y no nota nada. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que la dosis se quedó corta y debe subirla.', correcta: false, retro: 'Puede ocurrir, pero a los diez días lo esperable es que aún no se note el efecto.' },
        { texto: 'Que actúa por señales lentas y suele tardar semanas.', correcta: true, retro: 'La serotonina sube rápido, pero la mejoría depende de adaptaciones que tardan [2].' },
        { texto: 'Que el medicamento no le sirve y hay que cambiarlo.', correcta: false, retro: 'Esa decisión no se toma a los diez días, y menos sin hablar con quien formuló.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira una benzodiacepina por dentro', texto: 'Cómo actúa el clonazepam, cuánto dura y qué vigilar al suspenderlo.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Cuatro medicamentos y un mismo síntoma',
    enunciado: 'Don Teófilo, de 78 años, llega confundido desde hace tres días. Toma: un antihistamínico viejo para la rinitis, un relajante muscular, clonazepam para dormir y un medicamento para la vejiga. Su familia pregunta si es demencia.',
    pasos: [
      { titulo: 'Agrupa por receptor', accion: 'Anotas que tres de los cuatro bloquean acetilcolina y dos potencian el GABA.', porque: 'El efecto se suma por receptor, no por nombre comercial.' },
      { titulo: 'Relaciona con el síntoma', accion: 'Explicas que bloquear acetilcolina produce confusión, sobre todo en personas mayores.', porque: 'Es un efecto conocido de ese grupo, y el cerebro mayor es más sensible.' },
      { titulo: 'Suma el freno', accion: 'Señalas que el clonazepam y el relajante potencian el mismo freno del cerebro.', porque: 'Dos sedantes juntos aumentan la somnolencia y el riesgo de caídas [4].' },
      { titulo: 'Ordena qué sobra', accion: 'Propones revisar primero lo que no fue formulado o ya no es necesario.', porque: 'La solución suele ser quitar, no agregar.' },
      { titulo: 'Deriva con el dato concreto', accion: 'Escribes al médico la lista agrupada por efecto, no por marca.', porque: 'Así se ve de un vistazo que hay cuatro medicamentos empujando en la misma dirección.' },
    ],
    conclusion: 'No hizo falta un diagnóstico nuevo. Hizo falta leer la lista por receptores y ver que cuatro medicamentos hacían lo mismo.',
  },
  practica: {
    titulo: 'El muchacho que quiere dormir', objetivo: [3, 4],
    enunciado: 'Un joven de 26 años pide «algo para dormir, como lo que toma mi mamá», y menciona el clonazepam. Trabaja de noche dos semanas al mes y toma café hasta tarde. Nunca ha consultado por insomnio.',
    preguntas: ['¿Por qué ese medicamento funciona tan rápido?', '¿Qué riesgos tiene empezarlo así?', '¿Qué le ofreces?'],
    pistas: ['Piensa en el tipo de receptor.', 'Rápido entra, rápido sale.', 'Hay algo antes del medicamento.'],
    solucion: [
      '**Porque actúa sobre un canal.** Potencia el GABA en el receptor GABA-A y el efecto aparece con la primera dosis [2].',
      '**Tolerancia, dependencia y síntomas al suspenderlo**, además de somnolencia al día siguiente. Su ficha lo advierte, y el riesgo crece si se mezcla con alcohol u opioides [4].',
      '**No se lo entregas**: requiere fórmula y es de control especial. Le explicas que su horario rotatorio y el café explican buena parte del insomnio, y lo orientas a consulta médica.',
    ],
  },
  caso: {
    titulo: 'Dos medicamentos para el mismo síntoma', objetivo: [3],
    contexto: 'Una mujer de 70 años toma sertralina desde hace un año. Por una lumbalgia le formularon tramadol. A los tres días llega con temblor, sudoración, agitación y diarrea.',
    pregunta: '¿Qué sospechas?',
    opciones: [
      { texto: 'Un efecto adverso esperable del tramadol, que se pasa solo.', correcta: false, retro: 'El cuadro completo, con temblor, agitación y fiebre, va más allá de un efecto común.' },
      { texto: 'Un exceso de serotonina por la combinación de los dos.', correcta: true, retro: 'El tramadol también aumenta la serotonina: sumado a un antidepresivo puede dar un síndrome serotoninérgico.' },
      { texto: 'Una infección intestinal sin relación con los medicamentos.', correcta: false, retro: 'Podría ser, pero la coincidencia con el medicamento nuevo obliga a descartarlo primero.' },
      { texto: 'Abstinencia de la sertralina.', correcta: false, retro: 'No la suspendió: la sigue tomando. Lo que cambió fue lo que se agregó.' },
    ],
  },
  errores: [
    { error: 'Pensar que todos los medicamentos del cerebro tardan semanas.', correccion: 'Los que actúan sobre canales funcionan con la primera dosis [1].' },
    { error: 'Creer que una benzodiacepina sustituye al GABA.', correccion: 'Solo potencia el GABA propio: se une en otro sitio del mismo receptor [2].' },
    { error: 'Leer la lista de medicamentos por marcas y no por efectos.', correccion: 'Agrupar por receptor muestra las sumas peligrosas.' },
    { error: 'Olvidar a los astrocitos.', correccion: 'Retiran el glutamato de la sinapsis y lo reciclan; si fallan, el equilibrio se rompe [3].' },
    { error: 'Suspender de golpe un medicamento de acción rápida.', correccion: 'Es justo el que más síntomas de retirada produce [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es el principal freno del cerebro y de qué se fabrica?', respuesta: 'El GABA, y se fabrica a partir del glutamato.' },
    { objetivo: 1, pregunta: '¿Qué regulan las monoaminas?', respuesta: 'Ánimo, atención, movimiento y recompensa: serotonina, noradrenalina y dopamina.' },
    { objetivo: 2, pregunta: '¿En qué se diferencian los dos tipos de receptor?', respuesta: 'Uno es un canal y actúa en milisegundos; el otro activa señales internas, más lentas y duraderas.' },
    { objetivo: 3, pregunta: '¿Por qué un antidepresivo tarda semanas?', respuesta: 'Porque la mejoría depende de adaptaciones lentas, no solo de subir la serotonina.' },
    { objetivo: 4, pregunta: '¿Qué efectos anticipas si un medicamento bloquea acetilcolina?', respuesta: 'Boca seca, estreñimiento, retención de orina, visión borrosa y confusión en personas mayores.' },
    { objetivo: 4, pregunta: '¿Qué pasa al sumar dos medicamentos que potencian el GABA?', respuesta: 'Más sedación, más caídas y, con opioides, riesgo de depresión respiratoria.' },
  ],
  resumen: [
    'Pocas sustancias llevan casi todo el tráfico: **glutamato acelera, GABA frena**, y las monoaminas regulan.',
    'Hay dos tipos de receptor: **canales**, de milisegundos, y los de **señal interna**, lentos y duraderos.',
    'Ese tipo explica por qué unos medicamentos actúan ya y otros tardan semanas.',
    'Los **astrocitos** reciclan glutamato y GABA; si fallan, se rompe el equilibrio.',
    'Saber qué receptor toca un medicamento permite **anticipar el efecto adverso** antes de que ocurra.',
  ],
  referencias: [
    { cita: 'Alexander SPH, Mathie AA, Peters JA, Veale EL, Striessnig J, Kelly E, et al. The Concise Guide to PHARMACOLOGY 2023/24: Ion channels. Br J Pharmacol. 2023;180(S2):S145-S222.', url: 'https://doi.org/10.1111/bph.16178' },
    { cita: 'Zhang Q, Zhu L, Li H, Chen Q, Li N, Li J, et al. Insights and progress on the biosynthesis, metabolism, and physiological functions of gamma-aminobutyric acid (GABA): a review. PeerJ. 2024;12:e18712.', url: 'https://doi.org/10.7717/peerj.18712' },
    { cita: 'Andersen JV. The Glutamate/GABA-Glutamine Cycle: Insights, Updates, and Advances. J Neurochem. 2025;169(3):e70029.', url: 'https://doi.org/10.1111/jnc.70029' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Rivotril 0,5 mg comprimidos [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/52334/FT_52334.html', url: 'https://cima.aemps.es/cima/dochtml/ft/52334/FT_52334.html' },
  ],
  keywords: ['neurotransmisores', 'receptores ionotrópicos', 'receptores metabotrópicos', 'GABA', 'glutamato', 'benzodiacepinas', 'monoaminas', 'astrocitos'],
};
