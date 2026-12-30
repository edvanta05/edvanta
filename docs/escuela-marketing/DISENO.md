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

## Las seis páginas de la escuela

Desde el 30-dic-2026 la escuela tiene portada y cinco páginas de servicio,
con el diseño «Edvanta Marketing» para computador y celular.

| Página | Dirección |
|---|---|
| Portada | `/escuelas/marketing-y-comunicacion-farmaceutica` |
| Lanzamientos y eventos | `…/lanzamientos-y-eventos` |
| Materiales | `…/materiales-con-evidencia` |
| Visitadores médicos | `…/visitadores-medicos` |
| LinkedIn | `…/linkedin-para-empresas` |
| Automatización | `…/automatizacion-de-contenido` |

- Textos y direcciones: `src/data/edvanta/escuelaMarketing.js`. El HTML para
  buscadores sale del mismo archivo (`scripts/lib/contenido-escuela-marketing.mjs`).
- Piezas compartidas: `src/components/edvanta/escuelaMarketing.jsx`; páginas en
  `src/pages/edvanta/MarketingEscuela.jsx` y `src/pages/edvanta/marketing/`.
- Estilos: `src/styles/escuela-marketing.css`. Fotos: `public/img/escuelas/marketing/`.
- Las cifras de LinkedIn son de un perfil real y llevan fuente y fecha. Los
  logos van siempre con el aviso de que no son clientes.
- Sin precios ni plazos: todo servicio se cotiza en una propuesta.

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

Escrita el 23-dic-2026. La columna de fuentes dice lo que cada clase cita de
verdad, no lo que se había planeado. Las imágenes de revista son CC BY con la
licencia leída en el artículo; su crédito va en cada clase y en
`imagenes.json` de cada paquete. La portada de cada clase era una foto del
banco de Edvanta; se sustituyó por una figura de revista: una de las que la
clase ya tenía o, en tres clases, una nueva de Kaplan, Francer y Osman, que la
clase ya citaba. La figura circular de Suarez-Lledo salió por ilegible.

| Curso | Clase | Concepto central | Fuentes que cita |
|---|---|---|---|
| Fundamentos | 1 | Por qué un medicamento no se comunica como otro producto | Ley 9 de 1979; Ley 100 de 1993; Decreto 334 de 2022; Resoluciones 4320 de 2004 y 1896 de 2023; Spurling 2010; Mintzes, Cochrane 2026; Schwartz y Woloshin 2019; Lee 2024; Harben; Agudelo-González |
| Fundamentos | 2 | Quién prescribe, quién dispensa, quién paga y quién usa | Ley 100 de 1993; Decreto 2200 de 2005; Resolución 2881 de 2018; Decreto 334 de 2022; Resolución 1896 de 2023; Vacca 2011; Lee 2024; Tsuji; Londoño Agudelo; Tulloch-Reid |
| Fundamentos | 3 | Condición de venta: fórmula, venta libre y genéricos | Decreto 677 de 1995; Resolución 886 de 2004; Decreto 2200 de 2005; Decreto 334 de 2022; Resolución 1896 de 2023; Kaplan, Wirtz y Stephens; Vacca 2011; Maia y Liborio |
| Promoción ética | 1 | Por qué se regula la promoción | Ley 9 de 1979, artículos 458 y 577; Decreto 334 de 2022; Resolución 1896 de 2023; OMS 1988; O'Hagan y Runefelt; Vargesson; Othman, Vitry y Roughead; Francer |
| Promoción ética | 2 | Criterios éticos de la OMS y códigos de la industria | OMS 1988; Francer; Zetterqvist, Merlo y Mulinari; Resoluciones 2881 de 2018 y 1896 de 2023; Agudelo-González; O'Hagan y Runefelt; Leonardo Alves |
| Promoción ética | 3 | Qué se anuncia al público en Colombia | Resolución 1896 de 2023; Decreto 2200 de 2005; Decreto 334 de 2022; OMS 1988; Francer; Agudelo-González; Philipp y Seifert |
| Visita médica | 1 | Qué es la visita y cómo cambió | Resoluciones 1896 de 2023 y 2881 de 2018; OMS 1988; R B y Mangalasserri; Mintzes, Cochrane 2026; Lee 2024; O'Brien, revisión Cochrane de visitas educativas; Larkin |
| Visita médica | 2 | Cómo influye en la prescripción | Spurling 2010; Brax; Mintzes, Cochrane 2026; R B y Mangalasserri; Fickweiler; Lee 2024; Larkin |
| Visita médica | 3 | Qué valora el médico | Hailu, Workneh y Kahissay; OMS 1988; R B y Mangalasserri; Gameiro; Saito; Fickweiler |
| Digital | 1 | Cómo buscan información pacientes y profesionales | Resolución 1896 de 2023; Arruda; Tan y Goonawardene; Lu y Schulz; Kritz; Lee, Tang, Smith y Tudor Car |
| Digital | 2 | Calidad de la información y desinformación | Resolución 1896 de 2023; Decreto 334 de 2022; OMS, infodemia; Suarez-Lledo y Alvarez-Galvez; DISCERN de Charnock; Osman; Arruda; Mackey y Liang; Walter |
| Digital | 3 | Datos de salud y privacidad | Ley Estatutaria 1581 de 2012; Abdelhamid, Gaia y Sanders; Tangari; Grundy 2019; Ni, Wang y Qian |
| Droguerías | 1 | La droguería como establecimiento de salud y negocio | Decreto 2200 de 2005; Resolución 1896 de 2023; OMS 1998, el farmacéutico en el autocuidado; Vacca 2011; Aziz; Hindi, Schafheutle y Jacobs |
| Droguerías | 2 | Cómo decide el comprador | Decreto 2200 de 2005; Resolución 1896 de 2023; OMS 1998; Pietrusiewicz; Heikkilä, Mäntyselkä y Ahonen; Aziz; Hindi |
| Droguerías | 3 | Automedicación responsable y consejo farmacéutico | OMS 1998; OMS 2000, evaluación regulatoria de la automedicación; Resolución 886 de 2004; Decreto 2200 de 2005; Resolución 1896 de 2023; Langer; Kuang |

## Matriz pedagógica de la unidad 2

Escrita el 23-dic-2026, migraciones 256 a 260. Mismas reglas que la unidad 1:
la columna de fuentes es lo que cada clase cita, y cada imagen es una figura
de revista con licencia CC BY leída en el artículo.

| Curso | Clase | Concepto central | Fuentes que cita |
|---|---|---|---|
| Fundamentos | 4 | Investigar antes de comunicar: el insight | Ley Estatutaria 1581 de 2012; Resolución 8430 de 1993; Gries 2020; Busetto 2020; Golder 2021 |
| Fundamentos | 5 | Segmentación y público objetivo | Resolución 2881 de 2018; Szczesniak 2020; Chong 2019; Horne 2013; Lublóy 2014; Lee 2024 |
| Fundamentos | 6 | Posicionamiento sostenido en evidencia | Resolución 1896 de 2023; OMS 1988; Osipenko 2024; Kranz 2024; Haag 2021; Hakariya 2025; Vokinger 2022 |
| Promoción ética | 4 | Qué dice y qué no dice un anuncio de venta libre | Resolución 1896 de 2023; OMS 1988; Martinez-De la Torre 2020; Gell 2026; Catlin 2018 |
| Promoción ética | 5 | Revisión de piezas: afirmaciones y evidencia | Resolución 1896 de 2023; OMS 1988; Santiago 2008; Zetterqvist 2013; Mena 2022 |
| Promoción ética | 6 | Productos frontera | Decreto 3249 de 2006; Decreto 1156 de 2018; Decisión Andina 833 de 2018; Resolución 1896 de 2023; Tucker 2018; Crawford 2022; Nicolussi 2020 |
| Visita médica | 4 | Leer un ensayo clínico para explicarlo | Resolución 1896 de 2023; Hopewell 2025; Bero 2007; Ito 2021 |
| Visita médica | 5 | Riesgo relativo, absoluto y número necesario a tratar | Resolución 1896 de 2023; Behrouzi 2022; Hopewell 2025; Carling 2009 y 2010; Othman 2010 |
| Visita médica | 6 | Seguridad y farmacovigilancia en la visita | Resolución INVIMA 2024015321 de 2024; Resolución 1896 de 2023; Mooghali 2026; Mintzes 2013; Onakpoya 2016; Strobel 2026 |
| Digital | 4 | Estrategia de contenidos educativos | Resolución 1896 de 2023; Decreto 334 de 2022; Sørensen 2015; Leonardo Alves 2014 y 2018; Osman 2022 |
| Digital | 5 | SEO para salud | Resolución 1896 de 2023; Kamiński 2019; Nguyen 2021; Allam 2014; Wardle 2025 |
| Digital | 6 | Lenguaje claro y accesibilidad | Resolución 1896 de 2023; Pearson 2022; Millar 2025; Giummarra 2025; Lee 2022 |
| Droguerías | 4 | Gestión por categorías | Resoluciones 1403 de 2007 y 1896 de 2023; Barlage 2025; Armstrong-Moore 2026; Liu 2026 |
| Droguerías | 5 | Surtido, rotación e inventario | Resolución 1403 de 2007; Jelić 2026; Karlsson 2021; Hayden 2024 |
| Droguerías | 6 | Precio, promociones y percepción de valor | Ley Estatutaria 1751 de 2015; Ley 1438 de 2011; Resolución 1896 de 2023; Pisani 2023; Groß 2025; Díaz-Lago 2023; Heikkilä 2011; Håkonsen 2020 |

## Matriz pedagógica de la unidad 3

Escrita el 23-dic-2026, migraciones 261 a 265. Mismas reglas que las unidades
1 y 2: la columna de fuentes es lo que cada clase cita, y cada imagen es una
figura de revista con licencia CC BY leída en el artículo. Una figura se
recortó para quitar una errata del eje; el crédito lo dice en `cambios`.

| Curso | Clase | Concepto central | Fuentes que cita |
|---|---|---|---|
| Fundamentos | 7 | Ciclo de vida y pérdida de exclusividad | Decreto 2085 de 2002; van der Gronde 2017; Song 2016; Dickson 2021; Binder 2024; Wouters 2017 |
| Fundamentos | 8 | Genéricos, biosimilares y marcas sin sembrar desconfianza | Decreto 1782 de 2014; Resoluciones 1124 de 2016 y 1896 de 2023; Binder 2024; Boone 2018; Dunne 2013 |
| Fundamentos | 9 | Regulación de precios y decisión de compra | Ley Estatutaria 1751 de 2015; Circular 03 de 2013 de la Comisión de Precios; abecé de la Comisión de Precios; Leon 2025; Ramirez-Agudelo 2023; Prada 2018 |
| Promoción ética | 7 | Exactitud de las referencias en el material para profesionales | Resolución 1896 de 2023; OMS 1988; Mali 2010; Fadoul 2022; Al-Tuhaifi 2019; Cardarelli 2006 |
| Promoción ética | 8 | Muestras, obsequios, eventos y patrocinio | Decreto 677 de 1995; Ley 1438 de 2011; Resoluciones 2881 de 2018 y 1896 de 2023; OMS 1988; Ali 2022; Grundy 2024; Inoue 2021 |
| Promoción ética | 9 | Transferencias de valor y conflictos de interés | Ley 1438 de 2011; Resolución 2881 de 2018; Ozieranski 2021 y 2023; Brems 2021; Fabbri 2018; Saito 2019 |
| Visita médica | 7 | Preparar la visita con objetivo, perfil y mensaje | Bruyndonckx 2018; Domlyn 2025; Langaas 2024; Rome 2025; Anthierens 2017 |
| Visita médica | 8 | Preguntar, escuchar y responder objeciones con evidencia | Hermes-DeSantis 2021; Weiner 2024; Domlyn 2025; Heck 2022; Brassil 2017; Anthierens 2017; Tijdink 2019; Buffel 2014 |
| Visita médica | 9 | Material visual que apoya la conversación | Resolución 1896 de 2023; Brick 2020; Garcia-Retamero 2012; Vilhelmsson 2016; Anthierens 2017; Langaas 2024; Iordatii 2015 |
| Digital | 7 | Redes sociales en salud: qué funciona y qué riesgos trae | Decreto 334 de 2022; Resolución 1896 de 2023; Gabarron 2020; Andrade 2023; DePaula 2022; Golder 2024 |
| Digital | 8 | Influenciadores: límites y transparencia | Decreto 334 de 2022; Resolución 1896 de 2023; Winzer 2022; Willis 2022 y 2023; Dupuis 2025; van Reijmersdal 2020; Nunez 2026; Orom 2026 |
| Digital | 9 | Comunidades de pacientes y programas de apoyo | Ley Estatutaria 1581 de 2012; Resoluciones 2881 de 2018 y 1896 de 2023; Katsarava 2015; Bujanda-Sainz 2024; Khabsa 2020; Mulinari 2020; Pashley 2022 |
| Droguerías | 7 | Exhibición: visibilidad, seguridad y facilidad de elección | Resolución 1403 de 2007; Decreto 2200 de 2005; Resolución 1896 de 2023; Shaw 2020; Jacobsen 2020; Vogel 2021; Ejlerskov 2018; Huitink 2020; Piernas 2022 |
| Droguerías | 8 | Empaques y marcas paraguas que llevan a errores | Decreto 677 de 1995, artículos 72 y 78; Decreto 2200 de 2005; Resolución 1896 de 2023; Mäkinen 2024; McCoul 2020; Larmené-Beld 2018; Napaporn 2022; Harben 2021 |
| Droguerías | 9 | Servicios que fidelizan y aportan valor sanitario | Resolución 1403 de 2007; Decreto 2200 de 2005; Resolución 1896 de 2023; Ley Estatutaria 1581 de 2012; Policarpo 2019; Nguyen 2026; Druică 2021; Luque del Moral 2023; Gnavi 2020; Elliott 2020; Varas-Doval 2021 |

## Matriz pedagógica de la unidad 4

Escrita el 23-dic-2026, migraciones 266 a 270. Cierra los cinco cursos: la
última clase de cada uno es el proyecto final que reúne las cuatro unidades.
Mismas reglas que las unidades anteriores: la columna de fuentes es lo que
cada clase cita, y cada imagen es una figura de revista con licencia CC BY
leída en el artículo. Cuatro figuras se recortaron a un solo panel; el crédito
lo dice en `cambios`.

| Curso | Clase | Concepto central | Fuentes que cita |
|---|---|---|---|
| Fundamentos | 10 | Plan de marketing por etapas, del análisis a la evaluación | Resolución 1896 de 2023; Decreto 334 de 2022; Kite 2024; Michie 2011; Sommariva 2025 |
| Fundamentos | 11 | Indicadores que miden resultados y no solo actividad | Ley Estatutaria 1581 de 2012; Sabuncu 2009; Glasgow 2019; Kite 2024; Bernier 2014 |
| Fundamentos | 12 | Proyecto final: plan de marketing para un producto de venta libre | Resoluciones 886 de 2004 y 1896 de 2023; Decreto 334 de 2022; Lourenço 2020; Tan 2017; Michie 2011; Smith 2020; Kite 2024; Glasgow 2019 |
| Promoción ética | 10 | Redes sociales, influenciadores y publicidad digital de medicamentos | Decreto 334 de 2022; Resolución 1896 de 2023; Resolución Invima 2024015321 de 2024; Ley Estatutaria 1581 de 2012; Amoozegar 2025; Bloom 2025; Yeung 2025; DeAndrea 2016 |
| Promoción ética | 11 | Vigilancia, quejas y sanciones de la autoridad | Ley 9 de 1979; Decreto 334 de 2022; Resolución 1896 de 2023; Zetterqvist 2015; Vilhelmsson 2016; Nguyen 2013 |
| Promoción ética | 12 | Proyecto final: auditoría de cumplimiento de una campaña | Resolución 1896 de 2023; Decreto 334 de 2022; Ley Estatutaria 1581 de 2012; Barlage 2025; Chimukuche 2024; Amoozegar 2025 |
| Visita médica | 10 | Planificación del territorio y frecuencia de visita | Ley Estatutaria 1581 de 2012; Schaffer 2023; Lee 2024; Worthington 2017; Larkin 2017; Lieb 2014; Rome 2025 |
| Visita médica | 11 | Visita remota y omnicanalidad | Resolución 1896 de 2023; Ley Estatutaria 1581 de 2012; Zielińska 2021; Nazari 2024; Bounthavong 2022; Schjøtt 2024; McDougal 2026; Jawaid 2018; Lieb 2014 |
| Visita médica | 12 | Proyecto final: preparar y simular una visita completa | Resolución Invima 2024015321 de 2024; Ley Estatutaria 1581 de 2012; OMS 1988; Bartlett 2022; Najström 2025; Domlyn 2025; Mintzes 2013; Tyrrell 2025 |
| Digital | 10 | Inteligencia artificial en contenidos de salud: usos, riesgos y verificación | OMS 2024, guía sobre modelos multimodales grandes; Resolución 1896 de 2023; Ley Estatutaria 1581 de 2012; Herrera-Peco 2026; Seifi 2026; Andrikyan 2025; Sametinger 2026; van Nuland 2024; Pornwattanakavee 2025 |
| Digital | 11 | Analítica digital y canales propios: métricas que importan | Ley Estatutaria 1581 de 2012; Baldwin 2023; Fundingsland 2022; Chan 2020; Rayward 2019; Arshanapally 2022 |
| Digital | 12 | Proyecto final: plan digital para un programa de educación en salud | Resolución 1896 de 2023; Decreto 334 de 2022; Ley Estatutaria 1581 de 2012; Pang 2023; Belete 2023; Cheung 2023; Seifi 2026; Chan 2020 |
| Droguerías | 10 | Domicilios, venta en línea y droguerías digitales | Resolución 1896 de 2023, artículos 23 a 26; Decreto 2200 de 2005; Ley Estatutaria 1581 de 2012; Long 2022; Satheesh 2025 y 2026; Zhang 2026 |
| Droguerías | 11 | Alianzas con laboratorios y cadenas: negociación y transparencia | Resoluciones 1896 de 2023 y 2881 de 2018; Decreto 2200 de 2005; Ley 1438 de 2011, artículos 106 y 132; Ley Estatutaria 1581 de 2012; Hajjar 2017; Ben Said 2019; Miller 2022; Mattingly 2025 |
| Droguerías | 12 | Proyecto final: plan de categoría para una droguería de barrio | Resolución 1896 de 2023; Decreto 2200 de 2005; Sharma 2026; Horvat 2012; Mohammadi 2026; Håkonsen 2020; Jacobsen 2020 |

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
5. Las imágenes de las clases son siempre científicas y profesionales: figuras
   de artículos de revista con licencia CC0, CC BY o CC BY-SA, nítidas y
   legibles, de al menos 600 píxeles de ancho salvo que el texto se lea bien,
   sin caras reconocibles. No se usan fotos de banco ni ilustraciones
   decorativas, tampoco en la portada.
