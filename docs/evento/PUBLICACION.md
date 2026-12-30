# Política de publicación: del concurso a la Biblioteca

Qué pasa con un trabajo después de entregarlo, quién decide, con qué licencia se aloja en `edvanta.co` y qué nunca se publica.

Documentos relacionados: `docs/evento/CONGRESO.md` (el evento), `docs/evento/LINEAS-DE-INVESTIGACION.md` (los temas), `src/data/edvanta/concurso.js` (las bases publicadas), `src/data/revisionClinica.js` (el registro que habilita la indexación), `src/lib/seo/indexabilidad.js` (las reglas técnicas).

## 1. El problema que esta política evita

Edvanta ya pagó una vez el precio de publicar en masa. El core update de noviembre de 2026 sacó del índice 2.500 artículos generados por plantilla; hoy siguen en `noindex, follow`, fuera del sitemap, esperando decisión carpeta por carpeta (`seo/plan-recuperacion-core-update.md`).

Un concurso que recibe decenas de trabajos y los publica todos repetiría ese error con texto de terceros, que además es más difícil de corregir: no es nuestro.

Por eso la regla de fondo es **selección, no volumen**:

> No se aloja todo lo que se recibe. Se aloja lo que un lector buscaría a propósito y lo que Edvanta puede responder como propio.

Un artículo bien hecho que resuelve una pregunta que nadie respondió en español vale más, para la Biblioteca y para quien lo escribió, que treinta resúmenes correctos.

## 2. La decisión es del autor, y es explícita

Nadie publica el trabajo de otro por el hecho de haber organizado el concurso.

Al entregar, el equipo elige **una** de tres opciones. Ninguna está marcada por defecto; sin elección, el trabajo se evalúa pero no se publica.

| Opción | Qué significa | Qué recibe el autor |
|---|---|---|
| **A. No publicar** | Solo el jurado lo lee. Se evalúa, compite y recibe devolución | Devolución escrita y certificado de participación |
| **B. Memorias** | Se publica el resumen estructurado (pregunta, método, hallazgo, límites) con los autores y el enlace a donde ellos lo publiquen después | Lo anterior, más una URL citable con su nombre |
| **C. Biblioteca** | El artículo completo se aloja en `edvanta.co` si pasa las tres revisiones y hay cupo (12 por convocatoria) | Lo anterior, más página propia, firma, perfil enlazado y el trabajo editorial hecho |

La opción C es una **candidatura, no una garantía**. Puede no pasar la revisión, y eso no afecta el puntaje del concurso: son dos procesos distintos y los decide gente distinta.

El autor puede cambiar de opción hasta el cierre. Después del cierre puede pedir retirarlo (sección 9).

## 3. Licencia: qué autoriza exactamente

**El artículo sigue siendo de sus autores.** Edvanta no pide la propiedad.

Quien elige B o C otorga a Edvanta S.A.S. una licencia **no exclusiva, mundial, sin regalías y por tiempo indefinido** para alojar, reproducir, traducir, adaptar el formato (web, PDF, ebook, clase, infografía, audio) y comunicar públicamente el trabajo, **siempre con el crédito de sus autores**.

Tres consecuencias que hay que decir en voz alta, porque es lo que la gente pregunta:

1. **No exclusiva** significa que el autor puede publicarlo también en otro lado, incluida una revista. Edvanta no lo bloquea (ver 8).
2. **Sin regalías** significa que no hay pago por artículo. Lo que se recibe está en la tabla de la sección 2, y el premio del concurso es aparte.
3. **Adaptar el formato** significa que un artículo puede volverse una clase o una guía. Siempre con el crédito, y el autor puede excluir esto marcándolo al entregar.

### Por qué CC BY 4.0 y no una licencia «no comercial»

El artículo publicado en la Biblioteca lleva **Creative Commons Atribución 4.0 Internacional (CC BY 4.0)**, la misma que usa la mayoría de las revistas de acceso abierto. Aprobada por Karla Hernández el 28 de diciembre de 2026.

La razón es práctica y hay que ser honestos con el autor: `edvanta.co` es un sitio que **vende cursos**. Una licencia `NC` (no comercial) sobre contenido alojado junto a una oferta comercial crea una contradicción que ya está reconocida en el repositorio para las imágenes: «Las NC y ND no sirven: el curso se vende» (`docs/PLANTILLA-CLASE.md`). Y una licencia `ND` impediría corregir una errata o actualizar una referencia.

CC BY protege lo que de verdad le importa a quien escribe: **que su nombre viaje con el texto**. Cualquiera puede reusarlo, incluso una universidad o un colega, siempre citándolo.

El autor que no quiera CC BY puede elegir la opción B, donde solo va el resumen, o la A.

## 4. Las tres revisiones de la opción C

Son secuenciales. Un trabajo que no pasa una no avanza a la siguiente.

### 4.1 Revisión de pares — ¿es correcto?
La del concurso, con la rúbrica de 100 puntos y a ciegas. **Umbral para candidatura a Biblioteca: 70 puntos**, con mínimo 15 de 25 en «Búsqueda y método que otra persona puede repetir». Un trabajo con buena redacción y método irreproducible no entra: es justo lo que un buscador y un lector castigan.

### 4.2 Revisión clínica — ¿es seguro?
La hace un profesional de la salud con tarjeta profesional, que lee el artículo completo y verifica dosis, indicaciones, advertencias, interacciones y fuentes. Queda registrada en `src/data/revisionClinica.js` con revisor y fecha.

Esto no es trámite: **sin esa línea, la página no se indexa** (`src/lib/seo/indexabilidad.js`). Y la advertencia que ya está escrita en ese archivo se aplica igual a los trabajos del concurso:

> Nunca se agrega una línea para «desbloquear» la indexación: una revisión anunciada que no ocurrió engaña a pacientes y a buscadores.

Para contenido de salud destinado a pacientes aplican además las reglas de `docs/CLINICAL_SAFETY.md`: nada de diagnósticos, dosis recomendadas, pronósticos ni causalidad automática.

### 4.3 Revisión editorial — ¿aporta algo que no exista?
La última pregunta, y la que protege el dominio. Se responde con cuatro verificaciones:

- **¿Es original?** Comprobación de plagio y de textos duplicados contra la propia Biblioteca. Un trabajo que repite lo que ya dicen tres artículos nuestros no se publica: se **integra** al que ya existe, citando al autor.
- **¿Las referencias dicen lo que el artículo dice que dicen?** Se abren al azar cinco. Si una no sostiene lo citado, vuelve al autor.
- **¿Alguien lo buscaría?** Debe tener una intención de búsqueda real, no inventada. Un artículo sin nadie que lo busque puede ir a Memorias.
- **¿Está en el formato de la casa?** Título que responde la pregunta, resumen de cuatro frases, «Cómo buscamos», «Qué encontramos», «Qué significa para el QF en Colombia», límites, declaración de IA, conflicto de interés y referencias Vancouver con enlace que abre.

El trabajo editorial (titulación, estructura, enlaces internos, imágenes con licencia, datos estructurados) lo hace Edvanta y **no cambia las conclusiones del autor**. Si una corrección las toca, se le consulta y él decide.

## 5. Cómo se publica, técnicamente

El flujo es el mismo que ya usa la Biblioteca, sin inventar infraestructura:

1. El texto va a `public/articulos/articulos_edvanta/investigacion/<slug>.md`.
2. Los metadatos, a un archivo propio de datos (`src/data/edvanta/congresoArticulos.js`), separado del resto para poder medirlo y, si hace falta, retirarlo en bloque.
3. La línea de revisión, a `src/data/revisionClinica.js`.
4. La página sale en `/articulos/<slug>` con:
   - **autoría visible**: nombres completos, afiliación si la hay, ORCID si el autor lo da;
   - **procedencia**: «Trabajo presentado al Congreso Edvanta de Evidencia Farmacéutica», con enlace a las bases y a la rúbrica con la que fue evaluado;
   - **licencia visible** (CC BY 4.0) y cómo citarlo, en una línea lista para copiar;
   - **fecha de publicación y de última actualización**;
   - **datos estructurados** de artículo académico, con autor, revisor y licencia.

Nada de esto entra a las carpetas de lote masivo listadas en `indexabilidad.js`. Son artículos uno a uno, con nombre propio.

**Ritmo.** Máximo **un artículo por semana y 12 por convocatoria**, porque la revisión clínica la hace una sola persona (sección 4.2). El tope no sale de una meta de tráfico: sale del tiempo real que toma leer un artículo completo verificando dosis, indicaciones, advertencias, interacciones y fuentes. Esto no es modestia: es lo que evita repetir noviembre y, sobre todo, lo que evita una revisión firmada a medias.

**Si hay más candidatos que cupos.** Pasa, y hay que decirlo antes de abrir, no después:

1. Entre los que pasaron las tres revisiones, entran primero los que responden una pregunta que nadie respondió en español y que alguien busca.
2. Los demás van a **memorias con resumen ampliado** (hasta 800 palabras, con la tabla principal), que es una publicación real y citable, no un premio de consuelo. Se les dice así, con esas palabras.
3. Dos o tres trabajos sobre el mismo tema pueden reunirse en **una** revisión temática firmada por todos los equipos. Cuenta como un artículo del cupo y suele quedar mejor que los tres por separado.
4. Un trabajo que no alcanzó cupo **conserva su candidatura para la siguiente convocatoria**, sin volver a competir.

**Cuándo se revisa el tope.** Cuando haya un segundo revisor clínico registrado, y no antes. Si algún mes la revisión se atrasa, se publica menos: nunca se publica sin revisar.

## 6. Lo que nunca se aloja

- Trabajos con datos de pacientes o de otras personas sin aprobación previa de comité de ética (Resolución 8430 de 1993), aunque el trabajo sea excelente.
- Cualquier dato que permita identificar a una persona: nombre, documento, historia clínica, foto, lugar y fecha juntos.
- Texto plagiado, referencias inexistentes o inventadas, datos fabricados.
- Autoría que no corresponde a quien hizo el trabajo, incluida la autoría «de cortesía» a un jefe o docente que no participó.
- Un trabajo con conflicto de interés no declarado.
- Promoción de un medicamento, marca o establecimiento, o un texto financiado por un tercero sin que eso se declare.
- Recomendaciones de dosis o de conducta clínica dirigidas a pacientes.
- Contenido que solo reordena lo que ya está en la Biblioteca.

## 7. Autoría e inteligencia artificial

- Es autor quien contribuyó al trabajo y responde por él. El orden lo decide el equipo y queda escrito al entregar.
- La IA **no es autora**. Se declara cuál se usó y para qué, en una línea al final del artículo. Usarla para buscar, ordenar o corregir redacción es legítimo; presentar texto generado como lectura propia de fuentes, no.
- El equipo responde por todo el texto, lo haya escrito a mano o no. Una referencia inventada por una IA y no verificada es responsabilidad del autor, y es causal de retiro.

## 8. Publicar también en una revista

Edvanta no es una revista científica y no se comporta como si lo fuera.

- Si el equipo quiere someter el trabajo a una revista, **puede**. La licencia es no exclusiva.
- Antes de someter, conviene revisar la política de esa revista: algunas no aceptan textos ya publicados en abierto. Es decisión y responsabilidad del autor.
- Si el autor prefiere esperar a la revista, elige la opción B (solo resumen) o pide **embargo**: Edvanta guarda el artículo sin publicarlo hasta 12 meses, y lo publica después solo si el autor lo confirma.
- Si lo publica una revista, Edvanta agrega el enlace y el DOI en su página, y mantiene la versión alojada marcada como la del congreso.

## 9. Corregir, actualizar y retirar

Alojar contenido es un compromiso que dura años. Tres mecanismos, con nombre:

- **Corrección.** Error que no cambia las conclusiones (una cita, un dato, un enlace). Se corrige y se anota la fecha de actualización.
- **Nota de corrección.** Error que sí toca una conclusión. Se corrige, se mantiene visible una nota que dice qué decía antes y qué cambió, y con qué fecha. No se borra el pasado en silencio.
- **Retiro.** Plagio, datos inventados, datos de pacientes sin aval, o solicitud del autor con motivo. La URL **no se borra**: queda una página que dice que el trabajo fue retirado, por quién y por qué motivo general, sin exponer a nadie. Se saca del índice y del sitemap.

Un autor puede pedir el retiro de su trabajo en cualquier momento, por escrito. Edvanta lo hace dentro de los 15 días hábiles siguientes. Lo que no se puede deshacer es lo que terceros ya copiaron legítimamente bajo CC BY: eso se le explica antes de que elija la opción C, no después.

## 10. Qué gana cada quien

Dicho sin adornos, porque es lo que sostiene que la gente entregue:

**El autor.** Una página propia en un sitio que recibe tráfico de búsqueda, con su nombre, su firma y su perfil enlazado; una URL citable para su hoja de vida; devolución escrita de un jurado; trabajo editorial que no tendría solo; y el derecho de llevárselo a donde quiera.

**Edvanta.** Contenido original con autoría y revisión reales, que es exactamente lo que el sitio necesitaba después de noviembre; una biblioteca que crece con conocimiento que nadie más tiene en español; y una razón honesta para que un profesional vuelva.

**Quien lee.** Respuestas a preguntas de la práctica, con método visible y límites declarados, en su idioma y su contexto.

Ninguna de las tres partes necesita que la otra pierda. Esa es la prueba de que la política está bien hecha.

## 11. Decisiones pendientes de Karla

| Decisión | Por qué importa | Estado |
|---|---|---|
| ¿CC BY 4.0 como licencia de los artículos alojados? | Define qué puede hacer Edvanta y qué puede hacer un tercero | **Aprobada por Karla Hernández el 28 de diciembre de 2026.** Es la licencia de la Biblioteca y está en las bases (`concurso-2027-2`) |
| ¿Quién hace la revisión clínica de los trabajos? | Sin revisor registrado no hay indexación | **Resuelta el 28 de diciembre de 2026: la hace Karla Hernández**, química farmacéutica con tarjeta profesional, como única revisora. Por eso el tope baja a 12 artículos por convocatoria |
| ¿Tope de artículos por convocatoria? | Protege el dominio y el tiempo de la revisora | **12, aprobado el 28 de diciembre de 2026.** Se revisa solo cuando haya un segundo revisor clínico |
| ¿Se suma un segundo revisor clínico más adelante? | Es lo único que permitiría subir el tope | Abierta, sin fecha |
| ¿Se abre la Biblioteca a trabajos de fuera del concurso? | Sería un segundo flujo, con la misma política | Pendiente |
| ¿Se tramita ISSN para las memorias? | Toma tiempo; no se promete antes de iniciarlo | Pendiente |
