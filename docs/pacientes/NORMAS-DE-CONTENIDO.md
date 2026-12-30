# Normas de las páginas para pacientes

Una persona enferma lee distinto: busca una respuesta con miedo y puede actuar con lo que lea. Por eso estas páginas tienen reglas que el código comprueba. Si una página incumple, la prueba falla y no se puede dar por terminada.

## Dónde está cada cosa

| Archivo | Qué hace |
|---|---|
| `src/lib/salud/normasPacientes.js` | Las normas, lo que no se puede decir, el aviso, las líneas de ayuda y lo que decide Karla |
| `src/lib/salud/paginasDeSalud.js` | Qué rutas del sitio son de salud. Toda ruta nueva se clasifica aquí |
| `src/components/salud/AvisoDeSalud.jsx` | El aviso visible. Lo pone el pie de página |
| `src/__tests__/normas-pacientes.test.jsx` | Abre cada landing, comunidad, guía y ebook para pacientes y revisa todo lo de abajo |
| `scripts/auditar-paginas-pacientes.mjs` | Revisa el sitio construido, que es lo que lee Google: `npm run auditar:pacientes` |
| `src/data/comunidadesCuradas/` | Señales de alarma y herramientas de cada comunidad, con sus fuentes |

## Lo que toda página trae

1. Que es educativa, no diagnostica y no reemplaza la consulta.
2. Qué hacer en una urgencia: línea 123 y servicio de urgencias. Para salud mental, línea 106.
3. Quién dirige el contenido, con enlace a su perfil.
4. El descargo médico, cómo se revisa y qué pasa con los datos.
5. Ninguna casilla marcada de antemano.

## Lo que ninguna página dice

| Regla | Ejemplo que se detiene | Norma |
|---|---|---|
| Promesa de cura | «Sana tu…», «cómo revertirla» | Ley 1480 de 2011, art. 30; Decreto 3249 de 2006, arts. 24 y 25 |
| Resultado garantizado | «Resultados garantizados», «sin efectos secundarios» | Ley 1480 de 2011, arts. 29 y 30 |
| Producto milagro | «detox», «desinflama tu…» | Ley 1480 de 2011; Decreto 3249 de 2006 |
| Kilos o medidas en un plazo | «Baja 5 kilos» | Ley 1480 de 2011 |
| Cambiar el tratamiento | «Deja de tomar tu medicamento» | Política editorial |
| Dosis para quien lee | «Toma 50 mg» | Política editorial |
| Vender un medicamento con fórmula | «Compra tu semaglutida» | Decreto 334 de 2022, art. 11; Resolución 1896 de 2023, art. 10 |
| Superlativos y cifras sin prueba | «La más grande», «más de 10.000 pacientes» | Ley 1480 de 2011, art. 23 |

Nombrar algo para negarlo sí se permite: «no hay curas milagro». En artículos, enfermedades y fichas, que citan estudios, estas frases avisan en vez de bloquear, y se leen una por una.

Los textos exigen una lectura humana además de la automática. El programa encuentra frases; no sabe si un dato es cierto. Eso lo cubren el expediente de evidencia y la aprobación de Karla (`docs/CALIDAD-CONTENIDO-SALUD.md`).

## Datos de salud

Son sensibles (Ley 1581 de 2012, arts. 5 y 6). Se piden con autorización explícita, se avisa que nadie está obligado a darlos y ninguna actividad depende de que los dé (Decreto 1377 de 2013, art. 6). Si cambia un texto de consentimiento, cambia también `VERSION_CONSENTIMIENTO`.

## Una comunidad nueva o corregida

1. `src/data/comunidadesCuradas/<slug>.js`: `alarma.urgencias`, `alarma.hoy`, `noEs`, `herramienta` si trae un dato clínico, `fuentes` y `cambios`. Cada señal lleva su `[n]`.
2. `seo/calidad/evidencia/comunidad-<slug>.json`, con `"modulo"` apuntando a ese archivo.
3. `node scripts/verificar-evidencia.mjs comunidad-<slug>` sin ✗, y lectura del agente verificador.
4. `node scripts/revision-de-curadas.mjs --comunidades` arma el documento para Karla.
5. Con su aprobación escrita: se importa en `CURADAS_COMUNIDADES` y se anota la fecha en `REVISION_COMUNIDADES`. Antes de eso, la página sigue como está.

## Lo que decide Karla o un abogado

- Las frases de `PENDIENTES_DE_KARLA`: cifras de la comunidad, «la más grande» y nombres de productos que prometen un resultado.
- Si el parágrafo del artículo 11 del Decreto 334 de 2022 alcanza a los artículos educativos sobre medicamentos con fórmula que se publican en abierto. El texto prohíbe «brindar información» de esos medicamentos en plataformas digitales. Es una pregunta jurídica: no la resuelve el código.

Las normas se consultaron en su fuente oficial el 29 de diciembre de 2026. El enlace de cada una está en `normasPacientes.js`.
