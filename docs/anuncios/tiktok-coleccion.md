# TikTok Ads → /coleccion → Hotmart

Landing de la Colección Bienestar Tiroideo: `https://edvanta.co/coleccion`.
Los textos están en `src/data/coleccion.js` y el precio sale de `src/data/preciosGuias.js`.

## Antes de pautar

1. **Crear el píxel** en TikTok Ads Manager → Herramientas → Eventos → Web. Copiar el ID.
2. **Ponerlo en Edvanta** como variable del build `VITE_TIKTOK_PIXEL_ID` y volver a desplegar.
3. **Ponerlo en Hotmart**: Herramientas → Píxel de seguimiento → la Colección → TikTok. Activar visitas a la página de pago y ventas, por Web y por API. [Guía de Hotmart](https://help.hotmart.com/es/article/4412017254413).
4. **Hacer una compra de prueba** y revisar que lleguen los eventos en TikTok.
5. Correr `node scripts/precios-guias-hotmart.mjs` desde Colombia si cambió el precio en Hotmart.

| Evento | Quién lo envía | Cuándo |
|---|---|---|
| ViewContent | Landing | La persona acepta la medición |
| ClickButton | Landing | Toca un botón de compra |
| InitiateCheckout | Hotmart | Abre la página de pago |
| Purchase | Hotmart | Compra |

La landing no envía InitiateCheckout ni Purchase para no contarlos dos veces. Quien elige «Solo necesarias» no se mide aquí.

## Dirección del anuncio

```
https://edvanta.co/coleccion?utm_source=tiktok&utm_medium=paid&utm_campaign=__CAMPAIGN_NAME__&utm_content=__CID_NAME__
```

TikTok reemplaza los nombres entre guiones bajos. En Hotmart y en el panel de ventas de Edvanta queda:

- `src`: qué botón vendió (`…-landing-hero`, `-lista`, `-oferta`, `-barra`).
- `sck`: qué anuncio vendió (`tiktok_campaña_anuncio`; cada parte se corta a 28 caracteres).

Usar nombres neutros en campañas y anuncios. TikTok prohíbe recibir datos de salud, también en las direcciones: no escribir la condición.

## Reglas para los videos

- No decir curar, sanar, tratar, eliminar síntomas ni bajar de peso. No mostrar antes y después.
- No afirmar que la persona tiene una enfermedad. Hablar de la situación.
- No usar testimonios sin autorización escrita.
- El video y la landing deben decir lo mismo: 11 guías digitales, el mismo precio, material educativo.

Fuentes: [salud y farmacia](https://ads.tiktok.com/help/article/tiktok-ads-policy-healthcare-pharmaceuticals), [anuncio y landing](https://ads.tiktok.com/help/article/tiktok-advertising-policies-ad-creatives-landing-page), [datos prohibidos](https://ads.tiktok.com/help/article/about-notifications-of-potentially-prohibited-data-sharing-on-tiktok).

## Tres videos para empezar

Karla los confirma antes de grabar: hablan en primera persona.

1. **La autora.** «Soy química farmacéutica y vivo sin tiroides. Escribí 11 guías con lo que más me preguntan.» Mostrar las guías en el celular. Cierre: «Están en el enlace».
2. **Los exámenes.** «TSH, T4, T3. ¿Qué mide cada uno?» Una frase por examen. Cierre: «Lo explico completo en la primera guía de la colección».
3. **Qué comer.** «Si buscas qué comer cuando vives con una condición tiroidea, vas a encontrar mil listas distintas.» Mostrar dos páginas reales. Cierre: precio y qué incluye.
