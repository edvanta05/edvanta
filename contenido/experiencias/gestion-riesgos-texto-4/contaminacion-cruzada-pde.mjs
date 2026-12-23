/**
 * Clase 22. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q3D(R2), Apéndice 1. De ahí salen la fórmula de la PDE, el ajuste
 * por un adulto de 50 kilos y los valores de los factores F1 a F5 que se citan.
 * Leído en lo que se cita: ICH Q9(R1), sección 5; ICH Q7, capítulo 12; OMS TRS 986, Anexo 2;
 * Resolución 1160 de 2016, Anexo 1.
 *
 * Leído el resumen en PubMed: Gromek 2020 (PDE del paracetamol de 25 mg al día por vía oral
 * y diferencias aceptables de hasta tres veces), Sehner 2024 (variabilidad por debajo de diez
 * veces en cinco principios activos) y Bercu 2016 (elección del punto de partida).
 * Leído completo en PMC: Lamei Ramandi 2021, de donde se toma la recuperación del 84,84 por
 * ciento en acero inoxidable y el criterio de que una recuperación por encima del 80 por ciento
 * se considera buena.
 *
 * La velmaprina es un principio activo INVENTADO: su PDE se calcula aquí para mostrar el
 * método, y no corresponde a ningún medicamento real. El único valor de PDE de un medicamento
 * real que se cita es el del paracetamol, publicado por Gromek y colaboradores.
 *
 * La planta de Amagá, sus productos y sus personas son inventados. Todas las cuentas están
 * comprobadas con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas22.py.
 */
import { Q3D, GROMEK, SEHNER, BERCU, RAMANDI, TANYOUS, R1160, Q7, WALDHANS, JONSMOEN } from './fuentes.mjs';

export default {
  titulo: 'Contaminación cruzada y límites basados en salud (PDE/ADE)',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Bienvenida, bienvenido. Esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica es de lápiz y papel. Vamos a calcular, paso a paso, cuánto residuo de un producto puede quedar en un equipo antes de que el siguiente deje de ser seguro. Verás de dónde sale cada factor y qué unidades lleva. Al final tendrás un límite que se puede medir con un hisopo.' },
  objetivo: 'El objetivo de esta clase es que sepas calcular un límite de arrastre basado en salud, desde el estudio toxicológico hasta el valor que el laboratorio debe poder medir.',
  gancho: {
    titulo: 'El equipo brillaba',
    texto: 'En una planta de Amagá, Antioquia, se fabrican cuatro productos en el mismo tanque de mezcla. Honorio, el responsable de validaciones, llega con un informe que lo tiene tranquilo: después de limpiar, el equipo pasa la inspección visual y el enjuague sale con menos de diez partes por millón del producto anterior. Marinela, la toxicóloga que asesora la planta, le hace una sola pregunta: ¿y cuánto de ese producto puede recibir, sin daño, la persona que se tome el siguiente? Honorio no tiene ese número. Nadie se lo había pedido.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica con bata y guantes manipula material de laboratorio junto a un equipo de análisis.',
      pie: 'El límite de limpieza no se decide en la planta ni en el laboratorio por separado. Sale de una cuenta que empieza en un estudio toxicológico y termina en un hisopo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/superficies-de-equipo-vistas-al-microscopio.webp', ancho: 677, alto: 519,
      alt: 'Montaje de microfotografías electrónicas de varias superficies: bandas plásticas, acero inoxidable y aluminio tratado, todas con surcos y rayas visibles.',
      pie: 'Superficies de trabajo vistas al microscopio electrónico. Lo que a simple vista parece liso tiene surcos, rayas y poros donde se alojan residuos. Por eso una superficie que brilla no es, por sí sola, una superficie limpia [6].',
      credito: { fuente: 'Waldhans C, Hebel M, Herbert U, et al. J Food Sci Technol. 2023;60(10):2581–90, figura 4', url: 'https://doi.org/10.1007/s13197-023-05778-0', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/esporas-adheridas-a-cuatro-materiales.webp', ancho: 350, alto: 985,
      alt: 'Cuatro microfotografías en columna muestran esporas bacterianas adheridas sobre acero inoxidable, polipropileno, poliestireno y vidrio, en cantidades distintas.',
      pie: 'Las mismas esporas, puestas sobre cuatro materiales distintos. Sobre el acero inoxidable, el más rugoso de los cuatro, quedan agrupadas en los surcos. El material del equipo cambia cuánto se queda pegado y cuánto cuesta sacarlo [9].',
      credito: { fuente: 'Albertsdottir Jonsmoen UL, Allred JA, Malyshev D, et al. Appl Environ Microbiol. 2025;91(11):e00944-25, figura 6', url: 'https://doi.org/10.1128/aem.00944-25', licencia: 'CC BY 4.0', cambios: 'recorte de la columna de microscopía electrónica' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Un equipo que pasa la inspección visual está limpio?',
      respuesta: 'Está libre de residuo visible, que no es lo mismo. El ojo humano detecta del orden de microgramos por centímetro cuadrado, y hay principios activos que hacen daño por debajo de eso.',
    },
    {
      pregunta: '¿De dónde crees que sale el criterio de diez partes por millón que se usa en tantas plantas?',
      respuesta: 'De una costumbre de la industria, no de un estudio de salud. Sigue sirviendo como tope, pero hoy se compara contra un límite calculado desde la toxicología.',
    },
  ],
  objetivos: [
    'Calcular una PDE a partir de un estudio toxicológico, con sus unidades y sus factores.',
    'Explicar de dónde sale cada factor de ajuste y por qué dos empresas pueden obtener números distintos.',
    'Convertir una PDE en un límite por superficie y en un valor medible en un hisopo.',
    'Escoger el criterio de arrastre más estricto entre los tres que se usan de rutina.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'PDE', definicion: 'Exposición diaria permitida. La cantidad de una sustancia que una persona puede recibir cada día, toda la vida, sin que se espere un efecto adverso. Se expresa en miligramos por día [1].' },
    { icono: 'Equal', termino: 'ADE', definicion: 'Exposición diaria aceptable. Es el mismo concepto con otro nombre; la literatura de limpieza usa los dos términos casi como sinónimos [2].' },
    { icono: 'FlaskConical', termino: 'NOAEL', definicion: 'La dosis más alta de un estudio en la que no se observó un efecto adverso. Es el punto de partida más frecuente de la cuenta, y se expresa en miligramos por kilo de peso y por día [1].' },
    { icono: 'Beaker', termino: 'MACO', definicion: 'Arrastre máximo permitido. La cantidad total del producto anterior que puede quedar repartida en todo el lote del producto siguiente.' },
    { icono: 'Hand', termino: 'Recuperación del hisopo', definicion: 'La fracción del residuo presente en la superficie que el hisopo realmente arranca y entrega al laboratorio. Se mide con cupones del mismo material [3].' },
  ],
  mapa: {
    centro: 'Del estudio toxicológico al hisopo',
    ramas: [
      { titulo: 'Punto de partida', icono: 'FlaskConical', nodos: ['NOAEL', 'LOAEL', 'Dosis clínica'] },
      { titulo: 'Factores de ajuste', icono: 'Divide', nodos: ['Especie', 'Persona a persona', 'Duración', 'Gravedad', 'Dato faltante'] },
      { titulo: 'Límite por lote', icono: 'Beaker', nodos: ['Basado en salud', 'Diez partes por millón', 'Una milésima de dosis'] },
      { titulo: 'Límite por superficie', icono: 'Square', nodos: ['Área compartida', 'Área del hisopo'] },
      { titulo: 'Lo que mide el laboratorio', icono: 'LineChart', nodos: ['Recuperación', 'Límite de cuantificación'] },
    ],
  },
  secciones: [
    {
      titulo: 'Limpio no quiere decir vacío',
      parrafos: [
        'La Resolución 1160 define las buenas prácticas de manufactura como el conjunto de normas que busca disminuir los riesgos propios de fabricar, y nombra dos en primer lugar: la contaminación cruzada y las confusiones [4]. No es casualidad que estén juntos. Los dos terminan con un paciente que recibe algo que no pidió.',
        'La contaminación cruzada tiene una característica incómoda. No huele, no se ve y casi nunca produce un efecto inmediato. Un miligramo de un principio activo repartido en cien mil tabletas no cambia el color ni el sabor de ninguna.',
        'Por eso la inspección visual, que es útil y obligatoria, no alcanza como único criterio. La guía ICH Q7 pide que los procedimientos de limpieza de equipos compartidos tengan criterios de aceptación definidos y que estén validados [5].',
        'Honorio tenía razón en algo: su equipo estaba visiblemente limpio. Lo que le faltaba era el número contra el cual comparar. Sin ese número, diez partes por millón es una costumbre heredada, no una decisión.',
      ],
    },
    {
      titulo: 'De dónde sale la PDE, factor por factor',
      parrafos: [
        'La guía ICH Q3D trae el método completo en su apéndice. La fórmula multiplica el punto de partida por el peso de un adulto y divide por cinco factores de ajuste [1].',
        'El punto de partida suele ser el NOAEL, en miligramos por kilo de peso y por día. El ajuste de masa es un adulto de 50 kilos. Esa cifra conservadora viene de la propia guía, no del peso promedio de la población [1].',
        'El primer factor, F1, pasa del animal a la persona. Vale 1 si el dato es humano, 2 en perro, 2,5 en conejo, 3 en mono, 5 en rata y 12 en ratón [1]. Cuanto más pequeño el animal, mayor el factor.',
        'El segundo, F2, siempre vale 10. Cubre que no todas las personas responden igual: un recién nacido, una persona mayor y alguien con el hígado enfermo no se parecen [1].',
        'El tercero, F3, mira cuánto duró el estudio. Vale 1 si cubrió al menos media vida del animal, 2 si fue de seis meses en roedores, 5 si fue de tres meses en roedores y 10 si fue más corto [1].',
        'El cuarto, F4, aparece cuando el efecto observado es grave. Va de 1 a 10, y sube cuando hay toxicidad fetal sin toxicidad en la madre o cuando hay malformaciones [1].',
        'El quinto, F5, se usa cuando no hubo una dosis sin efecto. Si solo se tiene un LOAEL, puede llegar hasta 10 [1]. Con un NOAEL claro, vale 1.',
        'Hagamos la cuenta con un principio activo inventado, la velmaprina, para no atribuirle un número a ningún medicamento real. Su estudio es de 90 días en rata, con un NOAEL de 0,05 miligramos por kilo y por día, y el efecto observado fue toxicidad fetal sin daño a la madre.',
        'Los factores quedan así. F1 vale 5 por ser rata y F2 vale 10, como siempre. F3 vale 5 porque el estudio es de tres meses en roedor. F4 vale 5 por el tipo de efecto y F5 vale 1 porque hay NOAEL. El producto de los cinco es 1.250.',
        'En el numerador, 0,05 por 50 kilos da 2,5 miligramos por día. Dividido entre 1.250, el resultado es **0,002 miligramos por día**, es decir **2 microgramos al día**. Esa es la PDE de la velmaprina.',
      ],
    },
    {
      titulo: 'Por qué dos empresas no sacan el mismo número',
      parrafos: [
        'Aquí viene la parte que incomoda a quien espera una tabla oficial. No existe una lista pública de PDE para todos los principios activos. Cada compañía calcula la suya.',
        'Un grupo de toxicólogos de trece empresas publicó el ejercicio con el paracetamol. Acordaron una PDE de **25 miligramos al día** por vía oral y de 20 miligramos al día por vía intravenosa e inhalatoria [7]. En el mismo trabajo reconocen que diferencias de hasta tres veces entre empresas son aceptables.',
        'Un segundo trabajo comparó las PDE de cinco medicamentos entre varias compañías: amlodipino, hidroclorotiazida, metformina, morfina y omeprazol. La variabilidad estuvo por debajo de diez veces en todos, y la mayor diferencia fue la de la morfina [8].',
        'Las razones son siempre las mismas cinco: qué datos había disponibles, cuál se tomó como punto de partida, qué factores se aplicaron, cómo se pasó de una vía de administración a otra y el juicio del experto [8].',
        'La elección del punto de partida es la que más pesa. Para un principio activo, los datos clínicos suelen ser mejores que los de animales, y el efecto farmacológico puede aparecer antes que el tóxico [2].',
        'La consecuencia práctica es incómoda y honesta. Tu PDE tiene que venir firmada por alguien con formación toxicológica y acompañada del informe donde se ve la elección. No sirve copiar un número de una presentación de internet.',
      ],
    },
    {
      titulo: 'De la PDE al hisopo, con todas las cuentas',
      parrafos: [
        'Ya tenemos el número de salud. Falta llevarlo al equipo. En la planta de Amagá, el producto que sigue en el tanque tiene un lote de 120 kilos y una dosis diaria máxima de 2.400 miligramos. Eso equivale a 50.000 dosis en el lote.',
        'El primer criterio es el de salud. Si el producto anterior fuera paracetamol, con una PDE de 25 miligramos al día, el arrastre máximo sería 25 por 50.000, es decir **1.250.000 miligramos**. Un número enorme, porque el paracetamol es muy poco tóxico a esas cantidades.',
        'El segundo criterio es el de la milésima parte de la dosis terapéutica. Con una dosis diaria máxima de 3.000 miligramos de paracetamol, da 0,001 por 3.000 por 50.000, o sea **150.000 miligramos**.',
        'El tercero es el de diez partes por millón: diez miligramos por cada kilo del lote siguiente. Con 120 kilos, son **1.200 miligramos**. Es el más estricto de los tres, con mucha diferencia.',
        'Ahora se reparte en la superficie. El tanque y sus accesorios suman 25.000 centímetros cuadrados compartidos. Mil doscientos miligramos entre 25.000 dan 0,048 miligramos por centímetro cuadrado, es decir **48 microgramos por centímetro cuadrado**.',
        'El hisopo toma 25 centímetros cuadrados. El límite por hisopo es entonces 1,2 miligramos. Pero el hisopo no arranca todo. En un trabajo de validación de limpieza, la recuperación sobre acero inoxidable fue del **84,84 por ciento**, y los autores consideran buena una recuperación por encima del 80 por ciento [3].',
        'Aplicando esa recuperación, el valor que el laboratorio debería encontrar es 1,2 por 0,8484, o sea **1,02 miligramos** por hisopo. Si el hisopo se extrae en 10 mililitros, la concentración a medir ronda los 102 microgramos por mililitro. Cualquier método decente llega ahí.',
        'Repitamos la cuenta con la velmaprina, cuya PDE calculamos en 2 microgramos al día. El arrastre máximo basado en salud sería 0,002 por 50.000, es decir **100 miligramos**. Doce veces más estricto que las diez partes por millón.',
        'Con ese número, el límite por superficie baja a 4 microgramos por centímetro cuadrado y el hisopo debe entregar 100 microgramos. Con la misma recuperación, el laboratorio tendría que medir cerca de 8,5 microgramos por mililitro. Ahí el método analítico deja de ser un trámite y se vuelve la parte difícil.',
      ],
    },
    {
      titulo: 'Lo que decidieron en Amagá',
      parrafos: [
        'Marinela puso las tres cuentas en una hoja y Honorio entendió el punto en treinta segundos. Para el paracetamol, su criterio heredado de diez partes por millón era más estricto que el de salud. Para un principio activo potente, se quedaría corto doce veces.',
        'La decisión fue tomar siempre el menor de los tres criterios, producto por producto, y dejarlo escrito en el procedimiento. Esa regla no la impone ninguna norma colombiana con ese detalle: es una práctica propia que la planta adoptó y que ahora está obligada a cumplir.',
        'El segundo acuerdo fue sobre el peor caso. Una revisión del tema propone agrupar los factores en tres familias [10]. Primero, los de la persona que recibirá el producto. Segundo, los de la formulación, incluidos la PDE y el tamaño del lote. Y tercero, los de la instalación, sobre todo la superficie compartida.',
        'Con esas tres familias, el equipo descubrió algo que no esperaba. El producto más peligroso no era el de mayor dosis, sino el que se fabricaba en el lote más pequeño del siguiente turno. Un lote pequeño reparte el mismo residuo entre menos tabletas.',
        'El tercer acuerdo fue de laboratorio. Antes de validar la limpieza del producto potente, había que demostrar que el método mide bien cerca de 8 microgramos por mililitro, y medir la recuperación en cupones del mismo acero del tanque [3].',
        'Honorio cambió una frase de su informe. Donde decía «el equipo cumple el criterio de diez partes por millón», escribió «el residuo quedó por debajo del menor de los tres límites, que para este par de productos es el basado en salud». Más largo, y por primera vez verdadero.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los cinco factores de ajuste de la PDE y qué significa cada uno',
      alt: 'Tabla de los factores F1 a F5 de la guía ICH Q3D con su rango de valores, lo que corrigen y el valor usado en el ejemplo de la velmaprina.',
      columnas: ['Factor', 'Qué corrige', 'Valores', 'En el ejemplo'],
      filas: [
        ['F1', 'Paso del animal a la persona', '1 humano, 2 perro, 2,5 conejo, 3 mono, 5 rata, 12 ratón', '5, estudio en rata'],
        ['F2', 'Diferencias entre personas', 'Siempre 10', '10'],
        ['F3', 'Duración del estudio', '1 media vida, 2 seis meses, 5 tres meses, 10 menos', '5, estudio de 90 días'],
        ['F4', 'Gravedad del efecto observado', 'De 1 a 10', '5, toxicidad fetal sin daño materno'],
        ['F5', 'Falta de una dosis sin efecto', 'De 1 a 10', '1, hay NOAEL'],
      ],
      nota: 'El producto de los cinco es 1.250. La velmaprina es un principio activo inventado para este ejercicio.',
      fuente: 'ICH Q3D(R2), Apéndice 1 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Los tres criterios de arrastre, con las cuentas del ejemplo',
      alt: 'Tabla con los tres criterios de arrastre calculados para un lote siguiente de 120 kilos y 50.000 dosis: basado en salud, milésima de dosis y diez partes por millón, para paracetamol y para el principio activo inventado.',
      columnas: ['Criterio', 'Cuenta', 'Paracetamol', 'Velmaprina'],
      filas: [
        ['Basado en salud', 'PDE por número de dosis del lote', '25 por 50.000 = 1.250.000 mg', '0,002 por 50.000 = 100 mg'],
        ['Milésima de dosis', '0,001 por dosis diaria por dosis del lote', '150.000 mg', 'No aplica, se usa la PDE'],
        ['Diez partes por millón', '10 mg por cada kilo del lote siguiente', '1.200 mg', '1.200 mg'],
        ['El que manda', 'Siempre el menor de los tres', '**1.200 mg**, el de ppm', '**100 mg**, el de salud'],
        ['Límite por superficie', 'Arrastre entre 25.000 cm²', '48 µg/cm²', '4 µg/cm²'],
        ['Límite por hisopo de 25 cm²', 'Límite por superficie por 25', '1,2 mg', '100 µg'],
        ['Valor medido con 84,84 % de recuperación', 'Límite por hisopo por 0,8484', '1,02 mg', '84,8 µg'],
      ],
      nota: 'Números de ejemplo para un lote siguiente de 120 kilos y una dosis diaria de 2.400 miligramos. La PDE del paracetamol está publicada [7]; la de la velmaprina se calculó en esta clase.',
      fuente: 'Cálculo propio con los criterios de uso corriente y la recuperación reportada por Lamei Ramandi y Asgharian [3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Una PDE no se copia',
      texto: 'No hay lista oficial de PDE. Entre empresas se aceptan diferencias de hasta tres veces para un mismo principio activo [7], y en una comparación de cinco medicamentos la variabilidad estuvo por debajo de diez veces [8]. El número que uses debe venir de un informe toxicológico propio o contratado, con el punto de partida y los factores a la vista.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Qué límite de limpieza aplico a este par de productos?',
      alt: 'Flujo de decisión: calcular los tres criterios, escoger el menor, repartirlo en la superficie compartida y comprobar que el laboratorio puede medirlo.',
      preguntas: [
        {
          pregunta: '¿Tienes una PDE con informe toxicológico para el producto que sale?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Calcula el criterio basado en salud y sigue.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Consíguela antes de validar. Sin ella no sabes si tu criterio protege.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Cuál de los tres criterios da el número más pequeño?',
          respuestas: [
            { cuando: 'El de salud', hacer: 'Ese manda. Suele pasar con principios activos potentes.', tono: 'alerta', sigue: true },
            { cuando: 'El de partes por millón', hacer: 'Ese manda. Suele pasar con principios activos poco tóxicos.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El laboratorio puede medir ese valor en el extracto del hisopo?',
          respuestas: [
            { cuando: 'Sí, con margen', hacer: 'Valida la limpieza y documenta la recuperación del material.', tono: 'bien' },
            { cuando: 'Está en el límite', hacer: 'Mejora el método o cambia el esquema de muestreo antes de validar.', tono: 'alto' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En un estudio de seis meses en rata, con NOAEL y sin efectos graves, ¿cuánto vale el factor F3?',
      opciones: [
        { texto: 'Vale 10, porque el estudio no cubrió la vida completa del animal y queda incertidumbre.', correcta: false, retro: 'El 10 se reserva para estudios más cortos que tres meses en roedores.' },
        { texto: 'Vale 2, porque es un estudio de seis meses en roedores.', correcta: true, retro: 'Correcto. La guía asigna 2 a los estudios de seis meses en roedores.' },
        { texto: 'Vale 1, porque se trata de un estudio largo con resultados completos y bien documentados.', correcta: false, retro: 'El 1 es para estudios que cubren al menos media vida del animal.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Para un par de productos, el criterio de salud da 100 miligramos y el de diez partes por millón da 1.200. ¿Cuál usas?',
      opciones: [
        { texto: 'El de diez partes por millón, porque es el criterio tradicional de la industria farmacéutica.', correcta: false, retro: 'Ser tradicional no lo hace protector. En este par, permite doce veces más residuo del que la toxicología acepta.' },
        { texto: 'El de salud, porque es el menor de los dos.', correcta: true, retro: 'Eso es. Se toma siempre el más estricto, y aquí el de salud lo es por un factor de doce.' },
        { texto: 'El promedio de los dos, porque así se equilibra el rigor con lo que la planta puede alcanzar.', correcta: false, retro: 'Promediar un límite de seguridad no tiene base. Lo que la planta pueda alcanzar es otro problema, y se resuelve limpiando mejor.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Quieres repasar las buenas prácticas de manufactura?', texto: 'Este artículo recorre lo que se espera de una planta y dónde encajan la limpieza y la contaminación cruzada.', boton: 'Repasar manufactura', ruta: '/articulos/ops-calidad-buenas-practicas-manufactura' },
    { titulo: '¿Cuánto sabes de calidad farmacéutica?', texto: 'Resuelve el examen y revisa si los temas de limpieza y validación te quedaron firmes.', boton: 'Medir lo que sé', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La PDE de la velmaprina, paso a paso',
    enunciado: 'La velmaprina es un principio activo inventado para este ejercicio. Su estudio pivotal es de 90 días en rata. El NOAEL es de 0,05 miligramos por kilo y por día, y el efecto que lo define es toxicidad fetal sin toxicidad en la madre. Calcula su PDE.',
    pasos: [
      { titulo: 'Escribir el numerador con sus unidades', accion: 'Multiplica el NOAEL por el ajuste de masa: 0,05 miligramos por kilo y por día, por 50 kilos, da 2,5 miligramos por día.', porque: 'El ajuste de masa convierte una dosis por kilo en una dosis para una persona adulta. La guía usa 50 kilos [1].' },
      { titulo: 'Asignar F1 y F2', accion: 'F1 vale 5 porque el estudio es en rata. F2 vale 10 siempre.', porque: 'El primero cubre el salto entre especies y el segundo las diferencias entre personas [1].' },
      { titulo: 'Asignar F3, F4 y F5', accion: 'F3 vale 5 porque son tres meses en roedor. F4 vale 5 por la toxicidad fetal sin daño materno. F5 vale 1 porque hay un NOAEL.', porque: 'Cada factor corrige una fuente distinta de incertidumbre. Si se duplican, el resultado queda artificialmente bajo.' },
      { titulo: 'Dividir y convertir', accion: 'El producto de los factores es 1.250. Dos coma cinco dividido entre 1.250 da 0,002 miligramos por día, es decir 2 microgramos por día.', porque: 'La PDE se expresa en miligramos por día; pasarla a microgramos ayuda a ver de qué orden es el límite.' },
      { titulo: 'Llevarla al equipo', accion: 'Con 50.000 dosis en el lote siguiente, el arrastre máximo es 0,002 por 50.000, o sea 100 miligramos en todo el lote.', porque: 'La PDE protege a una persona por día; el arrastre reparte ese permiso entre todas las dosis del lote.' },
    ],
    conclusion: 'La PDE de la velmaprina es de 2 microgramos al día y su arrastre máximo, 100 miligramos por lote. Como el criterio de diez partes por millón daba 1.200 miligramos, el límite que manda es el de salud y es doce veces más estricto.',
  },
  practica: {
    titulo: 'Calcula un límite y decide si el laboratorio llega', objetivo: 3,
    enunciado: 'Otro producto de la misma planta tiene una PDE publicada de 0,5 miligramos al día. El producto siguiente se fabrica en lotes de 60 kilos y su dosis diaria máxima es de 1.200 miligramos. La superficie compartida es de 18.000 centímetros cuadrados y el hisopo toma 25 centímetros cuadrados. La recuperación medida en el acero del equipo es del 80 por ciento. Los números son un ejemplo.',
    preguntas: [
      '¿Cuántas dosis tiene el lote siguiente y cuál es el arrastre máximo basado en salud?',
      '¿Cuánto da el criterio de diez partes por millón y cuál de los dos manda?',
      '¿Qué valor debería encontrar el laboratorio en un hisopo, ya corregido por la recuperación?',
    ],
    pistas: [
      'Las dosis del lote salen de dividir el tamaño del lote, en miligramos, entre la dosis diaria máxima.',
      'Diez partes por millón son diez miligramos por cada kilo del lote siguiente.',
      'El valor corregido se obtiene multiplicando el límite del hisopo por la recuperación, no dividiendo.',
    ],
    solucion: [
      '**Dosis del lote:** 60 kilos son 60 millones de miligramos; entre 1.200 dan 50.000 dosis.',
      '**Arrastre basado en salud:** 0,5 por 50.000 da 25.000 miligramos.',
      '**Diez partes por millón:** 10 por 60 da 600 miligramos. Este manda, porque es mucho menor.',
      '**Por superficie:** 600 entre 18.000 da 0,0333 miligramos por centímetro cuadrado, o sea 33,3 microgramos por centímetro cuadrado.',
      '**Por hisopo:** 33,3 por 25 da unos 833 microgramos. Corregido por una recuperación del 80 por ciento, el laboratorio debería encontrar cerca de 667 microgramos.',
    ],
  },
  caso: {
    titulo: 'La PDE que llegó por correo', objetivo: 2,
    contexto: 'Un proveedor envía a la planta una hoja con la PDE de su principio activo: 1 miligramo al día. La hoja no dice de qué estudio sale, ni qué factores se aplicaron, ni quién la firmó. El jefe de planta quiere usarla ya para cerrar la validación de limpieza que lleva dos meses detenida.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Pedir el informe que sustenta el número antes de usarlo en el límite.', correcta: true, retro: 'Correcto. Sin el punto de partida y los factores, no puedes defender el límite ante nadie, ni corregirlo si aparece un dato nuevo.' },
      { texto: 'Usarla, porque viene del fabricante del principio activo y él conoce mejor que nadie su propia molécula.', correcta: false, retro: 'Conocerla no equivale a haber hecho la evaluación toxicológica con la metodología de la guía, ni a poder mostrarla.' },
      { texto: 'Usarla dividida entre diez, para quedar del lado seguro mientras llega el informe completo del proveedor.', correcta: false, retro: 'Inventar un factor extra no es conservador: es otro número sin sustento, y además puede volver imposible la limpieza.' },
      { texto: 'Descartarla y quedarse con el criterio de diez partes por millón, que siempre ha funcionado en esta planta.', correcta: false, retro: 'Ese criterio puede ser más permisivo que el de salud, justo con los principios activos que más importan.' },
    ],
  },
  errores: [
    { error: 'Tomar un valor de PDE de una presentación o de un foro.', correccion: 'Exige el informe con el punto de partida, los factores y la firma de quien lo hizo [2].' },
    { error: 'Dar por limpio un equipo porque pasa la inspección visual.', correccion: 'La vista detecta residuos del orden de microgramos por centímetro cuadrado. Hay límites que quedan por debajo de eso.' },
    { error: 'Usar siempre diez partes por millón como único criterio.', correccion: 'Calcula los tres y usa el menor. Con principios activos potentes, el de salud puede ser varias veces más estricto.' },
    { error: 'Dividir por la recuperación en vez de multiplicar.', correccion: 'Si el hisopo recupera el 84,84 por ciento, el valor aceptable que mide el laboratorio es el límite multiplicado por esa fracción [3].' },
    { error: 'Calcular el peor caso solo con la dosis del producto que sale.', correccion: 'Mira también el tamaño del lote siguiente y la superficie compartida. Un lote pequeño concentra el residuo [10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué significa la sigla PDE y en qué unidades se expresa?', respuesta: 'Exposición diaria permitida, la cantidad que una persona puede recibir cada día sin efecto adverso esperado. Se expresa en miligramos por día.' },
    { objetivo: 1, pregunta: '¿Cuál es el único factor de la cuenta que siempre vale lo mismo?', respuesta: 'F2, que vale 10 y cubre las diferencias entre personas.' },
    { objetivo: 2, pregunta: '¿Por qué dos empresas pueden publicar PDE distintas para el mismo principio activo?', respuesta: 'Por los datos disponibles, el punto de partida elegido, los factores aplicados, el paso de una vía a otra y el juicio del experto.' },
    { objetivo: 3, pregunta: '¿Cómo pasas de un arrastre máximo por lote a un límite por hisopo?', respuesta: 'Divides el arrastre entre la superficie compartida y multiplicas por el área que toma el hisopo.' },
    { objetivo: 3, pregunta: '¿Para qué sirve medir la recuperación en cupones del mismo material?', respuesta: 'Para saber qué fracción del residuo arranca el hisopo y corregir el valor que el laboratorio debe encontrar.' },
    { objetivo: 4, pregunta: 'Entre los tres criterios de arrastre, ¿cuál se aplica?', respuesta: 'El que dé el número más pequeño para ese par de productos, y queda escrito en el procedimiento.' },
  ],
  resumen: [
    'La PDE sale de un punto de partida toxicológico dividido entre **cinco factores** de ajuste [1].',
    'Un adulto de **50 kilos** es el ajuste de masa de la guía, no el peso promedio real.',
    'No hay lista oficial: entre empresas se aceptan diferencias de hasta **tres veces** [7].',
    'Calcula los **tres criterios** de arrastre y usa el menor, producto por producto.',
    'Corrige por la **recuperación del hisopo** y comprueba que el laboratorio pueda medir ese valor [3].',
  ],
  referencias: [
    Q3D('Apéndice 1'),
    BERCU,
    RAMANDI,
    R1160('Anexo 1, numeral 2.1'),
    Q7('Capítulo 12'),
    WALDHANS,
    GROMEK,
    SEHNER,
    JONSMOEN,
    TANYOUS,
  ],
  keywords: [
    'límites basados en salud PDE', 'cálculo de PDE ICH Q3D', 'contaminación cruzada equipos compartidos', 'MACO arrastre máximo permitido',
    'validación de limpieza hisopo', 'recuperación en acero inoxidable', 'diez partes por millón limpieza', 'ADE exposición diaria aceptable',
  ],
};
