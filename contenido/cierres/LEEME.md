# Minicasos de cierre — guía de escritura

Cada clase de Edvanta (aula virtual de Colombia, sector farmacéutico) cierra con un minicaso para que el estudiante responda en los comentarios y converse con sus compañeros. El saludo («Antes de finalizar, me gustaría preguntarte…») y la invitación a comentar los pone la aplicación (`api/lib/aula/cierres.js`): no los escribas.

Un archivo por curso: `{ "curso": título exacto, "clases": [ … ] }`. Por cada clase, un objeto:
{"unidad": "…", "titulo": "…", "tipo": "decide", "situacion": "…", "pregunta": "…"}

- `unidad` y `titulo`: exactos, como están en el aula. Con ellos la migración encuentra la clase.
- `situacion`: 22 a 60 palabras, 2 o 3 frases. Una escena concreta: una persona con nombre, un lugar, un problema que quedó en tensión. Tiene que ser de ESE tema (si sirve para otra clase, está mal). Distinta del «caso ya usado» y de las demás del curso.
- `pregunta`: UNA pregunta abierta, máximo 28 palabras, que se responda en dos o tres frases y que NO se conteste con sí o no. Tiene que admitir más de una buena respuesta, para que haya qué conversar.
- `tipo` (define la invitación que verá la persona):
  - decide: ¿qué harías tú y por qué?
  - responde: escribe las palabras exactas que le dirías a esa persona
  - detecta: ¿qué está mal o qué se pasó por alto?
  - prioriza: ¿qué harías primero?
  - debate: dos personas defienden caminos distintos; ¿a quién apoyas y con qué argumento?
  - propone: diseña una mejora, una regla, un aviso, un registro
  - pregunta: ¿qué dato te falta o qué preguntarías antes de actuar?
  - experiencia: conecta la escena con el trabajo o la vida diaria de quien lee (máximo 1 de cada 8 clases)

Reglas
1. No des la respuesta ni la insinúes. No escribas «lo correcto es…».
2. No agregues datos técnicos que no estén en el material de esa clase: ni dosis, cifras, normas, artículos, plazos o efectos nuevos. Si un personaje afirma algo falso, la pregunta tiene que señalar que hay algo por revisar (tipo detecta o responde). Números de la historia (edades, cantidades de cajas): en letras. Dígitos solo si aparecen en el material de esa clase.
3. Español de Colombia, claro, con tuteo. Frases cortas. Sin emojis, sin jerga innecesaria, sin nombres de marcas, laboratorios ni personas reales. Empresas: «un laboratorio de Itagüí», «una droguería de Pasto». No lo llames «caso real».
4. Varía: ciudades y pueblos de todo el país, oficios, nombres (no repitas nombre dentro del curso), formas de empezar (no todas con el nombre), tonos: una llamada, un mensaje de WhatsApp, una discusión, un correo, una auditoría, un mostrador, un turno de noche. Nunca más de dos clases seguidas con el mismo tipo, y usa al menos seis tipos por curso (cursos de 12 clases o más).
5. No escribas escenas de urgencia vital donde esperar respuestas en un foro sería peligroso; si la clase trata de una urgencia, pregunta por la preparación, el aviso, lo que se le explica a la familia o lo que se aprende después.
6. Cursos para PACIENTES («para pacientes», autocuidado, uso seguro): el personaje es inventado y la pregunta es sobre él o sobre cómo organizarse. Nunca pidas a quien lee que cuente su diagnóstico, síntomas, exámenes, medicinas o dosis. Nunca lo invites a cambiar un tratamiento.
7. Cursos para VISITADORES: nada de prometer beneficios ni promover usos no aprobados; el cosmético no trata enfermedades.
8. Material de plantilla: en algunas clases el caso, los conceptos y el resumen son genéricos. Ahí guíate por el TÍTULO de la clase y la unidad, y escribe una escena específica de ese tema sin afirmar datos que no conozcas con certeza.
9. Introducciones y cierres de unidad: escena que junte el tema de la unidad.

Ejemplo (clase «AntiH2 y el retiro de la ranitidina»):
{"tipo":"responde","situacion":"En una droguería de Magangué, don Eliécer pone sobre el mostrador una caja vieja de ranitidina. «Un vecino dice que esto da cáncer. Yo la tomé doce años. ¿Me van a decir ahora que me envenenaron?». Detrás hay cuatro personas escuchando.","pregunta":"¿Qué le dirías a don Eliécer, con tus palabras, para no asustarlo ni restarle importancia?"}

Cómo llega al aula: `node scripts/generar-migracion-cierres.mjs validar` revisa las reglas y, sin `validar`, escribe la migración. Una migración ya aplicada en producción no se regenera: para un curso nuevo o un cambio se crea otra. Una clase sin minicaso propio cierra con una pregunta general de su tema. Las clases cortas de visitadores guardan los suyos en `contenido/visitadores/cierres/`.
