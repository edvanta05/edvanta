# Velocidad: antes y después

Medido el 23 de diciembre de 2026, tres corridas de cada página, en el
mismo computador y con el mismo servidor, que comprime igual que
Amplify. Celular: pantalla de 412 px, red 4G y procesador a un cuarto.
Escritorio: 1366 px y red de 10 Mbps. La tabla trae la mediana.

«Antes» es el sitio tal como está hoy publicado en edvanta.co.
«Después» es la rama con los cuatro cambios.

## Lo que ve la persona: cuánto tarda en aparecer algo (FCP)

| Página | Antes (celular) | Después (celular) |
|---|---:|---:|
| Inicio | 1.028 ms | 300 ms |
| Catálogo de cursos | 848 ms | 256 ms |
| Artículo | 1.072 ms | 260 ms |
| Edvanta Contigo | 888 ms | 264 ms |
| Guías | 844 ms | 256 ms |
| Sobre Edvanta | 836 ms | 256 ms |

## El elemento más grande (LCP), que es lo que mide Google

| Página | Celular antes | Celular después | Escritorio antes | Escritorio después |
|---|---:|---:|---:|---:|
| Inicio | 1.028 ms | 640 ms | 528 ms | 1.112 ms |
| Catálogo de cursos | 848 ms | 256 ms | 1.732 ms | 1.304 ms |
| Artículo | 1.072 ms | 260 ms | 504 ms | 1.048 ms |
| Edvanta Contigo | 4.676 ms | **792 ms** | 1.836 ms | 1.068 ms |
| Guías | 844 ms | 256 ms | 480 ms | 80 ms |
| Sobre Edvanta | 836 ms | 256 ms | 1.632 ms | 1.188 ms |

En el inicio y en el artículo el número de escritorio sube, y conviene
explicarlo: la página ahora se ve a los 144 ms en vez de a los 528, y
cuando la aplicación termina de montar vuelve a pintar la misma foto.
Google cronometra esa segunda pintura. En pantalla, la persona ve el
contenido completo mucho antes; la captura de los 400 ms lo confirma.

## Peso y peticiones (celular)

| Página | Peticiones antes | Después | Peso antes | Después |
|---|---:|---:|---:|---:|
| Inicio | 84 | 47 | 1.547 KiB | 1.518 KiB |
| Catálogo de cursos | 70 | 36 | 1.157 KiB | 1.166 KiB |
| Artículo | 102 | 65 | 3.542 KiB | 3.452 KiB |
| Edvanta Contigo | 80 | 42 | 1.200 KiB | 1.052 KiB |
| Guías | 54 | 32 | 1.157 KiB | 1.014 KiB |
| Sobre Edvanta | 57 | 29 | 1.086 KiB | 940 KiB |

## Estabilidad (CLS) y bloqueo (TBT)

CLS 0,000 en todas las páginas en celular, antes y después. En
escritorio, 0,047 en el inicio (el carrusel) y 0,001 o menos en el
resto, igual que antes. TBT 0 ms en todas.

## Lo que no se pudo medir aquí

La ficha de curso (`/curso-de-...`) la arma el servidor de la API, no
el sitio estático, así que en este computador no existe su HTML y la
medición no sirve. Hay que medirla en edvanta.co después de publicar.

Las cabeceras de caché (`customHttp.yml`) tampoco se pueden comprobar
sin publicar: el archivo es nuevo y no cambia nada si Amplify lo
ignorara. Se verifica con la primera visita después del despliegue.

## Qué se cambió

1. **CSS crítico por plantilla.** Cada página lleva en el propio HTML
   solo el estilo que necesita para la primera pantalla. La hoja de
   286 KB ya no frena el primer pintado.
2. **Fuentes propias.** Inter y Manrope se sirven desde edvanta.co,
   recortadas a los caracteres que el sitio usa, en vez de pedirlas a
   Google. Se mantiene `font-display: swap`.
3. **Caché de un año** para los archivos con hash y para las fuentes;
   el HTML se revalida cada minuto; carrito, cuenta, aula y API no se
   guardan nunca. Antes todo tenía tres segundos.
4. **Imágenes por tamaño.** Las tarjetas y las portadas tienen copias
   de 480, 640 y 960 px con `srcset` y `sizes`, en vez de servir
   siempre la grande.
5. **Un solo archivo de iconos** en vez de uno por icono.
6. **Supabase solo cuando hace falta:** 203 KB que ya no se descargan
   para quien llega de Google a leer y nunca entra.
7. **El héroe de Edvanta Contigo va escrito en el HTML**, como el del
   inicio: su foto era lo que Google cronometraba y la pintaba la
   aplicación. De 4,68 s a 0,79 s en el celular. Los textos y la foto
   salen de un solo sitio, que usan el componente y el prerenderizado,
   y una prueba compara lo que escribe cada uno para que nada salte.
8. **Los trozos compartidos de JavaScript** (arranque, iconos, API) se
   piden a la vez que el archivo principal, no en una segunda tanda.

## Qué sigue sin tocarse

El archivo de artículos pesa 1,2 MB porque trae el texto de los 603
artículos en cada página de artículo, y el del vademécum pesa 1,5 MB.
Partirlos es el siguiente paso grande; no entró en esta tanda.

## Segunda ronda: medido sobre el sitio ya publicado (23-dic-2026)

Publicado lo anterior, medí edvanta.co de verdad, no la copia local, y
aparecieron ocho páginas por encima de 2,7 segundos en el celular. La
causa era siempre la misma: lo que Google cronometra es la foto o el
titular del encabezado de la página, y el HTML no los traía.

| Página | Antes | Ahora |
|---|---:|---:|
| Vademécum | 5.344 ms | **564 ms** |
| Catálogo de cursos | 3.668 ms | **596 ms** |

El CLS (el salto de la página) se queda en 0 en las dos.

Ahora el encabezado de esas páginas va escrito en el HTML, pintado con
su propio componente durante la compilación: no se copia el diseño a
mano, se le pide al componente de verdad. Los textos viven en un solo
archivo que leen tanto la página como la compilación, y una prueba
compara lo que escribe cada uno.

### Lo que queda pendiente

· **Herramientas, Escuelas, Noticias, Comunidades y Feliz Sin Tiroides**
  siguen entre 2,7 y 3,7 segundos, por el mismo motivo. Herramientas se
  probó y se dejó fuera: baja a 0,58 s, pero el texto que va debajo cae
  dentro de la primera pantalla y la mueve. Hay que pintar también su
  primera sección.
· **La caché del navegador sigue en 3 segundos.** No se puede cambiar
  desde el código: edvanta.co corre en el Amplify nuevo, que no deja a
  un sitio estático fijar sus cabeceras. Lo que sí está en un año es la
  caché del CDN, que es la que cuenta para quien entra por primera vez.
· **El archivo con el texto de los 603 artículos** pesa 1,2 MB y se baja
  entero en cada artículo. Es el próximo trabajo grande.
