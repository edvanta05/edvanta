# Escuela de Marketing y Comunicación Farmacéutica: diseño

Diciembre de 2026. Ruta, públicos y razones de los primeros cinco cursos.
Los temarios exactos están en `scripts/datos/escuela-marketing.mjs` y en
`docs/temarios/`. Los cursos se crean en borrador con
`api/migrations/250_cursos_escuela_marketing.sql`.

## Para quién es

Químicos farmacéuticos, regentes de farmacia, visitadores médicos, gerentes y
asistentes de producto, equipos de trade marketing y de comunicación de
laboratorios, droguerías y distribuidoras, y estudiantes de últimos semestres.

La escuela parte de un hecho que la distingue de un curso de mercadeo general:
quien compra un medicamento casi nunca sabe tanto como quien se lo vende, el
error se paga con salud y la comunicación está regulada. Cada curso enseña a
vender y a comunicar dentro de esas tres condiciones, no a pesar de ellas.

## La ruta y por qué en este orden

| Orden | Curso | Pregunta que responde | Por qué va aquí |
|---|---|---|---|
| 1 | Fundamentos del Marketing Farmacéutico | ¿Cómo funciona este mercado y quién decide? | Sin el mapa de actores y las condiciones de venta, todo lo demás se aplica mal. |
| 2 | Publicidad y Promoción Ética de Medicamentos | ¿Qué se puede decir, a quién y por dónde? | Las reglas van antes de producir la primera pieza: corregir después cuesta más. |
| 3 | Visita Médica y Comunicación Basada en Evidencia | ¿Cómo se le habla al profesional que prescribe? | Es el canal con más gasto y más estudios sobre su efecto. |
| 4 | Marketing Digital Farmacéutico | ¿Cómo se educa y se comunica en internet sin desinformar? | Es donde hoy buscan pacientes y profesionales, y donde más se incumple. |
| 5 | Marketing en Droguerías y Farmacias | ¿Cómo se decide la compra en el mostrador? | Cierra la ruta donde el producto llega a la persona, con el consejo farmacéutico. |

Los cursos 1 y 5 son de nivel básico y se pueden tomar solos. Los cursos 2, 3
y 4 son intermedios y suponen el primero.

## Cómo está hecho cada curso

- Cuatro unidades de tres clases. Doce clases de unos treinta minutos.
- La última clase es un proyecto final que reúne el curso.
- Cada clase sigue la plantilla vigente (`docs/PLANTILLA-CLASE.md`): bienvenida,
  objetivo, caso inicial, lectura de cuatro a seis secciones con citas
  Vancouver, imágenes reales de revistas con licencia abierta, diagramas,
  datos, pausas, ejemplo resuelto, práctica, caso, errores, repaso, mapa y
  referencias.
- La primera unidad queda abierta; el resto se desbloquea con el certificado
  (`certificate_price` 60 000), como en los demás cursos propios.

## Matriz pedagógica de la unidad 1

| Curso | Clase | Concepto central | Evidencia o norma que la sostiene |
|---|---|---|---|
| Fundamentos | 1 | Asimetría de información, riesgo y regulación | Arrow 1963 en su reedición de 2004; Spurling 2010; Schwartz y Woloshin 2019 |
| Fundamentos | 2 | Prescriptor, dispensador, pagador y usuario | Ley 100 de 1993 y estudios colombianos de prescripción y dispensación |
| Fundamentos | 3 | Condición de venta: fórmula, venta libre y genéricos | Resolución 886 de 2004, Decreto 334 de 2022, Resolución 1896 de 2023 |
| Promoción ética | 1 | Daños documentados de la promoción engañosa | Historia de la publicidad de medicamentos en Colombia; talidomida; opioides |
| Promoción ética | 2 | Criterios éticos de la OMS y códigos de la industria | OMS 1988; códigos IFPMA |
| Promoción ética | 3 | Qué se anuncia al público en Colombia | Decreto 334 de 2022 y Resolución 1896 de 2023 |
| Visita médica | 1 | Qué es la visita y cómo cambió | Estudios sobre visita presencial y remota |
| Visita médica | 2 | Influencia en la prescripción | Spurling 2010; revisión Cochrane de 2026 |
| Visita médica | 3 | Lo que el médico valora | Encuestas a médicos sobre la visita |
| Digital | 1 | Cómo se busca información de salud | Estudios de comportamiento de búsqueda |
| Digital | 2 | Calidad y desinformación | Revisiones sobre desinformación en salud |
| Digital | 3 | Datos de salud y privacidad | Ley 1581 de 2012 |
| Droguerías | 1 | La droguería como establecimiento de salud y negocio | Norma colombiana del servicio farmacéutico |
| Droguerías | 2 | Cómo decide el comprador | Estudios de comportamiento en el punto de venta |
| Droguerías | 3 | Automedicación responsable | OMS y estudios de automedicación |

## Reglas de la escuela

1. La norma vigente sobre publicidad de medicamentos en Colombia es la
   Resolución 1896 de 2023 del Ministerio de Salud, que derogó la 4320 de 2004
   y rige desde el 1 de enero de 2024. Ninguna clase enseña la norma derogada
   como vigente.
2. Ninguna clase enseña a esquivar la norma. Cuando un caso muestra una
   práctica prohibida, la clase dice cuál regla rompe.
3. Los ejemplos de piezas publicitarias son históricos o publicados en
   revistas con licencia abierta. No se reproducen anuncios actuales de marcas
   vigentes.
4. Los casos de las clases son ficticios y se dice en el comentario del archivo.
