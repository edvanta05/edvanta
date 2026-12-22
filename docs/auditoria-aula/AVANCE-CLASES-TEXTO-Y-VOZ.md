# Avance: clases en texto y voz

Qué está escrito con el formato nuevo (`docs/PROMPT-MAESTRO-CLASES.md`). Nada de esto se publica hasta que Karla lo apruebe.

| Curso | Clase | Control automático | Lectura clínica de Karla | Audio | Publicada |
|---|---|---|---|---|---|
| Farmacoterapia de la Diabetes | Metformina: mecanismo, indicaciones, dosificación y ajuste por función renal | Pasa | Pendiente | No | No |
| Farmacoterapia de la Diabetes | Seguridad de la metformina | Pasa | Pendiente | No | No |

Catálogo: 1.714 clases en 63 cursos. Escritas con el formato nuevo: 2. En este curso faltan 39 de 41.

## Para decidir en la lectura clínica

- **Seguridad de la metformina.** El reinicio «cuando come y bebe normal desde hace uno o dos días» es una regla práctica sin fuente directa; la clase lo dice. Confirmar o cambiar.
- **Contraste yodado.** La ficha europea y el ACR no coinciden. La clase presenta las dos y recomienda seguir el protocolo del centro.
- Al publicar, todo el curso deja de decir «Verificada por Karla» hasta que se registre una revisión nueva (`api/lib/revision-de-clases.js`).

## Cómo seguir

1. Escribir la clase en `contenido/experiencias/<paquete>/` con el título exacto de la que reemplaza.
2. `node scripts/revisar-clases-texto.mjs <paquete>`
3. `node scripts/generar-migracion-experiencias.mjs <paquete>` (la 205 se puede regenerar mientras no se haya desplegado).
4. `node scripts/vista-previa-clase.mjs <paquete> <número> <salida.html>` para leerla con el diseño real.

Siguiente: Inhibidores de DPP-4.
