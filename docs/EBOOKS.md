# Fábrica de ebooks de Edvanta

`scripts/ebooks/fabricar-ebooks.mjs` arma, diseña y exporta en PDF ebooks y
colecciones para cuatro públicos, más el Vademécum Edvanta. Solo usa
contenido que ya está escrito y citado en el repositorio. Ningún texto clínico se escribe para el libro.

```bash
npm run ebooks:plan                                   # qué saldría, sin imprimir
npm run ebooks                                        # todo (unos minutos)
node scripts/ebooks/fabricar-ebooks.mjs --publico pacientes
node scripts/ebooks/fabricar-ebooks.mjs --coleccion farmacoterapia-de-la-diabetes-guia-profesional
node scripts/ebooks/fabricar-ebooks.mjs --ebook vih-guia-para-pacientes
node scripts/ebooks/fabricar-ebooks.mjs --sin-pdf     # catálogo y HTML, sin PDF
node scripts/ebooks/fabricar-ebooks.mjs --sin-imprenta # solo el PDF digital (más rápido)
```

Necesita Playwright con Chromium (`npm i -D playwright` y
`npx playwright install chromium` si el equipo no lo tiene), además de `sharp`,
`pdfjs-dist` y `qrcode`, que ya están en `node_modules`.

## Públicos y ediciones

| Público | Edición | De dónde sale | Cómo se divide |
|---|---|---|---|
| Pacientes y cuidadores | Guía para pacientes y cuidadores | Guías de condición de Edvanta Contigo (`scripts/data/guias-condiciones/`) | Un ebook por condición |
| Químicos farmacéuticos | Guía profesional | Clases del Aula (formato de diciembre de 2026) | Un volumen por unidad del curso |
| Estudiantes de Química Farmacéutica (universidad) | Guía de estudio universitaria | Las mismas clases | Un volumen por unidad del curso |
| Estudiantes técnicos y tecnólogos en servicios farmacéuticos | Cuaderno de repaso | Las mismas clases, resumidas | Un cuaderno por curso |
| Pacientes con enfermedad tiroidea | Guía para pacientes y cuidadores (Feliz Sin Tiroides) | Páginas de condición de `src/data/enfermedades.js` y artículos de Feliz Sin Tiroides (Markdown de `public/articulos/`), con la revisión de Karla | Seis volúmenes: la Guía de la tiroides (`TIROIDES`) y cinco de artículos por tema (`BIBLIOTECA_FST` en `plan.mjs`) |
| Pacientes y cuidadores | Biblioteca Edvanta Contigo | Artículos para pacientes de Enfermedades y síntomas, Nutrición y recetas, Bajar de peso, Plantas medicinales, Asuntos regulatorios y Homeopatía, con la revisión de Karla | Cuatro volúmenes por tema (`BIBLIOTECA_CONTIGO` en `plan.mjs`) |
| Químicos farmacéuticos | Biblioteca profesional (AtenFarmaClinic) | Artículos de Atención Farmacéutica (Markdown de `public/articulos/`), con la revisión de Karla | Cuatro volúmenes por tema (`BIBLIOTECA_ATENFARMA` en `plan.mjs`) |
| Estudiantes de Química Farmacéutica y químicos farmacéuticos | Exámenes de práctica | Los exámenes del sitio (`src/data/examenes/`) con la revisión de Karla | Un cuaderno por nivel (2, `EXAMENES` en `plan.mjs`) |
| Estudiantes de Química Farmacéutica y químicos farmacéuticos | Casos clínicos | Los casos clínicos del sitio (`src/data/casosClinicos/`), aprobados por Karla | Un volumen por área (7, `CASOS` en `plan.mjs`) |
| Químicos farmacéuticos y estudiantes de Química Farmacéutica | Vademécum profesional | El vademécum del sitio (`src/data/vademecum/`), con la revisión de Karla | Un volumen por grupo terapéutico (14 volúmenes, `VADEMECUM` en `plan.mjs`) |

Los cursos de marketing (12 clases) salen en un solo volumen. Las
colecciones, marcas y precios están en `contenido/ebooks/plan.mjs`.

Qué trae cada edición:

- **Guía profesional**: apertura con objetivos, situación clínica, secciones
  numeradas con figuras e imágenes, ejemplo resuelto, caso con respuesta
  razonada, errores frecuentes, «Para llevar» y referencias Vancouver.
- **Guía de estudio universitaria**: lo mismo más activación de saberes,
  conceptos clave, pausas, práctica con pistas y espacio para escribir, caso
  sin respuesta, preguntas para comprobar, mapa del capítulo, plan de
  estudio, glosario y solucionario al final.
- **Cuaderno de repaso**: objetivos, conceptos, mapa, una imagen, hasta tres
  figuras, lo esencial, errores y tarjetas de repaso. Cierra con un glosario.
- **Vademécum profesional**: cada volumen abre con el panorama del grupo
  terapéutico y sigue con una monografía por principio activo, cada una en
  página nueva: ficha (código ATC, marcas, vías, fecha), mecanismo, resumen,
  datos clave y las 13 secciones de siempre (farmacoquímica, farmacodinamia,
  farmacocinética, indicaciones, posología, contraindicaciones,
  interacciones, reacciones adversas, embarazo y lactancia, evidencia,
  regulación, atención farmacéutica y experiencia farmacoterapéutica), con
  sus tablas, alertas, mapas, ciclos, barras y preguntas, y referencias al
  final. Cierra con un índice alfabético de principios activos y marcas. Los
  volúmenes con dos grupos se dividen en partes. El texto es el de la página
  del sitio, sin cambios: solo se omiten en los datos clave la clase y el
  código ATC, que ya están en la ficha.
- **Casos clínicos**: cada caso en página nueva, con objetivos,
  presentación, tabla de datos del paciente, diez preguntas (selección
  múltiple, completar con espacio y pista, relacionar en dos columnas),
  claves del caso, una imagen de revista cuando la hay y referencias. Las
  respuestas razonadas y citadas van al final, en el solucionario, con la
  página de cada caso. En «relacionar», la columna derecha va en orden
  alfabético y el solucionario da los pares (1-c, 2-a…).
- **Exámenes de práctica**: un capítulo por examen, con la introducción
  (sin las frases que solo valen en línea: puntaje y enlaces), los temas,
  las diez preguntas, una imagen cuando alguna pregunta trata ese tema y
  las fuentes; el solucionario da la respuesta, la explicación y la fuente
  de cada pregunta. Entran solo los exámenes revisados por Karla: los de
  calidad y asuntos regulatorios, con revisión editorial, quedan fuera (la
  fábrica lo avisa).
- **Guía de la tiroides** (Feliz Sin Tiroides): un capítulo por página de
  condición (hipotiroidismo, Hashimoto, levotiroxina, hipertiroidismo,
  nódulos, cáncer de tiroides, vivir sin tiroides, salud metabólica y
  nutrición), con los títulos del sitio: definición, causas, síntomas,
  diagnóstico, tratamiento, seguimiento, errores frecuentes, qué puedes
  gestionar y preguntas frecuentes; cierra con la lista para la próxima cita.
  Se quitan las cifras de dosis entre paréntesis (hoy, una en «Vivir sin
  tiroides»); si apareciera una dosis fuera de paréntesis, el control lo
  detiene.
- **Biblioteca Feliz Sin Tiroides** (volúmenes 2 a 6 de la colección): un
  capítulo por artículo, en página nueva, con el texto del Markdown tal como
  se revisó: entrada, aviso editorial, secciones numeradas, tablas,
  preguntas frecuentes y referencias, y la dirección del artículo en línea.
  Se dejan fuera la cabecera de la página, la tabla de contenido, los
  artículos relacionados, los avisos y enlaces de guías de pago,
  «Próximamente en esta serie», la firma final y las imágenes del sitio; las
  cifras de dosis entre paréntesis se quitan. Los artículos que solo
  presentan o venden las guías de pago están en `BIBLIOTECA_FST.fuera`; si
  aparece un artículo revisado que no está en ningún volumen, la fábrica lo
  avisa.
- **Biblioteca Edvanta Contigo**: el mismo formato, para pacientes. Además
  de lo que quita la Biblioteca FST, deja fuera «Únete a la comunidad», «Para
  estudiantes y profesionales de la salud», «Para profesionales…» (enlaces
  al vademécum) y «Más lecturas». «Medicamentos» no entra (casi todos dan
  dosis); los artículos que dan una dosis en el texto están en
  `BIBLIOTECA_CONTIGO.fuera`.
- **Biblioteca AtenFarmaClinic**: el mismo formato de artículo por capítulo,
  para químicos farmacéuticos; conserva las dosis (es una edición
  profesional) y deja fuera además «Video recomendado» y el aviso médico
  final. Los artículos que presentan o venden cursos están en
  `BIBLIOTECA_ATENFARMA.fuera`.
- **Guía para pacientes**: lo esencial, qué es, síntomas y señales de alarma,
  causas, diagnóstico, tratamiento y medicamentos (sin dosis), el tratamiento
  en Colombia (EPS, MIPRES, derecho de petición, tutela), vivir con la
  enfermedad, si cuidas a alguien, preguntas frecuentes, lista para la
  próxima cita y acompañamiento.

Todas llevan portada, página legal, «Cómo usar», índice con número de página,
anexo de créditos de imágenes, colofón y contracubierta con un código QR hacia
el curso o la guía en línea.

## Diseño editorial: un libro para imprimir

El diseño es el de un libro de colección, pensado para la biblioteca
presencial y no solo para la pantalla:

- **Formato 17 × 24 cm** (libro técnico), con márgenes amplios.
- **Tipografía**: el texto en Source Serif 4 (serif de lectura, justificado
  y con división silábica en español, cifras elzevirianas) y los títulos,
  rótulos y tablas en Manrope, la tipografía de la marca. Ambas con licencia
  SIL Open Font License, en `scripts/ebooks/fuentes/`. Son instancias
  estáticas de cada peso: Chromium incrusta las fuentes variables como
  Type 3, que una imprenta no acepta; con las estáticas el PDF lleva
  TrueType normales.
- **Estructura de libro**: portadilla, página de la colección, portada,
  página de créditos, «Cómo usar», índice, aperturas de capítulo a página
  completa (número grande, objetivo, «Al terminar podrás» y la clase de
  origen), divisores de unidad, anexos y colofón.
- **Cuerpo de texto**: 9,5/13,6 pt; en los libros para pacientes, 10,3/14,6 pt,
  para lectura cómoda a cualquier edad. Párrafos justificados con división
  silábica; listas en bandera (justificadas abren huecos entre palabras).
- **Encabezados y folios**: en página par, el título del libro; en impar, el
  capítulo (en las bibliotecas de artículos también), recortado en los dos
  puntos si el título es largo («Resistencia a la insulina»). Las aperturas
  solo llevan folio; los preliminares, nada.
- **Imágenes**: las apaisadas (ancho/alto ≥ 1,6) van a todo el ancho con el
  pie debajo; las demás, a la izquierda con el pie al lado, alineado con su
  base. Así una imagen alta no empuja el texto y no deja media página en
  blanco antes de ella.
- **Detalles de composición**: los números de cita van pegados a la palabra
  (nunca solos al principio de una línea); las direcciones web se cortan
  después de una barra o antes de un punto o guion, nunca en medio de una
  palabra; la primera columna de una tabla (fármaco, parámetro) no se parte.
- **Lenguaje visual sobrio**: filetes en vez de cajas con sombra, tintas
  claras de un solo color, tablas con filete grueso arriba y fino bajo el
  encabezado, numeración «Figura 7.2» en versalitas. Texto negro y grises que
  se sostienen en papel.
- **Color por edición** para distinguirlas en el estante: guía profesional en
  el color de la marca del curso (Edvanta o AtenFarmaClinic), guía de estudio
  en azul, cuaderno de repaso en terracota y guías para pacientes en violeta
  (Edvanta Contigo).
- **Cubierta**: fondo del color de la colección, número de volumen grande,
  título, subtítulo en cursiva y una franja con una imagen de revista del
  libro en duotono (las imágenes sobre fondo blanco se invierten para que el
  fondo quede oscuro). La página legal dice de qué artículo sale y que es un
  recorte con duotono.

### Plantilla juvenil por área (la de todos los ebooks)

Una segunda plantilla toma el lenguaje de las piezas de redes de Edvanta:
titulares en Manrope muy gruesa y apretada, un resaltador detrás de la parte
principal del título de cada capítulo, números de sección en pastillas,
tarjetas de papel con cinta para «En resumen», «Al terminar podrás» y las
alertas (su rótulo va en letra manuscrita, Caveat Brush, OFL), imágenes con
borde blanco y una cubierta con fondo de color, dibujo de rayos o puntos,
título con la última palabra resaltada, la imagen de revista a color como una
foto pegada, una nota manuscrita con el público y una pastilla «edvanta.co».
El texto corrido no cambia: serif justificada.

Hay una paleta por área, definida en `PLANTILLAS` de
`contenido/ebooks/plan.mjs`; `PLANTILLA_DEL_AREA` asigna a cada colección la
suya según su campo `area`:

| Área | Colores | Dibujo de cubierta |
|---|---|---|
| Farmacología clínica (clínica, farmacoterapia, exámenes, AtenFarmaClinic) | azul y amarillo | puntos |
| Calidad | índigo y menta | liso |
| Marketing farmacéutico | violeta y amarillo | rayos |
| Pacientes (Contigo, Feliz Sin Tiroides, oncología, crónicas) | coral, azul marino y lavanda | papel rasgado con puntos |

Karla la aprobó el 26 de diciembre de 2026 y es la plantilla por defecto
(estilos en `scripts/ebooks/juvenil.css`, cubierta en `frenteJuvenil` de
`lib/cubierta.mjs`). Para fabricar con la plantilla clásica:
`EBOOK_PLANTILLA=clasica npm run ebooks`. Suma pocas páginas por libro (de 1
a 4), por el aire de las tarjetas.

### Dos salidas por libro

| Salida | Archivo | Qué cambia |
|---|---|---|
| Digital (la que se vende) | `salida/ebooks/pdf/<colección>/<ebook>.pdf` | Cubierta y contracubierta como primera y última página, márgenes iguales, sin páginas en blanco |
| Interior para imprenta | `salida/ebooks/imprenta/<colección>/<ebook>-interior.pdf` | Sin cubierta; márgenes espejo (más margen en el lomo); capítulos, unidades y anexos abren en página impar con páginas en blanco donde hace falta; total múltiplo de 4 |
| Cubierta para imprenta | `salida/ebooks/imprenta/<colección>/<ebook>-cubierta.pdf` | Contracubierta, lomo y frente en un solo pliego, con 3 mm de sangrado, marcas de corte y de pliegue, y una nota técnica con el ancho del lomo |

El lomo se calcula con el número de páginas del interior y el grosor del
papel de `IMPRENTA` en `contenido/ebooks/plan.mjs` (bond de 75 g, 0,1 mm por
hoja, más la cartulina). **Confirma el grosor con la imprenta** antes de
mandar a imprimir y cámbialo ahí si el papel es otro. Con menos de 60
páginas la nota sugiere grapado al caballete; desde 60, rústica pegada. El
lomo lleva texto solo si mide 4 mm o más.

Después de imprimir, la fábrica comprueba que cada número del índice lleve a
la página correcta, que cada apertura caiga en página impar y que el total
sea múltiplo de 4; si algo falla lo marca con ⚠ en la consola.

## Imágenes

Se curan como las de las clases (`docs/PLANTILLA-CLASE.md`): figuras de
artículos de acceso abierto en PubMed Central, con licencia CC0, CC BY o
CC BY-SA leída en el artículo, sin rostros reconocibles ni datos del
paciente, y con un pie que explica qué es, dónde mirar, qué significa y qué no
se puede concluir.

- Los ebooks del Aula usan las imágenes que ya tienen las clases.
- El vademécum reutiliza imágenes de las clases (archivo, texto alternativo y
  crédito salen del registro de la clase) y algunas propias, con un pie nuevo
  escrito para químicos farmacéuticos en `contenido/ebooks/imagenes-vademecum.mjs`.
  El pie solo usa datos del pie de la clase (que salen del artículo) o del
  texto revisado de la monografía; las imágenes que el texto revisado no
  respalda no se usan.
- La Guía de la tiroides usa imágenes de las clases con pies en lenguaje
  claro (`IMAGENES_DE_TIROIDES`, en el mismo archivo), y los casos clínicos,
  el pie profesional del vademécum de la misma imagen (`IMAGENES_DE_CASOS`,
  `IMAGENES_DE_EXAMENES`).
- La Biblioteca Edvanta Contigo usa `IMAGENES_DE_BIBLIOTECA_CONTIGO`, con un
  pie en lenguaje de paciente, sin dosis.
- La Biblioteca AtenFarmaClinic usa `IMAGENES_DE_BIBLIOTECA_ATENFARMA`, con el
  pie profesional del vademécum de cada imagen.
- La Biblioteca Feliz Sin Tiroides usa `IMAGENES_DE_BIBLIOTECA_FST`: cada
  imagen va tras la sección del artículo que trata ese tema (`seccion` es el
  slug del título de nivel 2); si la sección no existe, la fábrica se detiene.
- La cubierta usa la imagen más ancha del libro, salvo las de `NO_PORTADA`:
  fotos clínicas del cuerpo de un paciente y diagramas o gráficos con
  rótulos, que solo van dentro, con su pie.
- Las guías para pacientes usan imágenes propias:

  ```bash
  python3 -I scripts/imagenes-revista.py ver PMC123 PMC456
  python3 -I scripts/imagenes-revista.py usar ebooks PMC123 <archivo> <nombre> [x0,y0,x1,y1]
  python3 -I scripts/imagenes-revista.py comprobar ebooks
  ```

  `usar ebooks` guarda `public/img/ebooks/revista/<nombre>.webp` y escribe el
  crédito, leído del XML del artículo, en `contenido/ebooks/imagenes.json`.
  El pie y la sección de cada imagen van en
  `contenido/ebooks/imagenes-pacientes.mjs`.

## Controles

Un ebook no se imprime si falla algún control:

- toda imagen tiene fuente, URL y una licencia CC0, CC BY o CC BY-SA;
- una guía para pacientes no contiene unidades de dosis (mg, mcg, UI, mL…);
  no cuentan las referencias, los valores de laboratorio en mg/dl ni, en las
  bibliotecas de artículos para pacientes (Feliz Sin Tiroides, Edvanta
  Contigo), las tablas de composición de alimentos de las recetas
  («Nutriente…», o con columnas de nutrientes, o de ingredientes con
  cantidad). En esos artículos, que hablan de comida, la cifra con unidad se
  busca en las frases que mencionan un medicamento o un suplemento, salvo
  cuando enseñan a leer la concentración impresa en la caja;
- toda guía para pacientes, todo volumen del Aula y todo volumen del
  vademécum tienen al menos una imagen de revista;
- el vademécum solo incluye páginas con la revisión anotada (`revisor` y
  `reviewedAt`); avisa si una monografía del grupo no entra en ningún volumen.

## Lo que produce

| Archivo | Para qué | ¿Se versiona? |
|---|---|---|
| `salida/ebooks/pdf/<colección>/<ebook>.pdf` | El producto digital | No (`.gitignore`): el repositorio es público |
| `salida/ebooks/imprenta/<colección>/` | Interior y cubierta para imprenta | No |
| `salida/ebooks/html/<ebook>.html` | El mismo libro en HTML, para revisar | No |
| `salida/ebooks/index.html` | Vitrina local de todo lo generado | No |
| `public/img/ebooks/<ebook>.webp` | Portada para la tienda | Sí |
| `src/data/ebooks/catalogo.js` | Colecciones y productos para el sitio | Sí |

`catalogo.js` exporta `PUBLICOS_EBOOKS`, `COLECCIONES_EBOOKS`, `EBOOKS`,
`ebooksALaVenta()` y `ebooksDeColeccion(slug)`. El `id` de cada ebook es su
slug y no debe cambiar.

## Revisión y aprobación

El 26 de diciembre de 2026 Karla aprobó todos los ebooks para la venta
(`APROBACION_EBOOKS` en `contenido/ebooks/plan.mjs`). Con esa aprobación el
ebook sale con `estado: 'aprobado'`, sin la franja de edición preliminar, y la
página legal dice «Aprobación para publicación: Karla Hernández, química
farmacéutica, 26 de diciembre de 2026». Es una aprobación de publicación de
los ebooks: no cambia la revisión de las clases ni de los artículos del sitio
(`REVISION_POR_CURSO`, `REVISION_CLINICA`), que siguen como están. Si un día
se retira (`alcance: []` o una lista de slugs), cada ebook vuelve a mostrar su
revisión real, como se explica abajo.

Sin la aprobación, la portada y la página legal dicen la verdad sobre la
revisión:

- **Ebooks del Aula**: toman la revisión del curso en
  `api/lib/revision-de-clases.js`. Hoy los 14 cursos están en
  `REESCRITOS_SIN_REVISAR`, así que todos salen como «Edición preliminar ·
  pendiente de revisión editorial».
- **Guías para pacientes**: el texto tiene la revisión de Karla del 22 de
  noviembre de 2026 (`src/data/revisionClinica.js`), pero los pies de imagen
  se escribieron para los ebooks. Hasta que Karla los revise, la guía sale
  como edición preliminar y la página legal lo dice.
- **Exámenes de práctica**: revisión de Karla del 18 de noviembre de 2026
  (`REVISION_EXAMENES` en `src/data/examenes/index.js`); pies de imagen en
  `PIES_REVISADOS_EXAMENES`.
- **Casos clínicos**: los 66 casos tienen la aprobación escrita de Karla del
  18 de noviembre de 2026 (`src/data/casosClinicos/revision.js`); los pies
  de imagen esperan en `PIES_REVISADOS_CASOS`.
- **Biblioteca Edvanta Contigo**: revisión de Karla en `REVISION_CLINICA`;
  pies de imagen en `PIES_REVISADOS_BIBLIOTECA_CONTIGO`.
- **Biblioteca AtenFarmaClinic**: revisión de Karla en `REVISION_CLINICA`;
  pies de imagen en `PIES_REVISADOS_BIBLIOTECA_ATENFARMA`.
- **Biblioteca Feliz Sin Tiroides**: los artículos tienen la revisión de
  Karla en `REVISION_CLINICA` (src/data/revisionClinica.js); los pies de
  imagen esperan en `PIES_REVISADOS_BIBLIOTECA_FST`.
- **Guía de la tiroides**: las nueve páginas tienen la revisión de Karla del
  9 de noviembre de 2026 (`REVISION_ENFERMEDADES`); los pies de imagen están
  pendientes en `PIES_REVISADOS_TIROIDES`.
- **Vademécum**: todas las monografías y panoramas tienen la revisión de
  Karla (`REVISION_VADEMECUM`); la página legal pone la fecha más reciente del
  volumen. Los pies de imagen se escribieron para los ebooks, así que cada
  volumen sale como edición preliminar hasta que estén en
  `PIES_REVISADOS_VADEMECUM` (`contenido/ebooks/imagenes-vademecum.mjs`).

En el catálogo, `estado` es `'revisado'` solo cuando no queda nada pendiente
(`pendienteDeRevision` dice qué falta).

## Venta y entrega

- **Precio**: 100.000 COP por ebook (`PRECIO_EBOOK`, lo fijó Karla el
  26-dic-2026). Un precio distinto va en `PRECIOS` (`slug → COP`): las
  Flashcards de farmacología cuestan 50.000 COP (27-dic-2026). La fábrica
  escribe `api/lib/ebooks-a-la-venta.js` (generado: nombre para Mercado Pago,
  precio, colección y descripción), que es lo que cobra el servidor:
  `api/lib/catalog.js` lo consulta para todo id que no esté en su catálogo.
  Después de cambiar un precio: `npm run ebooks:catalogo`.
- **Tienda y páginas de venta**: `/ebooks` (`src/pages/ebooks/EbooksTienda.jsx`)
  y `/ebooks/<slug>` (`EbookVenta.jsx`), con índice, páginas de muestra,
  colección y preguntas frecuentes. `scripts/prerenderizar-paginas.mjs`
  escribe su HTML (`dist/ebooks.html`, `dist/ebooks/<slug>.html`) y los suma
  al sitemap, porque nginx no tiene respaldo de SPA.
- **Páginas de muestra**: `npm run ebooks:muestras` (o `-- --ebook <slug>`)
  saca tres páginas de cada PDF a `public/img/ebooks/muestras/` y escribe
  `src/data/ebooks/muestras.js`. Necesita `pdftotext` y `pdftoppm`.
- **Cobro**: el carrito manda el ebook a `api/routes/create-preference.js`,
  que solo lo cobra si su PDF ya está en el almacenamiento (si no, 409 y la
  página ofrece WhatsApp). `GET /api/ebooks/disponibles` dice cuáles están.
- **Entrega**: al aprobarse el pago, `api/routes/mp-webhook.js` envía un
  correo con un enlace firmado por ebook
  (`/api/ebooks/descargar?t=<pago>.<ebook>.<firma>`). El enlace no vence:
  cada vez que se abre, el servidor comprueba la firma y que ese pago esté
  aprobado y traiga ese ebook, y entrega el PDF desde el almacenamiento
  privado. El enlace va a `API_URL` (la misma dirección a la que avisa
  Mercado Pago): el sitio edvanta.co es estático en Amplify y no atiende
  `/api/*`, así que en producción `API_URL` debe ser `https://api.edvanta.co`
  (`/api/health` la muestra). La firma usa `EBOOKS_SECRET` o, si no está, `JWT_SECRET`; sin
  ninguno de los dos no se pueden firmar enlaces. Código en `api/lib/ebooks.js`
  y `api/routes/ebooks.js`.
- **Subir los PDF**: viven en el almacenamiento del Aula (el volumen
  `aula-files` o S3 con `AULA_S3_BUCKET`), en `ebooks/<id>.pdf` y
  `ebooks/<id>.json` (huella y fecha). Se suben con `npm run ebooks:subir`
  (opciones: `--api`, por defecto `https://api.edvanta.co`; `--solo <slug>`;
  `--prueba`, que solo lee el estado; `--paralelo N`, 1 por defecto). Compara
  el sha256 con lo que ya hay (`GET /api/admin/ebooks`) y sube solo lo nuevo o
  cambiado (`PUT /api/admin/ebooks/<id>`). Los PDF nunca van al repositorio
  (es público).

#### Código de subida desde el panel (lo más fácil)

En `/aula/admin` (inicio del panel), la tarjeta «Subir ebooks a la tienda»
tiene el botón «Generar código». El código dura 6 horas, solo lo aceptan las
dos rutas de subida (cabecera `x-ebooks-token`), queda en la bitácora
(`ebooks.codigo_subida`) y vence solo: no se guarda en ningún lado. Se firma
con una clave derivada de `EBOOKS_SECRET` o `JWT_SECRET`
(`crearCodigoDeSubida` en `api/lib/ebooks.js`; ruta en
`api/routes/aula/admin-ebooks.js`). Quien sube lo usa así:
`EBOOKS_UPLOAD_TOKEN=<código> npm run ebooks:subir`, o guardado como secreto
de red de la sesión para `api.edvanta.co`.

#### Token de subida por variables (alternativa)

Para subir no hace falta el `ADMIN_TOKEN`, que abre pedidos, Aula y Contigo
Alto Costo. También hay un token por variables que solo aceptan las dos
rutas de arriba:

1. Generar un valor aleatorio de 32 caracteres o más (por ejemplo,
   `openssl rand -hex 32`, o el generador del gestor de contraseñas).
2. En las variables de la API (secreto `edvanta/api/produccion` de AWS
   Secrets Manager, us-east-1; `deploy/aws-ec2/cargar-secretos.sh`):
   `EBOOKS_UPLOAD_TOKEN=<valor>` y
   `EBOOKS_UPLOAD_HASTA=<fecha y hora ISO>`, por ejemplo
   `2026-12-28T23:59:00-05:00`. Reiniciar la API. `/api/health` muestra
   `ebooks_upload_token: activo hasta …` (nunca el valor).
3. Quien sube lo manda en la cabecera `x-ebooks-token`
   (`EBOOKS_UPLOAD_TOKEN=<valor> npm run ebooks:subir`, o guardado como
   secreto de red de la sesión para `api.edvanta.co`).
4. Al terminar, borrar las dos variables (o dejar que venza) y el secreto de
   la sesión.

Cada subida queda en el registro de la API (`PDF de ebook subido`: id,
tamaño, huella y si fue con el token de subida o con el de administración).

### PDF propios (flashcards, fichas)

Los PDF que Karla diseña fuera de la fábrica se venden y entregan igual. Van
en `EBOOKS_PROPIOS` de `contenido/ebooks/plan.mjs`, con su título,
colección, descripción, índice, cifras, créditos, formato y páginas de
muestra. La fábrica no los arma: los suma al catálogo, cuenta sus páginas y
saca la portada de la tienda de su primera página.

1. Copiar el PDF a `salida/ebooks/pdf/<coleccion>/<slug>.pdf`.
2. Añadir su ficha en `EBOOKS_PROPIOS` (el slug es el id del producto: no se
   cambia después).
3. `npm run ebooks:catalogo` (rehace el catálogo sin volver a imprimir).
4. `npm run ebooks:muestras -- --ebook <slug>`.
5. `npm run build`, desplegar y `npm run ebooks:subir -- --solo <slug>`.

Hoy hay dos: *Flashcards de farmacología para profesionales* (64 páginas) y
*10 medicamentos explicados fácil*, fichas para pacientes (24 páginas), los
dos en formato de bolsillo de 10,8 × 14 cm.

## Cómo activar un ebook nuevo de la fábrica

Con la aprobación vigente, un ebook nuevo del plan sale aprobado y con
precio. Basta con fabricarlo (`npm run ebooks -- --ebook <slug>`), sacar sus
muestras, construir, desplegar y subir su PDF.

## Agregar contenido

- **Un curso nuevo del Aula**: con sus clases en formato `experiencia` y su
  temario en `docs/temarios/<curso>.md` (`# Temario:`, `## Unidad N. Título`,
  `N. Título — \`/ruta\``), basta con agregarlo a `COLECCIONES_DE_AULA` en
  `plan.mjs`. Solo entran clases con citas Vancouver.
- **Una condición nueva para pacientes**: la guía en
  `scripts/data/guias-condiciones/`, su colección en
  `COLECCIONES_DE_PACIENTES` según su `tipo`, y sus imágenes curadas en
  `imagenes-pacientes.mjs`.
- **Una monografía nueva del vademécum**: entra sola en el volumen de su
  grupo cuando tiene la revisión anotada. Un grupo nuevo necesita su volumen
  en `VADEMECUM`; una familia oncológica nueva, su archivo en
  `cargarVademecum` (`scripts/ebooks/lib/vademecum.mjs`) y su lugar en
  `familias`. El slug de cada volumen no cambia.

## Código

- `scripts/ebooks/fabricar-ebooks.mjs`: plan, controles, catálogo, vitrina,
  archivo de venta del servidor y los PDF propios.
- `scripts/ebooks/muestras.mjs`: páginas de muestra para la página de venta.
- `scripts/ebooks/subir-ebooks.mjs`: sube los PDF al almacenamiento de
  producción.
- `scripts/ebooks/lib/fuente-aula.mjs` y `fuente-condiciones.mjs`: leen el
  contenido.
- `scripts/ebooks/lib/ediciones.mjs`: un capítulo por edición y los anexos.
- `scripts/ebooks/lib/tiroides.mjs`: la Guía de la tiroides.
- `scripts/ebooks/lib/articulos.mjs`: lee el Markdown de los artículos y
  arma los volúmenes de las bibliotecas Feliz Sin Tiroides, AtenFarmaClinic
  y Edvanta Contigo
  (el plan de cada una, en `BIBLIOTECAS` de `fabricar-ebooks.mjs`).
- `scripts/ebooks/lib/casos.mjs`: los volúmenes de casos clínicos y los
  cuadernos de exámenes, con su solucionario.
- `scripts/ebooks/lib/vademecum.mjs`: carga el vademécum y arma sus
  volúmenes (bloques del sitio convertidos a libro e índice de medicamentos).
- `scripts/ebooks/lib/figuras.mjs`: tablas, flujos, líneas de tiempo,
  gráficos, esquemas, ideas clave e imágenes para imprimir.
- `scripts/ebooks/lib/maqueta.mjs`: preliminares (portadilla, colección,
  portada, créditos, cómo usar, índice), divisores, colofón, reglas de
  página con encabezados par e impar, y el HTML completo en modo digital o
  imprenta.
- `scripts/ebooks/lib/cubierta.mjs`: frente, lomo, contracubierta y el pliego
  de imprenta con sangrado y marcas de corte.
- `scripts/ebooks/lib/pdf.mjs`: imprime con Chromium (la segunda pasada pone
  los números del índice; en imprenta, antes inserta las páginas en blanco),
  comprueba el resultado, prepara las imágenes y el duotono de la cubierta, y
  saca la portada en webp.
- `scripts/ebooks/estilos.css`: el interior del libro (17 × 24 cm).
- `scripts/ebooks/cubierta.css`: la cubierta.
- `scripts/ebooks/fuentes/`: Source Serif 4 y Manrope en instancias estáticas,
  con sus licencias.
