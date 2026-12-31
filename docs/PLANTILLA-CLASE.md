# Plantilla de la clase en texto

Toda clase nueva lleva las mismas piezas, en el mismo orden. La regla vive en `api/lib/plantilla-clase.js` y el control automático no deja pasar una clase incompleta. El diseño es uno solo: lo dibujan los componentes de `src/components/experiencia/`, así que nadie maqueta clase por clase.

## Piezas obligatorias

| # | Pieza | Para qué | Cuántas |
|---|---|---|---|
| 1 | Bienvenida al curso | Recibe, dice de qué va la clase y qué se necesita | 1 |
| 2 | Imagen de contexto | La escena de la bienvenida | 1 a 2 |
| 3 | Objetivo | Para qué sirve la clase, en una o dos frases habladas | 1 |
| 4 | Al terminar podrás | Lo que la persona podrá hacer | 3 a 5 |
| 5 | Empecemos | Un caso verosímil que plantea el problema | 1 |
| 6 | Preguntas para empezar | Conectan con lo que ya se sabe | 1 a 2 |
| 7 | Conceptos clave | Definiciones con su cita | 3 a 6 |
| 8 | Lectura | De cuatro a seis secciones citadas, una idea por sección | 1.100 a 1.900 palabras |
| 9 | Imágenes de revistas científicas | Fotos, radiografías o microscopías reales del tema, con su crédito | 2 a 4 |
| 10 | Diagramas | Esquema, flujo de decisión o línea de tiempo | 1 a 4 |
| 11 | Tablas o gráficos | Datos con su fuente | 1 a 4 |
| 12 | Recuadro clave | La alerta o el dato que hay que recordar | 1 a 2 |
| 13 | Pausas para comprobar | Una pregunta cada dos secciones | 2 a 3 |
| 14 | Llamado dentro de la clase | Consultar o practicar lo que se acaba de leer | 1 a 2 |
| 15 | Ejemplo resuelto | El razonamiento paso a paso | 1 |
| 16 | Práctica con pistas | Un problema parecido con menos ayuda | 1 |
| 17 | Caso para decidir | Una decisión con retroalimentación | 1 |
| 18 | Errores frecuentes | El error y su corrección | 3 a 5 |
| 19 | Tarjetas de repaso | Recordar y aplicar | 4 a 8 |
| 20 | Mapa de ideas | Recoge lo visto y cómo se relaciona | 1 |
| 21 | Resumen | Lo que hay que llevarse | 3 a 5 |
| 22 | Llamado al final | El siguiente paso para practicar | 1 a 2 |
| 23 | Referencias Vancouver | Con enlace que funciona | 4 a 25 |

La clase termina en sus referencias. El resumen de la versión anterior («En esta clase», «Ejemplo aplicado», «Puntos clave») deja de mostrarse, pero no se borra.

El bloque `proceso` (pasos con su evidencia) es opcional: solo cuando el tema tiene un procedimiento real.

## Qué es automático y qué no

| Automático | A mano, clase por clase |
|---|---|
| El esqueleto con todas las piezas | El caso, la lectura y las preguntas |
| Diseño, celular, impresión y HTML para Google | La búsqueda y la lectura de las fuentes |
| Numeración de citas y figuras | La elección de las imágenes de revista y la lectura de su artículo |
| Revisión de piezas, citas, enlaces, imágenes y parecido con otras clases | La comprobación de cada cifra contra su fuente |
| Guion, audio, vista en diapositivas y control del tono (largo de frases, paréntesis, signos) | La lectura clínica de Karla |

Una clase nunca se rellena con frases genéricas para pasar el control.

## Hacer una clase

```bash
node scripts/nueva-clase.mjs <paquete> <archivo> "<título exacto de la clase>"
node scripts/revisar-clases-texto.mjs <paquete>
node scripts/revisar-clases-texto.mjs <paquete> enlaces
node scripts/vista-previa-clase.mjs <paquete> <número> <salida.html>
node scripts/generar-migracion-experiencias.mjs <paquete>
```

## Imágenes

- **Regla de Karla (23-dic-2026): las imágenes de las clases son siempre científicas y muy profesionales.** Cada imagen es una figura, fotografía o esquema publicado en una revista científica: nítida, legible y del tema de la sección. Nada de fotos de banco ni escenas genéricas en clases nuevas.
- **Portada** (`despuesDe: 0`): la primera imagen de revista de la clase, debajo de la bienvenida. Es la que ve quien todavía no compró el curso, así que debe ser de las mejores. Las clases escritas antes de esta regla conservan su foto de contexto (`tipo: 'foto'`, de `public/img/fotos`, `publicos` o `recursos`) hasta que se rehagan.
- **Imagen de revista** (`tipo: 'revista'`): de dos a cuatro por clase. Una foto clínica, radiografía, resonancia, microscopía o estructura publicada en una revista científica, que muestre de verdad el tema de esa sección.
  - Profesional quiere decir: 600 px de ancho o más, sin pixelado, con texto legible al tamaño de la clase y con un diseño cuidado. Se prefieren fotografías reales, esquemas y modelos bien dibujados; se descartan gráficos de hoja de cálculo sin editar, capturas de pantalla borrosas y figuras aplastadas.
  - Solo licencias CC0, CC BY o CC BY-SA. Las NC y ND no sirven: el curso se vende. La licencia se lee en el propio artículo, no en el buscador.
  - `credito: { fuente, url, licencia, cambios }`: autores, revista, año y número de figura; enlace al artículo; licencia; y qué se le cambió («Recorte»).
  - El pie se escucha: dice qué es, dónde mirar y qué significa. También dice a quién corresponde y lo que no se puede concluir. Si el caso no tiene que ver con el medicamento, se aclara.
  - Sin rostros que permitan reconocer a alguien. Las palabras en inglés se explican en el pie.
  - Dónde buscar: PubMed con `"pubmed pmc open access"[filter]`; los archivos están en `https://pmc-oa-opendata.s3.amazonaws.com/<PMCID>.1/`.
  - Se guarda en `public/img/clases/` en webp, de 1.400 px como máximo y sin ampliarla.
- **Lámina dibujada** (`tipo: 'lamina'`): ya no es obligatoria ni reemplaza a una imagen real.
- Nada de texto dentro de fotos ni imágenes generadas que parezcan datos.

## Llamados (CTA)

- **Dentro de la clase** (`despuesDe: n`): lleva a consultar o practicar lo que se acaba de leer, en `/vademecum/…`, `/casos-clinicos/…` o `/examenes/…`.
- **Al final** (sin `despuesDe`): el siguiente paso para practicar.
- El título dice qué gana la persona; el botón empieza con un verbo.
- La inscripción, el certificado y la clase siguiente los pone la página: no se escriben en la clase.
- Sin urgencias falsas, contadores ni culpa.

## Tono de podcast

La prueba es sencilla: alguien que va en un bus, sin mirar la pantalla, entiende la clase completa.

- Se le habla a una persona: «mira», «piensa en», «¿y si no pasa?». Preguntas que se responden enseguida.
- Una idea por frase. El promedio de la lectura no pasa de 16 palabras por frase, y ninguna pasa de 40.
- Se anuncia lo que viene y se recoge lo dicho: «Vamos con el segundo», «Repasemos».
- Cada término técnico se explica en la misma frase, la primera vez.
- Sin paréntesis, barras ni signos de comparación en la lectura: se escriben en palabras.
- Pocas cifras, redondeadas cuando no cambia la decisión, y comparadas: «casi 38 de cada 100, frente a casi 11».
- Nunca «como ves en la tabla de abajo». La idea se dice y la figura la muestra.
- El caso de «Empecemos» vuelve durante la lectura y se resuelve al final.

## Audio y vista en diapositivas

Salen de estos mismos datos. Para que suenen bien:

- el texto alternativo de cada figura se lee en voz alta: que resuma la conclusión en una frase;
- siglas nuevas: agregarlas a `contenido/voz/pronunciacion.mjs`.

### Clase en formato podcast

En vez de la lectura en voz alta, una clase puede tener su versión contada: guion propio, voz paisa, un personaje y música suave.

1. Escribir el guion en `contenido/voz/podcast/<paquete>.mjs` (modelo: `liraglutida-visita-1.mjs`). Solo datos que ya estén en la lectura; cada parte dice qué partes de la clase cuenta.
2. `node scripts/generar-podcast-clase.mjs <paquete> --clase <n> --guion`: lo revisa sin gastar y da la huella `lectura`.
3. El mismo comando sin `--guion` graba y mezcla. Al corregir una línea solo se paga esa. En Claude Code, con `NODE_USE_ENV_PROXY=1` y la clave de ElevenLabs guardada en el entorno.
4. Generar la migración del paquete con un número nuevo en `index.mjs`.

Voces: Andrea (Medellín) conduce; Laura es la doctora. En los cursos para la industria (Calidad, BPM, CAPA) el tono es sobrio: Andrea habla de tú, con estabilidad 0,6 y casi sin etiquetas de emoción (modelo: `gestion-calidad-texto-1.mjs`). Música en `contenido/voz/pistas/`, sirve para las demás clases. Empezar una línea con `[clearly]` hace carraspear a la voz, y `[softly]` o `[quietly]` la ponen a susurrar: usarlas poco. Si la lectura cambia, el podcast no se publica hasta releer el guion y poner la huella nueva.

### Láminas ilustradas

La clase en 8 o 9 hojas de medio minuto, que se pasan como diapositivas, siguen el audio y se imprimen. Modelo: `contenido/experiencias/servicio-al-cliente/laminas.mjs`.

- Van en `presentaciones` con `estilo: 'lamina'`. Cada lámina lleva `titulo` con lo importante entre `**`, y una sola pieza grande: `ilustracion` con `etiquetas`, `imagen` real con su crédito, `mapa`, `figura`, `compara`, `chat` o `pasos`.
- `compara` marca la primera columna con ✗ y la segunda con ✓. Si son dos ideas y no una mala y una buena, agrega `neutra: true`.
- `chat` muestra un encargo y su respuesta: `{ titulo, mensajes: [{ de: 'tu' | 'ia', texto }], pie }`, de 1 a 4 mensajes. Lo que dice la IA es un recorte literal de una respuesta real, y `pie` lo dice con su fecha.
- `marca: 'no'` pone ✗ en vez de ✓ en los `puntos`, para lo que no se hace. `ancha: true` deja la `imagen` a todo el ancho y los `puntos` debajo: sirve para las figuras de artículos con letra pequeña.
- Una etiqueta es un punto del dibujo en porcentaje (`x`, `y`), un `titulo`, un `texto` corto y, si hace falta, `lado` y `color` (0 turquesa, 1 ámbar, 2 rojo, 3 violeta, 4 azul).
- Solo datos que ya estén en la lectura. Las citas van en `fuentes`, no en el texto.
- Los dibujos hechos con IA no llevan texto adentro y salen rotulados «Ilustración creada con IA para Edvanta». Van en `public/img/clases/laminas/`.
- **Con audio:** `voz` es la parte de la clase con la que entra la lámina. En el podcast, una lámina es una parte. Así la hoja cambia cuando la voz cambia de tema.
- **Para imprimir o vender:** `node scripts/generar-laminas-pdf.mjs <paquete> <salida.pdf> --dibujos <carpeta con los originales>`. Ese PDF no se guarda en el repositorio ni en `public/`, porque el repositorio es público.

### Matrices y formatos descargables

`recursos` (1 a 3 por clase): `{ titulo, texto, archivo }`, con el archivo en `public/descargas/` (xlsx, docx o pdf). Sale después del procedimiento como «Formatos para tu trabajo». Los Excel se hacen con `scripts/matrices/` (modelo: `gestion-calidad-1.py`): el caso de la clase diligenciado, el formato en blanco con fórmulas y listas, y las instrucciones. Los números deben dar lo mismo que la clase. No llevan respuestas de evaluaciones.

### La clase en video

Las láminas y el podcast, en un MP4 de 1920 × 1080 con subtítulos. Reemplaza el video de YouTube de la clase.

1. `node scripts/generar-video-clase.mjs <paquete> --clase <n> --prueba <carpeta>`: guarda una imagen de cada momento y dice en qué segundo aparece cada punto. Revisar que coincida con la voz.
2. El mismo comando sin `--prueba` arma el MP4, la portada y los subtítulos en `public/videos/clases/<paquete>/` y lo anota en `videos.json`. No gasta voz: usa las líneas ya grabadas (`contenido/voz/.cache`). Si faltan, hay que grabar el podcast primero.
3. `node scripts/generar-migracion-videos.mjs <paquete> <NNN_nombre.sql>`: retira los videos de YouTube de esas clases y pone los propios.

Cada punto aparece en la frase que más palabras comparte con él: conviene que el guion nombre lo que la lámina muestra. Si el podcast se vuelve a grabar, el video se vuelve a armar (lo comprueba `api/tests/video-de-clase.test.js`). El video cuenta la clase entera, así que en las unidades de pago va con el curso completo.
