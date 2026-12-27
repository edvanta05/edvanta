/**
 * Unidad 2, clase 6. La pluma, la cadena de frío y la técnica de inyección.
 *
 * Leídos completos: las secciones 4.2, 6.3, 6.4, 6.5 y 6.6 de las dos fichas
 * técnicas europeas y las instrucciones de uso de la pluma del prospecto de
 * diabetes; la alerta de la EMA del 3 de septiembre de 2025. En PMC: Mader y
 * otros, 2024; Yu y otros, 2023, con su figura 3; Kaufmann y otros, 2021,
 * con su figura 1; Ashraf y otros, 2024, con su figura; Sterckx y De Keyser,
 * 2026; y la introducción de Marassi y otros, 2022.
 *
 * FITTER Forward, 2025, solo se pudo leer en su resumen de PubMed: la clase
 * cita de ella únicamente lo que dice el resumen y la lista de autores.
 *
 * La lipohipertrofia y el estudio de calor son de insulina. La clase lo dice
 * cada vez y no traslada sus cifras a la liraglutida.
 *
 * Lucía y la enfermera de esta clase son ficticias.
 */
import { KAUFMANN, EMA_DIABETES, MADER, EMA_PESO, YU, KLONOFF, MARASSI, EMA_ILEGALES, ASHRAF, STERCKX, OMS_FALSIFICADOS } from './fuentes.mjs';
import { PLUMA } from './presentaciones.mjs';

export default {
  titulo: 'La pluma, la cadena de frío y la técnica de inyección',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la sexta clase del Curso de liraglutida para visitadores médicos, la última de la unidad 2. Ya conoces la molécula y sus dos esquemas de dosis. Hoy te ocupas de lo que pasa en las manos del paciente: la pluma, la nevera y la aguja. Un buen medicamento mal guardado o mal aplicado no da el resultado esperado.',
  },
  objetivo: 'Al terminar vas a poder explicar la conservación, la técnica de inyección y la rotación de sitios que el paciente debe seguir con la pluma de liraglutida.',
  gancho: {
    titulo: 'Tres preguntas en Montería',
    texto: 'La enfermera educadora de un programa de diabetes en Montería le escribe a Lucía. Una paciente guarda la pluma en uso en la guantera del carro. Otro reutiliza la misma aguja toda la semana para ahorrar. Y una tercera compró una pluma más barata en una página de internet. La enfermera quiere respuestas con fuente para su próxima charla. Al final de esta clase vas a poder dárselas.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/temperatura-en-un-hogar-sin-nevera.webp', ancho: 665, alto: 355,
      credito: { fuente: 'Kaufmann B, Boulle P, Berthou F, et al. PLoS One. 2021;16(2):e0245372, figura 1', url: 'https://doi.org/10.1371/journal.pone.0245372', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Registro de temperatura de siete días dentro de una vivienda. La curva sube y baja en ciclos de 12 horas, con mínimos de 25 grados y máximos de 37 grados.',
      pie: 'Temperatura medida durante siete días en la vivienda de un paciente de un campamento de refugiados del norte de Kenia, sin nevera. Osciló entre 25 y 37 °C [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/regresion-de-lipohipertrofia-al-rotar-sitios.webp', ancho: 731, alto: 304,
      credito: { fuente: 'Yu J, Wang H, Zhou M, et al. Diagnostics (Basel). 2023;13(9):1515, figura 3', url: 'https://doi.org/10.3390/diagnostics13091515', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres ecografías de la misma zona de piel. En la primera, un rectángulo punteado marca una banda brillante difusa. En la segunda, a los seis meses, un óvalo marca un nódulo más pequeño. En la tercera, a los doce meses, la lesión ya no se ve.',
      pie: 'Lipohipertrofia en una persona con insulina: difusa al inicio, nodular a los seis meses y ausente a los doce, tras dejar de inyectarse en esa zona [5].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/metodo-para-evaluar-agonistas-de-glp-1-comprados-en-linea.webp', ancho: 780, alto: 459,
      credito: { fuente: 'Ashraf AR, Mackey TK, Schmidt J, et al. JAMA Netw Open. 2024;7(8):e2428280, figura', url: 'https://doi.org/10.1001/jamanetworkopen.2024.28280', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Diagrama de tres pasos: recolección de datos en buscadores, compras de prueba documentadas y evaluación de calidad con inspección del empaque, cromatografía con espectrometría de masas y pruebas microbiológicas.',
      pie: 'Así se evaluaron productos de semaglutida comprados en línea sin fórmula médica: búsqueda, compra de prueba y análisis de laboratorio [9].',
    },
  ],
  activacion: [
    { pregunta: 'Una pluma que ya se empezó a usar, ¿tiene que volver siempre a la nevera?', respuesta: 'No siempre. Después del primer uso se puede guardar por debajo de 30 °C o en la nevera, durante un mes [2].' },
    { pregunta: '¿Se puede reutilizar la aguja si se limpia con alcohol?', respuesta: 'No. La ficha pide una aguja nueva en cada inyección y guardar la pluma sin aguja [2].' },
  ],
  objetivos: [
    'Describir las partes de la pluma y la prueba de flujo que se hace con cada pluma nueva.',
    'Explicar la técnica de inyección subcutánea y la rotación de los sitios.',
    'Aplicar las condiciones de conservación antes y después del primer uso.',
    'Reconocer los riesgos de los productos ilegales y orientar hacia canales legítimos.',
  ],
  conceptos: [
    { icono: 'Syringe', termino: 'Pluma precargada', definicion: 'Dispositivo desechable de varias dosis con un cartucho de vidrio de 3 mililitros. Se usa con agujas que se compran aparte [2].' },
    { icono: 'Droplet', termino: 'Prueba de flujo', definicion: 'Comprobación que se hace con cada pluma nueva: debe salir una gota en la punta de la aguja antes de la primera dosis [2].' },
    { icono: 'Repeat', termino: 'Rotación de sitios', definicion: 'Cambiar cada día el lugar de la inyección. Reduce el riesgo de depósitos de amiloide en la piel [2].' },
    { icono: 'Snowflake', termino: 'Cadena de frío', definicion: 'Conservación entre 2 y 8 °C desde la fabricación hasta el primer uso, sin congelar [2].' },
    { icono: 'Layers', termino: 'Lipohipertrofia', definicion: 'Engrosamiento del tejido graso en sitios de inyección repetida. Está descrita sobre todo con insulina [3].' },
  ],
  mapa: {
    centro: 'La pluma en manos del paciente',
    ramas: [
      { titulo: 'La pluma', icono: 'Syringe', nodos: ['Cartucho de 18 mg', 'Aguja nueva cada vez', 'Uso personal'] },
      { titulo: 'Antes de inyectar', icono: 'Droplet', nodos: ['Revisar nombre y etiqueta', 'Prueba de flujo', 'Dosis en la ventana'] },
      { titulo: 'La inyección', icono: 'Target', nodos: ['Abdomen, muslo o brazo', 'Seis segundos', 'Rotar el sitio'] },
      { titulo: 'Conservación', icono: 'Thermometer', nodos: ['Nevera antes de abrir', 'Un mes en uso', 'Nunca congelar'] },
      { titulo: 'Producto legítimo', icono: 'ShieldCheck', nodos: ['Con fórmula médica', 'Canales autorizados', 'Desconfiar de internet'] },
    ],
  },
  secciones: [
    {
      titulo: 'La pluma por dentro',
      parrafos: [
        'La pluma de liraglutida es un dispositivo desechable de varias dosis. Por dentro lleva un cartucho de vidrio con 3 mililitros de solución, es decir, 18 mg [2]. La de diabetes solo deja marcar 0,6, 1,2 o 1,8 mg. La de manejo del peso marca de 0,6 a 3,0 mg [2,4].',
        'Las agujas no vienen en la caja. La pluma admite agujas de hasta 8 mm de largo y tan delgadas como 32G [2]. El primer paso es revisar el nombre y la etiqueta de color de la pluma. Las instrucciones lo advierten: usar el medicamento equivocado puede causar un daño grave [2].',
        'La pluma y las agujas son de un solo paciente. El prospecto pide no compartirlas con nadie y guardarlas fuera del alcance de otras personas, en especial de los niños [2]. Tampoco se debe reparar, desarmar, lavar ni lubricar. Se limpia con un paño humedecido en un detergente suave [2].',
      ],
    },
    {
      titulo: 'Antes de la primera dosis: la prueba de flujo',
      parrafos: [
        'Con cada pluma nueva se hace una prueba de flujo antes de la primera inyección. Se gira el selector hasta el símbolo de flujo. Con la aguja apuntando al techo, se golpea suavemente el cartucho para que suban las burbujas. Luego se presiona el botón hasta que la ventana marque cero. Debe aparecer una gota en la punta de la aguja [2].',
        'Si no aparece la gota, se repite hasta cuatro veces. Si sigue sin salir, se cambia la aguja y se intenta una vez más. Si aún no sale, la pluma está defectuosa y se usa otra [2]. Si la pluma se cae sobre una superficie dura, se pone una aguja nueva y se repite la prueba [2].',
        'La dosis se lee en la ventana y debe quedar alineada con el indicador. Los clics del selector no sirven para contar la dosis. La escala del cartucho tampoco, porque no es lo bastante precisa [2].',
        'Cuando la pluma no alcanza para una dosis completa, hay dos caminos. Uno es aplicar la dosis completa con una pluma nueva. El otro es dividirla entre las dos plumas, pero solo si el profesional de salud entrenó al paciente para hacerlo y con una calculadora. Si la división sale mal, se aplica de más o de menos [2].',
      ],
    },
    {
      titulo: 'La inyección y la rotación de sitios',
      parrafos: [
        'La liraglutida va bajo la piel del abdomen, del muslo o de la parte superior del brazo. Nunca se aplica en la vena ni en el músculo [2]. El paciente presiona el botón hasta que la ventana marque cero. Luego mantiene el botón presionado y la aguja bajo la piel al menos seis segundos, para recibir la dosis completa [2].',
        'Al retirar la aguja puede verse una gota en la punta: es normal y no afecta la dosis. Después se cubre la aguja con su capuchón exterior, se desenrosca y se desecha según las normas locales [2]. La pluma se guarda siempre sin aguja. Así se reduce el riesgo de contaminación, infección, goteo, agujas tapadas y dosis inexactas [2].',
        'El sitio de inyección se rota siempre. La ficha lo pide para reducir el riesgo de depósitos de amiloide en el sitio de inyección [2]. Entre las reacciones descritas está la amiloidosis cutánea en ese lugar [2]. El prospecto lo dice en palabras del paciente: cambiar cada día el sitio para no desarrollar bultos [2].',
        'Muchos pacientes con liraglutida también se aplican insulina basal, una combinación que la ficha contempla [2]. Con la insulina, el problema más conocido es la lipohipertrofia. En un estudio con ecografía en 344 personas que usaban insulina, el 76,1 % la tenía [5]. Les pidieron no inyectarse más en esas zonas. A los seis meses, las lesiones nodulares de los diez pacientes que se siguieron habían desaparecido [5].',
        'Hay un detalle que el visitador debe conocer. Al pasar a piel sana, los médicos del estudio ajustaron la insulina para reducir el riesgo de hipoglucemia [5]. Por eso, si un paciente descubre bultos, el mensaje es consultar al equipo de salud, no cambiar la dosis por su cuenta.',
        'Un metaanálisis de 37 estudios con insulina mostró que importa. En las personas con lipohipertrofia, la razón de probabilidades de hipoglucemia sin causa aparente fue de casi 7. También tenían una hemoglobina glucosilada 0,55 puntos más alta y usaban 7,68 unidades más de insulina al día. Sus autores recomiendan buscarla y enseñar a rotar los sitios y a no reutilizar agujas [3].',
        'En 2025, dieciséis especialistas de trece países actualizaron las recomendaciones mundiales de técnica de inyección de insulina. Dos de ellos están afiliados a instituciones de Bogotá. El documento cubre desde la conservación hasta el desecho de la aguja, con énfasis en prevenir la lipohipertrofia [6].',
      ],
    },
    {
      titulo: 'La cadena de frío, antes y después de abrir',
      parrafos: [
        'Antes del primer uso, la pluma se guarda en la nevera, entre 2 y 8 °C. No se congela y se mantiene lejos del congelador. Después del primer uso, se puede guardar por debajo de 30 °C o en la nevera, sin congelar, durante un mes. El capuchón se deja puesto para proteger el contenido de la luz [2,4].',
        'La vida útil de la pluma sin abrir es de 30 meses [2]. No se usa si la solución no se ve transparente e incolora o casi incolora. Tampoco si estuvo congelada, aunque después se haya descongelado [2].',
        '¿Por qué tanto cuidado? La liraglutida es un péptido. En los péptidos, los cambios de temperatura, de pH o del entorno químico pueden desnaturalizarlos, agregarlos o precipitarlos. La agregación es crítica porque puede desencadenar una respuesta inmunitaria en el paciente [7].',
        'Mira la figura de portada. Es una vivienda sin nevera en el norte de Kenia, y su temperatura osciló entre 25 y 37 °C en ciclos de 12 horas [1]. El estudio evaluó insulina humana, así que sus resultados no se trasladan a la liraglutida. Lo que sí muestra es que una casa caliente puede pasar de 30 °C varias horas al día [1].',
        'Ahí está la respuesta a la paciente de la guantera. Si el lugar donde guarda la pluma supera los 30 °C, ya no cumple la condición de la ficha. En ese caso, la opción que la cumple es la nevera, sin congelar [2].',
      ],
    },
    {
      titulo: 'Un producto legítimo, en un canal legítimo',
      parrafos: [
        'En septiembre de 2025, la Agencia Europea de Medicamentos alertó sobre un aumento brusco de medicamentos ilegales vendidos como agonistas del receptor de GLP-1. Nombró a la semaglutida, la liraglutida y la tirzepatida. Estos productos pueden no contener el principio activo o traer niveles dañinos de otras sustancias. Las autoridades identificaron cientos de perfiles falsos, anuncios y ofertas en línea [8].',
        'Un estudio hizo compras de prueba de semaglutida sin fórmula médica en seis vendedores en línea. Solo llegaron tres productos. Los otros tres vendedores eran estafas que pedían pagos extra por una supuesta aduana. Los productos recibidos tenían una pureza de 7 a 14 %, frente al 99 % anunciado. Además, traían entre 29 y 39 % más semaglutida de la que decía la etiqueta [9].',
        'El riesgo no es teórico. Un reporte de 2026 describe a una joven de 18 años, sin antecedentes, con una cetoacidosis euglucémica. Había comprado semaglutida en internet y se la aplicaba sin supervisión médica. Calculaba la dosis contando los clics de la pluma, según información sin verificar. La dosis real no se pudo saber [10]. Recuerda lo que dicen las instrucciones: los clics no sirven para medir la dosis [2].',
        'La OMS y la agencia europea coinciden en el mensaje. Estos medicamentos se compran solo con fórmula médica y en fuentes autorizadas [8,11]. Vuelve a la tercera paciente de Montería. La enfermera debe pedirle que no use esa pluma y que la consulte con su médico. Lucía refuerza el mensaje, pero nunca vende ni entrega plumas. Cómo se reporta un producto sospechoso en Colombia lo ves en la unidad 4.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'La prueba de flujo, paso a paso',
      alt: 'Esquema de cuatro pasos: girar el selector al símbolo de flujo, aguja apuntando al techo y golpear el cartucho, presionar hasta cero y ver la gota en la punta.',
      nodos: [
        { icono: 'Settings', titulo: 'Selector', efecto: 'Símbolo de flujo', texto: 'Se gira hasta que el símbolo quede frente al indicador [2].', tono: 'normal' },
        { icono: 'Hand', titulo: 'Aguja al techo', efecto: 'Suben las burbujas', texto: 'Unos golpes suaves al cartucho juntan el aire en la parte superior [2].', tono: 'normal' },
        { icono: 'Target', titulo: 'Botón', efecto: 'Hasta cero', texto: 'Se presiona hasta que la ventana marque 0 mg [2].', tono: 'normal' },
        { icono: 'Droplet', titulo: 'La gota', efecto: 'Pluma lista', texto: 'Si no sale tras cuatro intentos y un cambio de aguja, la pluma está defectuosa [2].', tono: 'bien' },
      ],
      resultado: 'Solo después de ver la gota se marca la dosis formulada [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Una aguja nueva en cada inyección',
      texto: 'La aguja se cambia cada vez y la pluma se guarda sin ella. Así se evitan contaminación, infección, goteo, agujas tapadas y dosis inexactas [2].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Lipohipertrofia y control de la glucosa en personas con insulina',
      alt: 'Barras horizontales con la razón de probabilidades: hipoglucemia sin causa aparente, 6,98; hipoglucemia en general, 6,65; variabilidad de la glucosa, 5,24.',
      eje: 'Razón de probabilidades frente a personas sin lipohipertrofia',
      barras: [
        { etiqueta: 'Hipoglucemia sin causa aparente', valor: 6.98, rotulo: '6,98', tono: 'alto' },
        { etiqueta: 'Hipoglucemia en general', valor: 6.65, rotulo: '6,65', tono: 'alto' },
        { etiqueta: 'Variabilidad de la glucosa', valor: 5.24, rotulo: '5,24', tono: 'alerta' },
      ],
      nota: 'Un valor de 1 significaría el mismo riesgo. Los datos son de insulina, no de liraglutida.',
      fuente: 'Mader y otros, 2024 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Conservación de la pluma, antes y después de abrir',
      alt: 'Tabla con cinco aspectos de conservación de la pluma sin abrir y en uso: temperatura, congelación, luz, duración y aguja.',
      columnas: ['Aspecto', 'Sin abrir', 'En uso'],
      filas: [
        ['Temperatura', 'Nevera, entre 2 y 8 °C [2]', 'Por debajo de 30 °C o en la nevera [2]'],
        ['Congelación', 'Nunca; lejos del congelador [2]', 'Nunca [2]'],
        ['Luz', 'Capuchón puesto [2]', 'Capuchón puesto [2]'],
        ['Duración', '30 meses [2]', 'Un mes desde el primer uso [2]'],
        ['Aguja', 'Sin aguja puesta [2]', 'Se retira después de cada inyección [2]'],
      ],
      fuente: 'Fichas técnicas europeas de la liraglutida, 2025 y 2026.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿Se puede usar esta pluma?',
      alt: 'Flujo de tres preguntas: si estuvo congelada, si la solución se ve transparente e incolora, y si lleva más de un mes en uso o guardada por encima de 30 grados.',
      preguntas: [
        {
          pregunta: '¿La pluma estuvo congelada alguna vez?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No se usa, aunque se haya descongelado [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿La solución se ve transparente e incolora?',
          respuestas: [
            { cuando: 'No', hacer: 'No se usa [2].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Lleva más de un mes en uso o estuvo por encima de 30 °C?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Está fuera de lo que permite la ficha: consultar al farmacéutico o al médico [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Se puede usar, con aguja nueva [2].', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En la prueba de flujo de una pluma nueva no aparece la gota tras cuatro intentos. ¿Qué sigue?',
      opciones: [
        { texto: 'Inyectar la dosis de todos modos.', correcta: false, retro: 'Sin la gota no hay seguridad de que la pluma entregue la dosis [2].' },
        { texto: 'Cambiar la aguja e intentar una vez más.', correcta: true, retro: 'Correcto. Si aún no sale, la pluma está defectuosa y se usa otra [2].' },
        { texto: 'Marcar una dosis mayor para compensar.', correcta: false, retro: 'Nunca. La dosis se marca solo después de una prueba de flujo correcta [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Por qué la ficha pide rotar siempre el sitio de inyección de la liraglutida?',
      opciones: [
        { texto: 'Para reducir el riesgo de depósitos de amiloide en la piel.', correcta: true, retro: 'Exacto. Es la razón que da la ficha técnica [2].' },
        { texto: 'Porque el brazo absorbe solo la mitad de cada dosis.', correcta: false, retro: 'La ficha no dice eso: el sitio se puede cambiar sin ajustar la dosis [2].' },
        { texto: 'Para que la aguja dure más tiempo.', correcta: false, retro: 'La aguja no se reutiliza: se cambia en cada inyección [2].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una pluma en uso se guarda en la nevera. ¿Cuánto tiempo puede usarse desde la primera inyección?',
      opciones: [
        { texto: 'Hasta la fecha de vencimiento de la caja.', correcta: false, retro: 'Esa fecha aplica a la pluma sin abrir [2].' },
        { texto: 'Una semana.', correcta: false, retro: 'El plazo es mayor: un mes [2].' },
        { texto: 'Un mes.', correcta: true, retro: 'Correcto, tanto en la nevera como por debajo de 30 °C [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la monografía', texto: 'Abre la ficha de la liraglutida en el vademécum y compara lo que dice sobre su forma de uso con lo que acabas de leer.', boton: 'Ver liraglutida', ruta: '/vademecum/liraglutida' },
    { titulo: 'Cierra la unidad 2', texto: 'Antes de pasar a la unidad 3, comprueba lo que sabes de diabetes tipo 2 con este examen.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'Lucía responde por la guantera',
    enunciado: 'La enfermera de Montería pregunta si la paciente puede seguir guardando la pluma en uso en la guantera del carro.',
    pasos: [
      { titulo: 'Ubicar el estado', accion: 'Confirma que es una pluma ya en uso, no una sin abrir.', porque: 'Las condiciones cambian después del primer uso [2].' },
      { titulo: 'Leer la condición', accion: 'Recuerda que en uso debe estar por debajo de 30 °C o en la nevera.', porque: 'Es lo que dice la sección 6.4 de la ficha [2].' },
      { titulo: 'Contrastar con el lugar', accion: 'Explica que un carro cerrado en clima caliente no garantiza estar por debajo de 30 °C.', porque: 'Una casa caliente ya puede superar esa cifra varias horas al día [1].' },
      { titulo: 'Dar la alternativa', accion: 'Sugiere que la enfermera oriente a guardarla en la nevera, sin congelar, con el capuchón puesto.', porque: 'Esa opción cumple la ficha y protege de la luz [2].' },
    ],
    conclusion: 'La enfermera recibe una respuesta con fuente. Si la pluma ya estuvo expuesta al calor, la decisión de reemplazarla la toma con el farmacéutico o el médico.',
  },
  practica: {
    titulo: 'La charla de la enfermera',
    objetivo: [1, 2],
    enunciado: 'La enfermera prepara una charla de diez minutos para pacientes que empiezan liraglutida. Te pide tres frases clave sobre la pluma y la inyección.',
    preguntas: [
      '¿Qué se hace con cada pluma nueva antes de la primera dosis?',
      '¿Cuánto tiempo se deja la aguja bajo la piel después de presionar el botón?',
      '¿Qué se hace con la aguja al terminar?',
    ],
    pistas: [
      'Busca la gota en la punta de la aguja.',
      'La cifra está en las instrucciones de uso.',
      'Piensa en cómo se guarda la pluma.',
    ],
    solucion: [
      'La prueba de flujo, hasta ver una gota en la punta de la aguja [2].',
      'Al menos seis segundos, con el botón presionado [2].',
      'Se cubre con el capuchón exterior, se desenrosca, se desecha y la pluma se guarda sin aguja [2].',
    ],
  },
  caso: {
    titulo: 'La pluma comprada en internet',
    objetivo: [3, 4],
    contexto: 'La tercera paciente de Montería compró en una página de internet una pluma que dice ser de liraglutida. Le costó la mitad y llegó sin refrigeración.',
    pregunta: '¿Qué orientación es la correcta?',
    opciones: [
      { texto: 'Puede usarla si desde hoy la guarda en la nevera con el capuchón puesto.', correcta: false, retro: 'Guardarla bien no corrige su origen: puede no tener el principio activo [8].' },
      { texto: 'No usarla, consultar al médico y comprar solo con fórmula en fuentes autorizadas.', correcta: true, retro: 'Correcto. Es el consejo de la OMS y de la agencia europea [8,11].' },
      { texto: 'Usarla a la mitad de la dosis durante una semana, para probar si funciona.', correcta: false, retro: 'Un producto ilegal puede traer más principio activo del declarado o contaminantes [9].' },
    ],
  },
  errores: [
    { error: 'Pensar que una pluma en uso debe estar siempre en la nevera.', correccion: 'En uso se puede guardar por debajo de 30 °C o en la nevera, durante un mes [2].' },
    { error: 'Reutilizar la aguja si se limpia.', correccion: 'Se usa una aguja nueva en cada inyección y la pluma se guarda sin aguja [2].' },
    { error: 'Contar los clics del selector para saber la dosis.', correccion: 'La dosis se lee en la ventana; los clics y la escala del cartucho no son precisos [2].' },
    { error: 'Inyectar siempre en el mismo sitio.', correccion: 'El sitio se rota siempre para reducir el riesgo de depósitos de amiloide [2].' },
    { error: 'Usar una pluma que estuvo congelada si ya se descongeló.', correccion: 'Una pluma que estuvo congelada no se usa [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuántos miligramos de liraglutida trae una pluma?', respuesta: '18 mg en 3 mililitros.' },
    { objetivo: 1, pregunta: '¿Qué largo máximo de aguja admite la pluma?', respuesta: 'Hasta 8 mm, y tan delgada como 32G.' },
    { objetivo: 2, pregunta: '¿En qué zonas se aplica la liraglutida?', respuesta: 'Bajo la piel del abdomen, del muslo o de la parte superior del brazo.' },
    { objetivo: 2, pregunta: '¿Qué proporción de personas con insulina tenía lipohipertrofia en el estudio con ecografía?', respuesta: 'El 76,1 % de 344 personas.' },
    { objetivo: 3, pregunta: '¿Cuánto dura una pluma sin abrir?', respuesta: '30 meses.' },
    { objetivo: 3, pregunta: '¿Por qué importa la temperatura en un péptido?', respuesta: 'Porque puede desnaturalizarlo o agregarlo, y la agregación puede causar una respuesta inmunitaria.' },
    { objetivo: 4, pregunta: '¿Qué pureza tenían las muestras compradas en línea?', respuesta: 'Entre 7 y 14 %, frente al 99 % anunciado.' },
    { objetivo: 4, pregunta: '¿Qué agonistas nombró la alerta europea de 2025?', respuesta: 'Semaglutida, liraglutida y tirzepatida.' },
  ],
  resumen: [
    'La pluma trae 18 mg en 3 mililitros, es de un solo paciente y usa una aguja nueva en cada inyección [2].',
    'Con cada pluma nueva se hace la prueba de flujo hasta ver una gota; la dosis se lee en la ventana [2].',
    'Se inyecta bajo la piel, se mantiene la aguja seis segundos y se rota siempre el sitio [2].',
    'Sin abrir va en la nevera; en uso, por debajo de 30 °C o en la nevera durante un mes, y nunca congelada [2,4].',
    'Los productos ilegales pueden no tener el principio activo o traer más de lo declarado: solo con fórmula y en fuentes autorizadas [8,9].',
  ],
  presentaciones: PLUMA,
  referencias: [KAUFMANN, EMA_DIABETES, MADER, EMA_PESO, YU, KLONOFF, MARASSI, EMA_ILEGALES, ASHRAF, STERCKX, OMS_FALSIFICADOS],
  keywords: ['pluma de liraglutida', 'cómo aplicar liraglutida', 'técnica de inyección', 'conservación de liraglutida', 'liraglutida en la nevera', 'cadena de frío', 'prueba de flujo', 'rotación de sitios de inyección', 'lipohipertrofia', 'agujas para pluma', 'medicamentos falsificados', 'liraglutida comprada en internet'],
};
