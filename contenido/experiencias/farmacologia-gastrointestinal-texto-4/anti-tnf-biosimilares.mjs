/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guías AGA de colitis (2024) y de Crohn (2025), resúmenes de
 *     la guía BSG 2025, revisión de cambio a biosimilar (Bhat 2021), Tsilimpotis
 *     2026 (piel), Loh 2016 y Turbayne 2022;
 *   resumen: SONIC 2010, PANTS 2019, NOR-SWITCH 2017, Lemaitre 2017, Keane 2001,
 *     guía AGA de reactivación de hepatitis B (2025) y Checkley 2019.
 *
 * Divergencias que se muestran: adalimumab en colitis (la AGA lo ubica entre las
 * opciones de menor eficacia; la BSG no lo sugiere) y medición de niveles sin
 * síntomas (sin beneficio constante). La cobertura y la norma de intercambio de
 * biosimilares en Colombia no se pudieron abrir: no se afirman.
 *
 * Cálculos propios: 5 mg/kg × 68 kg = 340 mg, 4 viales de 100 mg;
 * 5 × 54 = 270 mg, 3 viales.
 */
import { SONIC, AGACU, AGACROHN, BSGCU, KEANE, VHBAGA, INFUSION, PIEL, LOH, LINFOMA, PANTS, BSGCROHN, NORSWITCH, BHAT } from './fuentes.mjs';

export default {
  titulo: 'Anti-TNF (infliximab, adalimumab) y biosimilares',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy vas a conocer los primeros biológicos que cambiaron la vida de la gente con enfermedad de Crohn. Y vas a responder una pregunta que llega con cada cambio de caja: ¿esto sí es lo mismo?' },
  objetivo: 'El objetivo de esta clase es que puedas explicar cómo actúan infliximab y adalimumab, qué se revisa antes de la primera dosis, por qué a veces dejan de servir y qué decirle a quien recibe un biosimilar.',
  gancho: {
    titulo: 'La caja de otro color',
    texto: 'Rosario cose vestidos de quinceañera en Pereira. Reconoce un hilo distinto a un metro de distancia. Por eso, el martes, antes de que la enfermera hablara, ya había visto que el frasco era otro. Lleva cuatro años con infliximab cada ocho semanas. Tiene enfermedad de Crohn y en esos cuatro años no ha vuelto a un hospital. «Es el mismo, pero de otra marca», le dijeron, y le pusieron el catéter. Nueve días después le duele la barriga. Llega a tu farmacia con la foto del frasco en el celular y una frase preparada: «Me cambiaron la tela y no me avisaron».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Un equipo de farmacia recibe cajas de medicamentos, las escanea y las revisa en una bodega.',
      pie: 'El lote y la marca de un biológico se registran al recibir y al entregar. Sin ese dato no se puede investigar una sospecha.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/fistula-perianal-en-resonancia.webp', ancho: 764, alto: 335,
      alt: 'Dos resonancias de la pelvis. En la primera, una flecha señala un trayecto brillante junto al ano; en la segunda, ese trayecto ya no brilla.',
      pie: 'Una fístula junto al ano vista en resonancia. En a, la línea brillante que marca la flecha es el túnel con líquido. En b, después del tratamiento, el brillo se apagó. Esta persona recibió una cirugía con tejido graso, no solo un anti-TNF. La imagen sirve para saber qué es una fístula, no para prometer un resultado.',
      credito: { fuente: 'Potenza AE, Nachira D, Sacchetti F, et al. Ther Adv Gastroenterol. 2024;17:17562848241263014, figura 4', url: 'https://doi.org/10.1177/17562848241263014', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/psoriasis-paradojica-con-infliximab.webp', ancho: 768, alto: 576,
      alt: 'Placas rojas con escamas en la piel de la axila y el brazo.',
      pie: 'Placas en la axila de un hombre de sesenta años con Crohn. Aparecieron dos años después de empezar infliximab. Parecen psoriasis y, en la biopsia, casi lo son. Mejoró con cremas y siguió con su enfermedad controlada. Una foto no basta para el diagnóstico: también hay que descartar hongos.',
      credito: { fuente: 'Loh TY, Cohen PR. Cureus. 2016;8(9):e773, figura 2', url: 'https://doi.org/10.7759/cureus.773', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/desmielinizacion-durante-infliximab.webp', ancho: 794, alto: 368,
      alt: 'Tres resonancias del cerebro con manchas blancas en el tallo, el cerebelo y la sustancia blanca.',
      pie: 'Resonancia del cerebro de una mujer de treinta y dos años con Crohn, tras un año de infliximab. Las manchas blancas son zonas donde los nervios perdieron su cubierta. Llegó con mareo, temblor y debilidad en las piernas. Es muy raro, y un caso no prueba la causa, pero esos síntomas no se dejan para la próxima infusión.',
      credito: { fuente: 'Sawaftah MA, AbuBaha M, AbuBaha B, et al. BMC Neurol. 2026;26:392, figura 1', url: 'https://doi.org/10.1186/s12883-026-04932-3', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué un anticuerpo no se puede tomar en tableta?',
      respuesta: 'Porque es una proteína grande. El estómago y el intestino la digerirían como digieren un huevo. Por eso va por la vena o debajo de la piel.',
    },
    {
      pregunta: 'Si un medicamento funciona cuatro años y luego deja de funcionar, ¿qué pudo cambiar?',
      respuesta: 'Puede haber menos medicamento en la sangre, anticuerpos que lo neutralizan, una enfermedad que tomó otro camino, o una causa nueva que no tiene que ver con el Crohn.',
    },
  ],
  objetivos: [
    'Explicar qué bloquean los anti-TNF y en quién se usan.',
    'Enumerar qué se revisa antes de la primera dosis y por qué.',
    'Reconocer una reacción a la infusión y los efectos que obligan a consultar.',
    'Interpretar niveles y anticuerpos cuando el medicamento parece fallar.',
    'Explicar qué es un biosimilar y acompañar el cambio sin alimentar el miedo.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'TNF', definicion: 'El factor de necrosis tumoral. Es una proteína que las células usan para llamar más inflamación.' },
    { icono: 'FlaskConical', termino: 'Biológico', definicion: 'Un medicamento fabricado por células vivas. Infliximab y adalimumab son anticuerpos hechos así.' },
    { icono: 'ShieldCheck', termino: 'Inmunogenicidad', definicion: 'La capacidad de un biológico de provocar anticuerpos en su contra. Esos anticuerpos lo eliminan antes de tiempo.' },
    { icono: 'Gauge', termino: 'Nivel valle', definicion: 'La cantidad de medicamento en la sangre justo antes de la siguiente dosis, cuando hay menos.' },
    { icono: 'Puzzle', termino: 'Biosimilar', definicion: 'Una versión de un biológico ya conocido, con pruebas de que no tiene diferencias que importen en la práctica.' },
    { icono: 'Eye', termino: 'Efecto nocebo', definicion: 'Un malestar real que nace de esperar que algo haga daño, y no de la molécula.' },
  ],
  mapa: {
    centro: 'Bloquear una señal y cuidar a quien la necesita',
    ramas: [
      { titulo: 'Qué hacen', icono: 'Flame', nodos: ['Atrapan el TNF', 'Infliximab por vena, y también subcutáneo', 'Adalimumab subcutáneo'] },
      { titulo: 'Antes de empezar', icono: 'ClipboardCheck', nodos: ['Tuberculosis', 'Hepatitis B', 'Corazón, nervios y vacunas'] },
      { titulo: 'Si falla', icono: 'Gauge', nodos: ['Confirmar que hay inflamación', 'Medir el nivel y los anticuerpos', 'Ajustar o cambiar'] },
      { titulo: 'Biosimilar', icono: 'Puzzle', nodos: ['Misma dosis y mismo cuidado', 'Avisar antes del cambio', 'Registrar marca y lote'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una alarma que no se apaga',
      parrafos: [
        'Cuando una bacteria entra donde no debe, las células gritan. Uno de esos gritos se llama factor de necrosis tumoral. Atrae defensas, abre los vasos y mantiene encerrados a ciertos microbios. En la enfermedad inflamatoria intestinal, el grito sigue sin que haya incendio.',
        'Infliximab y adalimumab son anticuerpos que atrapan esa proteína. La señal no llega y la inflamación baja. El primero tiene una pequeña parte de ratón. El segundo es humano completo. Los dos pueden despertar anticuerpos en contra, aunque el infliximab más.',
        'El infliximab clásico va por la vena: cinco miligramos por kilo al empezar, a las dos semanas y a las seis, y luego cada ocho. Así se usó en el ensayo que marcó su lugar en Crohn [1]. Hoy también existe una forma subcutánea para continuar después de las primeras dosis [2]. El adalimumab se aplica debajo de la piel, en la casa.',
        '¿Para quién son? En Crohn moderado a grave, la guía estadounidense de 2025 recomienda ambos, y desde temprano, sin esperar a que otros tratamientos fallen uno por uno [3]. En colitis ulcerosa el infliximab está entre los más eficaces para quien nunca ha usado un biológico. El adalimumab quedó entre los menos eficaces [2], y la guía británica no lo sugiere para esa enfermedad [4].',
        'Rosario empezó con infliximab porque tenía una fístula. Le habían dicho que nunca volvería a sentarse tranquila frente a la máquina. Lleva cuatro años sentada ahí.',
      ],
    },
    {
      titulo: 'Las preguntas de antes',
      parrafos: [
        'El mismo grito que inflama el intestino mantiene encerrada a la tuberculosis. Mucha gente la lleva dormida sin saberlo. Si quitas el TNF, puede despertar. Pasó apenas salió el medicamento al mercado. En los primeros setenta casos reportados, la mitad apareció antes de doce semanas, y más de la mitad estaba fuera de los pulmones [5].',
        'Por eso nadie recibe la primera dosis sin que se busque. En un país donde la tuberculosis circula, esta pregunta no es un trámite. La veremos despacio al final de la unidad.',
        'La segunda es la hepatitis B. Se piden tres marcadores en la sangre: el antígeno de superficie y los anticuerpos contra la superficie y contra el centro del virus [6]. Con los tres se sabe si la infección está activa, si pasó o si la persona está protegida por la vacuna.',
        'Después vienen el corazón, los nervios y las vacunas. En una insuficiencia cardíaca avanzada estos medicamentos pueden estar contraindicados [3]. Si hay una enfermedad como la esclerosis múltiple, el equipo busca otra opción. Y las vacunas se revisan antes, porque después algunas responden menos y otras ya no se pueden poner.',
        '**Una infección activa aplaza la dosis.** Si alguien llega a la infusión con fiebre, tos o una herida con pus, se avisa antes de preparar el medicamento. Un vial de infliximab ya diluido no espera a que alguien haga la pregunta.',
      ],
    },
    {
      titulo: 'Lo que puede pasar en la silla, y meses después',
      parrafos: [
        'La mayoría de las infusiones transcurre con una revista en la mano. En un registro de centros ambulatorios, hubo una reacción en dos de cada cien infusiones. Casi todas fueron leves o moderadas, con dolor de cabeza o rasquiña. Se manejaron bajando la velocidad o deteniendo la infusión y dando un antihistamínico. Terminar en urgencias fue rarísimo: una de cada mil [7].',
        'Eso no quiere decir que se vigile menos. Falta de aire, hinchazón de la cara o presión baja detienen la infusión de inmediato.',
        'Lo que llega meses después es más silencioso. La piel puede llenarse de placas rojas parecidas a la psoriasis. Suena absurdo, porque estos mismos medicamentos la tratan. Muchas veces se controla con cremas y sin abandonar el biológico; a veces hay que cambiarlo [8,9].',
        'Hormigueo que sube, visión borrosa o piernas que no responden son otra historia. Eso se consulta ese día. Y sobre el linfoma, Rosario preguntó una vez y alguien le contestó «tranquila». Merecía un número. En la cohorte francesa fueron 0,41 casos por cada mil personas al año con anti-TNF solo, frente a 0,26 sin él [10]. Con azatioprina a la vez, casi uno por mil.',
      ],
    },
    {
      titulo: 'Cuando deja de funcionar',
      parrafos: [
        'Hay que decirlo sin adornos: fallan con frecuencia. En un estudio británico con más de mil seiscientas personas con Crohn, casi una de cada cuatro no respondió al comienzo. Al año, seis de cada diez no estaban en remisión [11].',
        'La explicación más común fue sencilla. Había poco medicamento en la sangre. Y muchas veces lo había gastado el propio cuerpo, con anticuerpos. Aparecieron en 63 de cada cien personas con infliximab y en 29 con adalimumab [11].',
        'Piensa en un coladero. Los anticuerpos sacan el medicamento de la circulación antes de que llegue la dosis siguiente. La azatioprina cierra parte de los huecos. En ese estudio, sumarla redujo a menos de la mitad el ritmo de aparición de anticuerpos contra el infliximab [11]. Y en un ensayo con personas que no habían usado ninguno de los dos, la remisión sin corticoides llegó a 57 de cada cien con la pareja, 44 con infliximab solo y 30 con azatioprina sola [1].',
        'Así que ante una falla se hacen dos preguntas, y en orden. La primera: ¿de verdad hay inflamación? La segunda: ¿cuánto medicamento queda? Si el nivel es bajo y no hay anticuerpos, se puede subir la dosis o acortar el intervalo. Si es bajo porque hay muchos anticuerpos, otro anti-TNF puede servir [3]. Si el nivel es bueno y la inflamación sigue, el problema va por otra vía y conviene cambiar de mecanismo.',
        'Medir por rutina, sin síntomas, es otra discusión. La guía británica señala que no ha mostrado un beneficio constante y que el nivel ideal todavía no está definido [12].',
      ],
    },
    {
      titulo: 'La misma tela, otro telar',
      parrafos: [
        'Un anticuerpo lo fabrican células vivas. Ni dos lotes de la misma marca salen idénticos, como no salen idénticas dos piezas del mismo telar. Lo que se exige es que las diferencias no cambien lo que hace la tela. A un biosimilar se le pide eso mismo frente al original.',
        'Hay un ensayo noruego que hizo la prueba más honesta. Reunió a 482 personas que llevaban al menos seis meses estables con el infliximab original. La mitad siguió igual. La otra pasó al biosimilar. Nadie sabía qué recibía. En un año empeoraron 26 de cada cien con el original y 30 de cada cien con el cambio [13]. La diferencia cabía dentro del margen aceptado desde el principio. Ahora, lo que no dice: juntó seis enfermedades, y no tenía tamaño para asegurar lo mismo en cada una.',
        'La guía estadounidense suma los datos posteriores y los considera equivalentes al elegir tratamiento. Pasar de uno a otro no trajo más recaídas ni más anticuerpos [2].',
        'Fíjate en un detalle del ensayo. Empeoró el 26 por ciento **sin cambiar nada**. Si a esas personas les hubieran cambiado la caja, todas habrían culpado a la caja.',
        'Existe además el efecto nocebo. Quien espera sentirse peor puede sentirse peor, de verdad. Se previene con información clara, dicha con seguridad y antes del cambio, no el mismo día [14]. A Rosario no le falló la molécula. Le falló la conversación.',
      ],
    },
    {
      titulo: 'Lo que dijo el examen',
      parrafos: [
        'No le dices que está imaginando cosas. Le duele. Le preguntas dónde, cuándo, con qué. Le duele en la boca del estómago, después de comer. No hay diarrea, ni sangre, ni fiebre. Y hay algo más: es temporada de grados, cose doce horas y toma ibuprofeno para el cuello desde hace dos semanas.',
        'Llamas a su gastroenterólogo. Pide calprotectina fecal y un nivel de infliximab antes de la próxima dosis. La calprotectina sale en 48, baja. El nivel es de 8 miligramos por litro, sin anticuerpos. En el estudio británico, un nivel de siete a las catorce semanas fue el que mejor se asoció con la remisión [11]. No es una regla para cualquier momento, pero orienta.',
        'El Crohn está quieto. La sospecha cae sobre el ibuprofeno, que se suspende. A las dos semanas el dolor casi desapareció.',
        'Le muestras el papel y le explicas qué es un biosimilar con sus propias palabras: mismo molde, mismas medidas, otro taller. Ella mira la foto del frasco un rato largo. «Entonces la próxima vez me avisan», dice. Tiene razón. Lo dejas escrito en el protocolo del servicio, junto con otra línea: anotar marca y lote en cada infusión.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Qué se revisa antes de la primera dosis',
      alt: 'Antes de un anti-TNF se buscan tuberculosis y hepatitis B, se revisan corazón, sistema nervioso, vacunas e infecciones activas.',
      columnas: ['Qué se busca', 'Por qué', 'Si aparece'],
      filas: [
        ['Tuberculosis latente o activa', 'El TNF ayuda a mantenerla encerrada [5]', 'Se trata y el equipo decide cuándo empezar'],
        ['Hepatitis B: tres marcadores [6]', 'El virus puede reactivarse', 'Antiviral o vigilancia, según el riesgo [6]'],
        ['Insuficiencia cardíaca avanzada', 'Puede contraindicar el medicamento [3]', 'Otra clase'],
        ['Enfermedad desmielinizante', 'Se han descrito casos durante el tratamiento', 'Otra clase, con neurología'],
        ['Vacunas pendientes', 'Después la respuesta puede ser menor', 'Se completan sin retrasar un tratamiento urgente'],
        ['Fiebre, tos o absceso', 'Una infección activa puede agravarse', 'Se resuelve primero'],
      ],
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Crohn: remisión sin corticoides a las 26 semanas',
      alt: 'Con infliximab más azatioprina, 57 %; con infliximab solo, 44 %; con azatioprina sola, 30 %.',
      eje: 'Personas en remisión sin corticoides, en porcentaje',
      barras: [
        { etiqueta: 'Los dos juntos', valor: 56.8, rotulo: '56,8 %', tono: 'bien' },
        { etiqueta: 'Infliximab solo', valor: 44.4, rotulo: '44,4 %', tono: 'normal' },
        { etiqueta: 'Azatioprina sola', valor: 30, rotulo: '30,0 %', tono: 'alerta' },
      ],
      nota: 'Eran personas que no habían usado ninguno de los dos. Las infecciones graves fueron parecidas en los tres grupos.',
      fuente: 'Ensayo SONIC, 2010 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'El biológico parece fallar',
      alt: 'Primero se confirma la inflamación; después el nivel y los anticuerpos indican si se ajusta la dosis, se cambia de anti-TNF o se cambia de mecanismo.',
      preguntas: [
        {
          pregunta: '¿Hay inflamación demostrada, con calprotectina, endoscopia o imagen?',
          respuestas: [
            { cuando: 'No', hacer: 'Buscar otra causa: infección, antiinflamatorios, intestino irritable.', tono: 'bien' },
            { cuando: 'Sí', hacer: 'Descartar infección y medir nivel valle y anticuerpos.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Cómo está el nivel?',
          respuestas: [
            { cuando: 'Bajo, sin anticuerpos', hacer: 'El médico puede subir la dosis o acortar el intervalo.', tono: 'normal' },
            { cuando: 'Bajo, con anticuerpos altos', hacer: 'Otro anti-TNF puede funcionar.', tono: 'alerta' },
            { cuando: 'Suficiente', hacer: 'Cambiar a un medicamento con otro mecanismo.', tono: 'alto' },
          ],
        },
      ],
      nota: 'Los puntos de corte dependen del laboratorio, del momento y de la forma de aplicación.',
      fuente: 'Elaboración propia con la guía AGA de Crohn, 2025 [3], y la guía BSG, 2025 [12].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Qué decir antes del cambio',
      texto: '«Va a recibir el mismo tratamiento hecho por otro fabricante. Se ha comparado en estudios con personas estables, como usted. La dosis y los controles siguen iguales. Si nota algo distinto, me llama y lo revisamos». Corto, seguro y sin prometer que nada va a pasar.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre llega a su tercera infusión de infliximab con fiebre de 38,6 grados y tos desde ayer. ¿Qué corresponde?',
      opciones: [
        { texto: 'Aplicarla con acetaminofén para que no se atrase el esquema.', correcta: false, retro: 'Bajar la fiebre esconde la señal. Con una infección activa el riesgo de agravarla es mayor que el de esperar unos días.' },
        { texto: 'Avisar al médico y no preparar la dosis hasta valorarlo.', correcta: true, retro: 'Sí. Primero se busca la infección, incluida la tuberculosis. La fecha se corre cuando el equipo lo decida.' },
        { texto: 'Aplicar la mitad de la dosis y completar la otra semana.', correcta: false, retro: 'Media dosis no evita el riesgo, y deja niveles bajos que favorecen los anticuerpos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer con adalimumab tiene diarrea, calprotectina muy alta, nivel casi en cero y muchos anticuerpos. ¿Qué lectura haces?',
      opciones: [
        { texto: 'Su cuerpo elimina el medicamento; otro anti-TNF puede servirle.', correcta: true, retro: 'Correcto. Perdió la respuesta por anticuerpos, no porque la vía del TNF ya no importe. Conviene pensar en un compañero como la azatioprina.' },
        { texto: 'El TNF ya no participa en su enfermedad; toda la clase fracasó.', correcta: false, retro: 'Eso se piensa cuando el nivel es suficiente y la inflamación continúa. Aquí casi no hay medicamento.' },
        { texto: 'No se lo aplica bien; lo primero es cambiar el dispositivo.', correcta: false, retro: 'La técnica siempre se revisa. Pero los anticuerpos altos ya explican el nivel tan bajo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'En el ensayo noruego empeoraron 26 de cada cien personas que siguieron con el original. ¿Qué enseña ese dato?',
      opciones: [
        { texto: 'Que el infliximab original pierde fuerza después de un año.', correcta: false, retro: 'El ensayo no buscaba eso. Una parte de las personas empeora por el curso de su enfermedad, con cualquier marca.' },
        { texto: 'Que el biosimilar resultó mejor que el original en Crohn.', correcta: false, retro: 'No. Con el cambio empeoraron 30 de cada cien. Se demostró que no era inaceptablemente peor.' },
        { texto: 'Que algunas personas empeoran aunque nadie les cambie nada.', correcta: true, retro: 'Eso es. Por eso un síntoma después del cambio no demuestra que el cambio lo causó. Hay que medir.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'La infección que se busca primero', texto: 'Practica cómo se sospecha y se confirma una tuberculosis antes de volver a los biológicos.', boton: 'Ver el caso de tuberculosis', ruta: '/casos-clinicos/tuberculosis' },
    { titulo: '¿Reportarías este dolor?', texto: 'Un cambio de marca con síntomas nuevos es terreno de farmacovigilancia. Ponte a prueba.', boton: 'Hacer el examen de farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'La dosis de Iván',
    enunciado: 'Iván tiene Crohn, pesa 68 kilos y recibe infliximab de 5 mg/kg cada ocho semanas. Desde hace un mes la diarrea vuelve en la semana seis. Calprotectina: 780. Nivel valle: 1,2 mg/L. Anticuerpos: no se detectan. No hay infección. El médico propone la misma dosis cada seis semanas y pide que calcules los viales, que son de 100 mg.',
    pasos: [
      { titulo: 'Confirma la inflamación', accion: 'La calprotectina de 780 es muy alta y ya se descartó infección.', porque: 'Sin inflamación demostrada, ajustar el biológico sería tratar un síntoma con otra causa.' },
      { titulo: 'Lee el nivel', accion: '1,2 mg/L es bajo y no hay anticuerpos.', porque: 'El medicamento alcanza, pero se acaba antes de tiempo. Encaja con que los síntomas vuelvan en la semana seis.' },
      { titulo: 'Calcula la dosis', accion: '5 mg/kg × 68 kg = 340 mg: 4 viales de 100 mg.', porque: 'Con tres faltarían 40 mg. El sobrante se maneja según el protocolo de la central de mezclas, sin guardarlo para después.' },
      { titulo: 'Piensa en el trámite', accion: 'Cada seis semanas son más dosis al año que cada ocho.', porque: 'La autorización vigente puede no alcanzar. Hay que renovarla antes, no cuando falte.' },
    ],
    conclusion: 'El cambio de intervalo tiene lógica: hay inflamación, poco medicamento y ningún anticuerpo. Se preparan cuatro viales por dosis y se revisa la autorización hoy.',
  },
  practica: {
    titulo: 'La primera infusión de Lucero',
    objetivo: [2, 3],
    enunciado: 'Lucero pesa 54 kilos y recibe mañana su primera dosis de infliximab de 5 mg/kg. En la carpeta encuentras una prueba de tuberculosis negativa de hace dos meses, antígeno de superficie de hepatitis B negativo, y nada más sobre ese virus. En la entrevista cuenta que de joven tuvo «una hepatitis» y que ayer se le reventó un absceso junto al ano.',
    preguntas: [
      '¿Qué falta en los exámenes?',
      '¿Se puede aplicar mañana?',
      '¿Cuántos viales de 100 mg harían falta y qué se vigila durante la infusión?',
    ],
    pistas: ['El antígeno negativo no descarta una hepatitis B pasada.', 'Un absceso es una infección activa.'],
    solucion: [
      'Faltan los anticuerpos contra la superficie y contra el centro del virus. Con antígeno negativo y el segundo positivo habría una infección pasada, que se puede reactivar.',
      'No mañana. El absceso debe valorarse y drenarse si hace falta. Se llama al médico hoy, no cuando ella ya esté en la silla.',
      'La dosis sería 5 × 54 = 270 mg: tres viales. Durante la infusión se vigilan presión, respiración, piel y síntomas, y se tiene a mano el protocolo de reacciones.',
      'Se le explica por qué se corre la fecha. Nadie quiere que crea que perdió el cupo.',
    ],
  },
  caso: {
    titulo: 'Placas en los codos',
    objetivo: 3,
    contexto: 'Un profesor de música con Crohn lleva dieciocho meses con adalimumab y su intestino está en calma. Desde hace un mes tiene placas rojas con escamas en los codos y el cuero cabelludo. Leyó que es alergia y pensaba saltarse la dosis del viernes.',
    pregunta: '¿Qué le aconsejas?',
    opciones: [
      { texto: 'Que se salte la dosis y espere a que la piel mejore sola.', correcta: false, retro: 'Saltarse dosis baja el nivel y favorece los anticuerpos. Puede perder un tratamiento que le funciona.' },
      { texto: 'Que siga igual, porque el adalimumab también trata la psoriasis.', correcta: false, retro: 'La trata en muchas personas y la provoca en algunas. Por eso no se descarta que venga del medicamento.' },
      { texto: 'Que use una crema para hongos durante un mes y luego avise.', correcta: false, retro: 'Puede ser un hongo, pero no se adivina. Un mes de crema equivocada retrasa el diagnóstico.' },
      { texto: 'Que no la suspenda por su cuenta y consulte pronto con dermatología.', correcta: true, retro: 'Sí. Puede ser psoriasis paradójica. Muchas veces se controla con tratamiento en la piel, sin cambiar el biológico.' },
    ],
  },
  errores: [
    { error: 'Llamar «genérico» al biosimilar.', correccion: 'Un genérico es una molécula pequeña, copia exacta. Un biológico lo hacen células y siempre varía un poco. Al biosimilar se le exige probar que esa variación no importa.' },
    { error: 'Contestar «eso es psicológico» cuando alguien se siente mal tras el cambio.', correccion: 'El síntoma es real y puede tener otra causa. Se pregunta, se mide y se reporta si hay sospecha.' },
    { error: 'Pedir solo el antígeno de superficie de la hepatitis B.', correccion: 'Se piden los tres marcadores. El anticuerpo contra el centro del virus revela una infección pasada.' },
    { error: 'Subir la dosis de un biológico sin comprobar que hay inflamación.', correccion: 'El dolor o la diarrea pueden venir de otra parte. Primero la prueba, después el ajuste.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hacen infliximab y adalimumab?', respuesta: 'Son anticuerpos que atrapan el TNF, una señal que mantiene encendida la inflamación.' },
    { objetivo: 2, pregunta: '¿Por qué se busca tuberculosis antes de un anti-TNF?', respuesta: 'Porque el TNF ayuda a mantenerla encerrada. Al bloquearlo, una infección dormida puede despertar en pocas semanas.' },
    { objetivo: 3, pregunta: '¿Qué síntomas de los nervios piden consulta el mismo día?', respuesta: 'Visión borrosa, hormigueo que avanza, mareo persistente o debilidad en las piernas.' },
    { objetivo: 4, pregunta: 'Hay inflamación y el nivel del medicamento es suficiente. ¿Qué sigue?', respuesta: 'Pensar en un medicamento con otro mecanismo. Más dosis no arregla una vía que ya está bloqueada.' },
    { objetivo: 5, pregunta: '¿Cuándo conviene hablar del cambio a un biosimilar?', respuesta: 'Antes de que ocurra, con información clara y segura. Así se reduce el efecto nocebo.' },
  ],
  resumen: [
    'Los anti-TNF atrapan una señal de inflamación. Esa señal también vigila la tuberculosis, y por eso se busca antes.',
    'Hepatitis B se estudia con tres marcadores. Fiebre o absceso aplazan la dosis.',
    'Si parecen fallar, primero se demuestra la inflamación y después se miden nivel y anticuerpos.',
    'Un biosimilar puede ocupar el lugar del original. Lo que no se puede omitir es avisar, explicar y anotar marca y lote.',
  ],
  referencias: [SONIC, AGACU, AGACROHN, BSGCU, KEANE, VHBAGA, INFUSION, PIEL, LOH, LINFOMA, PANTS, BSGCROHN, NORSWITCH, BHAT],
  keywords: ['infliximab', 'adalimumab', 'anti-TNF', 'biosimilar', 'inmunogenicidad', 'efecto nocebo', 'enfermedad de Crohn'],
};
