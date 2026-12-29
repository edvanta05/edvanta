# Calidad del contenido de salud

Norma única para investigar, escribir, depurar y aprobar contenido de salud en Edvanta. La siguen los agentes `investigador-clinico`, `redactor-clinico`, `verificador-de-evidencia` y `depurador-de-contenido` (`.claude/agents/`). El trabajo de keywords y publicación sigue en la skill `/edvanta-articulos`.

## Las dos mediciones

| Comando | Qué mide | Para qué |
|---|---|---|
| `node scripts/auditar-contenido-salud.mjs` | Las 860 páginas de salud, de 0 a 100: evidencia 40, originalidad 25, profundidad 20, revisión 15. Lista repetición y canibalismo | Decidir qué se arregla primero (`seo/calidad/auditoria.md`) |
| `node scripts/verificar-evidencia.mjs` | Abre cada fuente en vivo y busca la cita literal de cada afirmación | Dejar pasar o bloquear un texto nuevo (mínimo 85, cero ✗) |

Ninguna de las dos sabe si un dato es cierto. La primera mide si se puede comprobar; la segunda, si la fuente dice esa frase. Que la frase en español signifique lo mismo que la fuente lo lee el agente verificador y lo aprueba Karla.

## Qué fuente vale

| Nivel | Tipo (`tipo` en el expediente) | Ejemplos |
|---|---|---|
| 5 | `guia`, `revision-sistematica`, `ficha-tecnica`, `norma` | ATA, ETA, NICE, ADA, KDIGO, Cochrane, CIMA (AEMPS), DailyMed, INVIMA |
| 4 | `agencia`, `ensayo` | NIDDK, NCI, NIH ODS, CDC, OMS, MedlinePlus; ensayo aleatorizado |
| 3 | `cohorte`, `revision` | estudio observacional, revisión narrativa |
| 0 | no se usan | blogs, clínicas privadas, laboratorios que venden el producto, otra página de Edvanta |

- Si hay una guía vigente, manda la guía. Una edición nueva reemplaza a la anterior: búscala antes de citar.
- Dos fuentes que se contradicen se anotan en `discrepancias` y el texto dice lo que hace la guía. No se promedia ni se esconde.
- Un resumen de PubMed solo respalda lo que dice el resumen.
- Si no aparece una fuente, el dato se quita. Nunca se deja «porque es sabido».

## El expediente

Una página curada son dos archivos con el mismo slug.

**`src/data/enfermedadesCuradas/<slug>.js`**: lo que lee la persona.

```js
export default {
  slug: 'hipotiroidismo',
  heroText: '…',                      // opcional; reemplaza al de la página
  enBreve: ['…[1]', '…[2]'],          // 3 a 5 frases; la primera responde la búsqueda
  intro: {
    what: '…[1]',
    causes: ['…[1]'], symptoms: ['…[1]'],
    diagnosis: '…', treatment: '…', followUp: '…',
    alarm: ['…[3]'],                  // cuándo ir a urgencias o consultar pronto
    commonMistakes: ['…'], patientRole: '…',
  },
  extra: [                            // 1 a 3 secciones propias del tema
    { titulo: '…', parrafos: ['…[2]'], puntos: ['…'], tabla: { columnas: ['…'], filas: [['…', '…[2]']] } },
  ],
  faqs: [{ q: '¿…?', a: '…[1]' }],    // 4 a 7
  seo: { title: '…', description: '…' },
  fuentes: [{ texto: 'Referencia en Vancouver, sin la URL', url: 'https://…' }],
  cambios: ['Decía X; la guía Y dice Z [2]'],   // uso interno, para Karla
};
```

**`seo/calidad/evidencia/<slug>.json`**: de dónde sale cada frase.

```json
{
  "slug": "hipotiroidismo",
  "consultado": "2026-12-29",
  "fuentes": [{ "id": 1, "tipo": "guia", "anio": 2014, "organismo": "ATA", "url": "https://…" }],
  "afirmaciones": [{ "texto": "fragmento exacto de la página, con su [1]", "fuente": 1, "cita": "frase literal de la fuente, en su idioma" }],
  "discrepancias": ["Qué dice cada fuente y qué se escribió"]
}
```

- `fuentes[i]` de la página y `fuentes` del expediente van en el mismo orden y con la misma URL.
- `texto` es un fragmento copiado tal cual de la página e incluye su `[n]`. Cada `[n]` de la página necesita al menos una afirmación.
- `cita` se copia del texto que muestra `node scripts/verificar-evidencia.mjs --texto=<url> --buscar=<palabra>`. Puede unir dos trozos con «…».
- Una frase con cifras (dosis, porcentajes, semanas, edades) lleva cita siempre.

### Si la página es un artículo (`.md`)

El borrador va en `seo/calidad/borradores/<slug>.md`, con las mismas reglas de citas y con `## Fuentes` como lista numerada (`1. Referencia en Vancouver. https://…`). El expediente lleva además `"pagina": "seo/calidad/borradores/<slug>.md"` y `"ruta": "/articulos/<slug>"`, y las correcciones clínicas en `"cambios"`. El artículo publicado no se toca: el borrador lo reemplaza cuando Karla lo aprueba. Un caso clínico es inventado y se dice («caso de ejemplo»); la regla que se aplica en él se cita antes, en el cuerpo.

## Cómo se escribe

- Para una persona con miedo y sin formación clínica: frases cortas, una idea por párrafo, el término técnico explicado la primera vez.
- Primero la respuesta. Después el detalle.
- Sin dosis personalizadas. Una dosis habitual solo se menciona si explica algo y con «la define quien te formula».
- Sin prometer curas ni asustar. Las probabilidades, con su población: «en el estadio I», no «casi siempre».
- Nada de relleno: «es importante destacar», «juega un papel clave», «de forma integral», «sin duda».
- Contexto de Colombia cuando cambia lo que la persona puede hacer. Emergencias: línea 123.
- No repetir un párrafo que ya está en otra página: se enlaza.

## Repetición y canibalismo

- Una búsqueda, una página. Antes de crear, se corre la auditoría con el slug y se mira si ya hay quien responda.
- Si dos páginas responden lo mismo: gana la de mayor puntaje y mejor posición. La otra se funde (301) o cambia de pregunta. **Fundir, redirigir o borrar lo decide Karla.**
- Parecido máximo con otra página: 0,30. Frases en serie (la misma en 3 páginas o más): máximo 10 % del texto.

## Quién aprueba

1. `verificar-evidencia.mjs` sin ✗.
2. El agente verificador, que no escribió el texto, lo lee contra la fuente.
3. Karla lo lee completo y lo aprueba por escrito.
4. Solo entonces se anota la fecha en `REVISION_CURADAS` (`src/data/revisionClinica.js`) y el texto nuevo reemplaza al anterior. Mientras tanto, el sitio sigue mostrando la versión anterior: unir la rama no publica texto sin revisar.
