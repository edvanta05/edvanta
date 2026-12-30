# Revisión de puerta de entrada — 28 de diciembre de 2026

Primera corrida de la lista de `docs/evento/CONGRESO.md`, sección 8, seis semanas antes de la apertura del 8 de febrero de 2027.

Quién la corrió: sesión de Claude Code, sin tocar datos de producción.
Qué se probó: superficie pública en producción (navegador real, escritorio y celular) y la cadena completa del servidor en base de datos efímera (PGlite), con las 14 pruebas de integración que ya existen.

**Veredicto: la fecha del 8 de febrero se sostiene, con dos cosas que hay que construir antes y una que hay que decidir.**

## Lo que quedó bien

| Prueba | Resultado |
|---|---|
| `GET /api/concurso` | `preparacion`, sin premio ni fecha. Correcto: no se filtra nada antes de tiempo |
| Página pública, escritorio (1366×900) | HTTP 200 en 1,6 s, sin errores de consola, sin desborde horizontal |
| Página pública, celular (iPhone 13) | HTTP 200 en 1,0 s, sin errores, sin desborde |
| Estado mostrado | «La convocatoria abre pronto», y el premio **no** aparece. Correcto |
| `/aula`, `/aula/concurso`, `/aula/salas` | 200 en ambos perfiles, sin errores de consola |
| Indexación | `index, follow`, canónica correcta y la página ya está en `sitemap-paginas.xml` |
| Cadena del servidor (PGlite) | 14 de 14: apertura solo por administración, inscripción que crea el proyecto con el plan de 12 semanas, proyecto invisible para terceros, ingreso por código a un solo equipo, entrega bloqueada hasta cumplir requisitos, calificación a ciegas y premio al puntaje más alto |

Las trece salas responden con su clave y el cálculo de los tres meses respeta los fines de mes.

## Hallazgo 1 — La apertura no se puede ensayar. Es irreversible y de un solo tiro

`abrirConcurso` (`api/lib/aula/concurso.js`) hace:

```sql
UPDATE aula_concursos SET estado = 'abierto', premio_cop = $1, abre_at = $2, cierra_at = $3
 WHERE id = (SELECT max(id) FROM aula_concursos) AND estado = 'preparacion'
```

Tres consecuencias:

1. **Se abre una sola vez.** Un segundo intento responde «Esta convocatoria ya se abrió».
2. **Arranca el reloj real** de tres meses en ese instante. No hay forma de deshacerlo desde la administración.
3. **Mientras está abierta, la página pública muestra el premio y la cuenta regresiva a cualquiera.** Un ensayo en producción sería visible para todo el que entre.

Y no existe endpoint para crear una segunda convocatoria: las rutas de administración son abrir, calificar y premiar.

**Qué significa.** Los pasos 2 a 6 de la lista (inscripción, creación del espacio, código de equipo, carga de fuentes, entrega) **no se pueden correr en producción antes del 8 de febrero**. Están cubiertos por las pruebas de integración, que es una garantía real pero no la misma.

**Mitigación propuesta, sin tocar código:**

- El 8 de febrero se abre **con tiempo reservado en la agenda**, no entre reuniones.
- En los primeros 15 minutos, una cuenta **que no sea de administración** (quien administra no participa, y el código lo impide) hace la cadena entera: inscribirse, abrir el espacio, invitar con el código, cargar una fuente y entregar.
- Si algo falla ahí, se arregla ese día: la convocatoria ya corre, pero nadie entregó todavía.
- Alternativa si se quiere ensayo real: permitir una convocatoria de prueba o un entorno de preproducción. Es trabajo de desarrollo y no alcanza a ser prioridad frente a los dos hallazgos siguientes.

## Hallazgo 2 — La política de publicación aprobada todavía no existe en el código

Esto sí bloquea, y es consecuencia de lo que decidimos esta semana.

La política nueva (`docs/evento/PUBLICACION.md`, bases `concurso-2027-2`) dice que **al entregar el autor elige** entre no publicar, memorias o biblioteca, y que lo alojado lleva CC BY 4.0.

Hoy el código no tiene dónde guardar esa elección, y además hace otra cosa: al premiar,

```js
// El artículo ganador pasa al recorrido normal: pares, revisión clínica y publicación.
await tx.query('UPDATE aula_proyectos SET privado = FALSE ...')
```

el proyecto del ganador **deja de ser privado automáticamente**, sin preguntarle a nadie.

Con las bases nuevas eso es una contradicción: el autor que eligió «no publicar» vería su trabajo despúblicado por ganar.

**Lo que hay que construir antes del 8 de febrero:**

1. Un campo de elección de publicación en la participación (migración aditiva), con las tres opciones y sin valor por defecto.
2. La pregunta en la pantalla de entrega, con la explicación corta de la licencia.
3. Que `premiar` respete la elección en lugar de despublicar siempre.
4. Pruebas de las tres rutas.

Es un cambio acotado, pero toca una migración y la entrega: conviene hacerlo en enero, no la víspera.

## Hallazgo 3 — Dos avisos importantes no salen por correo

`concurso.js` avisa con notificaciones dentro del aula (`notifyMany`), no por correo, en dos momentos:

- cuando alguien **se une a tu equipo** con el código;
- cuando **hay resultado** del concurso.

Quien no vuelva a entrar al aula no se entera de ninguno de los dos. En un lanzamiento, donde buena parte de la gente entra una vez y se va, eso cuesta participación.

**Decisión pendiente de Karla:** si esos dos eventos —y el recordatorio de la semana 7, la de Semana Santa— salen también por correo.

## Hallazgo 4 — Lo que no se probó, y por qué

**Registro y confirmación de correo.** El registro pasa por Supabase, no por la API de Edvanta, y probarlo de verdad significa crear una cuenta real en producción y recibir el correo. No lo hice porque escribe datos reales. Se puede hacer en cualquier momento con una dirección de prueba: digan sí y lo corro.

Este paso importa más de lo que parece: en `CLAUDE.md` está anotado que los enlaces que la API pone en los correos deben usar `API_URL` y no `SITE_URL`, porque `edvanta.co/api/*` devuelve 404 en Amplify. Es el tipo de error que solo aparece al abrir el correo.

## Hallazgo 5 — Fuera del congreso, pero conviene saberlo

`https://api.edvanta.co/api/publicaciones` responde **404**, y por eso cada build imprime: «sitemap-publicaciones.xml: la API no respondió (HTTP 404); queda fuera del índice». No afecta al congreso. Vale revisarlo aparte.

## Qué queda por hacer antes del 8 de febrero

| Qué | Quién | Para cuándo |
|---|---|---|
| Elección de publicación en la entrega y que `premiar` la respete (hallazgo 2) | Desarrollo | enero |
| Decidir si equipo, resultado y semana 7 van por correo (hallazgo 3) | Karla | enero |
| Probar registro y confirmación con una cuenta de prueba (hallazgo 4) | Con autorización | cualquier día |
| Decidir el monto del premio | Karla | **1 de febrero** |
| Segunda corrida de esta lista, ya con lo de arriba | Equipo | semana del 25 de enero |
| Apertura con agenda reservada y cadena de humo en los primeros 15 minutos | Karla | 8 de febrero |

Capturas de esta corrida: `/tmp/claude-0/s/814788181289/scratchpad/puerta/` (escritorio y celular, cuatro páginas cada uno). Son temporales.
