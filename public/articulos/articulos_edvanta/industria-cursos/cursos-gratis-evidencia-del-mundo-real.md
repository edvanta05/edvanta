# Cursos de evidencia del mundo real: datos de la práctica clínica, farmacoepidemiología y decisiones regulatorias

El curso más directo sobre evidencia del mundo real que revisamos es *Real-World Evidence*, de la Universidad Johns Hopkins: está en Coursera, en inglés, y dura unas seis horas. No requiere programar, pero sí entender bien el sesgo. Esta guía te explica ese punto con números y compara las opciones para seguir.

> **En resumen**
>
> - Los datos del mundo real son la información; la evidencia es lo que concluyes después de analizarla bien.
> - Comparar a quien tomó un medicamento con quien no lo tomó suele engañar, porque los médicos no recetan al azar.
> - Los buenos estudios se parecen a un ensayo clínico: población, comparador y momento de inicio definidos antes.
> - Los cursos de Coursera sobre este tema están en inglés y ofrecen certificado de pago.

## Cursos de evidencia del mundo real y farmacoepidemiología

| Curso | Qué aporta | Idioma y nivel | Duración anunciada | Enlace |
|---|---|---|---|---|
| [Real-World Evidence](/curso-de-comparative-effectiveness-and-real-world-evidence), Johns Hopkins | Efectividad de los medicamentos en la práctica | Inglés | 6 horas, 4 módulos | [Ver en Coursera](https://imp.i384100.net/m4byQX) |
| [Drug Utilization](/curso-de-drug-utilization-trends-determinants-and-consequences), Johns Hopkins | Quién usa los medicamentos y con qué consecuencias | Inglés | 7 horas, 4 módulos | [Ver en Coursera](https://imp.i384100.net/7Xx0Yy) |
| [Drug Development and Pharmacoepidemiology](/curso-de-especializacion-drug-development-and-pharmacoepidemiology), Johns Hopkins | Programa de cuatro cursos; incluye los dos anteriores | Inglés, intermedio | 4 semanas a 10 horas | [Ver en Coursera](https://imp.i384100.net/L0rdvM) |
| [Google Data Analytics](/curso-de-certificado-profesional-de-google-data-analytics) | Limpiar, analizar y graficar datos; no trata de salud | Inglés, principiante | 6 meses a 10 horas | [Ver en Coursera](https://imp.i384100.net/VOVDrO) |

Coursera cambió el nombre de los cursos de Johns Hopkins. Ahora aparecen como *Pillar #2: Drug Utilization* y *Pillar #3: Drug Effectiveness*. Si piensas hacer el programa completo, no pagues antes los cursos sueltos.

Otra opción para mirar es la [EHDEN Academy](https://academy.ehden.eu/), una academia en línea en inglés que nació de un proyecto europeo sobre datos de salud. Tiene cursos de herramientas y métodos.

No encontramos un curso completo sobre este tema en español. Si el inglés te frena, empieza por entender los tratamientos que vas a analizar: Edvanta tiene los cursos de [Farmacoterapia de la Diabetes](/curso-de-farmacoterapia-de-la-diabetes) y de [Farmacoterapia de la Hipertensión Arterial](/curso-de-farmacoterapia-de-la-hipertension-arterial). La primera unidad es gratis. Cada curso completo cuesta COP 100.000 en los primeros siete días y COP 143.000 después, con certificado.

## Datos y evidencia: la diferencia que da nombre al tema

La FDA separa los dos conceptos. Los **datos del mundo real** son los que se recogen de forma rutinaria: historias clínicas electrónicas, facturación, registros de enfermedades o dispositivos digitales. La **evidencia del mundo real** es la evidencia clínica que sale de analizarlos [1].

Cada fuente cuenta una parte de la historia:

| Fuente | Te dice | No te dice |
|---|---|---|
| Dispensación | Qué se entregó y cuándo | Si el paciente lo tomó |
| Facturación | Diagnósticos y procedimientos de mucha gente | Presión arterial, peso o síntomas |
| Historia clínica | Resultados y evolución | Lo que ocurrió en otra institución |
| Registro de una enfermedad | Seguimiento detallado | Lo que pasa con quienes no se registraron |

En Colombia existen los registros individuales de prestación de servicios (RIPS) y el sistema SISPRO del Ministerio de Salud. Con ellos se han publicado estudios, por ejemplo sobre la frecuencia de la sarcoidosis [2]. Un análisis del periodo 2004 a 2008 ya advertía que los RIPS son valiosos, pero necesitan mejor cobertura [3].

## El sesgo, con números

Caso ficticio. Quieres saber si el medicamento A causa más hospitalizaciones que el B.

| Grupo | Pacientes | Hospitalizados | Porcentaje |
|---|---|---|---|
| A | 1.000 | 170 | 17 % |
| B | 1.000 | 80 | 8 % |

Parece que A es el doble de peligroso. Antes de escribirlo, separa por gravedad:

| Gravedad | A | B |
|---|---|---|
| Graves | 160 de 800 (20 %) | 40 de 200 (20 %) |
| Leves | 10 de 200 (5 %) | 40 de 800 (5 %) |

Dentro de cada nivel de gravedad, los dos medicamentos son iguales. La diferencia venía de que los médicos daban A a los pacientes más graves. Eso se llama **confusión por indicación** y es una amenaza seria para estos estudios [4].

## Tres decisiones que protegen un estudio

**1. Compara con otro tratamiento, no con «nada».** Un comparador activo es otro medicamento para la misma indicación. Así los dos grupos se parecen más desde el comienzo [4].

**2. Empieza a contar el mismo día para todos.** El diseño de usuarios nuevos sigue a las personas desde que inician el tratamiento y obliga a definir el tiempo cero [5]. Si no lo haces, puede aparecer el *tiempo inmortal*: el paciente «tuvo que estar vivo» para recibir la segunda fórmula, y el medicamento parece mejor de lo que es [6].

**3. Escribe el ensayo que harías si pudieras.** Población, comparador, desenlace y seguimiento, antes de mirar los datos. Eso es emular un ensayo.

### ¿Funciona la emulación?

A veces. Un proyecto comparó 32 ensayos clínicos con estudios hechos en bases de facturación. La correlación entre resultados fue de 0,82. Subió a 0,93 cuando el estudio pudo imitar de cerca al ensayo y bajó a 0,53 cuando no pudo [7].

En cáncer el panorama es menos alentador: entre 20 emulaciones que imitaron un ensayo publicado, la concordancia fue de pobre a aceptable [8]. La lección es clara: no basta tener muchos datos.

## ¿Quién usa esta evidencia?

- **FDA.** Creó en 2018 un marco para evaluar su uso en nuevas indicaciones y en estudios posteriores a la aprobación, después de la ley 21st Century Cures de 2016 [1].
- **EMA.** Su red DARWIN EU reúne unos 40 socios de datos y ha entregado cerca de 110 estudios desde 2022 [9].
- **INVIMA.** La Resolución 2024015321 incluye los estudios poscomercialización, de utilización y farmacoepidemiológicos entre las fuentes de información de seguridad [10].
- **América Latina.** Una revisión en Argentina, Brasil, Chile y Colombia encontró 407 bases de datos. El uso principal era la farmacovigilancia y la investigación académica, con poca presencia en decisiones de cobertura [11].

## Un plan de estudio de seis semanas

1. **Semana 1.** Aprende a leer un estudio observacional. Busca la población, el comparador y el tiempo cero.
2. **Semanas 2 y 3.** Haz el curso *Real-World Evidence*.
3. **Semana 4.** Repite la tabla de gravedad de esta página con números tuyos, en una hoja de cálculo.
4. **Semana 5.** Empieza a manejar datos con la guía de [cursos de Python para farmacia](/articulos/cursos-gratis-python-para-farmacia).
5. **Semana 6.** Lee un artículo de seguridad y escribe media página: qué compararon, qué pudo sesgarlo y si le crees.

Si lo que te interesa son los reportes de eventos adversos, tu camino es la [detección de señales](/articulos/cursos-gratis-deteccion-de-senales).

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Coursera. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Qué es la evidencia del mundo real?

Es la evidencia clínica sobre el uso, los beneficios o los riesgos de un producto médico que se obtiene al analizar datos recogidos en la atención habitual [1].

### ¿Reemplaza a los ensayos clínicos?

No. Los complementa. Es más útil en preguntas de seguridad, utilización y seguimiento a largo plazo, y necesita un diseño cuidadoso para hablar de efecto.

### ¿Hay cursos gratis de evidencia del mundo real?

Los cursos de Coursera de esta lista anuncian certificado de pago. Revisa en cada página si permite ver parte del contenido sin pagar.

### ¿Necesito saber programar?

Para entender y criticar estudios, no. Para hacerlos, sí te conviene aprender Python o R y consultar bases de datos.

### ¿Qué es un puntaje de propensión?

Es la probabilidad calculada de que una persona reciba un tratamiento según sus características. Sirve para comparar pacientes parecidos, pero no corrige lo que nadie midió.

## Siguiente paso

Elige un estudio observacional que hayas visto en redes o en un congreso y hazle tres preguntas: con quién compararon, cuándo empezaron a contar y qué diferencia entre los grupos quedó sin medir. Si no encuentras las respuestas, ya sabes cuánto confiar en él.

## Referencias

1. U.S. Food and Drug Administration. Real-world evidence [Internet]. Silver Spring: FDA; 2026 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/science-research/science-and-research-special-topics/real-world-evidence)
2. Bautista-Vargas MA, Romero-Ocampo AF, Cuestas-Grijalba PA, Serna-Trejos JS, Neira-Ruiz LC, Trujillo-Loaiza D, et al. Prevalence of sarcoidosis in Colombia: An analysis of the Ministry of Health databases. Public Health. 2024;237:198-202. doi: [10.1016/j.puhe.2024.10.011](https://doi.org/10.1016/j.puhe.2024.10.011). PMID: [39442344](https://pubmed.ncbi.nlm.nih.gov/39442344/).
3. Bernal O, Forero JC, Villamil Mdel P, Pino R. \[Data availability and morbidity profile in Colombia\]. Rev Panam Salud Publica. 2012;31(3):181-7. doi: [10.1590/s1020-49892012000300001](https://doi.org/10.1590/s1020-49892012000300001). PMID: [22569691](https://pubmed.ncbi.nlm.nih.gov/22569691/).
4. Sendor R, Stürmer T. Core concepts in pharmacoepidemiology: Confounding by indication and the role of active comparators. Pharmacoepidemiol Drug Saf. 2022;31(3):261-269. doi: [10.1002/pds.5407](https://doi.org/10.1002/pds.5407). PMID: [35019190](https://pubmed.ncbi.nlm.nih.gov/35019190/).
5. Her QL, Rouette J, Young JC, Webster-Clark M, Tazare J. Core Concepts in Pharmacoepidemiology: New-User Designs. Pharmacoepidemiol Drug Saf. 2024;33(12):e70048. doi: [10.1002/pds.70048](https://doi.org/10.1002/pds.70048). PMID: [39586646](https://pubmed.ncbi.nlm.nih.gov/39586646/).
6. Targownik LE, Suissa S. Understanding and Avoiding Immortal-Time Bias in Gastrointestinal Observational Research. Am J Gastroenterol. 2015;110(12):1647-50. doi: [10.1038/ajg.2015.210](https://doi.org/10.1038/ajg.2015.210). PMID: [26323186](https://pubmed.ncbi.nlm.nih.gov/26323186/).
7. Wang SV, Schneeweiss S, Franklin JM, Desai RJ, Feldman W, Garry EM, et al. Emulation of Randomized Clinical Trials With Nonrandomized Database Analyses: Results of 32 Clinical Trials. JAMA. 2023;329(16):1376-1385. doi: [10.1001/jama.2023.4221](https://doi.org/10.1001/jama.2023.4221). PMID: [37097356](https://pubmed.ncbi.nlm.nih.gov/37097356/).
8. Desai RK, Lee G, Chatterjee S, Zhou EJ, Yeung CYL, Tadrous M, et al. Scoping review: Investigating target trial emulation approaches in oncology research. Cancer Epidemiol. 2026;102:103016. doi: [10.1016/j.canep.2026.103016](https://doi.org/10.1016/j.canep.2026.103016). PMID: [41762536](https://pubmed.ncbi.nlm.nih.gov/41762536/).
9. European Medicines Agency. Data Analysis and Real World Interrogation Network (DARWIN EU) [Internet]. Ámsterdam: EMA; 2026 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/about-us/how-we-work/data-regulation-big-data-other-sources/real-world-evidence/data-analysis-real-world-interrogation-network-darwin-eu)
10. Colombia. Instituto Nacional de Vigilancia de Medicamentos y Alimentos (INVIMA). Resolución 2024015321 de 2024, por la cual se establece el reglamento relativo al contenido y periodicidad de los reportes de eventos adversos y los programas de farmacovigilancia para titulares de registro sanitario y fabricantes [Internet]. Diario Oficial 52.731; 18 abr 2024 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_invima_15321_2024.htm)
11. Justo N, Espinoza MA, Ratto B, Nicholson M, Rosselli D, Ovcinnikova O, et al. Real-World Evidence in Healthcare Decision Making: Global Trends and Case Studies From Latin America. Value Health. 2019;22(6):739-749. doi: [10.1016/j.jval.2019.01.014](https://doi.org/10.1016/j.jval.2019.01.014). PMID: [31198192](https://pubmed.ncbi.nlm.nih.gov/31198192/).
