# Avance: clases en texto y voz

Qué está escrito con la plantilla fija (`docs/PLANTILLA-CLASE.md`, 22-dic-2026). Karla autorizó publicar esta tanda el 22-dic-2026. Publicada no quiere decir revisada: la lectura clínica sigue pendiente y el curso no dice «Verificada por Karla».

El mismo día se rehicieron las seis por pedido de Karla: abren con Bienvenida, Objetivo y Empecemos, la lectura está escrita para escucharse como un podcast y las láminas dibujadas se cambiaron por 13 imágenes reales de revistas científicas (migración 207). Las cifras y las referencias numeradas son las mismas; los artículos de las imágenes van en el crédito de cada una.

| Curso | Clase | Control automático | Lectura clínica de Karla | Audio |
|---|---|---|---|---|
| Farmacoterapia de la Diabetes | Introducción a la unidad: antidiabéticos orales clásicos y su lugar en 2026 | Pasa | Pendiente | Pendiente |
| Farmacoterapia de la Diabetes | Metformina: mecanismo, indicaciones, dosificación y ajuste por función renal | Pasa | Pendiente | Pendiente |
| Farmacoterapia de la Diabetes | Seguridad de la metformina | Pasa | Pendiente | Pendiente |
| Farmacoterapia de la Diabetes | Inhibidores de la DPP-4 | Pasa | Pendiente | Pendiente |
| Farmacoterapia de la Diabetes | Sulfonilureas y pioglitazona | Pasa | Pendiente | Pendiente |
| Farmacoterapia de la Diabetes | Caso: adulto mayor con ERC en tratamiento con metformina y glibenclamida | Pasa | Pendiente | Pendiente |

Catálogo: 1.714 clases en 63 cursos. Con el formato nuevo: 6. En este curso faltan 34 de 40.

## Para decidir en la lectura clínica

- **Todas.** Los Standards of Care 2027 de la ADA ya se publicaron. Las clases citan los de 2026 y el consenso ADA/EASD 2026: comparar metas y dosis.
- **Seguridad de la metformina.** El reinicio «cuando come y bebe normal desde hace uno o dos días» es una regla práctica sin fuente directa; la clase lo dice.
- **Contraste yodado.** La ficha europea y el ACR no coinciden. La clase presenta las dos y recomienda seguir el protocolo del centro.
- **Caso con ERC.** La dapagliflozina en una paciente de 78 años, 52 kg y poco apetito es la decisión más discutible. Iniciarla a la semana o dos, y la llamada a las 48 horas, son criterio práctico.
- **Sulfonilureas.** La gliclazida se presenta como «la opción más razonable del grupo, no sin riesgo»: los ensayos y la cohorte británica no coinciden. La monografía `src/data/vademecum/monografias/gliclazida.js` dice que estimula la insulina «de forma dependiente de la glucosa»; contradice la clase y sus fuentes. No se tocó.
- **Introducción.** La clasificación de costos es internacional; falta contrastarla con Colombia.
- **Inhibidores de la DPP-4.** Los cortes de TFG de sitagliptina y saxagliptina (45) salen de sus fichas europeas, leídas solo en extractos del buscador; vildagliptina y alogliptina, de una revisión. Contrastar la tabla completa con las fichas del INVIMA antes de darla por revisada.
- Las fichas técnicas (AEMPS, EMA, FDA, INVIMA) no se pudieron abrir completas desde el entorno para las cuatro clases nuevas.

- **Imágenes de revistas.** Dos muestran un estado parecido, no un efecto del medicamento, y su pie lo dice: la radiografía con corazón agrandado (no por pioglitazona) y la resonancia tras hipoglucemia (por alcohol). La médula con falta de B12 tampoco se debió a la metformina.

## Cómo seguir

1. `node scripts/nueva-clase.mjs <paquete> <archivo> "<título exacto>"` y escribir.
2. `node scripts/revisar-clases-texto.mjs <paquete> [enlaces]`
3. `node scripts/generar-audio-clases.mjs <paquete> --guion` (leer cómo suena) y luego sin opciones (gasta caracteres de ElevenLabs).
4. `node scripts/generar-migracion-experiencias.mjs <paquete>`: agrega el audio que siga vigente. Una migración aplicada no se edita; la siguiente es ≥ 208.
5. `node scripts/vista-previa-clase.mjs <paquete> <número> <salida.html>`
6. Publicar: el sitio guarda cada clase al compilar y suele adelantarse a la migración de la API. Cuando `api.edvanta.co/api/clase-publica/…` ya entregue la clase nueva, relanzar «Desplegar en Amplify» (Actions → Run workflow) y revisar la página.

Los MP3 de esta tanda van en `public/audio/clases/` (unos 4 MB por clase). El catálogo completo no cabe en el repositorio: antes de seguir hay que llevarlos al almacenamiento del aula.

Siguiente: unidad 1 y paquete 2 (iSGLT2, agonistas de GLP-1 y tirzepatida).
