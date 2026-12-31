/**
 * ============================================================
 *  NOTICIAS DEL PAQUETE REESCRITAS CON CONTENIDO PROPIO
 *
 *  Las 100 noticias del paquete del 31-oct-2026 compartían buena parte
 *  del texto entre sí y quedaron en noindex (indexabilidad.js). El
 *  9 de noviembre de 2026 se reescribieron una por una, verificadas
 *  contra la alerta o el comunicado oficial, las que valían la pena:
 *
 *  - 15 del INVIMA, en /articulos/articulos_edvanta/noticias-invima/
 *  - 20 internacionales (FDA, EMA, MHRA y Anvisa), en
 *    /articulos/articulos_edvanta/noticias-internacionales/
 *
 *  Cada una explica qué dice la fuente, por qué importa, qué debe hacer
 *  cada actor, qué significa para Colombia y cómo reportar.
 *
 *  articulos.js aplica estos datos sobre la noticia original:
 *  `contenidoPropio: true` la devuelve al índice. El paquete original
 *  (noticiasFarmaceuticas.js) no se toca, porque se genera aparte.
 *  Fechas corregidas con la fuente: Pumpkin Seed Oil y Flexacil (21-oct),
 *  Ethiopian Black Seed Oil (14-oct), implantes hormonales de la Anvisa
 *  (13-oct), gotas oftálmicas falsificadas (16-oct), biosimilares (13-oct)
 *  y cannabis (22-jul, actualizada el 13-oct).
 * ============================================================
 */
import { NOTICIAS_FARMACEUTICAS } from './noticiasFarmaceuticas.js';

export const NOTICIAS_REESCRITAS = {
  // ── INVIMA ──
  'invima-comunica-riesgo-de-nefropatia-asociada-a-anticoagulantes-orales': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-comunica-riesgo-de-nefropatia-asociada-a-anticoagulantes-orales.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Anticoagulantes orales y nefropatía: alerta del INVIMA',
    seoDescription: 'El INVIMA advierte que los anticoagulantes orales pueden dañar el riñón. Señales de alarma, quién tiene más riesgo y seguimiento farmacéutico.',
    description: 'El INVIMA advierte que los anticoagulantes orales pueden dañar el riñón. Señales de alarma, quién tiene más riesgo y seguimiento farmacéutico.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-advierte-sobre-encefalopatia-hiperamonemica-asociada-a-sunitinib': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-advierte-sobre-encefalopatia-hiperamonemica-asociada-a-sunitinib.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Sunitinib y encefalopatía hiperamonémica: alerta INVIMA',
    seoDescription: 'El sunitinib puede elevar el amonio y causar confusión o coma. Cuándo medirlo, cinco casos publicados y farmacovigilancia para químicos farmacéuticos.',
    description: 'El sunitinib puede elevar el amonio y causar confusión o coma. Cuándo medirlo, cinco casos publicados y farmacovigilancia para químicos farmacéuticos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-alerta-por-falsificacion-de-darzalex-sc-del-lote-pjs0c02': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-alerta-por-falsificacion-de-darzalex-sc-del-lote-pjs0c02.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Darzalex SC falsificado, lote PJS0C02: cómo reconocerlo',
    seoDescription: 'Alerta sanitaria 368-2026: siete diferencias para reconocer las unidades falsificadas de Darzalex SC 120 mg/mL y qué hacer si las recibió.',
    description: 'Alerta sanitaria 368-2026: siete diferencias para reconocer las unidades falsificadas de Darzalex SC 120 mg/mL y qué hacer si las recibió.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-alerta-sobre-suplementos-dietarios-sin-registro-sanitario': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-alerta-sobre-suplementos-dietarios-sin-registro-sanitario.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: '14 suplementos sin registro sanitario: alerta del INVIMA',
    seoDescription: 'Lista de los 14 productos de la alerta 331-2026 del INVIMA y un control de compra en cinco pasos para droguerías, con lo que debe preguntar al paciente.',
    description: 'Lista de los 14 productos de la alerta 331-2026 del INVIMA y un control de compra en cinco pasos para droguerías, con lo que debe preguntar al paciente.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-publica-alerta-sobre-pumpkin-seed-oil-hair-bond-softgels': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-publica-alerta-sobre-pumpkin-seed-oil-hair-bond-softgels.md',
    date: '2026-10-21',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Pumpkin Seed Oil-Hair Bond sin registro: alerta del INVIMA',
    seoDescription: 'Pumpkin Seed Oil-Hair Bond se vende para la caída del cabello sin registro INVIMA. Qué dice la alerta, qué evidencia tiene el aceite y cuándo remitir.',
    description: 'Pumpkin Seed Oil-Hair Bond se vende para la caída del cabello sin registro INVIMA. Qué dice la alerta, qué evidencia tiene el aceite y cuándo remitir.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-advierte-que-dialux-se-comercializa-ilegalmente-como-suplemento': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-advierte-que-dialux-se-comercializa-ilegalmente-como-suplemento.md',
    updated: '2026-12-12',
    readingTime: '8 min',
    seoTitle: 'Dialux para el azúcar no tiene registro: alerta del INVIMA',
    seoDescription: 'Alerta 357-2026: Dialux se vende como suplemento para controlar el azúcar sin registro sanitario. Qué dice la norma, riesgos y qué hacer si lo usas.',
    description: 'Alerta 357-2026: Dialux se vende como suplemento para controlar el azúcar sin registro sanitario. Qué dice la norma, riesgos y qué hacer si lo usas.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-alerta-sobre-flexacil-ultra-6-ch-en-capsulas': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-alerta-sobre-flexacil-ultra-6-ch-en-capsulas.md',
    date: '2026-10-21',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Flexacil Ultra 6 CH sin registro sanitario: alerta INVIMA',
    seoDescription: 'Flexacil Ultra 6 CH no tiene registro sanitario. Qué significa 6 CH, cuándo es legal un homeopático oficinal en Colombia y qué hacer si lo tomas.',
    description: 'Flexacil Ultra 6 CH no tiene registro sanitario. Qué significa 6 CH, cuándo es legal un homeopático oficinal en Colombia y qué hacer si lo tomas.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-alerta-sobre-ethiopian-black-seed-oil': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-alerta-sobre-ethiopian-black-seed-oil.md',
    date: '2026-10-14',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Ethiopian Black Seed Oil sin registro: alerta del INVIMA',
    seoDescription: 'Ethiopian Black Seed Oil se vende sin registro sanitario. Qué dice el INVIMA, con qué medicamentos interactúa la semilla negra y qué hacer.',
    description: 'Ethiopian Black Seed Oil se vende sin registro sanitario. Qué dice el INVIMA, con qué medicamentos interactúa la semilla negra y qué hacer.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-alerta-por-buscapina-compositum-nf-falsificada-del-lote-f0537a': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-alerta-por-buscapina-compositum-nf-falsificada-del-lote-f0537a.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Buscapina Compositum NF falsificada, lote F0537A: INVIMA',
    seoDescription: 'El INVIMA alerta por Buscapina Compositum NF falsificada, lote F0537A. Mira las fechas que la delatan, qué hacer si ya la tomaste y dónde reportar.',
    description: 'El INVIMA alerta por Buscapina Compositum NF falsificada, lote F0537A. Mira las fechas que la delatan, qué hacer si ya la tomaste y dónde reportar.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-emite-alerta-sanitaria-sobre-shape-1tm-tablet': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-emite-alerta-sanitaria-sobre-shape-1tm-tablet.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Shape 1TM Tablet sin registro sanitario: alerta del INVIMA',
    seoDescription: 'El INVIMA alertó sobre Shape 1TM Tablet: promete bajar de peso y prevenir la diabetes sin registro. Señales para reconocerlo y qué hace la droguería.',
    description: 'El INVIMA alertó sobre Shape 1TM Tablet: promete bajar de peso y prevenir la diabetes sin registro. Señales para reconocerlo y qué hace la droguería.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-crea-ruta-prioritaria-para-donaciones-internacionales-durante-el-desastre-nacional': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-crea-ruta-prioritaria-para-donaciones-internacionales-durante-el-desastre-nacional.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Donaciones internacionales por desastre: ruta del INVIMA',
    seoDescription: 'Cómo autorizar donaciones internacionales de medicamentos ante el INVIMA en 24 horas: documentos, vida útil mínima y control para químicos farmacéuticos.',
    description: 'Cómo autorizar donaciones internacionales de medicamentos ante el INVIMA en 24 horas: documentos, vida útil mínima y control para químicos farmacéuticos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'colombia-registra-en-promedio-10-614-reportes-mensuales-relacionados-con-medicamentos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/colombia-registra-en-promedio-10-614-reportes-mensuales-relacionados-con-medicamentos.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: '10.614 reportes al mes: farmacovigilancia en Colombia',
    seoDescription: 'Colombia recibe 10.614 reportes mensuales de problemas con medicamentos. Qué significa, plazos de 72 horas y 15 días, y cómo hacer un reporte útil.',
    description: 'Colombia recibe 10.614 reportes mensuales de problemas con medicamentos. Qué significa, plazos de 72 horas y 15 días, y cómo hacer un reporte útil.',
    autor: 'Equipo editorial de Edvanta'
  },
  'onac-recomienda-mantener-la-acreditacion-de-los-laboratorios-del-invima': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/onac-recomienda-mantener-la-acreditacion-de-los-laboratorios-del-invima.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Laboratorios del INVIMA: ONAC recomienda la acreditación',
    seoDescription: 'ONAC mantuvo la acreditación 13-LAB-034 de los laboratorios del INVIMA: siete grupos, ensayos del alcance y claves de lectura para químicos farmacéuticos.',
    description: 'ONAC mantuvo la acreditación 13-LAB-034 de los laboratorios del INVIMA: siete grupos, ensayos del alcance y claves de lectura para químicos farmacéuticos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-precisa-la-implementacion-del-ctd-para-medicamentos-quimicos-y-biologicos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-precisa-la-implementacion-del-ctd-para-medicamentos-quimicos-y-biologicos.md',
    updated: '2026-12-12',
    readingTime: '8 min',
    seoTitle: 'Formato CTD en el INVIMA: ruta para químicos y biológicos',
    seoDescription: 'El INVIMA implementará el CTD de forma gradual (Circular 1000-017-2026): qué cambió en la Oficina Virtual, los 5 módulos del ICH y cómo prepararse.',
    description: 'El INVIMA implementará el CTD de forma gradual (Circular 1000-017-2026): qué cambió en la Oficina Virtual, los 5 módulos del ICH y cómo prepararse.',
    autor: 'Equipo editorial de Edvanta'
  },
  'invima-abre-consulta-para-actualizar-su-comision-revisora': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-invima/invima-abre-consulta-para-actualizar-su-comision-revisora.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Comisión Revisora del INVIMA: qué cambiaría con la reforma',
    seoDescription: 'Nuevas reglas para la Comisión Revisora del INVIMA: qué trámites de medicamentos pasarían a la Dirección, perfiles de expertos y qué falta por publicar.',
    description: 'Nuevas reglas para la Comisión Revisora del INVIMA: qué trámites de medicamentos pasarían a la Dirección, perfiles de expertos y qué falta por publicar.',
    autor: 'Equipo editorial de Edvanta'
  },
  // ── Internacionales ──
  'anvisa-aprueba-cinco-nuevas-plumas-de-agonistas-glp-1': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aprueba-cinco-nuevas-plumas-de-agonistas-glp-1.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Anvisa aprueba 5 plumas de liraglutida y semaglutida',
    seoDescription: 'Cinco plumas de liraglutida y semaglutida aprobadas en Brasil en octubre de 2026: marcas, indicación, riesgos y qué revisa el farmacéutico en Colombia.',
    description: 'Cinco plumas de liraglutida y semaglutida aprobadas en Brasil en octubre de 2026: marcas, indicación, riesgos y qué revisa el farmacéutico en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-suspende-implantes-hormonales-irregulares-y-ordena-aprehension-de-tirzepatida': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-suspende-implantes-hormonales-irregulares-y-ordena-aprehension-de-tirzepatida.md',
    date: '2026-10-13',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Implantes hormonales y tirzepatida: qué suspendió Anvisa',
    seoDescription: 'Implantes sin prueba de esterilidad y tirzepatida magistral decomisada: qué ordenó la Anvisa y cuándo un preparado magistral es legal en Colombia.',
    description: 'Implantes sin prueba de esterilidad y tirzepatida magistral decomisada: qué ordenó la Anvisa y cuándo un preparado magistral es legal en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-prohibe-plumas-de-tirzepatida-y-retatrutida-sin-registro': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-prohibe-plumas-de-tirzepatida-y-retatrutida-sin-registro.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Plumas de tirzepatida y retatrutida sin registro: Anvisa',
    seoDescription: 'La retatrutida no tiene registro en ningún país. Qué prohibió la Anvisa, 16 casos de intoxicación publicados y qué está aprobado en Colombia.',
    description: 'La retatrutida no tiene registro en ningún país. Qué prohibió la Anvisa, 16 casos de intoxicación publicados y qué está aprobado en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-foundayo-orforglipron-oral-para-obesidad-y-diabetes-tipo-2': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-foundayo-orforglipron-oral-para-obesidad-y-diabetes-tipo-2.md',
    updated: '2026-12-12',
    readingTime: '8 min',
    seoTitle: 'Foundayo (orforglipron): la EMA recomienda el GLP-1 oral',
    seoDescription: 'La EMA recomendó Foundayo (orforglipron), un GLP-1 en tableta diaria para peso y diabetes tipo 2. Resultados, efectos adversos y su estado en Colombia.',
    description: 'La EMA recomendó Foundayo (orforglipron), un GLP-1 en tableta diaria para peso y diabetes tipo 2. Resultados, efectos adversos y su estado en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-incauta-plumas-falsificadas-para-perdida-de-peso-valoradas-en-dos-millones-de-libras': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-incauta-plumas-falsificadas-para-perdida-de-peso-valoradas-en-dos-millones-de-libras.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'MHRA incauta 12.000 plumas falsas para bajar de peso',
    seoDescription: 'Reino Unido incautó más de 12.000 plumas falsas para bajar de peso. Qué halló la MHRA y qué debe revisar una droguería en Colombia antes de comprar.',
    description: 'Reino Unido incautó más de 12.000 plumas falsas para bajar de peso. Qué halló la MHRA y qué debe revisar una droguería en Colombia antes de comprar.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-aprueba-insulina-icodec-semanal-para-pacientes-pediatricos-con-diabetes-tipo-2': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-aprueba-insulina-icodec-semanal-para-pacientes-pediatricos-con-diabetes-tipo-2.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Awiqli: la FDA aprueba insulina semanal para niños',
    seoDescription: 'La FDA aprobó Awiqli, insulina semanal, desde los 10 años en diabetes tipo 2. Evidencia, riesgo de hipoglucemia, errores de dosis y Colombia.',
    description: 'La FDA aprobó Awiqli, insulina semanal, desde los 10 años en diabetes tipo 2. Evidencia, riesgo de hipoglucemia, errores de dosis y Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-autoriza-insulina-efsitora-alfa-semanal-para-diabetes-tipo-2': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-autoriza-insulina-efsitora-alfa-semanal-para-diabetes-tipo-2.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Onswik: insulina semanal autorizada en el Reino Unido',
    seoDescription: 'Efsitora alfa semanal: qué autorizó la MHRA, resultados QWINT, riesgos, controles al dispensar para químicos farmacéuticos y situación en Colombia.',
    description: 'Efsitora alfa semanal: qué autorizó la MHRA, resultados QWINT, riesgos, controles al dispensar para químicos farmacéuticos y situación en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-aclara-que-suplementos-no-tratan-resistencia-a-la-insulina': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aclara-que-suplementos-no-tratan-resistencia-a-la-insulina.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Suplementos no tratan la resistencia a la insulina: Anvisa',
    seoDescription: 'Anvisa recordó que ningún suplemento trata la resistencia a la insulina. Qué dicen los estudios de berberina, magnesio e inositol y la norma en Colombia.',
    description: 'Anvisa recordó que ningún suplemento trata la resistencia a la insulina. Qué dicen los estudios de berberina, magnesio e inositol y la norma en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-prohibe-lotes-falsificados-de-keytruda': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-prohibe-lotes-falsificados-de-keytruda.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Keytruda falsificado: la Anvisa decomisa dos lotes',
    seoDescription: 'La Anvisa decomisó dos lotes de Keytruda por sospecha de falsificación. Alertas previas del INVIMA y controles para farmacia oncológica en Colombia.',
    description: 'La Anvisa decomisó dos lotes de Keytruda por sospecha de falsificación. Alertas previas del INVIMA y controles para farmacia oncológica en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-ordena-aprehension-de-lote-falsificado-de-toxina-botulinica': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-ordena-aprehension-de-lote-falsificado-de-toxina-botulinica.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Dysport falsificado: cómo reconocer el lote 025155',
    seoDescription: 'La Anvisa decomisó el lote 025155 de Dysport. Diferencias con el original, señales de botulismo y controles al recibir toxina botulínica en Colombia.',
    description: 'La Anvisa decomisó el lote 025155 de Dysport. Diferencias con el original, señales de botulismo y controles al recibir toxina botulínica en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-informa-sobre-versiones-falsificadas-de-gotas-oftalmicas': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-informa-sobre-versiones-falsificadas-de-gotas-oftalmicas.md',
    date: '2026-10-16',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Gotas para los ojos falsificadas: alerta de la FDA',
    seoDescription: 'La FDA halló bacterias en cinco gotas oftálmicas falsas de Ocusan y manzanilla. Cómo reconocerlas, síntomas de alarma y qué revisar en Colombia.',
    description: 'La FDA halló bacterias en cinco gotas oftálmicas falsas de Ocusan y manzanilla. Cómo reconocerlas, síntomas de alarma y qué revisar en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-detecta-diclofenaco-y-dexametasona-no-declarados-en-rx7-articulaciones': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-detecta-diclofenaco-y-dexametasona-no-declarados-en-rx7-articulaciones.md',
    updated: '2026-12-12',
    readingTime: '8 min',
    seoTitle: 'RX7 Articulaciones tiene diclofenaco y dexametasona ocultos',
    seoDescription: 'La FDA halló diclofenaco y dexametasona ocultos en RX7 Articulaciones. Riesgos, cómo suspenderlo y las 19 alertas de 2026 sobre productos para el dolor.',
    description: 'La FDA halló diclofenaco y dexametasona ocultos en RX7 Articulaciones. Riesgos, cómo suspenderlo y las 19 alertas de 2026 sobre productos para el dolor.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-desmiente-que-la-ivermectina-cure-el-cancer': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-desmiente-que-la-ivermectina-cure-el-cancer.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'La ivermectina no cura el cáncer, aclara la Anvisa',
    seoDescription: 'No hay ensayos en personas que demuestren que la ivermectina cure el cáncer. Qué estudios existen, cuál fue retractado y cómo responder en la droguería.',
    description: 'No hay ensayos en personas que demuestren que la ivermectina cure el cáncer. Qué estudios existen, cuál fue retractado y cómo responder en la droguería.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-refuerza-informacion-de-seguridad-de-antidepresivos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-refuerza-informacion-de-seguridad-de-antidepresivos.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Antidepresivos: nuevas advertencias en el Reino Unido',
    seoDescription: 'La MHRA reforzó la información sobre ideas suicidas y disfunción sexual persistente (PSSD) con antidepresivos. Por qué no debe suspenderlos solo.',
    description: 'La MHRA reforzó la información sobre ideas suicidas y disfunción sexual persistente (PSSD) con antidepresivos. Por qué no debe suspenderlos solo.',
    autor: 'Equipo editorial de Edvanta'
  },
  'prac-inicia-revision-de-deanxit-por-efectos-neurologicos-y-psiquiatricos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/prac-inicia-revision-de-deanxit-por-efectos-neurologicos-y-psiquiatricos.md',
    updated: '2026-12-12',
    readingTime: '8 min',
    seoTitle: 'Deanxit en revisión en Europa por efectos neurológicos',
    seoDescription: 'El PRAC revisa Deanxit (flupentixol y melitraceno) por temblores, rigidez y problemas de memoria. Estado al 12-dic, qué pasa en Colombia y qué hacer.',
    description: 'El PRAC revisa Deanxit (flupentixol y melitraceno) por temblores, rigidez y problemas de memoria. Estado al 12-dic, qué pasa en Colombia y qué hacer.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-publica-plan-para-implementar-ich-e8-r1-e-ich-e6-r3': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-publica-plan-para-implementar-ich-e8-r1-e-ich-e6-r3.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'ICH E6(R3) y E8(R1): el plan de Brasil para adoptarlas',
    seoDescription: 'La Anvisa aplicará ICH E8(R1) y las buenas prácticas clínicas E6(R3) desde el 1 de agosto de 2027. Cronograma y tareas para centros en Colombia.',
    description: 'La Anvisa aplicará ICH E8(R1) y las buenas prácticas clínicas E6(R3) desde el 1 de agosto de 2027. Cronograma y tareas para centros en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-finaliza-guia-e2b-r3-para-transmision-electronica-de-reportes-de-seguridad': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-finaliza-guia-e2b-r3-para-transmision-electronica-de-reportes-de-seguridad.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'E2B(R3) ya es obligatorio para enviar reportes ICSR a la FDA',
    seoDescription: 'E2B(R3) es obligatorio para enviar ICSR a la FDA desde el 1 de octubre de 2026. Calendario, excepciones y plazos del INVIMA para químicos farmacéuticos.',
    description: 'E2B(R3) es obligatorio para enviar ICSR a la FDA desde el 1 de octubre de 2026. Calendario, excepciones y plazos del INVIMA para químicos farmacéuticos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-finaliza-guia-sobre-cambios-posaprobacion-de-biosimilares': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-finaliza-guia-sobre-cambios-posaprobacion-de-biosimilares.md',
    date: '2026-10-13',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Biosimilares: guía final de la FDA sobre cambios',
    seoDescription: 'Qué datos de comparabilidad pide la guía final de la FDA para cambiar la fabricación de un biosimilar y cómo se clasifican esos cambios en Colombia.',
    description: 'Qué datos de comparabilidad pide la guía final de la FDA para cambiar la fabricación de un biosimilar y cómo se clasifican esos cambios en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-publica-preguntas-y-respuestas-sobre-productos-de-cannabis': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-publica-preguntas-y-respuestas-sobre-productos-de-cannabis.md',
    date: '2026-07-22',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Cannabis medicinal en Brasil: preguntas de la Anvisa',
    seoDescription: 'Qué fórmulas, vías y publicidad admite la norma brasileña de cannabis medicinal, y qué cambió en Colombia con el Decreto 1138 de 2025 para farmacéuticos.',
    description: 'Qué fórmulas, vías y publicidad admite la norma brasileña de cannabis medicinal, y qué cambió en Colombia con el Decreto 1138 de 2025 para farmacéuticos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-respalda-cambio-de-nyxoid-a-dispensacion-sin-receta': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-respalda-cambio-de-nyxoid-a-dispensacion-sin-receta.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Naloxona nasal sin receta: la EMA respalda el cambio',
    seoDescription: 'Europa aprobó vender sin receta la naloxona nasal Nyxoid. Qué cambia, sus límites y qué debe saber el químico farmacéutico en Colombia, sin registro aún.',
    description: 'Europa aprobó vender sin receta la naloxona nasal Nyxoid. Qué cambia, sus límites y qué debe saber el químico farmacéutico en Colombia, sin registro aún.',
    autor: 'Equipo editorial de Edvanta'
  },

  // ── Lote 3 (12-nov-2026): las que ya traían impresiones en Search
  // Console (pritelivir, Ort-Flx, Anktiva, Mynzepli) y cuatro alertas de
  // productos con ingredientes ocultos o falsificados. Verificadas contra
  // la fuente oficial el 12-nov-2026.
  'fda-aprueba-pritelivir-para-lesiones-por-herpes-simple-resistente': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-aprueba-pritelivir-para-lesiones-por-herpes-simple-resistente.md',
    updated: '2026-12-12',
    readingTime: '8 min',
    seoTitle: 'Pritelivir (Hovilpri): para qué sirve y aprobación FDA',
    seoDescription: 'La FDA aprobó el pritelivir (Hovilpri) para herpes simple que no responde al aciclovir en inmunocomprometidos. Evidencia, dosis, interacciones y Colombia.',
    description: 'La FDA aprobó el pritelivir (Hovilpri) para herpes simple que no responde al aciclovir en inmunocomprometidos. Evidencia, dosis, interacciones y Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-detecta-tres-farmacos-no-declarados-en-ort-flx': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-detecta-tres-farmacos-no-declarados-en-ort-flx.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Ort-Flx: la FDA halla diclofenaco y dexametasona ocultos',
    seoDescription: 'Ort-Flx contiene diclofenaco, dexametasona y metocarbamol sin declararlos. Riesgos, por qué no suspenderlo de golpe y qué hacer en la droguería.',
    description: 'Ort-Flx contiene diclofenaco, dexametasona y metocarbamol sin declararlos. Riesgos, por qué no suspenderlo de golpe y qué hacer en la droguería.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-amplia-indicacion-de-nogapendekin-alfa-inbakicept-en-cancer-de-vejiga': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-amplia-indicacion-de-nogapendekin-alfa-inbakicept-en-cancer-de-vejiga.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Anktiva (nogapendekin alfa): nueva indicación en vejiga',
    seoDescription: 'La FDA amplió Anktiva más BCG al cáncer de vejiga papilar de alto grado. Resultados, límites del estudio, riesgos y situación en Colombia.',
    description: 'La FDA amplió Anktiva más BCG al cáncer de vejiga papilar de alto grado. Resultados, límites del estudio, riesgos y situación en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-retira-lotes-de-mynzepli-40-mg-ml': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-retira-lotes-de-mynzepli-40-mg-ml.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Mynzepli (aflibercept): la MHRA retira dos lotes',
    seoDescription: 'La MHRA retiró dos lotes de Mynzepli por el apoyo para dedos de la jeringa. Qué enseña a los químicos farmacéuticos sobre calidad y retiros.',
    description: 'La MHRA retiró dos lotes de Mynzepli por el apoyo para dedos de la jeringa. Qué enseña a los químicos farmacéuticos sobre calidad y retiros.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-advierte-sobre-ingrediente-oculto-en-demograss-premier': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-advierte-sobre-ingrediente-oculto-en-demograss-premier.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Demograss Premier: la FDA halla fenolftaleína oculta',
    seoDescription: 'La FDA halló fenolftaleína sin declarar en demograss Premier, vendido para bajar de peso. Qué riesgo tiene y qué hacer si un paciente lo está tomando.',
    description: 'La FDA halló fenolftaleína sin declarar en demograss Premier, vendido para bajar de peso. Qué riesgo tiene y qué hacer si un paciente lo está tomando.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-aclara-que-ashwagandha-no-tiene-registro-como-suplemento-en-brasil': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aclara-que-ashwagandha-no-tiene-registro-como-suplemento-en-brasil.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Ashwagandha: la Anvisa la prohíbe como suplemento',
    seoDescription: 'Por qué la Anvisa prohíbe la ashwagandha, qué daños al hígado se han reportado, con qué interactúa y qué debe preguntar el farmacéutico en Colombia.',
    description: 'Por qué la Anvisa prohíbe la ashwagandha, qué daños al hígado se han reportado, con qué interactúa y qué debe preguntar el farmacéutico en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-prohibe-tiras-de-glucemia-accu-chek-identificadas-en-la-medida': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-prohibe-tiras-de-glucemia-accu-chek-identificadas-en-la-medida.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Tiras Accu-Chek irregulares: alerta de la Anvisa',
    seoDescription: 'Anvisa prohibió tiras Accu-Chek Active vendidas en dos anuncios de Amazon. Cómo reconocer una tira dudosa y qué hacer en la droguería en Colombia.',
    description: 'Anvisa prohibió tiras Accu-Chek Active vendidas en dos anuncios de Amazon. Cómo reconocer una tira dudosa y qué hacer en la droguería en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-advierte-sobre-ingredientes-ocultos-en-10-day-forecast': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-advierte-sobre-ingredientes-ocultos-en-10-day-forecast.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: '10 Day Forecast: sildenafil y acetaminofén ocultos',
    seoDescription: 'La FDA advierte que 10 Day Forecast, vendido para el desempeño sexual, contiene sildenafil y acetaminofén sin declarar. Riesgos y qué hacer.',
    description: 'La FDA advierte que 10 Day Forecast, vendido para el desempeño sexual, contiene sildenafil y acetaminofén sin declarar. Riesgos y qué hacer.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-aprueba-deuruxolitinib-para-alopecia-areata-grave': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-aprueba-deuruxolitinib-para-alopecia-areata-grave.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Deuruxolitinib: la MHRA lo aprueba para alopecia areata',
    seoDescription: 'Qué es el deuruxolitinib, cuánto cabello se recupera en la alopecia areata grave, sus advertencias graves, interacciones y qué pasa en Colombia.',
    description: 'Qué es el deuruxolitinib, cuánto cabello se recupera en la alopecia areata grave, sus advertencias graves, interacciones y qué pasa en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-amplia-casgevy-a-ninos-desde-cinco-anos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-amplia-casgevy-a-ninos-desde-cinco-anos.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Casgevy: la MHRA lo amplía a niños desde los 5 años',
    seoDescription: 'El Reino Unido autorizó Casgevy desde los 5 años para anemia falciforme y beta talasemia. Resultados, riesgos graves y qué significa para Colombia.',
    description: 'El Reino Unido autorizó Casgevy desde los 5 años para anemia falciforme y beta talasemia. Resultados, riesgos graves y qué significa para Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-aprueba-evrysdi-go-para-atrofia-muscular-espinal': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aprueba-evrysdi-go-para-atrofia-muscular-espinal.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Evrysdi Go: Anvisa aprueba risdiplam en comprimidos',
    seoDescription: 'Risdiplam en tableta, aprobado en Brasil desde los 2 años y 20 kg. Cómo se toma, qué resultados tiene y qué presentación hay en Colombia.',
    description: 'Risdiplam en tableta, aprobado en Brasil desde los 2 años y 20 kg. Cómo se toma, qué resultados tiene y qué presentación hay en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-aprueba-nuevo-tratamiento-oral-para-psoriasis-en-placas': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-aprueba-nuevo-tratamiento-oral-para-psoriasis-en-placas.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Icotrokinra: la MHRA aprueba una tableta para psoriasis',
    seoDescription: 'El icotrokinra es una tableta diaria para la psoriasis en placas moderada a grave. Dónde está aprobada, qué tan bien funciona, riesgos y Colombia.',
    description: 'El icotrokinra es una tableta diaria para la psoriasis en placas moderada a grave. Dónde está aprobada, qué tan bien funciona, riesgos y Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-autoriza-plozasiran-para-sindrome-de-quilomicronemia-familiar': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-autoriza-plozasiran-para-sindrome-de-quilomicronemia-familiar.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Plozasiran: la MHRA lo autoriza para quilomicronemia',
    seoDescription: 'Plozasiran baja los triglicéridos en la quilomicronemia familiar. Resultados, efectos adversos y qué medicamento está registrado en Colombia.',
    description: 'Plozasiran baja los triglicéridos en la quilomicronemia familiar. Resultados, efectos adversos y qué medicamento está registrado en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-daraxonrasib-para-cancer-pancreatico-metastasico': {
    title: 'Europa autoriza daraxonrasib para el cáncer de páncreas metastásico',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-daraxonrasib-para-cancer-pancreatico-metastasico.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Daraxonrasib (Rasonque) en cáncer de páncreas',
    seoDescription: 'Europa autorizó daraxonrasib para cáncer de páncreas metastásico. Supervivencia, toxicidad en piel y boca, interacciones y situación en Colombia.',
    description: 'Europa autorizó daraxonrasib para cáncer de páncreas metastásico. Supervivencia, toxicidad en piel y boca, interacciones y situación en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-aprueba-sugemalimab-para-primera-linea-de-cancer-de-pulmon-metastasico': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aprueba-sugemalimab-para-primera-linea-de-cancer-de-pulmon-metastasico.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Sugemalimab en cáncer de pulmón: qué aprobó Brasil',
    seoDescription: 'Cejemly con quimioterapia: supervivencia a 4 años, límites del estudio y por qué se exige perfil molecular. Qué hay registrado en Colombia en su clase.',
    description: 'Cejemly con quimioterapia: supervivencia a 4 años, límites del estudio y por qué se exige perfil molecular. Qué hay registrado en Colombia en su clase.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-aprueba-telisotuzumab-vedotina-para-cancer-de-pulmon-c-met-alto': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aprueba-telisotuzumab-vedotina-para-cancer-de-pulmon-c-met-alto.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Telisotuzumab vedotina: a quién sirve y qué vigilar',
    seoDescription: 'Emrelis en cáncer de pulmón con c-Met alto: tasa de respuesta, neuropatía, daño pulmonar y ocular. Qué hay registrado hoy en Colombia y qué preparar.',
    description: 'Emrelis en cáncer de pulmón con c-Met alto: tasa de respuesta, neuropatía, daño pulmonar y ocular. Qué hay registrado hoy en Colombia y qué preparar.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-aprueba-nuevo-medicamento-para-enfermedad-de-fabry': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aprueba-nuevo-medicamento-para-enfermedad-de-fabry.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Elfabrio para Fabry: aprobado en Brasil y en Colombia',
    seoDescription: 'Brasil aprobó pegunigalsidasa alfa en octubre de 2026, pero en Colombia ya tenía registro INVIMA. Opciones, evidencia y qué vigilar en la infusión.',
    description: 'Brasil aprobó pegunigalsidasa alfa en octubre de 2026, pero en Colombia ya tenía registro INVIMA. Opciones, evidencia y qué vigilar en la infusión.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-aprueba-tratamiento-para-enfermedad-injerto-contra-huesped': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-aprueba-tratamiento-para-enfermedad-injerto-contra-huesped.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Axatilimab en injerto contra huésped: qué debe saber',
    seoDescription: 'Brasil aprobó Niktimvo para la enfermedad injerto contra huésped crónica. Dosis que mejor funcionó, controles de laboratorio y opciones registradas aquí.',
    description: 'Brasil aprobó Niktimvo para la enfermedad injerto contra huésped crónica. Dosis que mejor funcionó, controles de laboratorio y opciones registradas aquí.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-aprueba-nueva-gota-oftalmica-sin-prescripcion-para-enrojecimiento-ocular': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-aprueba-nueva-gota-oftalmica-sin-prescripcion-para-enrojecimiento-ocular.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Brytly: la FDA aprueba gotas de venta libre para ojo rojo',
    seoDescription: 'La FDA aprobó Brytly, apraclonidina al 0,125 %, primera gota de venta libre con este activo para el ojo rojo. Cómo se usa y cuándo consultar.',
    description: 'La FDA aprobó Brytly, apraclonidina al 0,125 %, primera gota de venta libre con este activo para el ojo rojo. Cómo se usa y cuándo consultar.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-aprueba-triheptanoina-para-trastornos-hereditarios-de-oxidacion': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-aprueba-triheptanoina-para-trastornos-hereditarios-de-oxidacion.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Triheptanoína: la MHRA aprueba Dojolvi',
    seoDescription: 'La MHRA aprobó la triheptanoína (Dojolvi) para trastornos de oxidación de ácidos grasos de cadena larga en adultos y niños. Qué son y qué cambia.',
    description: 'La MHRA aprobó la triheptanoína (Dojolvi) para trastornos de oxidación de ácidos grasos de cadena larga en adultos y niños. Qué son y qué cambia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-aprueba-catumaxomab-para-ascitis-maligna': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-aprueba-catumaxomab-para-ascitis-maligna.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Catumaxomab: la MHRA lo aprueba para ascitis maligna',
    seoDescription: 'La MHRA autorizó el catumaxomab (Korjuny) para la ascitis maligna: en el estudio, 46 días de supervivencia sin punciones frente a 11.',
    description: 'La MHRA autorizó el catumaxomab (Korjuny) para la ascitis maligna: en el estudio, 46 días de supervivencia sin punciones frente a 11.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-retira-un-lote-de-lercanidipino-por-mezcla-de-concentraciones': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-retira-un-lote-de-lercanidipino-por-mezcla-de-concentraciones.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Lercanidipino: retiran un lote por mezcla de 10 y 20 mg',
    seoDescription: 'La MHRA retiró el lote M2510877 de lercanidipino de 10 mg porque una caja traía un blíster de 20 mg. Riesgos y qué deben revisar los pacientes.',
    description: 'La MHRA retiró el lote M2510877 de lercanidipino de 10 mg porque una caja traía un blíster de 20 mg. Riesgos y qué deben revisar los pacientes.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-aprueba-talazoparib-con-enzalutamida-en-cancer-de-prostata-hrr-mutado': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-aprueba-talazoparib-con-enzalutamida-en-cancer-de-prostata-hrr-mutado.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Talazoparib con enzalutamida: la FDA lo aprueba',
    seoDescription: 'La FDA aprobó talazoparib (Talzenna) con enzalutamida para cáncer de próstata metastásico con mutaciones HRR: redujo a la mitad el riesgo de progresión.',
    description: 'La FDA aprobó talazoparib (Talzenna) con enzalutamida para cáncer de próstata metastásico con mutaciones HRR: redujo a la mitad el riesgo de progresión.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-aprueba-atezolizumab-adyuvante-para-cancer-de-colon-dmmr-estadio-iii': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-aprueba-atezolizumab-adyuvante-para-cancer-de-colon-dmmr-estadio-iii.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Atezolizumab adyuvante en cáncer de colon dMMR: FDA',
    seoDescription: 'La FDA aprobó atezolizumab con quimioterapia tras operar el cáncer de colon dMMR estadio III. Beneficio real, riesgos, examen MMR y Colombia.',
    description: 'La FDA aprobó atezolizumab con quimioterapia tras operar el cáncer de colon dMMR estadio III. Beneficio real, riesgos, examen MMR y Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-aprueba-tucatinib-con-trastuzumab-y-pertuzumab-como-mantenimiento': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-aprueba-tucatinib-con-trastuzumab-y-pertuzumab-como-mantenimiento.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Tucatinib de mantenimiento en cáncer de mama HER2+',
    seoDescription: 'La FDA aprobó tucatinib (Tukysa) con trastuzumab y pertuzumab como mantenimiento en cáncer de mama HER2+: 24,9 frente a 16,3 meses sin progresión.',
    description: 'La FDA aprobó tucatinib (Tukysa) con trastuzumab y pertuzumab como mantenimiento en cáncer de mama HER2+: 24,9 frente a 16,3 meses sin progresión.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-aprueba-pirtobrutinib-en-primera-linea-de-llc-o-linfoma-linfocitico': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-aprueba-pirtobrutinib-en-primera-linea-de-llc-o-linfoma-linfocitico.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Pirtobrutinib en primera línea de LLC sin deleción 17p',
    seoDescription: 'La FDA aprobó pirtobrutinib en primera línea de LLC o LLP sin deleción 17p. Datos de BRUIN CLL-313, interacciones y situación en Colombia.',
    description: 'La FDA aprobó pirtobrutinib en primera línea de LLC o LLP sin deleción 17p. Datos de BRUIN CLL-313, interacciones y situación en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-retira-liquidos-orales-de-clopidogrel-por-contenido-inferior-al-rotulado': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-retira-liquidos-orales-de-clopidogrel-por-contenido-inferior-al-rotulado.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Clopidogrel líquido: retiro por dosis incompleta',
    seoDescription: 'La MHRA retiró los líquidos orales de clopidogrel de Xeal Pharma porque tenían el 76 % de la dosis rotulada. Por qué no hay que suspenderlo solo.',
    description: 'La MHRA retiró los líquidos orales de clopidogrel de Xeal Pharma porque tenían el 76 % de la dosis rotulada. Por qué no hay que suspenderlo solo.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-retira-lotes-de-movicol-plain-por-cantidades-incorrectas-de-activos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-retira-lotes-de-movicol-plain-por-cantidades-incorrectas-de-activos.md',
    updated: '2026-12-31',
    readingTime: '2 min',
    seoTitle: 'Movicol: la MHRA retira dos lotes por precaución',
    seoDescription: 'La MHRA retiró dos lotes de Movicol (macrogol) por cantidades incorrectas de activos. Uniformidad de contenido, uso seguro y opciones en Colombia.',
    description: 'La MHRA retiró dos lotes de Movicol (macrogol) por cantidades incorrectas de activos. Uniformidad de contenido, uso seguro y opciones en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-consulta-uso-de-aerosoles-nasales-de-adrenalina-de-reserva-en-escuelas': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-consulta-uso-de-aerosoles-nasales-de-adrenalina-de-reserva-en-escuelas.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Adrenalina nasal de reserva en colegios: consulta MHRA',
    seoDescription: 'La MHRA consultó si los colegios pueden tener adrenalina nasal de reserva para una anafilaxia. Aún no hay decisión: qué deben saber las familias.',
    description: 'La MHRA consultó si los colegios pueden tener adrenalina nasal de reserva para una anafilaxia. Aún no hay decisión: qué deben saber las familias.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-suspende-lotes-de-simbeva-abevmy-y-solucion-de-ringer': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-suspende-lotes-de-simbeva-abevmy-y-solucion-de-ringer.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Endotoxinas en bevacizumab: los lotes retirados',
    seoDescription: 'Brasil retiró lotes de Simbeva, Abevmy y Ringer lactato. Qué es un resultado fuera de especificación, qué pasa en Colombia y qué revisar en existencias.',
    description: 'Brasil retiró lotes de Simbeva, Abevmy y Ringer lactato. Qué es un resultado fuera de especificación, qué pasa en Colombia y qué revisar en existencias.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-navepegritide-para-acondroplasia-infantil': {
    title: 'Europa autoriza navepegritide (Yuviwel) para la acondroplasia infantil',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-navepegritide-para-acondroplasia-infantil.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Navepegritide (Yuviwel) para la acondroplasia',
    seoDescription: 'Europa autorizó navepegritide, inyección semanal para niños con acondroplasia. Cuánto crecieron, qué falta saber y cómo se importa en Colombia.',
    description: 'Europa autorizó navepegritide, inyección semanal para niños con acondroplasia. Cuánto crecieron, qué falta saber y cómo se importa en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-biosimilar-de-ranibizumab-fovlussea': {
    title: 'Europa autoriza Fovlussea, biosimilar de ranibizumab',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-biosimilar-de-ranibizumab-fovlussea.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Ranibizumab biosimilar: Fovlussea y el nuevo de Colombia',
    seoDescription: 'Europa autorizó Fovlussea y Colombia registró Ranivisio. Qué muestran los estudios de ranibizumab biosimilar y qué comparar antes de elegir uno.',
    description: 'Europa autorizó Fovlussea y Colombia registró Ranivisio. Qué muestran los estudios de ranibizumab biosimilar y qué comparar antes de elegir uno.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-biosimilar-de-filgrastim-neuzafy': {
    title: 'Europa autoriza Neuzafy, biosimilar de filgrastim',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-biosimilar-de-filgrastim-neuzafy.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Neuzafy, biosimilar de filgrastim: qué comparar',
    seoDescription: 'Europa autorizó Neuzafy, biosimilar de filgrastim. Diluyente, conservación, evidencia de la clase y qué revisar antes de cambiar de marca en Colombia.',
    description: 'Europa autorizó Neuzafy, biosimilar de filgrastim. Diluyente, conservación, evidencia de la clase y qué revisar antes de cambiar de marca en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-medicamento-hibrido-kizfizo-con-temozolomida': {
    title: 'Europa autoriza Kizfizo, temozolomida en suspensión oral',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-medicamento-hibrido-kizfizo-con-temozolomida.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Kizfizo: temozolomida líquida para niños',
    seoDescription: 'Europa autorizó Kizfizo, temozolomida en suspensión de 40 mg/mL desde 1 año. Bioequivalencia, conservación, errores de dosis y opciones en Colombia.',
    description: 'Europa autorizó Kizfizo, temozolomida en suspensión de 40 mg/mL desde 1 año. Bioequivalencia, conservación, errores de dosis y opciones en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-publica-desenlace-de-reexamen-de-yartemlea': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-publica-desenlace-de-reexamen-de-yartemlea.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Yartemlea: por qué la EMA lo rechazó dos veces',
    seoDescription: 'La EMA confirmó el rechazo de narsoplimab para la microangiopatía por trasplante. Qué faltó en los estudios y qué opciones hay registradas en Colombia.',
    description: 'La EMA confirmó el rechazo de narsoplimab para la microangiopatía por trasplante. Qué faltó en los estudios y qué opciones hay registradas en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'solicitante-retira-ampliacion-de-indicacion-de-ibrance-en-la-ue': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/solicitante-retira-ampliacion-de-indicacion-de-ibrance-en-la-ue.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Ibrance: por qué se retiró su nueva indicación en Europa',
    seoDescription: 'La empresa retiró ante la EMA la solicitud para usar Ibrance (palbociclib) como mantenimiento en cáncer de mama HR+ y HER2+. Qué significa.',
    description: 'La empresa retiró ante la EMA la solicitud para usar Ibrance (palbociclib) como mantenimiento en cáncer de mama HR+ y HER2+. Qué significa.',
    autor: 'Equipo editorial de Edvanta'
  },
  'solicitante-retira-ampliacion-de-indicacion-de-truqap-en-la-ue': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/solicitante-retira-ampliacion-de-indicacion-de-truqap-en-la-ue.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Truqap: por qué se retiró su indicación en próstata',
    seoDescription: 'La empresa retiró ante la EMA la solicitud para usar Truqap (capivasertib) en cáncer de próstata sensible a hormonas con deficiencia de PTEN.',
    description: 'La empresa retiró ante la EMA la solicitud para usar Truqap (capivasertib) en cáncer de próstata sensible a hormonas con deficiencia de PTEN.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-decide-incorporar-datos-pediatricos-de-mylotarg-sin-recomendar-la-nueva-indicacion': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-decide-incorporar-datos-pediatricos-de-mylotarg-sin-recomendar-la-nueva-indicacion.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Mylotarg en niños: datos en la ficha, no indicación',
    seoDescription: 'La EMA no aprobó Mylotarg para menores de 15 años, pero publicó los datos. Qué mostró MyeChild 01, el riesgo hepático y qué revisar en Colombia.',
    description: 'La EMA no aprobó Mylotarg para menores de 15 años, pero publicó los datos. Qué mostró MyeChild 01, el riesgo hepático y qué revisar en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-advierte-sobre-adsorcion-de-equinocandinas-en-filtros-pan-de-terapia-renal': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-advierte-sobre-adsorcion-de-equinocandinas-en-filtros-pan-de-terapia-renal.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Caspofungina en terapia renal continua: alerta MHRA',
    seoDescription: 'La MHRA advierte que la caspofungina y otras equinocandinas pueden adherirse a filtros PAN de terapia renal continua. Qué recomienda a los hospitales.',
    description: 'La MHRA advierte que la caspofungina y otras equinocandinas pueden adherirse a filtros PAN de terapia renal continua. Qué recomienda a los hospitales.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-retira-lotes-de-pedmarqsi-por-riesgo-de-particulas': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-retira-lotes-de-pedmarqsi-por-riesgo-de-particulas.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Pedmarqsi: retiro de lotes y filtro obligatorio',
    seoDescription: 'Pedmarqsi solo puede usarse con filtro en el Reino Unido desde noviembre de 2026. Lotes retirados, inspección de los viales y qué aplica en Colombia.',
    description: 'Pedmarqsi solo puede usarse con filtro en el Reino Unido desde noviembre de 2026. Lotes retirados, inspección de los viales y qué aplica en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-alerta-por-fallas-de-control-en-tiras-statstrip-para-cetonas': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-alerta-por-fallas-de-control-en-tiras-statstrip-para-cetonas.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Tiras StatStrip para cetonas: 12 lotes con fallas',
    seoDescription: 'La MHRA alertó por fallas de control en 12 lotes de tiras StatStrip para cetonas. Lotes, señales de cetoacidosis y qué revisar en un servicio farmacéutico.',
    description: 'La MHRA alertó por fallas de control en 12 lotes de tiras StatStrip para cetonas. Lotes, señales de cetoacidosis y qué revisar en un servicio farmacéutico.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-finaliza-guia-sobre-aplicaciones-y-software-para-medicamentos-de-prescripcion': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-finaliza-guia-sobre-aplicaciones-y-software-para-medicamentos-de-prescripcion.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Apps de medicamentos: la FDA publica su guía final',
    seoDescription: 'Cuándo la aplicación de un medicamento es etiquetado y cuándo es promoción, según la guía final de la FDA, y qué normas aplican en Colombia.',
    description: 'Cuándo la aplicación de un medicamento es etiquetado y cuándo es promoción, según la guía final de la FDA, y qué normas aplican en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-ordena-interdiccion-cautelar-de-una-farmacia-magistral': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-ordena-interdiccion-cautelar-de-una-farmacia-magistral.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Anvisa cierra preparaciones de una farmacia magistral',
    seoDescription: 'Anvisa frenó 90 días las fórmulas de una farmacia por riesgo de contaminación. Los cuatro hallazgos, la norma colombiana de BPE y una autoinspección.',
    description: 'Anvisa frenó 90 días las fórmulas de una farmacia por riesgo de contaminación. Los cuatro hallazgos, la norma colombiana de BPE y una autoinspección.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-prohibe-suplementos-alimentarios-de-origen-desconocido': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-prohibe-suplementos-alimentarios-de-origen-desconocido.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Suplementos de origen desconocido: cómo verificarlos',
    seoDescription: 'Brasil decomisó suplementos cuyo fabricante era una casa. Qué es un suplemento fraudulento en Colombia y qué revisar en el INVIMA antes de comprarlos.',
    description: 'Brasil decomisó suplementos cuyo fabricante era una casa. Qué es un suplemento fraudulento en Colombia y qué revisar en el INVIMA antes de comprarlos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-suspende-publicidad-irregular-de-suplementos-alimentarios': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-suspende-publicidad-irregular-de-suplementos-alimentarios.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Suplementos que prometen controlar el azúcar: la norma',
    seoDescription: 'Brasil suspendió los anuncios de Glifit y Glicofit. Qué no puede prometer un suplemento en Colombia y cómo revisar una pieza antes de publicarla.',
    description: 'Brasil suspendió los anuncios de Glifit y Glicofit. Qué no puede prometer un suplemento en Colombia y cómo revisar una pieza antes de publicarla.',
    autor: 'Equipo editorial de Edvanta'
  },
  'prac-revisa-reacciones-alergicas-con-lotes-de-inmunoglobulina-humana-normal': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/prac-revisa-reacciones-alergicas-con-lotes-de-inmunoglobulina-humana-normal.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Inmunoglobulina y alergias: qué lotes revisa el PRAC',
    seoDescription: 'El PRAC revisa reacciones alérgicas con lotes de inmunoglobulina humana. Productos señalados, plazo de enero de 2027 y qué debe registrar la farmacia.',
    description: 'El PRAC revisa reacciones alérgicas con lotes de inmunoglobulina humana. Productos señalados, plazo de enero de 2027 y qué debe registrar la farmacia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-participa-en-operacion-contra-desvio-de-medicamentos-en-el-distrito-federal': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-participa-en-operacion-contra-desvio-de-medicamentos-en-el-distrito-federal.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Medicamentos robados: qué revisar en la recepción técnica',
    seoDescription: 'Una red en Brasil revendía medicamentos de alto costo con facturas falsas. Qué controles aplicar en la recepción técnica y cuándo avisar al INVIMA.',
    description: 'Una red en Brasil revendía medicamentos de alto costo con facturas falsas. Qué controles aplicar en la recepción técnica y cuándo avisar al INVIMA.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-publica-evaluacion-nacional-de-programas-de-uso-de-antimicrobianos-en-hospitales': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-publica-evaluacion-nacional-de-programas-de-uso-de-antimicrobianos-en-hospitales.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Programas de antimicrobianos: evaluación de la Anvisa',
    seoDescription: 'Brasil evaluó sus programas de uso de antimicrobianos hasta el 20 de diciembre de 2026. Qué demuestra la evidencia y qué pide la Resolución 2471 de 2022.',
    description: 'Brasil evaluó sus programas de uso de antimicrobianos hasta el 20 de diciembre de 2026. Qué demuestra la evidencia y qué pide la Resolución 2471 de 2022.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-prohibe-producto-para-unas-con-indicacion-terapeutica': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-prohibe-producto-para-unas-con-indicacion-terapeutica.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Cosmético o medicamento: el caso del producto para uñas',
    seoDescription: 'La Anvisa retiró un «regenerador de uñas» que prometía eliminar hongos. Qué puede decir un cosmético en Colombia y qué tratamientos tienen estudios.',
    description: 'La Anvisa retiró un «regenerador de uñas» que prometía eliminar hongos. Qué puede decir un cosmético en Colombia y qué tratamientos tienen estudios.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-consulta-propuesta-de-sandbox-regulatorio': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-consulta-propuesta-de-sandbox-regulatorio.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Sandbox regulatorio en salud: Brasil y Colombia',
    seoDescription: 'Qué consultó la Anvisa sobre el sandbox regulatorio, qué permite el Decreto 1732 de 2021 en Colombia y cómo preparar una propuesta sin saltarse la norma.',
    description: 'Qué consultó la Anvisa sobre el sandbox regulatorio, qué permite el Decreto 1732 de 2021 en Colombia y cómo preparar una propuesta sin saltarse la norma.',
    autor: 'Equipo editorial de Edvanta'
  },
  'anvisa-publica-modelos-especificos-para-evaluar-productos-biologicos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/anvisa-publica-modelos-especificos-para-evaluar-productos-biologicos.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Registro de biológicos: tres nuevos modelos de Anvisa',
    seoDescription: 'Qué piden los nuevos modelos de Anvisa para vacunas, biosimilares y otros biológicos, y cómo aprovecharlos en Colombia. Para químicos farmacéuticos.',
    description: 'Qué piden los nuevos modelos de Anvisa para vacunas, biosimilares y otros biológicos, y cómo aprovecharlos en Colombia. Para químicos farmacéuticos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'investigacion-de-mhra-avanza-vacuna-intranasal-sin-aguja-contra-estreptococo-a': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/investigacion-de-mhra-avanza-vacuna-intranasal-sin-aguja-contra-estreptococo-a.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Vacuna sin aguja contra estreptococo A: avance MHRA',
    seoDescription: 'Científicos de la MHRA probaron en ratones una vacuna nasal o sublingual contra el estreptococo A. No hay ninguna vacuna autorizada aún.',
    description: 'Científicos de la MHRA probaron en ratones una vacuna nasal o sublingual contra el estreptococo A. No hay ninguna vacuna autorizada aún.',
    autor: 'Equipo editorial de Edvanta'
  },
  'mhra-publica-estrategia-2030-para-ia-y-medicina-personalizada': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/mhra-publica-estrategia-2030-para-ia-y-medicina-personalizada.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Estrategia 2030 de la MHRA: qué cambia con la IA',
    seoDescription: 'La MHRA publicó su Estrategia 2030: siete prioridades, IA y metas como evaluar en 14 días ciertos ensayos de fase 1. Qué significa.',
    description: 'La MHRA publicó su Estrategia 2030: siete prioridades, IA y metas como evaluar en 14 días ciertos ensayos de fase 1. Qué significa.',
    autor: 'Equipo editorial de Edvanta'
  },
  'reino-unido-adopta-recomendaciones-sobre-ia-sanitaria-y-abre-nueva-fase-de-ai-airlock': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/reino-unido-adopta-recomendaciones-sobre-ia-sanitaria-y-abre-nueva-fase-de-ai-airlock.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'IA en salud: Reino Unido acepta 44 recomendaciones',
    seoDescription: 'El gobierno británico aceptó 44 recomendaciones sobre IA en salud y la MHRA abrió la tercera fase de AI Airlock. Qué cambia para los dispositivos.',
    description: 'El gobierno británico aceptó 44 recomendaciones sobre IA en salud y la MHRA abrió la tercera fase de AI Airlock. Qué cambia para los dispositivos.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-finaliza-preguntas-y-respuestas-e14-y-s7b-sobre-riesgo-qt-qtc': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-finaliza-preguntas-y-respuestas-e14-y-s7b-sobre-riesgo-qt-qtc.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'E14 y S7B: guía final de la FDA sobre riesgo QT',
    seoDescription: 'La FDA publicó la versión final de las preguntas y respuestas de las guías ICH E14 y S7B sobre el riesgo de prolongación del QT. Por qué importa.',
    description: 'La FDA publicó la versión final de las preguntas y respuestas de las guías ICH E14 y S7B sobre el riesgo de prolongación del QT. Por qué importa.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-publica-borrador-sobre-desempeno-de-dispositivos-que-administran-medicamentos': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-publica-borrador-sobre-desempeno-de-dispositivos-que-administran-medicamentos.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Plumas, inhaladores e inyectores: borrador de la FDA',
    seoDescription: 'Borrador de la FDA sobre jeringas, autoinyectores e inhaladores: qué son las características EDDC, qué debe probar el fabricante y qué aplica en Colombia.',
    description: 'Borrador de la FDA sobre jeringas, autoinyectores e inhaladores: qué son las características EDDC, qué debe probar el fabricante y qué aplica en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'fda-finaliza-guia-para-estudiar-el-efecto-de-medicamentos-sobre-la-conduccion': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/fda-finaliza-guia-para-estudiar-el-efecto-de-medicamentos-sobre-la-conduccion.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Medicamentos y conducción: guía final de la FDA',
    seoDescription: 'La FDA publicó su guía final para presentar los estudios que evalúan si un medicamento afecta la capacidad de conducir. Qué medicamentos vigilar.',
    description: 'La FDA publicó su guía final para presentar los estudios que evalúan si un medicamento afecta la capacidad de conducir. Qué medicamentos vigilar.',
    autor: 'Equipo editorial de Edvanta'
  },
  'ama-y-ema-fijan-requisitos-para-ensayos-de-vacunas-contra-ebola-bundibugyo': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/ama-y-ema-fijan-requisitos-para-ensayos-de-vacunas-contra-ebola-bundibugyo.md',
    updated: '2026-12-31',
    readingTime: '4 min',
    seoTitle: 'Vacunas contra ébola Bundibugyo: requisitos EMA y AMA',
    seoDescription: 'Qué estudios en animales se pueden omitir, cuántos voluntarios pide la fase I y cómo va el ensayo que ya empezó. Guía para asuntos regulatorios.',
    description: 'Qué estudios en animales se pueden omitir, cuántos voluntarios pide la fase I y cómo va el ensayo que ya empezó. Guía para asuntos regulatorios.',
    autor: 'Equipo editorial de Edvanta'
  },
  'asesoria-para-solicitudes-de-ensayos-clinicos-de-act-eu-sera-permanente': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/asesoria-para-solicitudes-de-ensayos-clinicos-de-act-eu-sera-permanente.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'ACT EU: asesoría para ensayos clínicos desde 2027',
    seoDescription: 'La asesoría previa a ensayos clínicos en la Unión Europea será permanente en 2027. Qué resuelve, qué no, y qué exige el INVIMA para investigar en Colombia.',
    description: 'La asesoría previa a ensayos clínicos en la Unión Europea será permanente en 2027. Qué resuelve, qué no, y qué exige el INVIMA para investigar en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-ampliar-la-indicacion-de-kyinsu': {
    title: 'Europa amplía la indicación de Kyinsu en diabetes tipo 2',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-ampliar-la-indicacion-de-kyinsu.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Kyinsu: insulina icodec y semaglutida sin paso previo',
    seoDescription: 'Europa quitó el requisito previo de Kyinsu, la pluma semanal de icodec y semaglutida. Resultados de COMBINE 4, riesgo NAION y situación en Colombia.',
    description: 'Europa quitó el requisito previo de Kyinsu, la pluma semanal de icodec y semaglutida. Resultados de COMBINE 4, riesgo NAION y situación en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-ampliar-indicacion-de-vacuna-pandemica-h5n1-de-astrazeneca': {
    title: 'Europa amplía a los adultos la vacuna nasal H5N1 de AstraZeneca',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-ampliar-indicacion-de-vacuna-pandemica-h5n1-de-astrazeneca.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Vacuna nasal H5N1: ahora también para adultos',
    seoDescription: 'Europa amplió la vacuna pandémica H5N1 de AstraZeneca a personas desde los 18 años. Dosis, evidencia, alergias, cadena de frío y qué debe preparar Colombia.',
    description: 'Europa amplió la vacuna pandémica H5N1 de AstraZeneca a personas desde los 18 años. Dosis, evidencia, alergias, cadena de frío y qué debe preparar Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-ampliar-indicacion-de-talvey': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-ampliar-indicacion-de-talvey.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Talquetamab en mieloma: qué cambia desde la recaída',
    seoDescription: 'La EMA recomienda Talvey desde la primera recaída del mieloma. Resultados de MonumenTAL-3, efectos adversos, interacciones y qué hay en Colombia.',
    description: 'La EMA recomienda Talvey desde la primera recaída del mieloma. Resultados de MonumenTAL-3, efectos adversos, interacciones y qué hay en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-ampliar-indicacion-de-tryngolza': {
    title: 'Europa amplía la indicación de Tryngolza para triglicéridos muy altos',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-ampliar-indicacion-de-tryngolza.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Olezarsen para triglicéridos muy altos: qué demostró',
    seoDescription: 'Europa autorizó Tryngolza desde 880 mg/dL de triglicéridos. Efecto sobre la pancreatitis, qué vigilar y qué revisar antes en un paciente en Colombia.',
    description: 'Europa autorizó Tryngolza desde 880 mg/dL de triglicéridos. Efecto sobre la pancreatitis, qué vigilar y qué revisar antes en un paciente en Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'chmp-recomienda-ampliar-indicacion-de-tukysa': {
    title: 'Europa amplía la indicación de Tukysa en cáncer de mama HER2 positivo',
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/chmp-recomienda-ampliar-indicacion-de-tukysa.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Tucatinib en mantenimiento HER2: datos y Colombia',
    seoDescription: 'Europa autorizó Tukysa como mantenimiento en cáncer de mama HER2 positivo. Resultados, control del hígado, interacciones y cómo se importa a Colombia.',
    description: 'Europa autorizó Tukysa como mantenimiento en cáncer de mama HER2 positivo. Resultados, control del hígado, interacciones y cómo se importa a Colombia.',
    autor: 'Equipo editorial de Edvanta'
  },
  'programa-arc-de-fda-publica-informe-anual-sobre-medicamentos-para-enfermedades-raras': {
    contenidoPropio: true,
    mdPath: '/articulos/articulos_edvanta/noticias-internacionales/programa-arc-de-fda-publica-informe-anual-sobre-medicamentos-para-enfermedades-raras.md',
    updated: '2026-12-31',
    readingTime: '3 min',
    seoTitle: 'Programa ARC de la FDA: informe 2026 de enfermedades raras',
    seoDescription: 'La FDA publica el informe anual del programa ARC sobre enfermedades raras: plan 2025-2030, LEADER 3D, RDEA y participación de pacientes.',
    description: 'La FDA publica el informe anual del programa ARC sobre enfermedades raras: plan 2025-2030, LEADER 3D, RDEA y participación de pacientes.',
    autor: 'Equipo editorial de Edvanta'
  },
};

/** Las 100 noticias del paquete, con la versión reescrita donde la hay. */
export const NOTICIAS = NOTICIAS_FARMACEUTICAS.map((n) => ({ ...n, ...(NOTICIAS_REESCRITAS[n.slug] || {}) }));
