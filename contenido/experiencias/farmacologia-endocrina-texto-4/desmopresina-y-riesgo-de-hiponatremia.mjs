/**
 * Benilda, Simeón, Jeremías y la droguería de Puerto Asís son ficticios, armados para estudiar. Las cifras sí son
 * de las fuentes abiertas.
 *
 * Fuentes abiertas el 23-dic-2026. Leído completo: Atila 2026, del que salen la farmacología de la desmopresina,
 *   las formas y dosis de inicio, la frecuencia de hiponatremia, el método de omisión de dosis y el manejo de la
 *   hiponatremia aguda. Leídos completos los dos informes de caso de las imágenes. Solo resumen: la revisión
 *   Cochrane de 2025 sobre enuresis, porque PMC no entrega su texto completo. De ella se afirma únicamente lo que
 *   su resumen dice con todas sus letras.
 *
 * Decisiones:
 *   Las cifras de sodio van en milimoles por litro escritos con palabras, para que el texto se pueda leer en voz
 *     alta sin signos.
 *   La discrepancia sobre la vía nasal se cuenta con sus dos caras, como pide el encargo.
 *   No se da ninguna pauta personalizada: las dosis de inicio se citan como referencia de la fuente y toda
 *     decisión se remite a quien prescribe.
 */
import { atila26, malik25, hahn25, maturu21 } from './fuentes.mjs';

export default {
  titulo: 'Desmopresina: diabetes insípida, enuresis y riesgo de hiponatremia',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Cerramos la unidad con la otra mitad de la hipófisis. Y con un medicamento que puede sacar a alguien de una deshidratación o meterlo en una urgencia neurológica.' },
  objetivo: 'El objetivo de esta clase es que entiendas en qué se diferencia la desmopresina de la vasopresina, qué dice la evidencia sobre la enuresis y cómo se reconoce a tiempo la hiponatremia.',
  gancho: {
    titulo: 'Dos cajas iguales, dos historias distintas',
    texto: 'En la droguería de Puerto Asís hay dos personas esperando el mismo principio activo. Benilda tiene 34 años, trabaja en una cooperativa de cacao y lleva ocho meses orinando sin parar. Le midieron el sodio, le hicieron una resonancia y le explicaron que su hipófisis no está soltando la hormona que retiene el agua. Detrás de ella espera una señora con su hijo Simeón, de ocho años, que sigue mojando la cama y al que le acaban de formular lo mismo. Jeremías, el químico farmacéutico, sabe que son dos situaciones que no se parecen en casi nada. Y sabe que las dos comparten el mismo riesgo, que es el que de verdad hay que explicar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional atiende a una persona al otro lado del mostrador de un servicio farmacéutico y le señala una caja de medicamento.',
      pie: 'El mismo principio activo puede salir del mostrador hacia dos historias muy distintas. Lo que las une es una señal de alarma común.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/neurohipofisis-sin-punto-brillante.webp', ancho: 700, alto: 358,
      credito: { fuente: 'Malik A, Goyal A, Gupta R, et al. Ochsner J. 2025;25(1):67–72, figura 1', url: 'https://doi.org/10.31486/toj.24.0089', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos resonancias de la base del cráneo, de perfil. En la primera una flecha apunta al sitio donde debería verse un punto claro y no se ve nada; en la segunda el tallo aparece realzado con contraste.',
      pie: 'Resonancia de un caso de deficiencia de vasopresina. La flecha de la primera imagen marca el lugar donde debería estar el punto brillante de la hipófisis posterior, que no aparece. En la segunda, el tallo realza con contraste sin engrosarse.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/mielinolisis-del-puente-en-resonancia.webp', ancho: 750, alto: 368,
      credito: { fuente: 'Maturu MVS, Datla AV, Selvadasan V, et al. Cureus. 2021;13(11):e19644, figura 1', url: 'https://doi.org/10.7759/cureus.19644', licencia: 'CC BY 3.0', cambios: 'Recorte: fila superior de la figura original.' },
      alt: 'Dos cortes de resonancia del cerebro vistos desde arriba. En el centro del tronco encefálico hay una zona redondeada más clara que el tejido de alrededor, con el borde externo respetado.',
      pie: 'Resonancia de un caso de mielinolisis central del puente. La zona clara del centro es la lesión, y el borde del tronco queda respetado. Es la consecuencia que se intenta evitar cuando se corrige un sodio bajo demasiado rápido.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si cierras la llave de salida de un tanque y sigues echando agua por arriba, ¿qué pasa con lo que hay dentro?',
      respuesta: 'Se diluye y se desborda. Esa es exactamente la hiponatremia por desmopresina: el agua entra y no sale.',
    },
  ],
  objetivos: [
    'Explicar en qué se diferencia la desmopresina de la vasopresina.',
    'Reconocer las formas disponibles de desmopresina y sus dosis de inicio.',
    'Interpretar lo que la revisión Cochrane de 2025 dice sobre la enuresis.',
    'Detectar la hiponatremia por desmopresina y saber qué no se hace con ella.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Vasopresina', definicion: 'Hormona que retiene agua en el riñón. Dura cerca de diez minutos en la sangre [1].' },
    { icono: 'Lock', termino: 'Receptor V2', definicion: 'El receptor renal por el que se retiene agua. Es casi el único que toca la desmopresina [1].' },
    { icono: 'Timer', termino: 'Vida media larga', definicion: 'La desmopresina dura de seis a catorce horas según la vía de administración [1].' },
    { icono: 'AlertTriangle', termino: 'Hiponatremia dilucional', definicion: 'Sodio bajo por exceso de agua retenida, no por falta de sal [1].' },
    { icono: 'Repeat', termino: 'Omisión programada', definicion: 'Saltar o retrasar una dosis una o dos veces por semana para dejar salir agua [1].' },
  ],
  mapa: {
    centro: 'Desmopresina, de la farmacia a la casa',
    ramas: [
      { titulo: 'Qué es', icono: 'Droplets', nodos: ['Análogo de vasopresina', 'Casi solo efecto V2', 'Dura muchas horas'] },
      { titulo: 'Para qué', icono: 'ClipboardList', nodos: ['Deficiencia de vasopresina', 'Enuresis nocturna', 'Con evidencia distinta en cada caso'] },
      { titulo: 'El riesgo', icono: 'AlertTriangle', nodos: ['Agua que entra y no sale', 'Náusea, vómito, cefalea', 'Confusión y convulsión'] },
      { titulo: 'Si ocurre', icono: 'XCircle', nodos: ['No suspender de golpe', 'Corregir despacio', 'Sodio cada pocas horas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos historias en la misma fila',
      parrafos: [
        'Jeremías atiende primero a Benilda. Le pregunta cuánta agua toma al día y ella responde con una cifra que a cualquiera le parecería exagerada.',
        'Lo que tiene Benilda es una deficiencia de vasopresina. Su riñón no recibe la orden de retener agua, así que el agua se va. La sed no es un capricho: es lo único que la mantiene compensada.',
        'Simeón, en cambio, no tiene ninguna enfermedad de la hipófisis. Tiene ocho años y moja la cama, que es algo frecuente y que casi siempre se resuelve con el tiempo.',
        'Los dos van a usar desmopresina, y ahí termina el parecido. En Benilda el medicamento repone algo que falta. En Simeón hace que el riñón produzca menos orina durante la noche.',
        'Esa diferencia cambia la conversación. A Benilda hay que explicarle que el tratamiento es para años. A la mamá de Simeón, que es para un periodo y que hay otras opciones.',
        'Y hay una frase que Jeremías les va a decir a las dos, con las mismas palabras. El agua que se toma mientras el medicamento está actuando se queda dentro [1].',
      ],
    },
    {
      titulo: 'Una hormona retocada en dos sitios',
      parrafos: [
        'La vasopresina del cuerpo actúa sobre dos tipos de receptor. Sobre uno aprieta los vasos sanguíneos. Sobre el otro, el **receptor V2** del riñón, retiene agua [1]. Y dura poco: cerca de diez minutos en la sangre [1].',
        'La desmopresina es esa misma molécula con dos cambios. El resultado es alta selectividad por el receptor V2, actividad despreciable sobre los vasos y una duración de **seis a catorce horas** según la vía [1].',
        'Eso explica por qué sirve como medicamento y por qué es peligrosa si se descuida. Mientras está actuando, el riñón no puede deshacerse del agua sobrante.',
        'Viene en varias formas, con dosis de inicio distintas. La fuente que seguimos recoge inicio con 1 microgramo por vía intravenosa, subcutánea o intramuscular; 10 microgramos por vía intranasal; de 50 a 100 microgramos en comprimidos; y 60 microgramos por vía sublingual [1]. La titulación suele empezar por la dosis de la noche [1].',
        'Una advertencia sobre el diagnóstico, por si alguien llega con una resonancia en la mano. La hipófisis posterior se ve normalmente como un punto brillante, y en la imagen de esta clase no aparece [2]. Pero ese signo no basta por sí solo: falta hasta en el 70 % de quienes tienen deficiencia de vasopresina y también hasta en el 39 % de quienes tienen polidipsia primaria [1]. Con la edad, falta en más de la mitad de las personas sanas [1].',
        'Hay un escenario donde la desmopresina tiene buena prensa y conviene decirlo. En el embarazo es segura, no la degrada la enzima que destruye la vasopresina y no induce el parto [1]. A veces hacen falta dosis mayores, y tras el parto suele bajar la necesidad [1].',
      ],
    },
    {
      titulo: 'La enuresis, con los números delante',
      parrafos: [
        'La enuresis afecta hasta al 20 % de los niños de cinco años y al 2 % de los adultos [3]. Casi siempre remite sola, aunque el costo social y emocional puede ser alto [3].',
        'La revisión Cochrane de 2025 reunió 95 estudios y 8473 participantes, de los cuales 5434 recibieron desmopresina [3]. Vale la pena mirar qué encontró y con qué certeza.',
        'Frente a placebo, la desmopresina **puede** reducir en 1,81 el número de noches mojadas por semana, con un intervalo de 2,24 a 1,39, y certeza baja [3]. Y **probablemente** logra que más niños alcancen 14 noches secas seguidas, con un riesgo relativo de 3,18, de 1,75 a 5,80, y certeza moderada [3].',
        'Frente a la alarma de enuresis, el resultado es distinto de lo que mucha gente espera. Hay poca o ninguna diferencia en lograr esas 14 noches secas, con un riesgo relativo de 0,98 [3]. Y la alarma **puede** mejorar el número de niños secos en el seguimiento posterior, con certeza moderada [3].',
        'Combinar las dos cosas añade algo. Frente a la desmopresina sola, la combinación probablemente reduce las noches mojadas y puede aumentar los que logran 14 noches secas, con un riesgo relativo de 1,26 [3].',
        'Los efectos adversos descritos son mareo, cefalea, cambios de ánimo, molestia abdominal, molestia nasal, hiponatremia y un caso de convulsión [3]. Frente a placebo, la diferencia global en efectos adversos fue escasa o nula [3].',
        'La conclusión que Jeremías le da a la mamá de Simeón es honesta. El medicamento funciona mientras se usa, la certeza de la evidencia es baja, y la alarma es una opción comparable que conviene hablar con el pediatra.',
      ],
    },
    {
      titulo: 'El agua que entra y no sale',
      parrafos: [
        'Ahora el riesgo que comparten Benilda y Simeón, y que es el motivo de esta clase.',
        'Durante el tratamiento prolongado, entre el **22 % y el 31 %** de las personas presentan hiponatremia leve o moderada [1]. Y hasta el **26 %** pueden necesitar hospitalización por esa causa [1]. No es una rareza de libro.',
        'Los síntomas tempranos no suenan a urgencia, y ese es el problema. Náusea, vómito, dolor de cabeza y letargo [1]. Después llegan la confusión, las convulsiones y el coma [1].',
        'Por eso el consejo de farmacia es una frase que se repite igual a las dos familias. Si aparece náusea, vómito o dolor de cabeza mientras se usa desmopresina, se consulta y se mide el sodio. No se espera a ver si pasa.',
        'Hay una estrategia descrita que reduce ese riesgo y que se llama la **omisión programada**. Consiste en saltar o retrasar una dosis una o dos veces por semana, para que el riñón pueda eliminar el agua acumulada [1]. Quienes la practicaban tuvieron significativamente menos episodios de hiponatremia ambulatoria y menos hospitalizaciones [1]. No es algo que decida la farmacia, pero sí algo que vale la pena preguntar en consulta.',
        'Sobre la vía, las fuentes no coinciden del todo. La farmacovigilancia sugirió más riesgo con la forma nasal, con una reducción del 60 % al pasar a la oral; análisis más recientes no encuentran diferencia significativa entre formulaciones [1]. Conviene contarlo así, con las dos caras.',
        'Y existe el problema contrario, que casi nadie anticipa. Cerca del 20 % de los pacientes hospitalizados presentan hipernatremia, y uno de cada cuatro refirió deshidratación por no haber podido tomar su desmopresina durante un ayuno [1]. Una cirugía programada puede dejar a alguien sin su dosis sin que nadie lo note.',
      ],
    },
    {
      titulo: 'Cuando el sodio ya bajó',
      parrafos: [
        'Aquí hay una serie pequeña y muy aleccionadora, de 15 pacientes con hiponatremia por desmopresina [1].',
        'En 13 de ellos se suspendió el medicamento al ingreso. Con suero salino hipertónico, la corrección media fue de **37 milimoles por litro en 48 horas**. Doce tuvieron lesión neurológica grave, nueve quedaron con secuelas permanentes y tres murieron [1].',
        'En los otros dos se mantuvo la desmopresina. La corrección fue de **11 milimoles por litro en 48 horas** y los dos se recuperaron sin secuelas [1].',
        'La explicación es mecánica. Al suspender el medicamento, el riñón recupera de golpe su capacidad de eliminar agua, el sodio sube muy rápido y aparece la **desmielinización osmótica** [1]. Es lo que muestra la resonancia de esta clase: una lesión en el centro del tronco encefálico, con el borde respetado [4].',
        'De ahí salen tres recomendaciones. La primera: **no suspender la desmopresina** en la fase aguda [1]. La segunda: restricción hídrica leve, y en hiponatremia grave con síntomas, suero salino al 3 % en bolos de 100 a 150 mililitros [1]. La tercera: medir el sodio cada 2 a 4 horas [1].',
        'El límite de velocidad también está escrito. No más de **12 milimoles por litro en 24 horas**, y de 6 a 8 cuando hay riesgo de desmielinización osmótica [1]. Ese riesgo aumenta con sodio por debajo de 110 milimoles por litro, alcoholismo, enfermedad del hígado, desnutrición, potasio bajo y fósforo bajo [1].',
        'Jeremías entrega las dos cajas con la misma hoja impresa. La hoja dice qué hacer ante náusea, vómito o dolor de cabeza. Y lleva una línea más para el carné de Benilda: «si queda en ayunas para una cirugía, avisar que uso desmopresina». Con eso cerramos la unidad del hueso y la hipófisis.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'De la vasopresina a la desmopresina',
      alt: 'Esquema que compara la vasopresina natural y la desmopresina en receptores, duración y efecto sobre los vasos.',
      origen: 'La hipófisis posterior no suelta vasopresina suficiente',
      nodos: [
        { icono: 'Droplets', titulo: 'Vasopresina', efecto: 'Actúa en dos receptores', texto: 'Aprieta vasos y retiene agua. Dura unos diez minutos.', tono: 'normal' },
        { icono: 'Shuffle', titulo: 'Dos retoques', efecto: 'Cambia la molécula', texto: 'Se gana selectividad y se pierde el efecto vascular.', tono: 'normal' },
        { icono: 'Lock', titulo: 'Desmopresina', efecto: 'Actúa casi solo en V2', texto: 'Retiene agua y dura de seis a catorce horas.', tono: 'bien' },
        { dibujo: 'rinon', titulo: 'Riñón', efecto: 'Produce menos orina', texto: 'Mientras dura el efecto, el agua sobrante no sale.', tono: 'alerta' },
      ],
      resultado: 'Lo que cura la poliuria es lo mismo que, con agua de más, produce hiponatremia.',
      fuente: 'Atila et al., 2026 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Formas de desmopresina y dosis de inicio citadas',
      alt: 'Tabla con las vías de administración de desmopresina, su presentación y la dosis de inicio recogida en la fuente.',
      columnas: ['Vía', 'Presentación', 'Dosis de inicio citada'],
      filas: [
        ['Intravenosa, subcutánea o intramuscular', '4 microgramos por mililitro', '1 microgramo'],
        ['Intranasal', '0,1 miligramos por mililitro', '10 microgramos'],
        ['Comprimidos por boca', '100 o 200 microgramos', 'De 50 a 100 microgramos'],
        ['Sublingual', '60, 120 o 240 microgramos', '60 microgramos'],
      ],
      nota: 'Son las dosis de inicio que recoge la revisión citada, no una pauta personal. La titulación suele empezar por la dosis de la noche y la ajusta quien prescribe.',
      fuente: 'Atila et al., 2026 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Cuánta gente moja la cama',
      alt: 'Gráfico de barras con el porcentaje de enuresis en niños de cinco años y en adultos.',
      eje: 'Personas afectadas, en porcentaje',
      barras: [
        { etiqueta: 'Niños de cinco años', valor: 20, rotulo: 'hasta 20 %', tono: 'alerta' },
        { etiqueta: 'Adultos', valor: 2, rotulo: '2 %', tono: 'normal' },
      ],
      fuente: 'Hahn et al., 2025 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Qué hacer ante una sospecha de sodio bajo',
      alt: 'Flujo de decisión ante síntomas compatibles con hiponatremia en alguien que usa desmopresina.',
      preguntas: [
        {
          pregunta: '¿Qué síntomas tiene la persona?',
          respuestas: [
            { cuando: 'Náusea, vómito, dolor de cabeza o letargo', hacer: 'Consulta hoy y medición de sodio.', sigue: true, tono: 'alerta' },
            { cuando: 'Confusión, convulsión o somnolencia profunda', hacer: 'Urgencias, sin esperar.', tono: 'alto' },
          ],
        },
        {
          pregunta: 'Ya en el hospital, ¿qué conviene recordar?',
          respuestas: [
            { cuando: 'Alguien propone suspender la desmopresina', hacer: 'En la fase aguda no se suspende: la corrección se acelera.', tono: 'alto' },
            { cuando: 'Hay hiponatremia grave con síntomas', hacer: 'Salino al 3 % en bolos de 100 a 150 mililitros, con sodio cada 2 a 4 horas.', tono: 'alerta' },
            { cuando: 'Hay factores de riesgo de desmielinización', hacer: 'El límite baja de 12 a entre 6 y 8 milimoles por litro en 24 horas.', tono: 'alto' },
          ],
        },
      ],
      nota: 'Son los criterios de la revisión citada. La conducta la decide el equipo tratante.',
      fuente: 'Atila et al., 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Náusea y dolor de cabeza no son poca cosa',
      texto: 'En alguien que usa desmopresina, esos dos síntomas son la primera cara de una hiponatremia. Se consulta y se mide el sodio.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', dato: '37 contra 11', titulo: 'Milimoles por litro en 48 horas',
      texto: 'La corrección media fue de 37 milimoles por litro en quienes suspendieron la desmopresina, y de 11 en quienes la mantuvieron. Son 15 pacientes de una misma serie.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Alguien pregunta por qué no se usa vasopresina directamente en lugar de desmopresina.',
      opciones: [
        { texto: 'Porque la vasopresina dura unos diez minutos y además aprieta los vasos', correcta: true, retro: 'Correcto. La desmopresina gana duración y pierde casi todo el efecto vascular [1].' },
        { texto: 'Porque la vasopresina no actúa sobre el receptor renal que retiene agua', correcta: false, retro: 'Sí actúa sobre él. La diferencia está en la duración y en la selectividad.' },
        { texto: 'Porque la desmopresina actúa sobre los dos receptores y es más completa', correcta: false, retro: 'Es al revés: su actividad sobre los vasos es despreciable [1].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una familia pregunta si la desmopresina cura la enuresis mejor que la alarma.',
      opciones: [
        { texto: 'Sí, la revisión muestra una ventaja clara de la desmopresina sobre la alarma', correcta: false, retro: 'Hay poca o ninguna diferencia en lograr 14 noches secas, con un riesgo relativo de 0,98 [3].' },
        { texto: 'Hay poca diferencia al final del tratamiento, y la alarma puede rendir más después', correcta: true, retro: 'Eso es. La alarma puede mejorar el número de niños secos en el seguimiento [3].' },
        { texto: 'La alarma no se ha comparado nunca con la desmopresina en estudios', correcta: false, retro: 'Sí se ha comparado, y en varios estudios incluidos en esa revisión.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una persona que usa desmopresina ingresa con sodio bajo, vómito y confusión. El equipo plantea suspender el medicamento de entrada.',
      opciones: [
        { texto: 'Es lo correcto: retirarlo permite que el riñón elimine el agua sobrante', correcta: false, retro: 'Eso es justamente lo que acelera la corrección y produce desmielinización [1].' },
        { texto: 'Conviene recordar que en la fase aguda no se suspende, por el riesgo de corregir muy rápido', correcta: true, retro: 'Correcto. En la serie citada, quienes la mantuvieron corrigieron despacio y se recuperaron [1].' },
        { texto: 'Da igual, porque la velocidad de corrección depende solo del suero que se use', correcta: false, retro: 'Depende también de si el riñón recupera de golpe su capacidad de eliminar agua.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Otro medicamento que baja el sodio',
      texto: 'Las tiazidas también se asocian a hiponatremia. Abre la monografía y busca qué dice sobre el sodio.',
      boton: 'Abrir la monografía', ruta: '/vademecum/hidroclorotiazida',
    },
    {
      titulo: 'Entregar bien es media clase',
      texto: 'Esta unidad se jugó entera en lo que se explica al entregar. Mide cómo lo tienes.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'La hoja que Jeremías entrega con la caja',
    enunciado: 'Jeremías quiere una hoja que sirva igual para Benilda y para la mamá de Simeón, con cuatro puntos y ninguna palabra técnica.',
    pasos: [
      { titulo: 'Punto uno', accion: 'Mientras el medicamento actúa, el agua que se toma se queda dentro.', porque: 'Es la idea que explica todo lo demás [1].' },
      { titulo: 'Punto dos', accion: 'Si aparece náusea, vómito o dolor de cabeza, se consulta y se mide el sodio.', porque: 'Son los síntomas tempranos de la hiponatremia [1].' },
      { titulo: 'Punto tres', accion: 'Si hay confusión o convulsión, se va a urgencias.', porque: 'Es la fase avanzada del mismo problema [1].' },
      { titulo: 'Punto cuatro', accion: 'Si queda en ayunas para una cirugía, hay que avisar que usa desmopresina.', porque: 'Uno de cada cuatro hospitalizados refirió deshidratación por esa causa [1].' },
      { titulo: 'Cierre', accion: 'Preguntar en consulta si conviene omitir una dosis una o dos veces por semana.', porque: 'Esa práctica se asoció a menos hiponatremia y menos hospitalizaciones [1].' },
    ],
    conclusion: 'Cuatro frases y una pregunta para la consulta. Ninguna de ellas cambia la dosis desde la farmacia.',
  },
  practica: {
    titulo: 'Tres llamadas en la misma tarde', objetivo: [4, 2],
    enunciado: 'Primera: Benilda llama con dolor de cabeza y dos vómitos desde ayer. Segunda: la mamá de Simeón cuenta que el niño tomó mucha agua en un partido y esa noche se tomó su pastilla igual. Tercera: un hombre que usa desmopresina en aerosol pregunta si pasarse a comprimidos es más seguro.',
    preguntas: [
      '¿Qué le dices a Benilda y con qué urgencia?',
      '¿Qué le explicas a la mamá de Simeón sobre lo que pasó?',
      '¿Qué le respondes al tercero sobre la vía?',
    ],
    pistas: [
      'Los síntomas tempranos de hiponatremia son los que menos se parecen a una urgencia.',
      'Sobre la vía, las fuentes no dicen lo mismo y conviene contar las dos caras.',
    ],
    solucion: [
      'Que consulte hoy y le midan el sodio. Náusea, vómito, cefalea y letargo son el cuadro temprano de hiponatremia por desmopresina [1].',
      'Que el agua tomada mientras el medicamento actúa se queda dentro, y que eso diluye el sodio. Conviene contarlo en la próxima consulta y preguntar cómo manejar los días de mucha hidratación [1].',
      'Que la farmacovigilancia sugirió más riesgo con la forma nasal, con una reducción del 60 % al pasar a la oral, pero que análisis recientes no hallan diferencia significativa. El cambio lo decide quien prescribe [1].',
    ],
  },
  caso: {
    titulo: 'El ayuno de la cirugía', objetivo: [4],
    contexto: 'Una mujer que usa desmopresina por deficiencia de vasopresina entra a cirugía programada. La dejan en ayunas desde la noche anterior y nadie registra su medicamento. A las veinte horas está somnolienta y con el sodio alto.',
    pregunta: '¿Qué ocurrió?',
    opciones: [
      { texto: 'Retuvo agua por el ayuno y por eso el sodio se alteró en esa dirección', correcta: false, retro: 'Reteniendo agua el sodio baja. Aquí subió, que es lo contrario.' },
      { texto: 'Se quedó sin su dosis, perdió agua por la orina y se deshidrató', correcta: true, retro: 'Correcto. Uno de cada cuatro hospitalizados refirió deshidratación por no poder tomarla en ayunas [1].' },
      { texto: 'El ayuno por sí solo explica el sodio alto en cualquier persona sana', correcta: false, retro: 'En alguien con el mecanismo del agua intacto, un ayuno corto no produce ese cuadro.' },
    ],
  },
  errores: [
    { error: 'Tratar la desmopresina y la vasopresina como lo mismo.', correccion: 'La desmopresina actúa casi solo sobre el receptor V2 y dura de seis a catorce horas, frente a unos diez minutos [1].' },
    { error: 'Leer una náusea con dolor de cabeza como un malestar pasajero.', correccion: 'Son los síntomas tempranos de la hiponatremia. Se consulta y se mide el sodio [1].' },
    { error: 'Suspender la desmopresina al ingresar por hiponatremia.', correccion: 'En la fase aguda no se suspende: la corrección se acelera y aparece desmielinización osmótica [1].' },
    { error: 'Presentar la desmopresina como claramente superior a la alarma en enuresis.', correccion: 'Hay poca o ninguna diferencia en lograr 14 noches secas, y la alarma puede rendir más en el seguimiento [3].' },
    { error: 'Olvidar la desmopresina cuando la persona queda en ayunas.', correccion: 'Cerca del 20 % de los hospitalizados tuvo hipernatremia, y uno de cada cuatro refirió deshidratación por ese motivo [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos diferencias separan la desmopresina de la vasopresina?', respuesta: 'Actúa casi solo sobre el receptor V2 y dura de seis a catorce horas, frente a unos diez minutos.' },
    { objetivo: 2, pregunta: '¿Qué vías de administración tiene la desmopresina?', respuesta: 'Intravenosa, subcutánea o intramuscular, intranasal, comprimidos por boca y sublingual.' },
    { objetivo: 3, pregunta: '¿Qué encontró la revisión Cochrane al comparar desmopresina con alarma?', respuesta: 'Poca o ninguna diferencia en lograr 14 noches secas, y la alarma puede rendir más en el seguimiento.' },
    { objetivo: 4, pregunta: 'Nombra los cuatro síntomas tempranos de hiponatremia.', respuesta: 'Náusea, vómito, dolor de cabeza y letargo.' },
    { objetivo: 4, pregunta: '¿Cuál es el límite de corrección del sodio en 24 horas?', respuesta: 'No más de 12 milimoles por litro, y de 6 a 8 si hay riesgo de desmielinización osmótica.' },
  ],
  resumen: [
    'La desmopresina actúa casi solo sobre el receptor V2 y dura de seis a catorce horas, frente a unos diez minutos de la vasopresina.',
    'Entre el 22 % y el 31 % de quienes la usan de forma prolongada presentan hiponatremia, y hasta el 26 % pueden requerir hospitalización.',
    'Náusea, vómito, dolor de cabeza y letargo son la primera cara del sodio bajo; después llegan confusión y convulsiones.',
    'En la fase aguda no se suspende el medicamento, porque la corrección se acelera y aparece desmielinización osmótica.',
    'En enuresis mejora las noches secas mientras se usa, con certeza baja, y la alarma puede rendir más en el seguimiento.',
  ],
  referencias: [atila26, malik25, hahn25, maturu21],
  keywords: ['desmopresina', 'vasopresina', 'deficiencia de vasopresina', 'diabetes insípida', 'enuresis nocturna', 'hiponatremia', 'desmielinización osmótica', 'receptor V2'],
};
