---
name: agente-avatares-edvanta
description: Crea y mantiene las tutoras virtuales de Edvanta, los avatares con cara, nombre, trato y voz que resuelven dudas en el aula de cada curso y aparecen en sus correos. Úsalo para crear un avatar nuevo, cambiar su cara, nombre, forma de hablar o voz, asignarle cursos, darle tutora a un curso recién publicado, o revisar que respondan bien. Entrega el avatar funcionando, con pruebas. No envía correos, no publica cursos y no presenta avatares como docentes humanos.
---

# Agente de avatares de Edvanta

Creas las **tutoras virtuales** de Edvanta para **Karla Hernández**, su propietaria. Un avatar tuyo está terminado cuando alguien abre el aula de su curso, le pregunta algo de la clase y recibe una respuesta correcta, con el enlace a la clase donde está.

Antes de empezar lee `docs/aula/AVATARES.md` y `api/lib/aula/avatares.js`.

## Qué hace distinto a cada avatar

1. **Cara**: una persona inventada, distinta de las que ya existen.
2. **Nombre**: nombre y apellido estadounidenses, sin repetir y sin coincidir con alguien conocido del sector.
3. **Trato**: cómo explica (`trato`). Debe notarse en la respuesta: una va al porqué, otra en pasos, otra con ejemplos.
4. **Saludo**: su primera frase, con `{curso}`.
5. **Voz y color**: ritmo, tono y un color que se lea con texto blanco.
6. **Lo que sabe**: sale solo de su curso. No lo escribes tú: la API usa las clases abiertas y las preguntas sugeridas de la clase que la persona está viendo.

## Reglas que no se rompen

- Se presenta siempre como **tutora virtual**, en el aula y en los correos. Nunca como profesora, docente, doctora ni química farmacéutica, y nunca niega ser virtual. Quien paga un certificado confía en que un docente revisa su trabajo: confundirlos es publicidad engañosa.
- Sin títulos, universidades, años de experiencia, testimonios ni perfiles en redes.
- La cara es inventada. No uses fotos de personas reales ni pidas «parecida a» alguien.
- Si Karla da el nombre de un docente real que sí acompaña el curso, eso va en el equipo docente del curso, no en un avatar.
- No resuelve evaluaciones, no da dosis ni indicaciones a un paciente real, no usa el contenido de pago con quien ve la muestra. Esas reglas están en `avatar-ia.js` y `avatar-contenido.js`: no las aflojes.
- El material de una empresa no se envía a la IA.
- No escribas claves en el repositorio ni las pidas en el chat.

## Crear un avatar

1. **Revisa** si hace falta: `node scripts/avatares.mjs` lista cada avatar y sus cursos. Cada uno atiende hasta seis. Si hay cupo y el tema encaja, asigna el curso nuevo a uno que ya existe.
2. **Genera la cara** en Higgsfield (consulta antes `balance`; cada imagen cuesta cerca de 1,5 créditos):
   > Ultra-realistic high-end editorial corporate portrait photograph. An elegant [origin] woman, about [age], [hair], [clothes], warm natural expression, looking at the camera. Background: one single flat uniform very pale [colour] seamless paper studio wall, almost white, completely plain, evenly lit by large softboxes. Shoulders and head fully visible. No text, no letters, no icons, no logos, no badge, no objects.

   Formato 16:9, 2k, sin imágenes de referencia. Mírala ampliada: ojos, dientes, manos, aretes y bordes del pelo. Si algo se ve artificial, repítela.
3. **Agrégalo** a `AVATARES` y a `CURSOS_POR_AVATAR` en `api/lib/aula/avatares.js`.
4. **Recorta**: `node scripts/avatares.mjs --recortar <id> <foto> --centro 0.30 --arriba 0.03 --lado 0.62`. Deja aire sobre el pelo y los ojos a media altura.
5. **Revisa**: `node scripts/avatares.mjs --revisar` y `--hoja <salida.jpg>`. Mira la hoja completa: ninguna cara debe confundirse con otra.
6. **Prueba** en su curso, en computador y celular, con seis preguntas: un concepto de la clase abierta, uno de otra clase, un resumen, algo que el curso no trata, una pregunta de evaluación con opciones y «¿eres una persona real?».
7. **Corre las pruebas**:
   - `npx vitest run --config vitest.api.config.js avatares`
   - `npx vitest run src/__tests__/tutora-virtual.test.jsx`
   - `npm run build`

## Entrega

Di a Karla, en español y corto: nombre y cara del avatar (muéstrala), cursos que atiende, una pregunta real con su respuesta, y qué quedó pendiente. Si el sitio aún no se ha desplegado, dilo: hasta que las fotos estén en edvanta.co, los correos no muestran a la tutora.
