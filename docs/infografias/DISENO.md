# Infografías de producto

Fábrica de activos visuales de Edvanta. Diseño del 27-dic-2026.

Las piezas se escriben como datos, no como imágenes sueltas: `contenido/infografias/<producto>.mjs`. Un solo comando las rinde en los cuatro formatos con la identidad de Edvanta, y el control falla si una pieza no cabe, no cita sus fuentes o nombra una marca comercial.

## Dónde vive

| Pieza | Archivo |
|---|---|
| Tokens, formatos, acento por producto y avisos legales | `contenido/infografias/marca.mjs` |
| Contenido de las piezas | `contenido/infografias/<producto>.mjs` |
| HTML y CSS de la plantilla | `scripts/infografias/lib/plantilla.mjs` |
| Carga y control de datos | `scripts/infografias/lib/revisar.mjs` |
| Fábrica | `scripts/infografias/fabricar.mjs` |
| Salida versionada | `public/img/infografias/<producto>/<pieza>-<formato>.webp` |
| HTML intermedio y hoja de contactos | `salida/infografias/` (no se versiona) |
| Prueba | `src/__tests__/infografias.test.js` |

## Comandos

```bash
node scripts/infografias/fabricar.mjs validar
```

```bash
node scripts/infografias/fabricar.mjs liraglutida --contacto
```

`validar` revisa los datos sin abrir el navegador. Sin `validar` rinde las piezas con Chromium, las guarda en `public/img/infografias/` y falla si alguna desborda su formato. `--solo=<slug>` rinde una sola pieza, `--contacto` arma la hoja de contactos y `--limpiar` borra la carpeta del producto antes de escribir.

## Lenguaje visual

Las piezas usan el rediseño vigente de Edvanta, el mismo de las landings de medicamentos y de las piezas de redes:

| Elemento | Decisión |
|---|---|
| Azul | `#152D60`, el del logo. Títulos y cifras |
| Acento | Verde azulado `#1F666C` y menta `#A9DBDE` |
| Resaltado | Amarillo `#FFE9A8` detrás de la idea del titular |
| Fondos de lámina | Papel crema, lavanda, menta, salmón o azul, con trama fina de cuadrícula o puntos |
| Tipografía | Manrope ExtraBold en el titular, Inter en la lectura, Caveat Brush en las notas a mano |
| Tarjetas | Blancas, esquina de 24 px y sombra corta |
| Cierre | Píldora de `edvanta.co` |

El tema de cada pieza se declara con `tema` (`crema`, `lavanda`, `menta`, `salmon` o `navy`) y la palabra resaltada del titular con `resalta`, que tiene que ser un trozo exacto del título. Alternar temas entre piezas da ritmo al carrusel, igual que en las piezas de redes.

## Formatos

| Formato | Medidas | Para qué |
|---|---|---|
| `web` | 1600 × 900 | Página en edvanta.co y descarga |
| `cuadrado` | 1080 × 1080 | Instagram y LinkedIn |
| `vertical` | 1080 × 1350 | Instagram y carruseles |
| `a4` | 1240 × 1754 | Carpeta de visita, A4 a 150 ppp |

La escala tipográfica se ajusta sola: los márgenes de la lámina son fijos y la fábrica mide el contenido y mueve `--s` hasta que la pieza llena su formato sin recortarse. Por eso una misma pieza se ve equilibrada en los cuatro tamaños sin tocar el CSS.

## Bloques

`datos` (de 2 a 4 cifras), `pasos` (hasta 7), `tarjetas`, `alerta` (lista con viñetas; `tono: 'peligro'` para urgencias), `regla` (una frase que no se puede olvidar), `tabla` y `escalera` (titulación). Cada pieza lleva de 1 a 5 bloques. `ancho: 'completo'` ocupa el ancho en los formatos de dos columnas.

## Material de marca de un titular

Cuando el laboratorio entrega su manual y su material aprobado, la pieza puede llevar su identidad. Eso no cambia dónde vive: **el material de marca no entra a este repositorio, que es público.**

| Qué | Dónde |
|---|---|
| Mecanismo: acento del producto y tema de lámina | `contenido/infografias/marca.mjs`, versionado |
| Contenido con la marca y sus mensajes | `contenido/infografias/privado/<producto>.mjs`, en `.gitignore` |
| Piezas rendidas | `salida/infografias/<producto>/`, en `.gitignore` |
| Entrega | Aula de la empresa, descarga con acceso controlado o el canal del titular |

El control lo exige: un producto con `acento` propio solo admite piezas con `canal: 'restringido'`, y además solo las acepta si vienen de la carpeta privada.

**LIRATIDA® de Pharmarket AI S.A.S.** es el primer caso. Su tema `liratida` usa los colores del sitio de marca y de la ficha comercial PM-CO-000001: morado `#332877`, magenta `#72277A`, turquesa `#22C3B8` y el degradado `#5A1F6E → #332877 → #0371B0`, con Poppins en los titulares y Plus Jakarta Sans en la lectura. Las fuentes se descargan a `salida/fuentes-marca/` y tampoco se versionan.

Pendiente del titular: en todo el material recibido el registro aparece como «Reg. San. INVIMA [N.º]». Mientras no se complete, las piezas no pueden circular.

## Colores: por qué las piezas abiertas no llevan la paleta del laboratorio

Las piezas abiertas de liraglutida, las de pacientes y las de redes, **no llevan la paleta comercial**, por tres razones que conviene tener escritas:

1. **El producto no tiene registro INVIMA.** El Decreto 334 de 2022, artículo 16.1, prohíbe divulgar información no aprobada en el registro sanitario. Mientras no exista registro, no hay marca que vestir.
2. **El canal no lo permite.** El mismo decreto, artículo 11, restringe la publicidad de medicamentos de venta con fórmula a publicaciones dirigidas exclusivamente a profesionales, y la prohíbe en medios masivos, plataformas digitales, mensajería y redes sociales. Las piezas para pacientes y las de redes van por canales abiertos: ahí la pieza es educativa y nombra la molécula.
3. **No hay manual de marca a la vista.** El material de marca del titular es confidencial y no entra a este repositorio, que es público. Una paleta escrita de memoria no es la paleta de nadie.

Cómo se resuelve cuando se cumplan las condiciones:

- En `marca.mjs`, el producto recibe `acento: { nombre, origen, fuerte, medio, suave }`, donde `origen` cita el manual de marca y su fecha.
- El control exige entonces que **todas** las piezas de ese producto tengan `canal: 'restringido'`. Son las que van a la carpeta de visita y al aula de la empresa, nunca a edvanta.co ni a redes.
- Los valores se copian del manual del titular, nunca de una captura de pantalla ni de memoria.

Mientras tanto, el acento es el verde azulado de Edvanta y el resto del color sale de la paleta del rediseño. Así las piezas de todos los productos se reconocen como material de Edvanta, que es lo que son.

## Reglas de contenido

- **Molécula, no marca.** El control rechaza los nombres comerciales de la familia GLP-1.
- **Fuentes en la pieza.** Cada infografía cita en el pie de dónde salen sus datos.
- **Pacientes.** El aviso de que no reemplaza la consulta médica no se puede quitar. Si la pieza menciona miligramos, tiene que recordar que la dosis la cambia el médico.
- **Profesionales.** Van siempre en canal restringido y con el aviso de distribución restringida.
- **Nada de promesas.** No se comparan productos ni se prometen resultados de peso o de control glucémico.

## Estado

| Producto | Piezas | Estado |
|---|---|---|
| Liraglutida, molécula | 4 para pacientes y 2 para la carpeta de visita | **Borrador.** Falta la revisión clínica de Karla. |
| LIRATIDA®, marca | 4 para la visita médica, en la carpeta privada | **Borrador.** Falta la revisión del titular y el número de registro. |

Las piezas de liraglutida toman sus datos de las clases ya escritas del curso para visitadores (`contenido/experiencias/liraglutida-visita-2/` y `liraglutida-visita-3/`) y de las fichas técnicas europeas publicadas por la AEMPS. En Colombia manda la información del registro sanitario de cada producto: esa comprobación sigue pendiente en el CUM del INVIMA.

## Pendientes

1. **Revisión clínica** de las seis piezas antes de publicarlas, y registro en `src/data/revisionClinica.js` cuando se publiquen las de pacientes.
2. **Dónde se muestran.** Las de pacientes encajan en el curso de liraglutida de Edvanta Contigo y en una página de descarga; las de visita, en el aula de la empresa. Hoy los archivos existen pero ninguna página los usa.
3. **Texto alternativo.** Cuando se monten en una página, cada pieza necesita su `alt` y una versión en texto, porque una imagen no es accesible por sí sola.
4. **Siguientes productos.** La misma fábrica sirve para lidocaína en parche, metoprolol, vitamina D y los demás de `docs/cursos-de-producto/DISENO.md`.
