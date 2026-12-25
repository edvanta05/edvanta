# Fábrica de ebooks de Edvanta

`scripts/ebooks/fabricar-ebooks.mjs` arma, diseña y exporta en PDF ebooks y
colecciones para cuatro públicos. Solo usa contenido que ya está escrito y
citado en el repositorio. Ningún texto clínico se escribe para el libro.

```bash
npm run ebooks:plan                                   # qué saldría, sin imprimir
npm run ebooks                                        # todo (unos minutos)
node scripts/ebooks/fabricar-ebooks.mjs --publico pacientes
node scripts/ebooks/fabricar-ebooks.mjs --coleccion farmacoterapia-de-la-diabetes-guia-profesional
node scripts/ebooks/fabricar-ebooks.mjs --ebook vih-guia-para-pacientes
node scripts/ebooks/fabricar-ebooks.mjs --sin-pdf     # catálogo y HTML, sin PDF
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
- **Guía para pacientes**: lo esencial, qué es, síntomas y señales de alarma,
  causas, diagnóstico, tratamiento y medicamentos (sin dosis), el tratamiento
  en Colombia (EPS, MIPRES, derecho de petición, tutela), vivir con la
  enfermedad, si cuidas a alguien, preguntas frecuentes, lista para la
  próxima cita y acompañamiento.

Todas llevan portada, página legal, «Cómo usar», índice con número de página,
anexo de créditos de imágenes y contraportada con un código QR hacia el curso
o la guía en línea.

## Imágenes

Se curan como las de las clases (`docs/PLANTILLA-CLASE.md`): figuras de
artículos de acceso abierto en PubMed Central, con licencia CC0, CC BY o
CC BY-SA leída en el artículo, sin rostros reconocibles ni datos del
paciente, y con un pie que explica qué es, dónde mirar, qué significa y qué no
se puede concluir.

- Los ebooks del Aula usan las imágenes que ya tienen las clases.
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
- toda guía para pacientes y todo volumen del Aula tienen al menos una imagen
  de revista.

## Lo que produce

| Archivo | Para qué | ¿Se versiona? |
|---|---|---|
| `salida/ebooks/pdf/<colección>/<ebook>.pdf` | El producto | No (`.gitignore`): el repositorio es público |
| `salida/ebooks/html/<ebook>.html` | El mismo libro en HTML, para revisar | No |
| `salida/ebooks/index.html` | Vitrina local de todo lo generado | No |
| `public/img/ebooks/<ebook>.webp` | Portada para la tienda | Sí |
| `src/data/ebooks/catalogo.js` | Colecciones y productos para el sitio | Sí |

`catalogo.js` exporta `PUBLICOS_EBOOKS`, `COLECCIONES_EBOOKS`, `EBOOKS`,
`ebooksALaVenta()` y `ebooksDeColeccion(slug)`. El `id` de cada ebook es su
slug y no debe cambiar.

## Revisión: nada sale a la venta sin la de Karla

La portada y la página legal dicen la verdad sobre la revisión:

- **Ebooks del Aula**: toman la revisión del curso en
  `api/lib/revision-de-clases.js`. Hoy los 14 cursos están en
  `REESCRITOS_SIN_REVISAR`, así que todos salen como «Edición preliminar ·
  pendiente de revisión editorial».
- **Guías para pacientes**: el texto tiene la revisión de Karla del 22 de
  noviembre de 2026 (`src/data/revisionClinica.js`), pero los pies de imagen
  se escribieron para los ebooks. Hasta que Karla los revise, la guía sale
  como edición preliminar y la página legal lo dice.

En el catálogo, `estado` es `'revisado'` solo cuando no queda nada pendiente
(`pendienteDeRevision` dice qué falta).

## Cómo activar un ebook para la venta

1. **Revisión de Karla**.
   - Curso del Aula: cuando revise el curso, poner su slug y la fecha en
     `REVISION_POR_CURSO` de `api/lib/revision-de-clases.js`. Esto cambia
     también la fecha de revisión de las clases en el sitio, porque es el
     mismo texto.
   - Guía para pacientes: cuando revise los pies de imagen, poner el slug de
     la condición y la fecha en `PIES_REVISADOS` de
     `contenido/ebooks/imagenes-pacientes.mjs`.
2. **Precio** (lo decide Karla): en `PRECIOS` de `contenido/ebooks/plan.mjs`
   (`slug → COP`) y en `api/lib/catalog.js`, con el mismo id, que es el precio
   que cobra el servidor.
3. **Volver a fabricar**: `npm run ebooks` (o `--ebook <slug>`). Sale sin la
   franja de edición preliminar.
4. **Archivo de entrega**: subir el PDF de `salida/ebooks/pdf/` a un
   almacenamiento con enlace https (por ejemplo, Google Drive) y pegar la
   dirección en `api/lib/descargas.js` con el mismo id.
5. **Entrega inmediata**: agregar el id en `src/data/entregaInmediata.js`.
   `api/tests/compra.test.js` revisa que coincida con `descargas.js`.
6. `npm run build` y desplegar.

## Agregar contenido

- **Un curso nuevo del Aula**: con sus clases en formato `experiencia` y su
  temario en `docs/temarios/<curso>.md` (`# Temario:`, `## Unidad N. Título`,
  `N. Título — \`/ruta\``), basta con agregarlo a `COLECCIONES_DE_AULA` en
  `plan.mjs`. Solo entran clases con citas Vancouver.
- **Una condición nueva para pacientes**: la guía en
  `scripts/data/guias-condiciones/`, su colección en
  `COLECCIONES_DE_PACIENTES` según su `tipo`, y sus imágenes curadas en
  `imagenes-pacientes.mjs`.

## Código

- `scripts/ebooks/fabricar-ebooks.mjs`: plan, controles, catálogo y vitrina.
- `scripts/ebooks/lib/fuente-aula.mjs` y `fuente-condiciones.mjs`: leen el
  contenido.
- `scripts/ebooks/lib/ediciones.mjs`: un capítulo por edición y los anexos.
- `scripts/ebooks/lib/figuras.mjs`: tablas, flujos, líneas de tiempo,
  gráficos, esquemas, ideas clave e imágenes para imprimir.
- `scripts/ebooks/lib/maqueta.mjs`: portada, legal, índice, divisores,
  contraportada y el HTML completo.
- `scripts/ebooks/lib/pdf.mjs`: imprime con Chromium en dos pasadas (la
  segunda pone los números de página del índice) y saca la portada en webp.
- `scripts/ebooks/estilos.css`: la hoja de estilos de impresión (A4).
