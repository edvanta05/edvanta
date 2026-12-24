# Prompts para portadas (ChatGPT) y landing pages (Claude en Higgsfield)

24 de diciembre de 2026. El estilo sale de las 53 portadas de `public/img/cursos/portadas-2026/`
(migración 118), para que las nuevas no se distingan de las que ya están publicadas.

## 1. Portadas de los cursos que faltan (ChatGPT)

### Cursos sin portada

| # | Curso (título exacto) | Archivo que se va a crear | Icono sugerido |
|---|---|---|---|
| 1 | Curso de Fundamentos del Marketing Farmacéutico | `fundamentos-marketing-farmaceutico.webp` | diana con una cápsula en el centro |
| 2 | Curso de Publicidad y Promoción Ética de Medicamentos | `publicidad-promocion-etica.webp` | megáfono con un escudo de verificación |
| 3 | Curso de Visita Médica y Comunicación Basada en Evidencia | `visita-medica-evidencia.webp` | maletín con un documento y una lupa |
| 4 | Curso de Marketing Digital Farmacéutico | `marketing-digital-farmaceutico.webp` | pantalla de celular con una cruz de farmacia |
| 5 | Curso de Marketing en Droguerías y Farmacias | `marketing-droguerias-farmacias.webp` | fachada de farmacia con toldo |
| 6 | Curso de Manipulación de Alimentos | `manipulacion-alimentos.webp` | gorro de cocina con un escudo |
| 7 | Buenas Prácticas de Manufactura (BPM) en la Industria Farmacéutica | `bpm-industria-farmaceutica.webp` | blíster con un engranaje |

### Prompt (uno por curso: cambia las tres líneas marcadas)

```text
Crea la portada de un curso en línea para profesionales de la salud en Colombia.

FORMATO
- Horizontal 16:9, 1440 × 810 píxeles, fotografía realista con calidad editorial.
- Fondo liso en degradado suave, de celeste muy claro a lavanda muy claro, sin texturas ni objetos.

PERSONA (mitad izquierda)
- Una profesional latinoamericana de 30 a 45 años, de medio cuerpo, mirando a la cámara con una sonrisa tranquila.
- Viste [ROPA: blazer beige / bata blanca de laboratorio / blazer azul claro] sobre una blusa lisa.
- Luz de estudio suave y frontal; piel natural, sin retoques exagerados.
- No debe parecerse a ninguna persona real ni famosa. Sin logotipos ni marcas en la ropa.

TEXTO (mitad derecha, alineado a la izquierda)
- Arriba, un icono de línea en azul marino (#152D60): [ICONO].
- Al lado del icono, la palabra «Curso» en azul marino, peso regular.
- Debajo, el título en azul marino, tipografía sans serif geométrica en negrita (similar a Manrope), en 2 o 3 líneas:
  «[TÍTULO EXACTO DEL CURSO]»
- Respeta exactamente las tildes y las mayúsculas del título. No agregues otro texto, ni subtítulos, ni precios, ni sellos.

ESTILO
- Limpio, profesional, institucional; mucho espacio en blanco alrededor del texto.
- Sin elementos de fantasía, sin efectos 3D, sin manos deformadas, sin texto pequeño ilegible.
```

### Cómo revisarlas antes de enviármelas

1. Lee el título letra por letra: ChatGPT suele cambiar o perder las tildes (Farmacéutica, Promoción, Ética, Droguerías).
2. Mira las manos y los ojos: si algo se ve raro, pídele «repite la imagen con las manos fuera del cuadro».
3. Descárgala en PNG y súbela a la conversación con el nombre de la tabla.

Yo hago el resto:
- la convierto a WebP de 1440 px, con las versiones de 480, 640 y 960 px que usa el sitio;
- la dejo como portada del curso con una migración, como la 118;
- compruebo en producción que la ficha, sus clases y la imagen para compartir la muestran.

### Opcional: las 182 fichas de cursos externos

No conviene hacer 182 portadas. Basta con **una portada por escuela** (salud y farmacia
clínica, calidad, regulatorios, habilidades blandas, marketing, datos e IA, idiomas, salud
general), con el mismo prompt:
- en el lugar del título va el nombre de la escuela;
- encima, en vez de «Curso», va «Cursos recomendados».

Después yo asigno cada curso externo a su escuela en el código.

## 2. Landing pages de los cursos (Claude en Higgsfield)

Antes de usarlo, ten en cuenta dos condiciones para que Google la cuente:

- **La página tiene que vivir en edvanta.co,** dentro de la ficha del curso
  (`/curso-de-…`). Una landing alojada en otro dominio o en un subdominio de la herramienta no
  suma autoridad a Edvanta, y compite con la ficha por la misma búsqueda.
- **Lo que sale de Higgsfield es el diseño de referencia.** Yo lo llevo al código de la ficha,
  que ya genera el HTML, los datos estructurados, el precio y el mapa del sitio para los 244
  cursos. Así un solo diseño mejora todas las fichas a la vez.

No sé con certeza qué funciones de Claude ofrece hoy Higgsfield. El prompt sirve igual en
cualquier chat con Claude.

### Prompt

```text
Diseña la landing page de un curso en línea de Edvanta (edvanta.co), una plataforma colombiana
de formación para químicos farmacéuticos, regentes, auxiliares de farmacia y profesionales de la salud.
La dirección académica es de Karla Hernández, química farmacéutica.

CURSO
- Título: [TÍTULO EXACTO]
- Para quién es: [PÚBLICO]
- Qué resuelve: [UNA O DOS FRASES]
- Temario: [UNIDADES Y CLASES, COPIADAS DE LA FICHA]
- Precio, copiado tal cual de la ficha: «La primera unidad completa es gratis. Curso completo con
  certificado: COP 60.000 en Colombia (65.000 desde otros países) si lo compras en los primeros
  7 días desde tu inscripción. Precio de lista: COP 199.000.»
- No inventes cifras, testimonios, número de estudiantes, calificaciones, avales ni fechas.
  Si un dato no está arriba, deja el espacio marcado como [PENDIENTE].

ESTRUCTURA (en este orden)
1. Encabezado: H1 con el título exacto; debajo, un párrafo de 40 a 70 palabras que diga qué
   aprende la persona y para qué le sirve en su trabajo; botón principal «Crear cuenta gratis» y
   botón secundario «Estudiar con certificado»; la portada del curso a la derecha.
2. Cuatro datos en una franja: número de clases, horas, nivel y certificado verificable con código y QR.
3. «Qué vas a aprender»: 4 a 6 resultados concretos, cada uno con un verbo de acción.
4. «Temario»: las unidades en acordeón, con sus clases visibles dentro.
5. «Para quién es» y «Qué necesitas saber antes».
6. «Certificado»: qué dice, cómo se verifica y el precio, igual que arriba.
7. «Quién dirige el curso»: Karla Hernández, química farmacéutica, con su foto.
8. «Preguntas frecuentes»: 5 a 7 preguntas reales, con respuestas de 2 o 3 frases.
9. Cierre con el mismo botón principal.

REGLAS DE RENDIMIENTO Y SEO (obligatorias)
- Todo el texto es texto HTML real. Ningún título, precio ni botón puede ir dentro de una imagen.
- Una sola imagen grande arriba (la portada): WebP de menos de 150 KB, con ancho y alto
  declarados. Las demás imágenes, con carga diferida.
- Sin video de fondo, sin carruseles automáticos y sin animaciones al hacer scroll en la parte de arriba.
- Un solo H1. H2 para cada sección y H3 dentro de ellas, sin saltar niveles.
- Diseño para celular primero: botones de al menos 44 px de alto y texto base de 16 px o más.
- Colores de Edvanta: azul marino #152D60, verde azulado #27747B, lavanda #6E6698 y fondos
  claros #F1EFFA y #E4F5F4. Tipografías: Manrope para títulos e Inter para el texto.
- Contraste AA en todos los textos.

ENTREGA
- La página completa en HTML y CSS en un solo archivo, sin librerías externas.
- Aparte, la lista de textos de la página (títulos, párrafos y preguntas), para revisarlos antes de publicar.
```

### Cómo seguimos

1. Pruébalo con un curso: te recomiendo Fundamentos del Marketing Farmacéutico.
2. Mándame el HTML que te entregue.
3. Yo lo comparo con la ficha actual y lo llevo al código de las fichas. Lo mido con PageSpeed antes y después, y te paso las capturas para que lo apruebes antes de publicarlo.
