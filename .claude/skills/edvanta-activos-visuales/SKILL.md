---
name: edvanta-activos-visuales
description: Produce los activos visuales de un producto farmacéutico (ficha comercial, tríptico, carpeta y diálogo de visita médica, guía rápida, ficha para química farmacéutica, revista, piezas de WhatsApp, diapositivas y la parte visual del plan de marketing) en Claude Design, con imágenes de Higgsfield, una dirección de arte propia por producto y control de calidad medido. Úsalo dentro del servicio Materiales comerciales de Edvanta cuando Karla pida crear, mejorar, revisar o replicar piezas de un producto de un cliente.
argument-hint: "[<producto> | mejorar <producto> | revisar <carpeta de salida>]"
---

# Activos visuales de un producto

Argumentos recibidos: `$ARGUMENTS`

| Argumento | Qué haces |
|---|---|
| `<producto>` | Todo el proceso, de la fuente a Claude Design |
| `mejorar <producto>` | Fases 1, 3, 4 y 5 sobre los artefactos que ya existen |
| `revisar <carpeta>` | Solo la fase 4 |

## Reglas que no se rompen

1. **Cada producto tiene su propia dirección de arte.** Se deduce del empaque, de la forma farmacéutica y de un dato propio. Si cambias el nombre del producto y la pieza todavía funciona, está mal. Lee `referencias/direccion-de-arte.md` antes de diseñar.
2. **Se trabaja en el artefacto que ya existe.** Busca primero; crea solo si no hay. Lo superado pasa a la página «No vigente». Nada se borra sin que Karla lo pida para ese artefacto.
3. **Ningún dato sin fuente.** Se usa la ficha técnica del producto y la matriz de claims. Lo que falte se escribe `[FALTA: dato]`. Las referencias van en Vancouver con DOI y se verifican en PubMed.
4. **Los lemas son creativos y verificables.** Un lema sale de un hecho del producto, no de un adjetivo. Todo lema nuevo es PROPUESTA hasta que lo apruebe el cliente.
5. **Nada cortado, encimado ni ilegible.** `revisar.mjs` debe dar 0 fallos. Después se mira cada página, y luego el lienzo real.
6. **Este repositorio es público.** El `producto.json`, los textos, las imágenes, los enlaces y la dirección de arte de un cliente viven fuera: en la carpeta de trabajo y en el Drive del cliente.
7. **Nunca se comparte ni se aprueba por Karla.** Las piezas quedan privadas.

## Fase 1. Fuente

- Lee en el Drive del cliente la ficha técnica, la matriz de claims, el guion de visita, el empaque y el procedimiento de activos visuales. Si falta la aprobación, se avanza y se anota en el lienzo «Generado sin [aprobación]».
- Reúne las contradicciones entre documentos y repórtalas. No las resuelvas tú.
- Lista los artefactos del producto: cuáles están vigentes, cuáles repetidos.

## Fase 2. Dirección de arte

Escribe una hoja con: idea en una frase, qué del producto la sostiene, letra del empaque, tintas, recurso gráfico propio, cómo se ven los datos y qué queda prohibido. Haz **la portada y una página de datos**, míralas al lado de las de los otros productos y corrige. Solo entonces produce el resto. Si es un estilo nuevo, muéstralo a Karla antes de extenderlo a todas las piezas.

## Fase 3. Producción

1. `direccion.mjs`: una función por maqueta, `(datos, kit) => html`. El kit trae `t` (texto con citas), `img`, `logo`, `pie` y `F` (formato).
2. `producto.json`: `tema`, `tipografia`, `direccion`, `imagenes`, `referencias`, `legales`, `obligatorio`, `listaRoja`, `paginas`, `piezas` y `destinos`. Hay un ejemplo ficticio en `ejemplo/`.
3. Imágenes: Higgsfield para lo que no se puede dibujar. Pide fotografía sobria, sin brillos ni efectos, con el sujeto completo, y trátala después con el recurso del producto (por ejemplo `grabado.py`). El empaque nunca se inventa ni se altera.
4. Los datos se dibujan como datos: escalas de dosis, intervalos de confianza, proporciones. No se reemplazan por íconos.

```bash
node herramienta/construir.mjs producto.json salida
```

## Fase 4. Control de calidad

```bash
node herramienta/revisar.mjs salida
```

Mide recortes, choques, márgenes, contraste, tamaños, huérfanas, referencias, textos obligatorios, lista roja y **sello de plantilla** (degradados, sombras, tarjetas redondeadas, falta de dirección propia). Luego:

- mira cada página a tamaño completo;
- pásale las piezas al agente `equipo-editorial-farma`, que no participó en el diseño;
- corrige y repite hasta quedar en 0 fallos.

## Fase 5. Entrega en Claude Design

- Sube las imágenes al artefacto, llena `urls/<destino>.json` y construye con `destinos`.
- Actualiza solo los archivos que cambiaron, sobre la última versión.
- Mira el lienzo real: Claude Design no respeta todo lo que respeta el navegador (por ejemplo, ignora `<colgroup>`).
- Reporta: enlaces, lo que cambió, lo que falta, contradicciones y créditos gastados.

## Fase 6. Curso de la empresa en el aula

Las piezas de marca van en un curso **privado** de la empresa, nunca en el curso público de la molécula.

- Exporta cada pieza a PDF con sus imágenes y tipografías reales. Quita las páginas «solo para el facilitador» del PDF que verán los participantes y entrégalas aparte.
- Escribe `curso.json` (curso, portada, módulos, clases, bloques y recursos) en una carpeta fuera del repositorio, junto a los PDF.
- `node herramienta/empaquetar-curso.mjs <carpeta> <salida.json>` lo junta en un solo archivo.
- Una persona administradora lo carga en `/aula/admin/cursos` › **Importar curso**, lo revisa y lo publica. Para actualizar una pieza se importa de nuevo sobre el mismo curso, con los mismos títulos.
