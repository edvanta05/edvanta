# Material de campo: cómo se carga en el aula de una empresa

El material de marca de un laboratorio **no vive en este repositorio**: es de
distribución restringida a profesionales facultados para prescribir y este
repositorio es público. Vive en el almacenamiento privado del aula, y solo lo
abre quien pertenece a esa empresa.

Hay tres formas de subirlo.

## 1. A mano, desde el panel

En `/aula/admin/empresarial`, entra a la empresa, pestaña **Materiales**,
«Agregar material». Sirve para una pieza suelta o para corregir una que ya
está. El archivo se sube ahí mismo.

## 2. Varios a la vez, desde el panel

En la misma pestaña, «Subir varios»: arrastra los archivos y revisa título,
tipo, público y estado, que llegan sugeridos por el nombre
(`src/aula/clasificar-material.js`). Lo que no es del equipo interno entra
siempre en borrador. Si ya hay una pieza con ese título, solo cambia su
archivo.

## 3. Con el cargador, para un lote

```bash
AULA_API=https://api.edvanta.co/api/aula AULA_COOKIE='aula_session=...' \
  node scripts/aula/cargar-materiales.mjs /ruta/al/manifiesto.json
```

Añade `--dry-run` para ver qué haría sin escribir nada.

**La cookie** es la sesión de un administrador del aula: entra a `/aula/admin`
en el navegador, abre las herramientas de desarrollo, pestaña Red, mira
cualquier petición a `/api/aula` y copia el encabezado `Cookie`. Dura unas
horas y no se guarda en ningún archivo del proyecto.

**El manifiesto** y los archivos viven fuera del repositorio, por ejemplo en
`salida/marca-<producto>/`, que está en `.gitignore`:

```json
{
  "empresa": "Nombre exacto de la empresa en el aula",
  "carpeta": "archivos",
  "materiales": [
    {
      "archivo": "ficha-comercial.pdf",
      "title": "Ficha comercial",
      "product": "NOMBRE DEL PRODUCTO",
      "kind": "ficha",
      "audience": "medico",
      "code": "PM-CO-000001",
      "version": "Rev. 2026",
      "sanitaryRecord": "INVIMA …",
      "status": "borrador",
      "canales": { "mostrar": true, "imprimir": true, "correo": false, "mensajeria": false, "redes": false },
      "channelNote": "Por qué, y quién lo autorizó."
    }
  ]
}
```

Es idempotente por título: si la pieza ya existe en esa empresa, la actualiza
en vez de duplicarla. Así se sube una versión nueva sin dejar la anterior
suelta.

## Cómo se clasifica cada pieza

| Campo | Qué decide |
|---|---|
| `audience` | `interno` (capacitación del equipo), `medico` (profesional facultado para prescribir), `paciente` |
| `status` | `borrador` no lo ve el equipo; `publicado` sí; `retirado` sale de la lista |
| `canales` | Qué puede hacer el visitador con la pieza |
| `channelNote` | Por qué, y quién lo autorizó. **Obligatorio** para encender mensajería o redes |

Dos reglas que el servidor hace cumplir, no solo la documentación:

1. **Mensajería y redes nacen apagadas** y no se encienden sin `channelNote`.
   La publicidad de un medicamento de venta con fórmula está prohibida en
   plataformas digitales, mensajería y redes sociales (Decreto 334 de 2022,
   art. 11). Encenderlas es una decisión del titular, por escrito.
2. **Sin registro sanitario, nada circula.** Una pieza que no sea `interno` no
   pasa a `publicado` sin `sanitaryRecord` (número INVIMA, o por qué no
   aplica). Textos como `[N.º]`, «pendiente» o «en trámite» no cuentan.

Además: una pieza con `validUntil` vencido deja de verse, y solo se descarga lo
que se puede imprimir o enviar; lo demás se abre en el aula.

## Qué revisar antes de publicar un lote

- Que cada pieza tenga su código y su versión: el equipo necesita saber cuál
  está vigente.
- Que lo marcado `interno` no tenga encendido «imprimir» ni «correo» si la
  propia pieza dice «no distribuir».
- Que el número de registro sanitario esté en la pieza, no como `[N.º]`.
