/**
 * Clase piloto del formato de diciembre de 2026 (docs/PROMPT-MAESTRO-CLASES.md).
 *
 * Fuentes abiertas y leídas el 21-dic-2026. Los artículos, por su resumen o
 * texto completo en PubMed; la ficha técnica, la EMA, la ADA y KDIGO, en su
 * sitio. Las TFG se calcularon con CKD-EPI 2021:
 *   70 años, creatinina 1,4 mg/dL → hombre 54, mujer 40
 *   62 años, mujer, 1,1 mg/dL     → 57
 *   74 años, hombre, 1,7 mg/dL    → 42
 */
export default {
  titulo: 'Metformina: mecanismo, indicaciones, dosificación y ajuste por función renal',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. La clase de hoy es sobre la metformina, uno de los medicamentos que más vas a entregar en tu vida profesional. Vamos a recorrerla con calma: qué hace en el cuerpo, a quién le sirve, cómo se empieza y cuánta permite cada riñón. Está escrita para que la entiendas igual si la lees o si la escuchas. Cuando aparezca un término nuevo, lo explicamos ahí mismo.' },
  objetivo: 'El objetivo es sencillo de decir y muy útil en el mostrador: que al ver una fórmula de metformina sepas si la dosis es segura para esa persona, y que puedas explicarle cómo tomarla sin que la abandone.',
  gancho: {
    titulo: 'La misma creatinina, dos decisiones distintas',
    texto: 'Imagina esta escena. Un hombre y una mujer llegan a la farmacia. Los dos tienen 70 años. Los dos traen la misma fórmula: metformina de 850 mg, tres veces al día. Y los dos tienen la misma creatinina: 1,4 mg/dL. Parecen el mismo caso, pero no lo son. Él puede seguir con metformina, a una dosis algo menor. Ella está tomando más del doble de lo que su riñón permite. ¿Cómo lo supimos? Guarda la pregunta: al final de la clase vas a poder responderla en dos minutos.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Consulta en un servicio farmacéutico: una profesional explica cómo tomar un medicamento a un hombre mayor.',
      pie: 'La primera entrega de metformina es el mejor momento para explicar qué va a sentir la persona y cuándo consultar.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/colon-antes-y-despues-de-metformina.webp', ancho: 1058, alto: 490,
      alt: 'Dos imágenes de PET del abdomen de una persona. Antes de la metformina el colon casi no se ve; después aparece oscuro, sobre todo a los lados.',
      pie: 'La misma persona, sin diabetes, antes y después de tomar metformina. Es un PET, un examen que muestra en oscuro los tejidos que captan más glucosa. A la izquierda, antes, el intestino casi no se nota. A la derecha, después, el colon aparece dibujado en negro. La vejiga se ve oscura en las dos porque por ahí sale la sustancia del examen.',
      credito: { fuente: 'Bahler L, Holleman F, Chan MW, et al. PLoS One. 2017;12(5):e0176242, figura 2', url: 'https://doi.org/10.1371/journal.pone.0176242', licencia: 'CC BY 4.0', cambios: 'Recorte: uno de los cinco casos publicados.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/glomerulo-de-control.webp', ancho: 588, alto: 438,
      alt: 'Corte de riñón visto al microscopio. En el centro, un glomérulo: un ovillo redondo de vasos diminutos rodeado por un espacio blanco.',
      pie: 'Un corte de riñón visto al microscopio, de una persona sin diabetes. El ovillo redondo rodeado por un espacio blanco es un glomérulo, uno de los muchos filtros que tiene cada riñón. La tasa de filtración estima cuánto trabajan todos juntos.',
      credito: { fuente: "D'Marco L, Puchades MJ, Escudero-Saiz V, et al. J Diabetes Res. 2022;2022:3893853, figura 1", url: 'https://doi.org/10.1155/2022/3893853', licencia: 'CC BY 4.0', cambios: 'Recorte: panel D, del grupo de control.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una persona toma solo metformina y se salta el almuerzo. ¿Esperas una hipoglucemia?',
      respuesta: 'Es poco probable. La metformina no hace que el páncreas libere más insulina, así que por sí sola casi nunca baja la glucosa de más. El riesgo aparece cuando se combina con insulina o con una sulfonilurea.',
    },
    {
      pregunta: '¿Qué dato te dice si la dosis es segura: la creatinina o la tasa de filtración glomerular (TFG)?',
      respuesta: 'La TFG. La creatinina depende también de la edad, del sexo y del músculo. En la sección 5 verás cuánto cambia la conducta.',
    },
  ],
  objetivos: [
    'Explicar cómo baja la glucosa la metformina y por qué, sola, casi nunca causa hipoglucemia.',
    'Planear el inicio y el aumento de la dosis para que la persona la tolere.',
    'Ajustar la dosis con la TFG, no con la creatinina aislada.',
    'Reconocer cuándo se suspende y qué controles necesita quien la toma.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Biguanida', definicion: 'Grupo químico de la metformina. Baja la glucosa sin estimular la secreción de insulina [1].' },
    { icono: 'Flame', termino: 'Gluconeogénesis', definicion: 'Fabricación de glucosa nueva en el hígado a partir de lactato, glicerol y aminoácidos. Es el proceso que más frena la metformina [2].' },
    { icono: 'CalendarClock', termino: 'Titulación', definicion: 'Aumento de la dosis paso a paso, para que el intestino se adapte.' },
    { icono: 'Droplets', termino: 'TFG estimada', definicion: 'Volumen de sangre que filtran los riñones por minuto. Se calcula con creatinina, edad y sexo, y se expresa en ml/min/1,73 m².' },
  ],
  mapa: {
    centro: 'Metformina',
    ramas: [
      { titulo: 'Cómo actúa', icono: 'Flame', nodos: ['Frena la glucosa del hígado', 'Actúa en el intestino', 'No libera insulina'] },
      { titulo: 'Cómo se inicia', icono: 'CalendarClock', nodos: ['500 u 850 mg', 'Con comida', 'Subir poco a poco'] },
      { titulo: 'Cómo se ajusta', icono: 'Droplets', nodos: ['TFG 45 a 59: hasta 2.000 mg', 'TFG 30 a 44: hasta 1.000 mg', 'TFG menor de 30: no se usa'] },
      { titulo: 'Qué se vigila', icono: 'Activity', nodos: ['TFG', 'HbA1c', 'Vitamina B12'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dónde actúa: primero el hígado',
      parrafos: [
        'Empecemos por el hígado. Piensa en él como una fábrica de glucosa. En una persona sin diabetes, esa fábrica baja el ritmo cuando ya hay suficiente azúcar en la sangre. En la diabetes tipo 2 no baja: sigue produciendo, incluso de noche. La metformina frena esa fábrica, y ese es su efecto principal [2]. El nombre técnico es **gluconeogénesis hepática**, que quiere decir fabricar glucosa nueva en el hígado.',
        'El músculo también ayuda, porque capta algo más de glucosa. Parte de esa mejoría parece una consecuencia de tener el azúcar más bajo [2].',
        'Y falta un tercer lugar: el intestino. En un ensayo probaron una metformina que casi no pasaba a la sangre. Aun así, conservó buena parte del efecto. Sus autores propusieron que el sitio principal era el intestino [3]. Otros investigadores siguen pensando que es el hígado [2]. **El detalle molecular todavía se discute**, y está bien decirlo así.',
        'Lo que no se discute es la idea que vas a usar todos los días: la metformina no le pide más insulina al páncreas. Por eso, cuando se toma sola, no produce hipoglucemia, es decir, no baja el azúcar más de la cuenta [1].',
      ],
    },
    {
      titulo: 'Para quién es y cuánto se puede esperar',
      parrafos: [
        '¿A quién le sirve? La ficha técnica la indica en la diabetes tipo 2 cuando la alimentación y el ejercicio no alcanzan. Se usa sola o combinada, en adultos y en niños desde los 10 años [1].',
        'Las guías la siguen recomendando, con un cambio importante. Si la persona tiene enfermedad del corazón, insuficiencia cardíaca o enfermedad renal crónica, necesita además un fármaco que haya demostrado proteger esos órganos. Son dos familias: los inhibidores de SGLT2 y los agonistas de GLP-1. Y se recomiendan **con metformina o sin ella** [4].',
        'Ahora, ¿cuánto baja? Lo medimos con la hemoglobina glicosilada, el examen que resume el azúcar de los últimos tres meses. En promedio, la metformina sola la baja cerca de **un punto**. Baja algo menos cuando se suma a otros tratamientos, y más cuando la dosis es alta [5]. En un ensayo, 500 mg al día la bajaron 0,6 puntos, y 2.000 mg, dos puntos completos [6].',
        '¿Y a largo plazo? Hay un estudio famoso, el UKPDS. Allí, las personas con sobrepeso y diabetes reciente que tomaron metformina tuvieron un 32 % menos de complicaciones que quienes solo hicieron dieta [7]. Es de 1998 y el grupo era pequeño. Apoya su uso, pero no reemplaza a los fármacos que hoy tienen beneficio probado en el corazón.',
      ],
    },
    {
      titulo: 'Empezar bajo y subir despacio',
      parrafos: [
        'Si te quedas con una sola frase de esta parte, que sea esta: **el intestino marca el ritmo**.',
        'La ficha técnica europea empieza con 500 u 850 mg, dos o tres veces al día, con las comidas o después de ellas. A los diez o quince días se revisa la dosis [1]. La guía KDIGO, que es la de los especialistas en riñón, propone algo más suave. Una sola toma al día, y cada semana se agrega otra igual [8]. Si a la persona le preocupa el estómago, este camino es razonable.',
        '¿Hasta dónde se sube? En Europa, el máximo es de **3.000 mg al día**, repartidos en tres tomas [1]. En Estados Unidos es de 2.000 o 2.550 mg, según la presentación [4]. En Colombia, confírmalo en la ficha que autorizó el INVIMA para el producto que entregas.',
        'Antes de cada aumento, haz dos preguntas. Primera: ¿la glucosa todavía lo necesita? Segunda: ¿el estómago lo tolera? Si la segunda respuesta es no, espera una semana más en el mismo escalón. Una dosis media que la persona sí toma vale más que una dosis alta que deja en el cajón.',
      ],
    },
    {
      titulo: 'Lo que la persona va a sentir, y lo que no',
      parrafos: [
        'Hablemos de lo que la persona te va a contar. Náuseas, diarrea y dolor de estómago son **muy frecuentes al comienzo**. Casi siempre desaparecen solos. Ayuda repartir la dosis, tomarla con comida y subirla despacio [1].',
        'El truco está en decirlo antes. Puedes usar palabras como estas: «Los primeros días puede sentir el estómago revuelto. Suele pasar. Si no pasa, me llama y lo ajustamos». Quien sabe que la molestia es pasajera tiene menos razones para dejar el tratamiento.',
        '¿Y si no pasa? La Asociación Americana de Diabetes, la ADA, sugiere probar la tableta de liberación prolongada, que suelta el medicamento poco a poco [4]. Vale la pena intentarlo, con expectativas realistas. Cuando se reunieron los estudios, redujo la mala digestión, pero no cambió de forma clara la diarrea ni las náuseas [9].',
        'Ahora, lo que la persona no va a sentir: la falta de **vitamina B12**. El uso prolongado de metformina reduce su absorción [10]. Al principio no da señales. KDIGO aconseja medirla cuando el tratamiento pasa de cuatro años [8]. Hazlo antes si hay anemia, hormigueo o una dieta sin alimentos de origen animal. ¿Por qué importa tanto? Porque un hormigueo por falta de B12 se puede confundir con el de la diabetes, y este sí se corrige.',
      ],
    },
    {
      titulo: 'La dosis la decide la TFG',
      parrafos: [
        'Llegamos al centro de la clase: el riñón. La metformina entra al cuerpo y sale por la orina igual a como entró. Si el riñón filtra menos, el medicamento se acumula. Así de simple.',
        'Por eso necesitas un número: la tasa de filtración glomerular, o TFG. Te dice cuánta sangre limpian los riñones por minuto. Se calcula **antes de empezar** y luego al menos una vez al año. Si la persona es mayor, o su riñón está en riesgo, cada tres a seis meses [1].',
        '¿Y la creatinina? Sola, engaña, sobre todo en personas mayores o con poco músculo. La TFG se obtiene con una calculadora que combina creatinina, edad y sexo. Hoy se usa la ecuación CKD-EPI del año 2021, que ya no incluye la raza [11].',
        'Durante años, muchas personas dejaron la metformina apenas subía su creatinina. En 2016, la Agencia Europea de Medicamentos revisó los datos. Permitió usarla con una TFG de 30 a 59, ajustando la dosis. **Por debajo de 30 sigue contraindicada** [12].',
        'Queda una zona gris: de 30 a 44. Ahí hay dos situaciones. Si la persona **ya la toma**, las guías coinciden en reducir la dosis. Si se trata de **empezar**, no coinciden. La ADA no lo recomienda [4]. KDIGO lo acepta, con la mitad de la dosis [8]. Es una decisión del médico tratante, con los riesgos sobre la mesa.',
        'Y un truco para recordar los máximos: baja un escalón de mil en mil. Tres mil con una TFG de 60 o más. Dos mil, de 45 a 59. Mil, de 30 a 44. Y cero por debajo de 30.',
      ],
    },
    {
      titulo: 'Cuándo se detiene',
      parrafos: [
        '¿Qué es lo que queremos evitar con tanto cuidado? Se llama **acidosis láctica**: el ácido láctico se acumula en la sangre. Es muy rara, pero grave. Una revisión calculó entre 3 y 10 casos al año por cada cien mil personas tratadas. Es una cifra parecida a la de quienes tienen diabetes y no toman metformina [13]. En un estudio con muchas personas, el riesgo solo aumentó con claridad cuando la TFG bajó de 30 [14].',
        'Aquí hay una trampa. La TFG de hace tres meses no sirve si hoy la persona está deshidratada. Piensa en alguien con vómito, diarrea intensa o fiebre, que casi no ha bebido. Su riñón de hoy no es el del último examen. En ese caso, la metformina **se interrumpe de forma temporal** y se consulta.',
        'También está contraindicada en infección grave, choque, insuficiencia cardíaca descompensada, insuficiencia hepática y alcoholismo [1].',
        'Y hay dos pausas que se programan. Una, cuando van a aplicar contraste yodado en la vena o en la arteria. La otra, cuando hay cirugía con anestesia general, espinal o epidural. Se reinicia después de 48 horas, solo si la función del riñón se revisó y está estable [1]. Las veremos a fondo en la próxima clase.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Tres órganos, un resultado: menos glucosa en sangre',
      alt: 'La metformina actúa en el hígado, donde reduce la producción de glucosa; en el intestino, donde retrasa la absorción y cambia señales hormonales; y en el músculo, que capta más glucosa.',
      origen: 'Metformina oral',
      nodos: [
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Efecto principal', texto: 'Produce menos glucosa nueva [2].', tono: 'normal' },
        { dibujo: 'intestino', titulo: 'Intestino', efecto: 'Aporta; se investiga cuánto', texto: 'Retrasa la absorción de glucosa y modifica señales hormonales [1,2].', tono: 'normal' },
        { dibujo: 'musculo', titulo: 'Músculo', efecto: 'Efecto secundario', texto: 'Capta más glucosa cuando hay insulina [1,2].', tono: 'normal' },
      ],
      resultado: 'La glucosa baja sin que el páncreas libere más insulina: por eso, sola, no causa hipoglucemia.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Cuánto baja la HbA1c según con qué se use',
      alt: 'La metformina baja más la HbA1c cuando se usa sola: algo más de un punto. Al sumarla a insulina, algo más de medio punto.',
      eje: 'Puntos porcentuales de HbA1c que baja frente al control. El punto es la media y la línea, el intervalo de confianza del 95 %.',
      barras: [
        { etiqueta: 'Metformina sola', valor: 1.12, min: 0.92, max: 1.32, rotulo: '1,12 (0,92–1,32)', tono: 'normal' },
        { etiqueta: 'Agregada a otro oral', valor: 0.95, min: 0.77, max: 1.13, rotulo: '0,95 (0,77–1,13)', tono: 'normal' },
        { etiqueta: 'Agregada a insulina', valor: 0.6, min: 0.3, max: 0.91, rotulo: '0,60 (0,30–0,91)', tono: 'normal' },
      ],
      nota: 'La respuesta de cada persona varía: mide la HbA1c a los tres meses para saber cuánto bajó la suya.',
      fuente: 'metanálisis de Hirst y colaboradores [5].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Un inicio gradual, semana a semana',
      alt: 'Ejemplo de titulación: 500 mg al día la primera semana, 1.000 mg la segunda, 1.500 mg la tercera y 2.000 mg desde la cuarta, solo si se necesita y se tolera.',
      hitos: [
        { cuando: 'Semana 1', titulo: '500 mg al día', texto: 'Con la comida principal.' },
        { cuando: 'Semana 2', titulo: '1.000 mg al día', texto: '500 mg con el desayuno y 500 mg con la cena.' },
        { cuando: 'Semana 3', titulo: '1.500 mg al día', texto: '500 mg con el desayuno y 1.000 mg con la cena.' },
        { cuando: 'Semana 4', titulo: '2.000 mg al día', texto: '1.000 mg con el desayuno y 1.000 mg con la cena.' },
      ],
      nota: 'Ejemplo para una persona con TFG de 60 o más y tabletas de liberación inmediata. Se sube solo si la glucosa lo necesita y el estómago lo permite.',
      fuente: 'elaborado con los aumentos de 500 mg cada 7 días de KDIGO [8].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Metformina según la TFG: lo que dicen tres fuentes',
      alt: 'A medida que baja la TFG baja la dosis máxima, y con menos de 30 la metformina no se usa. Entre 30 y 44, las guías no coinciden sobre si se puede empezar.',
      columnas: ['TFG (ml/min/1,73 m²)', 'Dosis máxima al día (ficha europea) [1]', 'ADA 2026 [4]', 'KDIGO 2022 [8]'],
      filas: [
        ['60 a 89', '3.000 mg. Considerar reducirla si la TFG va bajando.', 'Usar.', 'Usar. Control al menos anual.'],
        ['45 a 59', '2.000 mg', 'Usar.', 'Usar. Considerar menos dosis si hay riesgo de hipoxia. Control cada 3 a 6 meses.'],
        ['30 a 44', '1.000 mg. Revisar antes los factores de riesgo de acidosis láctica.', '**No iniciar.** Reducir la dosis si ya la toma.', 'Iniciar con la mitad de la dosis y llegar hasta la mitad del máximo. Reducir a la mitad si ya la toma.'],
        ['Menos de 30', '**Contraindicada**', '**Suspender**', '**Suspender**'],
      ],
      nota: 'Con TFG de 30 a 59, la ficha europea pide que la dosis inicial no pase de la mitad del máximo.',
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'Riesgo de acidosis con metformina según la TFG',
      alt: 'El riesgo de acidosis con metformina casi no cambia mientras la TFG sea de 30 o más. Por debajo de 30, se duplica.',
      eje: 'Riesgo de hospitalización por acidosis frente a personas que no usaban metformina (razón de riesgo ajustada, intervalo de confianza del 95 %).',
      barras: [
        { etiqueta: 'TFG 45 a 59', valor: 1.16, min: 0.95, max: 1.41, rotulo: '1,16 (0,95–1,41)', tono: 'normal' },
        { etiqueta: 'TFG 30 a 44', valor: 1.09, min: 0.83, max: 1.44, rotulo: '1,09 (0,83–1,44)', tono: 'normal' },
        { etiqueta: 'TFG menor de 30', valor: 2.07, min: 1.33, max: 3.22, rotulo: '2,07 (1,33–3,22)', tono: 'alto' },
      ],
      referencia: { valor: 1, texto: 'La línea punteada marca 1: el mismo riesgo que sin metformina.' },
      nota: 'Si el intervalo cruza la línea, el estudio no demuestra un aumento del riesgo. Es un estudio observacional: muestra asociación, no causa.',
      fuente: 'cohorte de Lazarus y colaboradores [14].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Tres preguntas ante una fórmula de metformina',
      alt: 'Flujo de decisión: primero, si hay una enfermedad aguda; segundo, cuál es la TFG; tercero, si la dosis supera el máximo para esa TFG.',
      preguntas: [
        { pregunta: '¿Hoy hay vómito, diarrea intensa, fiebre alta, infección grave o falta de aire?', respuestas: [
          { cuando: 'Sí', hacer: 'Interrumpir de forma temporal y remitir a valoración el mismo día.', tono: 'alto' },
          { cuando: 'No', hacer: 'Buscar la última TFG y su fecha.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuál es la TFG?', respuestas: [
          { cuando: 'Menos de 30', hacer: 'No se usa. Contactar al médico para cambiar el tratamiento.', tono: 'alto' },
          { cuando: '30 o más', hacer: 'Comparar la dosis con el máximo de su rango.', tono: 'bien', sigue: true },
          { cuando: 'No hay, o es antigua', hacer: 'Pedir creatinina y calcularla.', tono: 'alerta' },
        ] },
        { pregunta: '¿La dosis diaria supera el máximo para esa TFG?', respuestas: [
          { cuando: 'Sí', hacer: 'Proponer al médico la dosis ajustada y acordar el control.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Dispensar, explicar cómo tomarla y anotar el próximo control.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica europea [1].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Para recordar los máximos',
      texto: 'Baja un escalón de 1.000 mg con cada rango: **3.000** con TFG de 60 o más, **2.000** entre 45 y 59, **1.000** entre 30 y 44 y **cero** por debajo de 30.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una paciente toma metformina y glibenclamida. Tiene temblor y sudor frío antes del almuerzo, y su glucometría marca 58 mg/dL. ¿Cuál es la explicación más probable?',
      opciones: [
        { texto: 'La metformina, porque frena la producción de glucosa del hígado.', correcta: false, retro: 'Es cierto que frena esa producción, pero no la apaga ni libera insulina. Sola casi nunca baja la glucosa hasta 58.' },
        { texto: 'La glibenclamida, porque estimula la secreción de insulina.', correcta: true, retro: 'Es una sulfonilurea: libera insulina aunque la glucosa ya esté baja. Trata primero la hipoglucemia y avisa al médico para revisar esa dosis.' },
        { texto: 'La suma de los dos en partes iguales.', correcta: false, retro: 'La combinación baja más la glucosa, pero el que puede llevarla por debajo de lo normal es el que libera insulina.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un paciente empezó con 850 mg tres veces al día y a los cuatro días dice: «Tengo diarrea, la voy a dejar». No tiene fiebre y bebe y come bien. ¿Qué propones?',
      opciones: [
        { texto: 'Que aguante con la misma dosis, porque la molestia se pasa sola.', correcta: false, retro: 'Suele pasar, pero empezó con 2.550 mg al día. Pedirle que aguante es arriesgarse a que la abandone.' },
        { texto: 'Acordar con el médico una toma diaria con comida y subir cada semana.', correcta: true, retro: 'El problema es la velocidad, no el fármaco. Volver al primer escalón conserva el tratamiento.' },
        { texto: 'Suspenderla y anotar en su historia que no tolera la metformina.', correcta: false, retro: 'Es pronto para hablar de intolerancia: todavía no ha probado un inicio gradual.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Ten la dosis a la mano', texto: 'La monografía reúne presentaciones, ajuste renal, contraindicaciones e interacciones para consultarlas en el mostrador.', boton: 'Ver la monografía', ruta: '/vademecum/metformina' },
    { titulo: 'Úsalo con una persona completa', texto: 'Resuelve el caso clínico de diabetes tipo 2, pregunta por pregunta, y recibe la explicación de cada decisión.', boton: 'Resolver el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'La misma creatinina en un hombre y una mujer',
    enunciado: 'Volvamos al comienzo. Los dos tienen 70 años, creatinina de 1,4 mg/dL estable y toman 850 mg tres veces al día. No tienen ninguna enfermedad aguda. ¿La dosis es adecuada para cada uno?',
    pasos: [
      { titulo: 'Suma la dosis diaria', accion: '850 mg × 3 = **2.550 mg al día**.', porque: 'Los máximos se dan por día. Comparar una sola tableta con la tabla es un error fácil de cometer.' },
      { titulo: 'Calcula la TFG de cada uno', accion: 'Con la ecuación CKD-EPI 2021 [11], el hombre tiene **54** y la mujer, **40** ml/min/1,73 m².', porque: 'A igual creatinina e igual edad, la ecuación estima menos filtración en la mujer, porque en promedio produce menos creatinina.' },
      { titulo: 'Ubica cada TFG en la tabla', accion: '54 está entre 45 y 59: máximo 2.000 mg. 40 está entre 30 y 44: máximo **1.000 mg** [1].', porque: 'El rango, y no el número suelto, define la conducta.' },
      { titulo: 'Compara y decide', accion: 'A él le sobran 550 mg. A ella, 1.550 mg: más del doble de su máximo.', porque: 'Los dos necesitan un ajuste, pero el de ella es más urgente. En ella también conviene revisar si otro fármaco protege mejor su riñón.' },
    ],
    conclusion: 'Los dos pueden seguir con metformina. Propones al médico un máximo de 2.000 mg al día para él y de 1.000 mg para ella, con control de TFG cada 3 a 6 meses.',
  },
  practica: {
    titulo: 'Planea un inicio seguro', objetivo: [2, 3],
    enunciado: 'Mujer de 62 años con diabetes tipo 2 recién diagnosticada. HbA1c de 8,1 %, creatinina de 1,1 mg/dL confirmada en dos controles, sin enfermedad cardiovascular. Hace diez años probó la metformina y la dejó por diarrea: empezó con dos tabletas de 850 mg al día. El médico quiere intentarlo de nuevo y te pide un plan.',
    preguntas: [
      '¿Cuál es su TFG y cuál sería su dosis máxima diaria?',
      '¿Con qué dosis empezarías y cada cuánto la subirías?',
      '¿Qué controles dejas programados?',
    ],
    pistas: [
      'Usa una calculadora CKD-EPI 2021 con creatinina de 1,1 mg/dL, 62 años y sexo femenino. El resultado está entre 45 y 59.',
      'Su problema anterior fue la velocidad. Busca en la sección 3 la pauta que empieza con una sola toma al día.',
      'Son tres controles: uno mide el efecto, otro la seguridad y otro la tolerancia.',
    ],
    solucion: [
      '**TFG y máximo.** Su TFG es de 57 ml/min/1,73 m². Su máximo es de 2.000 mg al día y la dosis inicial no debe pasar de 1.000 mg [1]. Como está por encima de 45, tanto la ADA como KDIGO aceptan iniciarla [4,8].',
      '**Inicio.** 500 mg una vez al día con la comida principal, con aumentos de 500 mg cada 7 días si la tolera [8]. Si aparece diarrea, vuelve al escalón anterior una o dos semanas. Si persiste, prueba la liberación prolongada sin prometer que la quitará.',
      '**Controles.** Llamada o visita en las primeras dos semanas para la tolerancia, HbA1c a los tres meses para el efecto y TFG cada 3 a 6 meses, porque está por debajo de 60 [8].',
      'Si propusiste empezar otra vez con 850 mg dos veces al día, revisa la dosis inicial: son 1.700 mg, más de la mitad de su máximo, y es la misma pauta que ya falló.',
    ],
  },
  caso: {
    titulo: 'Don Ernesto se siente bien', objetivo: [3, 4],
    contexto: 'Don Ernesto tiene 74 años y diabetes tipo 2 desde hace doce. Toma metformina de 850 mg cada 8 horas y su HbA1c es de 7,2 %. No tiene molestias. Trae exámenes de esta semana: creatinina de 1,7 mg/dL, TFG de 42 ml/min/1,73 m² y albúmina en orina elevada. Hace seis meses su TFG era de 44.',
    pregunta: '¿Qué le propones al médico tratante?',
    opciones: [
      { texto: 'Dejar la dosis igual: la HbA1c está bien, no hay síntomas y la TFG casi no cambió en seis meses.', correcta: false, retro: 'La estabilidad es buena noticia, pero toma 2.550 mg y su máximo es de 1.000. La acumulación no avisa con síntomas al comienzo.' },
      { texto: 'Suspender la metformina hoy, porque con enfermedad renal está contraindicada.', correcta: false, retro: 'La contraindicación empieza por debajo de 30. Suspenderla sin reemplazo le quitaría control sin necesidad.' },
      { texto: 'Bajar a 500 mg dos veces al día, controlar la TFG en 3 a 6 meses y valorar un fármaco que proteja el riñón.', correcta: true, retro: 'Respeta el máximo de 1.000 mg para su TFG [1]. Además, con enfermedad renal crónica las guías recomiendan un inhibidor de SGLT2, un agonista de GLP-1 o ambos por su beneficio en el riñón, sin importar la HbA1c [4].' },
      { texto: 'Cambiar a liberación prolongada con la misma dosis diaria, que pasa más despacio a la sangre.', correcta: false, retro: 'Cambia la velocidad de absorción, no la eliminación. El riñón tendría que sacar los mismos 2.550 mg.' },
    ],
  },
  errores: [
    { error: 'Suspender la metformina apenas sube la creatinina.', correccion: 'Calcula la TFG. Entre 30 y 59 se ajusta la dosis; por debajo de 30 se suspende [1].' },
    { error: 'Empezar con la dosis plena para ganar tiempo.', correccion: 'Empieza con una toma al día y sube cada semana. La prisa se paga con diarrea y abandono.' },
    { error: 'Prometer que la liberación prolongada quita la diarrea.', correccion: 'Preséntala como una prueba. Su ventaja digestiva demostrada es menor de lo que se suele decir [9].' },
    { error: 'Atribuir todo hormigueo en los pies a la diabetes.', correccion: 'Si lleva años con metformina, pide vitamina B12: esa causa se puede corregir.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la metformina sola casi nunca causa hipoglucemia?', respuesta: 'Porque no estimula la secreción de insulina. Reduce la glucosa que fabrica el hígado.' },
    { objetivo: 2, pregunta: 'Propón una dosis inicial suave y su ritmo de aumento.', respuesta: '500 mg una vez al día con comida, y 500 mg más cada 7 días según la tolerancia y la glucosa.' },
    { objetivo: 3, pregunta: 'TFG de 50: ¿cuál es la dosis máxima diaria?', respuesta: '2.000 mg al día, con control de TFG cada 3 a 6 meses.' },
    { objetivo: 3, pregunta: 'TFG de 35 en alguien que nunca ha tomado metformina: ¿se inicia?', respuesta: 'Las guías no coinciden. La ADA no lo recomienda; KDIGO acepta la mitad de la dosis. Lo decide el médico según el riesgo.' },
    { objetivo: 4, pregunta: 'La persona amanece con vómito y diarrea intensa. ¿Qué hace con la metformina?', respuesta: 'La interrumpe de forma temporal y consulta. La deshidratación puede hacer que se acumule.' },
    { objetivo: 4, pregunta: '¿Qué vitamina se controla con los años y por qué?', respuesta: 'La B12, porque la metformina reduce su absorción en el intestino.' },
  ],
  resumen: [
    'Baja la glucosa sobre todo porque **frena la producción del hígado**, sin liberar insulina.',
    'Se empieza con **500 u 850 mg con comida** y se sube despacio, según la glucosa y la tolerancia.',
    'La dosis máxima la decide la **TFG**: 3.000, 2.000 y 1.000 mg al día; por debajo de 30 no se usa.',
    'Se interrumpe en enfermedad aguda con **deshidratación**, y se vigilan la TFG, la HbA1c y la vitamina B12.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Metformina Cinfa 850 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS-CIMA. [citado 21 dic 2026].', url: 'https://cima.aemps.es/cima/dochtml/ft/68167/FT_68167.html' },
    { cita: 'LaMoia TE, Shulman GI. Cellular and molecular mechanisms of metformin action. Endocr Rev. 2021;42(1):77-96.', url: 'https://doi.org/10.1210/endrev/bnaa023' },
    { cita: 'Buse JB, DeFronzo RA, Rosenstock J, Kim T, Burns C, Skare S, et al. The primary glucose-lowering effect of metformin resides in the gut, not the circulation: results from short-term pharmacokinetic and 12-week dose-ranging studies. Diabetes Care. 2016;39(2):198-205.', url: 'https://doi.org/10.2337/dc15-0488' },
    { cita: 'American Diabetes Association Professional Practice Committee for Diabetes. 9. Pharmacologic approaches to glycemic treatment: Standards of Care in Diabetes—2026. Diabetes Care. 2026;49(Suppl 1):S183-S215.', url: 'https://doi.org/10.2337/dc26-S009' },
    { cita: 'Hirst JA, Farmer AJ, Ali R, Roberts NW, Stevens RJ. Quantifying the effect of metformin treatment and dose on glycemic control. Diabetes Care. 2012;35(2):446-54.', url: 'https://doi.org/10.2337/dc11-1465' },
    { cita: 'Garber AJ, Duncan TG, Goodman AM, Mills DJ, Rohlf JL. Efficacy of metformin in type II diabetes: results of a double-blind, placebo-controlled, dose-response trial. Am J Med. 1997;103(6):491-7.', url: 'https://doi.org/10.1016/s0002-9343(97)00254-4' },
    { cita: 'UK Prospective Diabetes Study (UKPDS) Group. Effect of intensive blood-glucose control with metformin on complications in overweight patients with type 2 diabetes (UKPDS 34). Lancet. 1998;352(9131):854-65.', url: 'https://pubmed.ncbi.nlm.nih.gov/9742977/' },
    { cita: 'Kidney Disease: Improving Global Outcomes (KDIGO) Diabetes Work Group. KDIGO 2022 clinical practice guideline for diabetes management in chronic kidney disease. Kidney Int. 2022;102(5S):S1-S127.', url: 'https://doi.org/10.1016/j.kint.2022.06.008' },
    { cita: 'Abrilla AA, Pajes ANNI, Jimeno CA. Metformin extended-release versus metformin immediate-release for adults with type 2 diabetes mellitus: a systematic review and meta-analysis of randomized controlled trials. Diabetes Res Clin Pract. 2021;178:108824.', url: 'https://doi.org/10.1016/j.diabres.2021.108824' },
    { cita: 'Aroda VR, Edelstein SL, Goldberg RB, Knowler WC, Marcovina SM, Orchard TJ, et al. Long-term metformin use and vitamin B12 deficiency in the Diabetes Prevention Program Outcomes Study. J Clin Endocrinol Metab. 2016;101(4):1754-61.', url: 'https://doi.org/10.1210/jc.2015-3754' },
    { cita: 'Inker LA, Eneanya ND, Coresh J, Tighiouart H, Wang D, Sang Y, et al. New creatinine- and cystatin C-based equations to estimate GFR without race. N Engl J Med. 2021;385(19):1737-49.', url: 'https://doi.org/10.1056/NEJMoa2102953' },
    { cita: 'European Medicines Agency. Metformin and metformin-containing medicines: use of metformin to treat diabetes now expanded to patients with moderately reduced kidney function [Internet]. Amsterdam: EMA; 2016 [citado 21 dic 2026].', url: 'https://www.ema.europa.eu/en/medicines/human/referrals/metformin-metformin-containing-medicines' },
    { cita: 'Inzucchi SE, Lipska KJ, Mayo H, Bailey CJ, McGuire DK. Metformin in patients with type 2 diabetes and kidney disease: a systematic review. JAMA. 2014;312(24):2668-75.', url: 'https://doi.org/10.1001/jama.2014.15298' },
    { cita: 'Lazarus B, Wu A, Shin JI, Sang Y, Alexander GC, Secora A, et al. Association of metformin use with risk of lactic acidosis across the range of kidney function: a community-based cohort study. JAMA Intern Med. 2018;178(7):903-10.', url: 'https://doi.org/10.1001/jamainternmed.2018.0292' },
  ],
  keywords: [
    'metformina mecanismo de acción', 'metformina dosis', 'metformina dosis máxima', 'metformina función renal',
    'metformina TFG 30', 'metformina TFG 45', 'metformina titulación', 'metformina vitamina B12', 'metformina acidosis láctica',
    'curso metformina diabetes',
  ],
};
