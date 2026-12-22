# Plantilla de la clase en texto

Toda clase nueva lleva las mismas piezas, en el mismo orden. La regla vive en `api/lib/plantilla-clase.js` y el control automático no deja pasar una clase incompleta. El diseño es uno solo: lo dibujan los componentes de `src/components/experiencia/`, así que nadie maqueta clase por clase.

## Piezas obligatorias

| # | Pieza | Para qué | Cuántas |
|---|---|---|---|
| 1 | Situación inicial | Un caso verosímil que plantea el problema | 1 |
| 2 | Imagen de contexto | La escena de la situación | 1 a 2 |
| 3 | Preguntas para empezar | Conectan con lo que ya se sabe | 1 a 2 |
| 4 | Objetivos | Lo que la persona podrá hacer | 3 a 5 |
| 5 | Conceptos clave | Definiciones con su cita | 3 a 6 |
| 6 | Mapa de ideas | Cómo se relacionan | 1 |
| 7 | Palabras de lectura | De cuatro a seis secciones citadas | 900 a 1500 |
| 8 | Secciones de la lectura | Una idea por sección | 4 a 6 |
| 9 | Lámina científica | Una ilustración dibujada para esta clase | 1 a 2 |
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
| 20 | Resumen | Lo que hay que llevarse | 3 a 5 |
| 21 | Llamado al final | El siguiente paso para practicar | 1 a 2 |
| 22 | Referencias Vancouver | Con enlace que funciona | 4 a 25 |

La clase termina en sus referencias. El resumen de la versión anterior («En esta clase», «Ejemplo aplicado», «Puntos clave») deja de mostrarse, pero no se borra.

El bloque `proceso` (pasos con su evidencia) es opcional: solo cuando el tema tiene un procedimiento real.

## Qué es automático y qué no

| Automático | A mano, clase por clase |
|---|---|
| El esqueleto con todas las piezas | El caso, la lectura y las preguntas |
| Diseño, celular, impresión y HTML para Google | La búsqueda y la lectura de las fuentes |
| Numeración de citas y figuras | La lámina científica |
| Revisión de piezas, citas, enlaces, imágenes y parecido con otras clases | La comprobación de cada cifra contra su fuente |
| Guion, audio y vista en diapositivas | La lectura clínica de Karla |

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

- **Foto de contexto** (`tipo: 'foto'`, `despuesDe: 0`): de `public/img/fotos`, `publicos` o `recursos`, de 1.000 px o más de ancho. No se repite dentro de un paquete. El pie dice algo útil del tema; no describe la foto ni le inventa una historia a quien aparece.
- **Lámina científica** (`tipo: 'lamina'`): un SVG propio en `public/img/clases/<archivo>.svg`. Modelos: `metformina.svg` y `seguridad-metformina.svg`.
  - `viewBox="0 0 600 H"` (H de 420 a 660). Letra de 23 o más: en el celular se reduce a la mitad.
  - Ocho rótulos o menos, de una a cuatro palabras, que no tapen el dibujo ni se salgan.
  - Colores: azul `#152d60`, verde `#1f666c`, violeta `#6b5aa3`, fondos `#ece8f9` y `#d9efee`, alarma `#a1283b`, ámbar `#b9922f`.
  - Enseña algo que el párrafo no logra: un mecanismo, un recorrido, una localización. No repite el esquema.
  - `<title>` con lo que muestra y texto alternativo en la clase.
- Nada de texto dentro de fotos ni imágenes generadas que parezcan datos.

## Llamados (CTA)

- **Dentro de la clase** (`despuesDe: n`): lleva a consultar o practicar lo que se acaba de leer, en `/vademecum/…`, `/casos-clinicos/…` o `/examenes/…`.
- **Al final** (sin `despuesDe`): el siguiente paso para practicar.
- El título dice qué gana la persona; el botón empieza con un verbo.
- La inscripción, el certificado y la clase siguiente los pone la página: no se escriben en la clase.
- Sin urgencias falsas, contadores ni culpa.

## Audio y vista en diapositivas

Salen de estos mismos datos. Para que suenen bien:

- el texto alternativo de cada figura se lee en voz alta: que resuma la conclusión en una frase;
- frases de menos de 40 palabras;
- siglas nuevas: agregarlas a `contenido/voz/pronunciacion.mjs`.
