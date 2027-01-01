# Tutoras virtuales (avatares del aula)

Cada curso tiene una tutora virtual: una cara, un nombre, una forma de explicar y una voz. Resuelve dudas de las clases dentro del aula y aparece en los correos del curso. Son 15 y se reparten entre todos los cursos (5 o 6 cada una).

Para crear o cambiar una: agente `.claude/agents/agente-avatares-edvanta.md`.

## Cómo responde

| Modo | Cuándo | Qué hace |
|---|---|---|
| `ia` | Hay `ANTHROPIC_API_KEY` en el servidor | Conversa con Claude, solo con fragmentos de las clases del curso, y enlaza la clase de cada idea |
| `busqueda` | Sin clave, sin cupo, si la IA falla o en cursos de empresa | Busca en las clases y muestra los fragmentos que mejor responden, con su enlace. No redacta |

En los dos modos solo usa las clases que esa persona puede leer: ni las bloqueadas ni las unidades de pago de quien ve la muestra. Nunca recibe evaluaciones, rúbricas, la guía del docente ni la respuesta del caso.

## La práctica de inglés con Megan

En las clases del curso de inglés, el botón «Practicar la conversación» abre a Megan en grande. Ella hace las cinco preguntas de la clase con su voz, la persona responde hablando o por escrito, y al final ve todas sus respuestas. En la clase de repaso se elige una de las cinco conversaciones de la unidad.

- **Funciona sin IA.** Reconoce si la respuesta usa la forma que enseña la clase («I'm a …»). No dice que una respuesta esté mal ni califica la pronunciación. Con IA, al final ofrece corregir cada respuesta.
- **Su voz** son las mismas grabaciones de ElevenLabs de los videos. `node scripts/practica-con-megan.mjs` las copia a `public/audio/ingles/megan` y escribe `src/aula/avatar/practica-ingles.json`. No graba ni gasta; si falta una, se detiene.
- **Su cara** se mueve deformando su misma foto en el navegador (`CaraViva.jsx`): la boca sigue el volumen de la grabación. Con «reducir movimiento» queda la foto fija. Dar vida a otra tutora exige medir sus `RASGOS`.
- **Se reconoce la clase por su título.** Si se cambia en el panel, hay que cambiarlo en `contenido/idiomas/` y volver a correr el script, o la práctica deja de aparecer.
- Se puede probar con el curso en borrador, en la vista previa del panel (ahí no corrige con IA).

## Archivos

- `api/lib/aula/avatares.js`: catálogo y asignación de cursos. Un curso sin asignar recibe siempre la misma según su id.
- `api/lib/aula/avatar-contenido.js`: qué sabe, búsqueda y preguntas sugeridas.
- `api/lib/aula/avatar-ia.js`: instrucciones y llamada al modelo.
- `api/routes/aula/avatar.js`: `GET /api/aula/avatar/:courseId` y `POST /api/aula/avatar/:courseId/preguntar`.
- `src/aula/avatar/`: el botón, la conversación, la lectura en voz alta y el dictado (del navegador), y la práctica de inglés (`PracticaConMegan.jsx`).
- `scripts/avatares.mjs`: recorta las caras y revisa el catálogo.
- `correo-diseno.js` (`tarjetaTutora`): la tarjeta de los correos del curso y de la campaña de Gestión de Calidad.

## Activar la conversación con IA

1. Agrega `ANTHROPIC_API_KEY` al secreto `edvanta/api/produccion` de AWS Secrets Manager y reinicia la API. Es la misma clave de Studio y del revisor de hojas de vida: al ponerla, se activan los tres. `GET /api/health` dice en `tutora_ia` si está.
2. Opcional: `AVATAR_IA_TOPE_DIARIO` (600 respuestas al día entre todos) y `AVATAR_IA_MODELO` (por defecto `claude-opus-5-6`, que exige conservar datos 30 días en Anthropic).

Límites por persona: 40 respuestas con IA y 90 preguntas por hora. Al llegar al tope de IA, sigue buscando en las clases.

## Privacidad y honestidad

- Se presenta como **tutora virtual** y lo confirma si le preguntan. No es docente ni reemplaza la revisión docente del certificado.
- No se guarda la conversación. A la IA no van el nombre, el correo ni el avance de quien pregunta.
- No aparece en los quizzes.
- El micrófono usa el dictado del navegador, que puede enviar el audio a su fabricante (Google o Apple).

## En los correos

La API pregunta cada hora si `/img/correos/avatares/` ya está en el sitio (`revisarAvataresPublicados`). Hasta entonces los correos salen como siempre, sin imágenes rotas ni promesas.

## Siguiente fase

Avatar en 3D y aula en realidad virtual o aumentada: no está hecho. Requiere modelos 3D de cada personaje y decidir en qué equipos se usará.
