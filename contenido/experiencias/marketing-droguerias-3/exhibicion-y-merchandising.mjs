/**
 * Unidad 3, clase 1. Exhibición y merchandising: lo que se ve y lo que se
 * elige.
 *
 * Fuentes leídas en esta tarea: Shaw y otros, 2020, revisión sistemática de
 * la ubicación de productos en tiendas, con su figura 2; Vogel y otros, 2021,
 * ensayo con una distribución más saludable en supermercados; Ejlerskov y
 * otros, 2018, políticas sobre productos en las cajas; Piernas y otros, 2022,
 * seis intervenciones en supermercados del Reino Unido; Huitink y otros,
 * 2020, experimentos en cajas de supermercados de Países Bajos, con su
 * figura 1; Jacobsen y otros, 2020, autoselección de medicamentos sin
 * fórmula en Dinamarca; Resolución 1403 de 2007; Decreto 2200 de 2005,
 * artículo 19; Resolución 1896 de 2023, artículo 7.
 *
 * Ospina y su droguería de Yopal son ficticios.
 */
import { SHAW, JACOBSEN, VOGEL, EJLERSKOV, HUITINK, PIERNAS, RES1403, DEC2200SF, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Exhibición y merchandising: lo que se ve y lo que se elige',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 3 del Curso de Marketing en Droguerías y Farmacias. Dónde pones un producto cambia cuánto se vende. En una droguería, además, cambia qué medicamento se lleva el cliente y con cuánta información. En esta clase vas a ordenar una góndola con criterios de visibilidad, seguridad y facilidad de elección.',
  },
  objetivo: 'Al terminar vas a poder ordenar una góndola con criterios de visibilidad, seguridad y facilidad de elección.',
  gancho: {
    titulo: 'Un exhibidor gratis',
    texto: 'Ospina tiene una droguería de barrio en Yopal. Un laboratorio le ofrece un exhibidor gratis para una punta de góndola, lleno de vitaminas. También le sugiere poner dulces y antigripales junto a la caja, porque se venden solos. Ospina quiere reorganizar la droguería, pero no sabe qué poner a la vista y qué dejar detrás del mostrador.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/efecto-de-la-ubicacion-de-productos-en-tiendas.webp', ancho: 755, alto: 676,
      credito: { fuente: 'Shaw SC, Ntani G, Baird J, et al. Nutr Rev. 2020;78(12):1030–45, figura 2', url: 'https://doi.org/10.1093/nutrit/nuaa024', licencia: 'CC BY 4.0' },
      alt: 'Barras apiladas en inglés con el número de resultados positivos y negativos de estudios observacionales y de intervención sobre la ubicación de productos en tiendas.',
      pie: 'Positive son los resultados en la dirección esperada: más salud cuando lo saludable está más disponible y visible. Negative, en la dirección contraria. El gris oscuro es significativo y el gris claro no. Predominan los positivos, aunque muchos no son significativos [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/compras-en-cajas-con-productos-saludables.webp', ancho: 796, alto: 494,
      credito: { fuente: 'Huitink M, Poelman MP, Seidell JC, et al. Int J Environ Res Public Health. 2020;17(22):8611, figura 1', url: 'https://doi.org/10.3390/ijerph17228611', licencia: 'CC BY 4.0' },
      alt: 'Barras en inglés con la mediana semanal de pasabocas comprados por cada mil clientes en las cajas de un supermercado, antes y después de cambiar los productos.',
      pie: 'Las barras oscuras, less healthy snacks, son pasabocas menos saludables en las ocho semanas previas. Las claras, healthier snacks, son los saludables que los reemplazaron en las ocho siguientes. Week es semana. Las compras en caja bajaron a menos de la mitad [5].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que poner un producto a la altura de los ojos basta para venderlo más?', respuesta: 'No siempre. En supermercados del Reino Unido, poner cereales con más fibra a la altura de los ojos no se asoció con más ventas. Cambiar lo que hay en la caja o lo que está disponible tuvo más efecto.' },
  ],
  objetivos: [
    'Explicar cómo la disponibilidad y la ubicación cambian lo que se compra.',
    'Usar la zona de caja y las puntas de góndola con criterio sanitario.',
    'Decidir qué productos van al alcance del cliente y cuáles detrás del mostrador.',
    'Ordenar una góndola de venta libre para facilitar una elección segura.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Ubicación', definicion: 'Lugar del producto en la tienda o en el estante, como la entrada, la caja, la punta de góndola o la altura de los ojos [1].' },
    { icono: 'Boxes', termino: 'Disponibilidad', definicion: 'Cantidad y variedad de un producto que el cliente encuentra en la tienda [1].' },
    { icono: 'Hand', termino: 'Autoselección', definicion: 'Venta en la que el cliente toma el producto del estante por sí mismo, sin pedirlo en el mostrador [2].' },
    { icono: 'Layers', termino: 'Punta de góndola', definicion: 'Exhibición al final de un pasillo, muy visible, que suele usarse para productos en promoción [3].' },
  ],
  mapa: {
    centro: 'Exhibición en la droguería',
    ramas: [
      { titulo: 'Visibilidad', icono: 'Eye', nodos: ['Disponibilidad', 'Entrada y caja', 'Altura de los ojos'] },
      { titulo: 'Zona de caja', icono: 'Target', nodos: ['Compras de impulso', 'Reemplazar, no sumar', 'Políticas claras'] },
      { titulo: 'Seguridad', icono: 'ShieldCheck', nodos: ['Fórmula tras el mostrador', 'Estantería separada', 'Consejo disponible'] },
      { titulo: 'Facilidad de elección', icono: 'Search', nodos: ['Orden por necesidad', 'Señalización', 'Medir el efecto'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que se ve se compra más',
      parrafos: [
        'Una revisión sistemática reunió 38 artículos sobre cómo la ubicación de los productos en tiendas de alimentos cambia lo que la gente compra y come [1]. Incluyó 17 estudios observacionales y 22 de intervención [1]. Todos se hicieron en tiendas físicas de países de altos ingresos [1]. Dos revisores extrajeron los datos por separado [1].',
        'La mayoría mostró lo mismo. Más disponibilidad y una ubicación más visible de lo saludable, o menos disponibilidad y menos visibilidad de lo no saludable, se asociaron con mejores hábitos [1]. Pero muchos resultados no fueron significativos [1]. Los autores lo atribuyen a lo difícil que es investigar en tiendas reales, y piden ensayos más grandes [1].',
        'La revisión muestra también qué se ha estudiado. De los 18 estudios sobre ubicación, solo 4 probaron la altura en el estante, como poner algo a la altura de los ojos [1]. La mayoría estudió la ubicación dentro de la tienda, y el lugar más probado fue la caja [1].',
        'Para una droguería, la lección es directa. Lo que pones en la entrada, en la caja o en una punta de góndola no es neutral. Empuja una decisión.',
      ],
    },
    {
      titulo: 'Un ensayo con la distribución de la tienda',
      parrafos: [
        'En Inglaterra, un ensayo cambió durante seis meses la distribución de tres supermercados de descuento, comparados con otros tres [3]. Llevó las frutas y verduras a la entrada y quitó los dulces de las cajas y de las puntas de góndola frente a ellas [3].',
        'Las ventas de frutas y verduras subieron más de lo esperado. El ensayo siguió además a mujeres de 18 a 45 años que compraban con tarjeta de fidelización [3]. A los seis meses equivalían a unas 9820 porciones más por tienda cada semana [3]. Las ventas de dulces bajaron unas 1359 porciones por tienda a la semana a los tres meses [3]. A los seis meses la baja siguió, pero ya no fue significativa [3].',
        'Los autores destacan un detalle. Quitaron los dulces también de las puntas de góndola frente a las cajas, algo que no se había probado antes [3]. Más de dos tercios de los productos que se ponen en ese lugar en los supermercados británicos son alimentos y bebidas poco saludables [3]. Las zonas de paso y de espera concentran las compras de impulso.',
        'El ensayo tuvo un límite. En las mujeres que participaron, el cambio no modificó la compra ni el consumo de dulces [3]. Los autores explican que el mercadeo de dulces ocurre en toda la tienda, no solo en la caja [3].',
      ],
    },
    {
      titulo: 'La caja: el lugar más disputado',
      parrafos: [
        'En el Reino Unido, seis de nueve cadenas de supermercados adoptaron políticas para reducir los productos poco saludables en las cajas [4]. Al implementarlas, las compras de dulces, chocolates y papas fritas en paquetes pequeños bajaron 17,3 % [4]. Al año, la reducción seguía en 15,5 % [4].',
        'En las compras para consumir en el camino, las cadenas con esas políticas vendieron 76,4 % menos de esos productos [4]. Los autores advierten que no saben en qué parte de la tienda se tomó cada producto [4].',
        'En Países Bajos, dos experimentos mostraron que no basta con sumar opciones [5]. Cuando se reemplazaron los pasabocas poco saludables de la caja por otros saludables, las compras en caja fueron 2,4 veces menores [5]. Antes del cambio se compraban unos 24 pasabocas por cada mil clientes a la semana; después, unos 10 [5].',
        'Cuando solo se agregaron opciones saludables junto a las otras, las saludables se vendieron 2,1 veces más [5]. Pero las poco saludables no bajaron; incluso subieron un poco [5]. Reemplazar funciona mejor que agregar. Agregar un descuento a las opciones saludables tampoco mejoró de forma significativa el efecto de solo ubicarlas [5].',
      ],
    },
    {
      titulo: 'No todo cambio de lugar funciona',
      parrafos: [
        'Un estudio evaluó seis intervenciones en grandes supermercados del Reino Unido [6]. Poner papas fritas bajas en grasa junto a las regulares se asoció con una caída de 23 % en las regulares, frente a 4 % en las tiendas de control [6].',
        'En cambio, poner los cereales con más fibra a la altura de los ojos no se asoció con más ventas de esos cereales [6]. Tampoco hubo evidencia de que las etiquetas en el borde del estante cambiaran las compras [6]. Una promoción de precio en frutas y verduras de temporada tampoco subió más las ventas que en las tiendas de control [6].',
        'Los autores concluyen que aumentar la disponibilidad de alternativas y promoverlas parece más prometedor que cambiar la altura en el pasillo [6]. Para una droguería, esto significa probar y medir durante varias semanas, comparando con un periodo o un local similar. Un cambio de ubicación que no se mide es una suposición.',
      ],
    },
    {
      titulo: 'Al alcance o detrás del mostrador',
      parrafos: [
        'En una droguería, la exhibición también es una decisión de seguridad. Dinamarca lo discutió de forma abierta [2]. Desde 2001 permitió vender algunos medicamentos sin fórmula fuera de las farmacias, pero guardados detrás del mostrador [2].',
        'En 2018 permitió la autoselección: el cliente podía tomarlos del estante, dentro y fuera de las farmacias [2]. Un estudio analizó los argumentos de 24 actores. Diez apoyaron el cambio y 13 se opusieron [2]. Suecia ya permitía la autoselección desde 2009 y Noruega desde 2011 [2].',
        'Los defensores dijeron que en esos países no se habían visto gastos irracionales [2]. Los dueños de farmacias respondieron que en Suecia las ventas de estos medicamentos crecieron 42 % entre 2008 y 2015 [2]. La misma evidencia se leyó de dos formas.',
        'Quienes lo apoyaron hablaron de acceso, libertad de elegir y discreción [2]. Quienes se opusieron temían por la seguridad del consumidor, por menos consejo y por que los medicamentos se vieran como productos comunes [2]. También temían más compras de impulso [2].',
        'Los autores concluyen que los argumentos de ambos lados tenían validez discutible, algo mejor en los opositores [2]. Y sugieren que detrás de algunas posiciones había intereses económicos [2].',
        'Hubo un argumento que toca de lleno al mercadeo. La industria de genéricos y los dueños de farmacias temían que la exhibición favoreciera a las marcas caras y encareciera las compras [2]. En la góndola, lo que el cliente no ve, no lo compara.',
      ],
    },
    {
      titulo: 'La góndola de una droguería en Colombia',
      parrafos: [
        'La norma colombiana no regula la exhibición como un supermercado, pero pone límites. Los productos que no ponen en riesgo la salud y que la droguería puede vender deben ir en estantería independiente y separada [7]. Los medicamentos no pueden estar en contacto directo con el piso [7].',
        'El almacenamiento se ordena por clasificación farmacológica y orden alfabético [7]. Se tienen en cuenta la frecuencia de demanda, el volumen y la forma farmacéutica [7].',
        'Quien dispensa debe exigir la fórmula para los medicamentos que la requieren [8]. También debe dar pautas sobre el uso adecuado de los de venta libre [8]. Y no se permiten promociones para incentivar la compra de medicamentos con fórmula [9].',
        'Con esto, Ospina decide. Los de fórmula quedan detrás del mostrador y sin exhibición. Los de venta libre se ordenan por necesidad, con un aviso que invita a preguntar. La caja queda para productos útiles, no para dulces ni antigripales. El exhibidor de vitaminas solo entra si ella decide dónde y cómo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Compras de dulces y pasabocas tras las políticas de caja',
      alt: 'Barras con la reducción en las compras de productos poco saludables de la caja tras adoptar políticas: 17,3 % al inicio y 15,5 % al año.',
      eje: 'Reducción en las compras, en %',
      barras: [
        { etiqueta: 'Al implementar la política', valor: 17.3, rotulo: '17,3 %', tono: 'bien' },
        { etiqueta: 'Al año', valor: 15.5, rotulo: '15,5 %', tono: 'bien' },
      ],
      nota: 'Compras de dulces, chocolates y papas fritas en paquetes pequeños para llevar a casa, en cadenas del Reino Unido.',
      fuente: 'Ejlerskov y otros, 2018 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Cómo ordenar la góndola de una droguería',
      alt: 'Tabla con cinco zonas de una droguería, qué poner en cada una y por qué.',
      columnas: ['Zona', 'Qué poner', 'Por qué'],
      filas: [
        ['Detrás del mostrador', 'Medicamentos con fórmula', 'Se exige la fórmula y no se promueven [8,9]'],
        ['Góndola de venta libre', 'Productos ordenados por necesidad, con aviso para preguntar', 'Quien dispensa da pautas de uso [8]'],
        ['Estantería separada', 'Productos que no son medicamentos', 'Así lo exige la norma [7]'],
        ['Caja', 'Productos útiles, no de impulso', 'La caja concentra las compras de impulso [4]'],
        ['Punta de góndola', 'Lo que la droguería decide destacar', 'Lo visible empuja la decisión [3]'],
      ],
    },
    {
      tipo: 'esquema', despuesDe: 5, titulo: 'Qué cambia lo que se compra',
      alt: 'Esquema con cuatro cambios de exhibición y el efecto que mostraron los estudios.',
      nodos: [
        { icono: 'Boxes', titulo: 'Reemplazar en la caja', efecto: 'Fuerte', texto: 'Las compras en caja fueron 2,4 veces menores [5].', tono: 'bien' },
        { icono: 'Layers', titulo: 'Agregar sin quitar', efecto: 'Parcial', texto: 'Lo saludable subió, pero lo otro no bajó [5].', tono: 'normal' },
        { icono: 'Route', titulo: 'Cambiar la distribución', efecto: 'Positivo', texto: 'Frutas y verduras a la entrada subieron sus ventas [3].', tono: 'bien' },
        { icono: 'Eye', titulo: 'Altura de los ojos', efecto: 'Sin evidencia', texto: 'No se asoció con más ventas [6].', tono: 'alerta' },
      ],
      resultado: 'Lo que más cambia la compra es qué está disponible y en qué zona, no solo a qué altura.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'info',
      titulo: 'Reemplazar funciona mejor que agregar',
      texto: 'Sumar opciones saludables junto a las demás aumenta sus ventas, pero no reduce las otras. Si quieres que la caja deje de empujar compras de impulso, cambia lo que hay en ella.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Según la revisión sistemática, ¿qué lugar de la tienda se estudió con más frecuencia?',
      opciones: [
        { texto: 'La altura de los ojos en el estante.', correcta: false, retro: 'Solo 4 de 18 estudios probaron la altura en el estante.' },
        { texto: 'La caja.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'La bodega donde se guardan productos.', correcta: false, retro: 'La revisión estudió zonas de venta.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué pasó cuando solo se agregaron pasabocas saludables junto a los otros en la caja?',
      opciones: [
        { texto: 'Los poco saludables dejaron de venderse por completo.', correcta: false, retro: 'No bajaron; incluso subieron un poco.' },
        { texto: 'Los saludables se vendieron más y los otros no bajaron.', correcta: true, retro: 'Exacto [5].' },
        { texto: 'Ninguno de los dos tipos de pasabocas cambió.', correcta: false, retro: 'Los saludables se vendieron 2,1 veces más.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué temían en Dinamarca quienes se opusieron a la autoselección de medicamentos sin fórmula?',
      opciones: [
        { texto: 'Que bajaran las ventas de las farmacias de barrio.', correcta: false, retro: 'Ese no fue su argumento principal.' },
        { texto: 'Menos seguridad, menos consejo y compras de impulso.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Que los precios de los medicamentos subieran mucho.', correcta: false, retro: 'El costo se discutió desde ambos lados, pero no fue lo central.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 6, titulo: 'Piensa en el acetaminofén', texto: 'Abre la ficha del acetaminofén y anota qué advertencia debería ver un cliente antes de tomarlo del estante.', boton: 'Ver el acetaminofén', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Practica con un caso', texto: 'Una intoxicación por acetaminofén muestra por qué un analgésico de venta libre necesita consejo. Revisa el caso clínico.', boton: 'Ir al caso', ruta: '/casos-clinicos/intoxicacion-por-acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Ospina reorganiza su droguería',
    enunciado: 'Ospina tiene una oferta de exhibidor de vitaminas y la sugerencia de poner dulces y antigripales en la caja.',
    pasos: [
      { titulo: 'Fórmula', accion: 'Deja los medicamentos con fórmula detrás del mostrador y sin exhibición.', porque: 'Se exige la fórmula y no se promueven [8,9].' },
      { titulo: 'Caja', accion: 'Reemplaza los dulces y antigripales por productos útiles como protector solar o termómetros.', porque: 'Reemplazar reduce las compras de impulso más que agregar [5].' },
      { titulo: 'Góndola', accion: 'Ordena la venta libre por necesidad y pone un aviso que invita a preguntar.', porque: 'Quien dispensa debe dar pautas de uso [8].' },
      { titulo: 'Medición', accion: 'Mide las ventas antes y después del cambio.', porque: 'No todo cambio de lugar funciona [6].' },
    ],
    conclusion: 'La droguería usa la exhibición para facilitar buenas decisiones, no solo para vender más.',
  },
  practica: {
    titulo: 'La punta de góndola de enero',
    objetivo: [1, 2],
    enunciado: 'En enero, un laboratorio ofrece pagar la punta de góndola frente a la caja de una droguería para exhibir un jarabe para la tos.',
    preguntas: [
      '¿Por qué esa ubicación es tan valiosa?',
      '¿Qué pasa si se agrega el jarabe sin quitar nada?',
      '¿Cómo sabrías si el cambio funcionó?',
    ],
    pistas: [
      'Piensa en lo que hicieron en los supermercados ingleses.',
      'Recuerda el experimento en Países Bajos.',
      'Revisa lo que concluyó el estudio de seis intervenciones.',
    ],
    solucion: [
      'Porque las zonas frente a la caja concentran compras de impulso; quitar productos de allí cambió las ventas [3].',
      'Lo agregado puede venderse más sin que baje lo demás [5].',
      'Midiendo las ventas antes y después, con una comparación [6].',
    ],
  },
  caso: {
    titulo: 'El cliente que no pregunta',
    objetivo: [3, 4],
    contexto: 'Una clienta toma del estante dos cajas del mismo analgésico de venta libre y va directo a pagar. No pregunta nada.',
    pregunta: '¿Qué hace el auxiliar en la caja?',
    opciones: [
      { texto: 'Cobrar sin decir nada, porque es de venta libre.', correcta: false, retro: 'Quien dispensa debe dar pautas de uso adecuado [8].' },
      { texto: 'Preguntar para qué es y dar pautas de uso.', correcta: true, retro: 'Correcto: la autoselección reduce el consejo, y la caja es la última oportunidad [2,8].' },
      { texto: 'Negarle la venta hasta que traiga una fórmula.', correcta: false, retro: 'Los de venta libre no requieren fórmula.' },
    ],
  },
  errores: [
    { error: 'Llenar la caja de dulces y antigripales porque se venden solos.', correccion: 'La caja concentra compras de impulso; reemplazar lo que hay cambia las compras [5].' },
    { error: 'Confiar en que la altura de los ojos basta para vender.', correccion: 'En supermercados no se asoció con más ventas [6].' },
    { error: 'Exhibir medicamentos con fórmula para atraer compras.', correccion: 'No se permiten promociones para incentivar su compra [9].' },
    { error: 'Mezclar medicamentos con otros productos en el estante.', correccion: 'Los productos no riesgosos van en estantería separada [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué mostró la mayoría de los estudios de la revisión sobre ubicación de productos?', respuesta: 'Que más disponibilidad y una ubicación más visible de lo saludable se asociaron con mejores hábitos, aunque muchos resultados no fueron significativos.' },
    { objetivo: 2, pregunta: '¿Cuánto bajaron las compras de productos de caja al adoptar políticas en el Reino Unido?', respuesta: '17,3 % al implementarlas y 15,5 % al año.' },
    { objetivo: 3, pregunta: '¿Qué cambió en Dinamarca en 2018?', respuesta: 'Permitió la autoselección de algunos medicamentos sin fórmula, que antes debían estar detrás del mostrador.' },
    { objetivo: 4, pregunta: '¿Con qué criterios ordena la norma colombiana el almacenamiento de medicamentos?', respuesta: 'Por clasificación farmacológica y orden alfabético, según demanda, volumen y forma farmacéutica.' },
  ],
  resumen: [
    'Más disponibilidad y una ubicación visible cambian lo que se compra [1].',
    'En la caja, reemplazar funciona mejor que agregar [4,5].',
    'La altura de los ojos por sí sola no garantizó más ventas; hay que medir [6].',
    'En la droguería, la fórmula va detrás del mostrador y la venta libre necesita pautas de uso [8].',
  ],
  referencias: [SHAW, JACOBSEN, VOGEL, EJLERSKOV, HUITINK, PIERNAS, RES1403, DEC2200SF, RES1896],
  keywords: ['exhibición en droguerías', 'merchandising farmacéutico', 'góndola', 'zona de caja', 'autoselección de medicamentos', 'marketing en droguerías'],
};
