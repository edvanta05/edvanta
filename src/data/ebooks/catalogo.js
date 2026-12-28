/**
 * Catálogo de ebooks de Edvanta: colecciones y productos por público.
 * ARCHIVO GENERADO por scripts/ebooks/fabricar-ebooks.mjs: no se edita a
 * mano. Qué se publica se decide en contenido/ebooks/plan.mjs.
 *
 * Un ebook se vende cuando tiene la aprobación de Karla (estado 'aprobado')
 * o su revisión completa ('revisado'), y precio. El servidor cobra con
 * api/lib/ebooks-a-la-venta.js (también generado) y entrega el PDF desde su
 * almacenamiento privado (api/lib/ebooks.js). Los PDF no viven en el
 * repositorio (es público): salen en salida/ebooks/ y se suben con
 * scripts/ebooks/subir-ebooks.mjs.
 */
export const PUBLICOS_EBOOKS = {
  "pacientes": {
    "nombre": "Pacientes y cuidadores",
    "edicion": "Guía para pacientes y cuidadores",
    "corto": "Pacientes",
    "descripcion": "Lenguaje claro, sin dosis ni cambios de tratamiento: qué es, cómo se trata, señales de alarma y preguntas para la consulta."
  },
  "profesionales": {
    "nombre": "Químicos farmacéuticos",
    "edicion": "Guía profesional",
    "corto": "Profesionales",
    "descripcion": "Para el químico farmacéutico en ejercicio: lectura completa, figuras para decidir, ejemplo resuelto, caso razonado, errores frecuentes y referencias Vancouver."
  },
  "universitarios": {
    "nombre": "Estudiantes de Química Farmacéutica",
    "edicion": "Guía de estudio universitaria",
    "corto": "Universitarios",
    "descripcion": "Para la carrera: objetivos, conceptos, lectura citada, pausas de comprobación, práctica con pistas, glosario y solucionario al final."
  },
  "estudiantes": {
    "nombre": "Estudiantes técnicos y tecnólogos",
    "edicion": "Cuaderno de repaso",
    "corto": "Estudiantes",
    "descripcion": "Para técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos, y para quien empieza: conceptos, mapas, figuras clave, errores frecuentes y tarjetas de repaso."
  }
};

export const COLECCIONES_EBOOKS = [
  {
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-profesional",
    "nombre": "Farmacoterapia del asma y la EPOC",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "ebooks": [
      "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-1",
      "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-2",
      "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-3",
      "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-4",
      "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio",
    "nombre": "Farmacoterapia del asma y la EPOC",
    "area": "Farmacología clínica",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-1",
      "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-2",
      "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-3",
      "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-4",
      "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-del-asma-y-la-epoc-cuaderno-de-repaso",
    "nombre": "Farmacoterapia del asma y la EPOC",
    "area": "Farmacología clínica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "farmacoterapia-del-asma-y-la-epoc-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "auditoria-de-calidad-farmaceutica-guia-profesional",
    "nombre": "Auditoría de calidad farmacéutica",
    "area": "Calidad",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "auditoria-de-calidad-farmaceutica-guia-profesional-vol-1",
      "auditoria-de-calidad-farmaceutica-guia-profesional-vol-2",
      "auditoria-de-calidad-farmaceutica-guia-profesional-vol-3",
      "auditoria-de-calidad-farmaceutica-guia-profesional-vol-4",
      "auditoria-de-calidad-farmaceutica-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "auditoria-de-calidad-farmaceutica-guia-de-estudio",
    "nombre": "Auditoría de calidad farmacéutica",
    "area": "Calidad",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-1",
      "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-2",
      "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-3",
      "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-4",
      "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "auditoria-de-calidad-farmaceutica-cuaderno-de-repaso",
    "nombre": "Auditoría de calidad farmacéutica",
    "area": "Calidad",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "auditoria-de-calidad-farmaceutica-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "farmacologia-endocrina-guia-profesional",
    "nombre": "Farmacología endocrina",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "ebooks": [
      "farmacologia-endocrina-guia-profesional-vol-1",
      "farmacologia-endocrina-guia-profesional-vol-2",
      "farmacologia-endocrina-guia-profesional-vol-3",
      "farmacologia-endocrina-guia-profesional-vol-4",
      "farmacologia-endocrina-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "farmacologia-endocrina-guia-de-estudio",
    "nombre": "Farmacología endocrina",
    "area": "Farmacología clínica",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "farmacologia-endocrina-guia-de-estudio-vol-1",
      "farmacologia-endocrina-guia-de-estudio-vol-2",
      "farmacologia-endocrina-guia-de-estudio-vol-3",
      "farmacologia-endocrina-guia-de-estudio-vol-4",
      "farmacologia-endocrina-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "farmacologia-endocrina-cuaderno-de-repaso",
    "nombre": "Farmacología endocrina",
    "area": "Farmacología clínica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "farmacologia-endocrina-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "farmacologia-gastrointestinal-guia-profesional",
    "nombre": "Farmacología gastrointestinal",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "ebooks": [
      "farmacologia-gastrointestinal-guia-profesional-vol-1",
      "farmacologia-gastrointestinal-guia-profesional-vol-2",
      "farmacologia-gastrointestinal-guia-profesional-vol-3",
      "farmacologia-gastrointestinal-guia-profesional-vol-4",
      "farmacologia-gastrointestinal-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "farmacologia-gastrointestinal-guia-de-estudio",
    "nombre": "Farmacología gastrointestinal",
    "area": "Farmacología clínica",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "farmacologia-gastrointestinal-guia-de-estudio-vol-1",
      "farmacologia-gastrointestinal-guia-de-estudio-vol-2",
      "farmacologia-gastrointestinal-guia-de-estudio-vol-3",
      "farmacologia-gastrointestinal-guia-de-estudio-vol-4",
      "farmacologia-gastrointestinal-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "farmacologia-gastrointestinal-cuaderno-de-repaso",
    "nombre": "Farmacología gastrointestinal",
    "area": "Farmacología clínica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "farmacologia-gastrointestinal-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-diabetes-guia-profesional",
    "nombre": "Farmacoterapia de la diabetes",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "ebooks": [
      "farmacoterapia-de-la-diabetes-guia-profesional-vol-1",
      "farmacoterapia-de-la-diabetes-guia-profesional-vol-2",
      "farmacoterapia-de-la-diabetes-guia-profesional-vol-3",
      "farmacoterapia-de-la-diabetes-guia-profesional-vol-4",
      "farmacoterapia-de-la-diabetes-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-diabetes-guia-de-estudio",
    "nombre": "Farmacoterapia de la diabetes",
    "area": "Farmacología clínica",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-1",
      "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-2",
      "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-3",
      "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-4",
      "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-diabetes-cuaderno-de-repaso",
    "nombre": "Farmacoterapia de la diabetes",
    "area": "Farmacología clínica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "farmacoterapia-de-la-diabetes-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "fundamentos-del-marketing-farmaceutico-guia-profesional",
    "nombre": "Fundamentos del marketing farmacéutico",
    "area": "Marketing farmacéutico",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "fundamentos-del-marketing-farmaceutico-guia-profesional"
    ]
  },
  {
    "slug": "fundamentos-del-marketing-farmaceutico-guia-de-estudio",
    "nombre": "Fundamentos del marketing farmacéutico",
    "area": "Marketing farmacéutico",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "fundamentos-del-marketing-farmaceutico-guia-de-estudio"
    ]
  },
  {
    "slug": "fundamentos-del-marketing-farmaceutico-cuaderno-de-repaso",
    "nombre": "Fundamentos del marketing farmacéutico",
    "area": "Marketing farmacéutico",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "fundamentos-del-marketing-farmaceutico-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "gestion-de-calidad-farmaceutica-guia-profesional",
    "nombre": "Gestión de calidad farmacéutica",
    "area": "Calidad",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "gestion-de-calidad-farmaceutica-guia-profesional-vol-1",
      "gestion-de-calidad-farmaceutica-guia-profesional-vol-2",
      "gestion-de-calidad-farmaceutica-guia-profesional-vol-3",
      "gestion-de-calidad-farmaceutica-guia-profesional-vol-4",
      "gestion-de-calidad-farmaceutica-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "gestion-de-calidad-farmaceutica-guia-de-estudio",
    "nombre": "Gestión de calidad farmacéutica",
    "area": "Calidad",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-1",
      "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-2",
      "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-3",
      "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-4",
      "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "gestion-de-calidad-farmaceutica-cuaderno-de-repaso",
    "nombre": "Gestión de calidad farmacéutica",
    "area": "Calidad",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "gestion-de-calidad-farmaceutica-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional",
    "nombre": "Gestión de riesgos en la calidad farmacéutica",
    "area": "Calidad",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-1",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-2",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-3",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-4",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio",
    "nombre": "Gestión de riesgos en la calidad farmacéutica",
    "area": "Calidad",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-1",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-2",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-3",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-4",
      "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-cuaderno-de-repaso",
    "nombre": "Gestión de riesgos en la calidad farmacéutica",
    "area": "Calidad",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "gestion-de-riesgos-en-la-calidad-farmaceutica-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-profesional",
    "nombre": "Farmacoterapia de la hipertensión arterial",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "ebooks": [
      "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-1",
      "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-2",
      "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-3",
      "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-4",
      "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio",
    "nombre": "Farmacoterapia de la hipertensión arterial",
    "area": "Farmacología clínica",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-1",
      "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-2",
      "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-3",
      "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-4",
      "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-hipertension-arterial-cuaderno-de-repaso",
    "nombre": "Farmacoterapia de la hipertensión arterial",
    "area": "Farmacología clínica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "farmacoterapia-de-la-hipertension-arterial-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional",
    "nombre": "Farmacoterapia de la insuficiencia cardíaca",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "ebooks": [
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-1",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-2",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-3",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-4",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio",
    "nombre": "Farmacoterapia de la insuficiencia cardíaca",
    "area": "Farmacología clínica",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-1",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-2",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-3",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-4",
      "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-5"
    ]
  },
  {
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-cuaderno-de-repaso",
    "nombre": "Farmacoterapia de la insuficiencia cardíaca",
    "area": "Farmacología clínica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "farmacoterapia-de-la-insuficiencia-cardiaca-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "marketing-digital-farmaceutico-guia-profesional",
    "nombre": "Marketing digital farmacéutico",
    "area": "Marketing farmacéutico",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "marketing-digital-farmaceutico-guia-profesional"
    ]
  },
  {
    "slug": "marketing-digital-farmaceutico-guia-de-estudio",
    "nombre": "Marketing digital farmacéutico",
    "area": "Marketing farmacéutico",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "marketing-digital-farmaceutico-guia-de-estudio"
    ]
  },
  {
    "slug": "marketing-digital-farmaceutico-cuaderno-de-repaso",
    "nombre": "Marketing digital farmacéutico",
    "area": "Marketing farmacéutico",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "marketing-digital-farmaceutico-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "marketing-en-droguerias-y-farmacias-guia-profesional",
    "nombre": "Marketing en droguerías y farmacias",
    "area": "Marketing farmacéutico",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "marketing-en-droguerias-y-farmacias-guia-profesional"
    ]
  },
  {
    "slug": "marketing-en-droguerias-y-farmacias-guia-de-estudio",
    "nombre": "Marketing en droguerías y farmacias",
    "area": "Marketing farmacéutico",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "marketing-en-droguerias-y-farmacias-guia-de-estudio"
    ]
  },
  {
    "slug": "marketing-en-droguerias-y-farmacias-cuaderno-de-repaso",
    "nombre": "Marketing en droguerías y farmacias",
    "area": "Marketing farmacéutico",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "marketing-en-droguerias-y-farmacias-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "publicidad-y-promocion-etica-de-medicamentos-guia-profesional",
    "nombre": "Publicidad y promoción ética de medicamentos",
    "area": "Marketing farmacéutico",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "publicidad-y-promocion-etica-de-medicamentos-guia-profesional"
    ]
  },
  {
    "slug": "publicidad-y-promocion-etica-de-medicamentos-guia-de-estudio",
    "nombre": "Publicidad y promoción ética de medicamentos",
    "area": "Marketing farmacéutico",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "publicidad-y-promocion-etica-de-medicamentos-guia-de-estudio"
    ]
  },
  {
    "slug": "publicidad-y-promocion-etica-de-medicamentos-cuaderno-de-repaso",
    "nombre": "Publicidad y promoción ética de medicamentos",
    "area": "Marketing farmacéutico",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "publicidad-y-promocion-etica-de-medicamentos-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "visita-medica-y-comunicacion-basada-en-evidencia-guia-profesional",
    "nombre": "Visita médica y comunicación basada en evidencia",
    "area": "Marketing farmacéutico",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "ebooks": [
      "visita-medica-y-comunicacion-basada-en-evidencia-guia-profesional"
    ]
  },
  {
    "slug": "visita-medica-y-comunicacion-basada-en-evidencia-guia-de-estudio",
    "nombre": "Visita médica y comunicación basada en evidencia",
    "area": "Marketing farmacéutico",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "ebooks": [
      "visita-medica-y-comunicacion-basada-en-evidencia-guia-de-estudio"
    ]
  },
  {
    "slug": "visita-medica-y-comunicacion-basada-en-evidencia-cuaderno-de-repaso",
    "nombre": "Visita médica y comunicación basada en evidencia",
    "area": "Marketing farmacéutico",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "ebooks": [
      "visita-medica-y-comunicacion-basada-en-evidencia-cuaderno-de-repaso"
    ]
  },
  {
    "slug": "vivir-con-cancer",
    "nombre": "Vivir con cáncer",
    "area": "Oncología",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "cancer-de-mama-guia-para-pacientes",
      "cancer-colorrectal-guia-para-pacientes",
      "cancer-de-pulmon-guia-para-pacientes",
      "cancer-de-prostata-guia-para-pacientes",
      "leucemia-mieloide-cronica-guia-para-pacientes",
      "mieloma-multiple-guia-para-pacientes",
      "linfoma-no-hodgkin-guia-para-pacientes",
      "linfoma-de-hodgkin-guia-para-pacientes"
    ]
  },
  {
    "slug": "enfermedades-cronicas-y-alto-costo",
    "nombre": "Enfermedades crónicas y de alto costo",
    "area": "Crónicas",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "artritis-reumatoide-guia-para-pacientes",
      "vih-guia-para-pacientes",
      "hepatitis-c-guia-para-pacientes",
      "esclerosis-multiple-guia-para-pacientes",
      "hemofilia-guia-para-pacientes",
      "lupus-guia-para-pacientes",
      "psoriasis-guia-para-pacientes"
    ]
  },
  {
    "slug": "vivir-con-diabetes",
    "nombre": "Vivir con diabetes",
    "area": "Crónicas",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "diabetes-tipo-2-guia-para-pacientes",
      "diabetes-tipo-1-guia-para-pacientes",
      "prediabetes-guia-para-pacientes",
      "obesidad-guia-para-pacientes",
      "higado-graso-guia-para-pacientes"
    ]
  },
  {
    "slug": "cuidar-mis-rinones",
    "nombre": "Cuidar mis riñones",
    "area": "Crónicas",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "enfermedad-renal-cronica-guia-para-pacientes",
      "calculos-renales-guia-para-pacientes",
      "infeccion-urinaria-guia-para-pacientes"
    ]
  },
  {
    "slug": "cuidar-mi-corazon",
    "nombre": "Cuidar mi corazón",
    "area": "Crónicas",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "hipertension-arterial-guia-para-pacientes",
      "insuficiencia-cardiaca-guia-para-pacientes",
      "colesterol-alto-guia-para-pacientes",
      "enfermedad-coronaria-guia-para-pacientes",
      "accidente-cerebrovascular-guia-para-pacientes",
      "fibrilacion-auricular-guia-para-pacientes"
    ]
  },
  {
    "slug": "respirar-mejor",
    "nombre": "Respirar mejor",
    "area": "Crónicas",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "asma-guia-para-pacientes",
      "epoc-guia-para-pacientes",
      "rinitis-alergica-guia-para-pacientes",
      "apnea-del-sueno-guia-para-pacientes"
    ]
  },
  {
    "slug": "huesos-fuertes",
    "nombre": "Huesos fuertes",
    "area": "Crónicas",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "osteoporosis-guia-para-pacientes"
    ]
  },
  {
    "slug": "cabeza-y-sistema-nervioso",
    "nombre": "Cabeza y sistema nervioso",
    "area": "Crónicas",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "migrana-guia-para-pacientes"
    ]
  },
  {
    "slug": "feliz-sin-tiroides",
    "nombre": "Feliz Sin Tiroides",
    "area": "Tiroides",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "fst",
    "ebooks": [
      "guia-de-la-tiroides-para-pacientes",
      "hipotiroidismo-y-hashimoto-para-pacientes",
      "levotiroxina-en-la-vida-diaria",
      "despues-de-la-tiroidectomia",
      "comer-bien-con-hipotiroidismo",
      "remedios-naturales-y-tiroides"
    ]
  },
  {
    "slug": "biblioteca-atenfarmaclinic",
    "nombre": "Biblioteca AtenFarmaClinic",
    "area": "Atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Biblioteca profesional",
    "marca": "atenfarma",
    "ebooks": [
      "fundamentos-de-la-atencion-farmaceutica",
      "seguridad-del-paciente-y-del-medicamento",
      "poblaciones-especiales-y-antimicrobianos",
      "atencion-farmaceutica-en-enfermedades-cronicas"
    ]
  },
  {
    "slug": "biblioteca-edvanta-contigo",
    "nombre": "Biblioteca Edvanta Contigo",
    "area": "Salud para pacientes y cuidadores",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "ebooks": [
      "diabetes-presion-alta-y-corazon",
      "digestion-rinones-y-respiracion",
      "dolor-huesos-piel-y-salud-mental",
      "alimentacion-peso-y-plantas-medicinales"
    ]
  },
  {
    "slug": "vademecum-edvanta",
    "nombre": "Vademécum Edvanta",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "ebooks": [
      "vademecum-diabetes-tipo-2-y-enfermedad-renal-cronica",
      "vademecum-obesidad",
      "vademecum-hipertension-arterial",
      "vademecum-dislipidemia-y-anticoagulacion",
      "vademecum-antibioticos-de-uso-ambulatorio",
      "vademecum-antimicoticos-antivirales-y-antiparasitarios",
      "vademecum-dolor-e-inflamacion",
      "vademecum-aparato-digestivo",
      "vademecum-alergia-y-vias-respiratorias",
      "vademecum-corticoides-sistemicos-y-tiroides",
      "vademecum-salud-mental-y-sistema-nervioso",
      "vademecum-oncologia-inmunoterapia-y-terapia-dirigida-parenteral",
      "vademecum-oncologia-terapia-dirigida-oral-y-hormonoterapia",
      "vademecum-oncologia-quimioterapia-y-soporte"
    ]
  },
  {
    "slug": "examenes-de-practica",
    "nombre": "Exámenes de práctica",
    "area": "Farmacología y farmacoterapia",
    "publico": "universitarios",
    "edicion": "Exámenes de práctica",
    "marca": "examenes",
    "ebooks": [
      "examenes-de-practica-nivel-intermedio",
      "examenes-de-practica-nivel-avanzado"
    ]
  },
  {
    "slug": "casos-clinicos-de-farmacoterapia",
    "nombre": "Casos clínicos de farmacoterapia",
    "area": "Farmacoterapia",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "ebooks": [
      "casos-clinicos-cardiovascular",
      "casos-clinicos-endocrino",
      "casos-clinicos-respiratorio",
      "casos-clinicos-infecciosas",
      "casos-clinicos-neurologia",
      "casos-clinicos-digestivo",
      "casos-clinicos-renal-y-otros"
    ]
  },
  {
    "slug": "flashcards-de-farmacologia",
    "nombre": "Flashcards de farmacología",
    "area": "Farmacología clínica",
    "publico": "profesionales",
    "edicion": "Flashcards para profesionales",
    "marca": "edvanta",
    "ebooks": [
      "flashcards-de-farmacologia-para-profesionales"
    ]
  },
  {
    "slug": "medicamentos-explicados-facil",
    "nombre": "Medicamentos explicados fácil",
    "area": "Salud para pacientes y cuidadores",
    "publico": "pacientes",
    "edicion": "Fichas para pacientes y familias",
    "marca": "contigo",
    "ebooks": [
      "fichas-de-medicamentos-para-pacientes"
    ]
  }
];

export const EBOOKS = [
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-1",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-1",
    "titulo": "Fundamentos: asma, EPOC, diagnóstico diferencial y contexto colombiano",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 1 a 6",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos: asma, EPOC, diagnóstico diferencial y contexto colombiano: 6 capítulos con lectura citada en normas Vancouver (50 referencias), 21 figuras para decidir, 12 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: farmacoterapia del asma y la EPOC en 2026",
          "Asma: definición, fenotipos y criterios diagnósticos según GINA 2026",
          "EPOC: definición, factores de riesgo y diagnóstico espirométrico según GOLD 2026",
          "Diagnóstico diferencial entre asma y EPOC y superposición de rasgos",
          "Contexto colombiano: guías nacionales, cobertura y servicio farmacéutico",
          "Caso: adulto exfumador con disnea y espirometría obstructiva"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-1.webp",
    "capitulos": 6,
    "figuras": 21,
    "imagenes": 12,
    "referencias": 50,
    "paginas": 71,
    "imprenta": {
      "paginas": 76,
      "blancas": 5,
      "lomoMm": 4.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-2",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-2",
    "titulo": "Farmacología de broncodilatadores, corticoides inhalados y otros controladores",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 7 a 12",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre farmacología de broncodilatadores, corticoides inhalados y otros controladores: 6 capítulos con lectura citada en normas Vancouver (85 referencias), 24 figuras para decidir, 13 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: familias de medicamentos y vía inhalada",
          "SABA y SAMA: salbutamol e ipratropio, uso de rescate y riesgos del sobreuso",
          "LABA y LAMA: formoterol, salmeterol, tiotropio y otros broncodilatadores de mantenimiento",
          "Corticoides inhalados: mecanismo, uso en asma y EPOC y efectos adversos",
          "Montelukast y otros controladores: eficacia comparada y seguridad neuropsiquiátrica",
          "Caso: paciente con asma que solo usa salbutamol y presenta sobreuso"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-2.webp",
    "capitulos": 6,
    "figuras": 24,
    "imagenes": 13,
    "referencias": 85,
    "paginas": 75,
    "imprenta": {
      "paginas": 80,
      "blancas": 5,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-3",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-3",
    "titulo": "Farmacoterapia del asma: tratamiento escalonado, MART y asma grave",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 13 a 19",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre farmacoterapia del asma: tratamiento escalonado, MART y asma grave: 7 capítulos con lectura citada en normas Vancouver (50 referencias), 23 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: metas y ciclo de manejo del asma según GINA 2026",
          "Vías 1 y 2 de GINA 2026 en adultos y adolescentes: pasos 1 a 5",
          "MART con budesonida-formoterol: dosificación, límites y educación",
          "Asma en niños de 6 a 11 años: pasos de tratamiento, crisis y dispositivos",
          "Asma de difícil control vs asma grave: evaluación y opciones del paso 5",
          "Biológicos en asma grave: anti-IgE, anti-IL-5, anti-IL-4Rα y anti-TSLP",
          "Caso: asma no controlada en el paso 4 con MART"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-3.webp",
    "capitulos": 7,
    "figuras": 23,
    "imagenes": 15,
    "referencias": 50,
    "paginas": 81,
    "imprenta": {
      "paginas": 84,
      "blancas": 3,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-4",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-4",
    "titulo": "Farmacoterapia de la EPOC y manejo de exacerbaciones",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 20 a 26",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre farmacoterapia de la EPOC y manejo de exacerbaciones: 7 capítulos con lectura citada en normas Vancouver (81 referencias), 23 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: objetivos del manejo de la EPOC y cambios de GOLD 2026",
          "Clasificación ABE y tratamiento inicial de la EPOC según GOLD 2026",
          "Seguimiento en EPOC: triple terapia, eosinófilos y retiro del corticoide inhalado",
          "Roflumilast, azitromicina y biológicos (dupilumab y mepolizumab) en EPOC",
          "Exacerbaciones del asma: manejo inicial, corticoide oral y alta segura",
          "Exacerbaciones de la EPOC: broncodilatadores, corticoide sistémico y antibióticos",
          "Caso: paciente con EPOC al egreso de una hospitalización por exacerbación"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-4.webp",
    "capitulos": 7,
    "figuras": 23,
    "imagenes": 16,
    "referencias": 81,
    "paginas": 85,
    "imprenta": {
      "paginas": 92,
      "blancas": 7,
      "lomoMm": 5.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-5",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-5",
    "titulo": "Dispositivos, adherencia, prevención y seguimiento farmacoterapéutico",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 27 a 34",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre dispositivos, adherencia, prevención y seguimiento farmacoterapéutico: 8 capítulos con lectura citada en normas Vancouver (87 referencias), 26 figuras para decidir, 17 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: técnica, adherencia, prevención y seguimiento",
          "Tipos de dispositivos de inhalación y criterios de selección",
          "Enseñanza y verificación de la técnica inhalatoria: pMDI con cámara y polvo seco",
          "Adherencia al tratamiento inhalado: medición e intervenciones del QF",
          "Vacunación y prevención en asma y EPOC: influenza, neumococo, VSR y cesación tabáquica",
          "Seguimiento farmacoterapéutico en asma y EPOC: herramientas e indicadores",
          "Farmacovigilancia de medicamentos respiratorios: señales, reporte y normativa INVIMA",
          "Caso integrador: paciente con rasgos de asma y EPOC, sin corticoide inhalado y con reacción adversa"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-profesional-vol-5.webp",
    "capitulos": 8,
    "figuras": 26,
    "imagenes": 17,
    "referencias": 87,
    "paginas": 93,
    "imprenta": {
      "paginas": 100,
      "blancas": 7,
      "lomoMm": 5.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-1",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-1",
    "titulo": "Fundamentos: asma, EPOC, diagnóstico diferencial y contexto colombiano",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 1 a 6",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos: asma, EPOC, diagnóstico diferencial y contexto colombiano: 6 capítulos con objetivos, conceptos clave, lectura citada (50 referencias), 21 figuras, 12 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: farmacoterapia del asma y la EPOC en 2026",
          "Asma: definición, fenotipos y criterios diagnósticos según GINA 2026",
          "EPOC: definición, factores de riesgo y diagnóstico espirométrico según GOLD 2026",
          "Diagnóstico diferencial entre asma y EPOC y superposición de rasgos",
          "Contexto colombiano: guías nacionales, cobertura y servicio farmacéutico",
          "Caso: adulto exfumador con disnea y espirometría obstructiva"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-1.webp",
    "capitulos": 6,
    "figuras": 21,
    "imagenes": 12,
    "referencias": 50,
    "paginas": 98,
    "imprenta": {
      "paginas": 108,
      "blancas": 10,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-2",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-2",
    "titulo": "Farmacología de broncodilatadores, corticoides inhalados y otros controladores",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 7 a 12",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre farmacología de broncodilatadores, corticoides inhalados y otros controladores: 6 capítulos con objetivos, conceptos clave, lectura citada (85 referencias), 24 figuras, 13 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: familias de medicamentos y vía inhalada",
          "SABA y SAMA: salbutamol e ipratropio, uso de rescate y riesgos del sobreuso",
          "LABA y LAMA: formoterol, salmeterol, tiotropio y otros broncodilatadores de mantenimiento",
          "Corticoides inhalados: mecanismo, uso en asma y EPOC y efectos adversos",
          "Montelukast y otros controladores: eficacia comparada y seguridad neuropsiquiátrica",
          "Caso: paciente con asma que solo usa salbutamol y presenta sobreuso"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-2.webp",
    "capitulos": 6,
    "figuras": 24,
    "imagenes": 13,
    "referencias": 85,
    "paginas": 103,
    "imprenta": {
      "paginas": 108,
      "blancas": 5,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-3",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-3",
    "titulo": "Farmacoterapia del asma: tratamiento escalonado, MART y asma grave",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 13 a 19",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre farmacoterapia del asma: tratamiento escalonado, MART y asma grave: 7 capítulos con objetivos, conceptos clave, lectura citada (50 referencias), 23 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: metas y ciclo de manejo del asma según GINA 2026",
          "Vías 1 y 2 de GINA 2026 en adultos y adolescentes: pasos 1 a 5",
          "MART con budesonida-formoterol: dosificación, límites y educación",
          "Asma en niños de 6 a 11 años: pasos de tratamiento, crisis y dispositivos",
          "Asma de difícil control vs asma grave: evaluación y opciones del paso 5",
          "Biológicos en asma grave: anti-IgE, anti-IL-5, anti-IL-4Rα y anti-TSLP",
          "Caso: asma no controlada en el paso 4 con MART"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-3.webp",
    "capitulos": 7,
    "figuras": 23,
    "imagenes": 15,
    "referencias": 50,
    "paginas": 116,
    "imprenta": {
      "paginas": 124,
      "blancas": 8,
      "lomoMm": 6.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-4",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-4",
    "titulo": "Farmacoterapia de la EPOC y manejo de exacerbaciones",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 20 a 26",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre farmacoterapia de la EPOC y manejo de exacerbaciones: 7 capítulos con objetivos, conceptos clave, lectura citada (81 referencias), 23 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: objetivos del manejo de la EPOC y cambios de GOLD 2026",
          "Clasificación ABE y tratamiento inicial de la EPOC según GOLD 2026",
          "Seguimiento en EPOC: triple terapia, eosinófilos y retiro del corticoide inhalado",
          "Roflumilast, azitromicina y biológicos (dupilumab y mepolizumab) en EPOC",
          "Exacerbaciones del asma: manejo inicial, corticoide oral y alta segura",
          "Exacerbaciones de la EPOC: broncodilatadores, corticoide sistémico y antibióticos",
          "Caso: paciente con EPOC al egreso de una hospitalización por exacerbación"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-4.webp",
    "capitulos": 7,
    "figuras": 23,
    "imagenes": 16,
    "referencias": 81,
    "paginas": 117,
    "imprenta": {
      "paginas": 124,
      "blancas": 7,
      "lomoMm": 6.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-5",
    "slug": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-5",
    "titulo": "Dispositivos, adherencia, prevención y seguimiento farmacoterapéutico",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia del Asma y la EPOC: capítulos 27 a 34",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre dispositivos, adherencia, prevención y seguimiento farmacoterapéutico: 8 capítulos con objetivos, conceptos clave, lectura citada (87 referencias), 26 figuras, 17 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: técnica, adherencia, prevención y seguimiento",
          "Tipos de dispositivos de inhalación y criterios de selección",
          "Enseñanza y verificación de la técnica inhalatoria: pMDI con cámara y polvo seco",
          "Adherencia al tratamiento inhalado: medición e intervenciones del QF",
          "Vacunación y prevención en asma y EPOC: influenza, neumococo, VSR y cesación tabáquica",
          "Seguimiento farmacoterapéutico en asma y EPOC: herramientas e indicadores",
          "Farmacovigilancia de medicamentos respiratorios: señales, reporte y normativa INVIMA",
          "Caso integrador: paciente con rasgos de asma y EPOC, sin corticoide inhalado y con reacción adversa"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-guia-de-estudio-vol-5.webp",
    "capitulos": 8,
    "figuras": 26,
    "imagenes": 17,
    "referencias": 87,
    "paginas": 130,
    "imprenta": {
      "paginas": 140,
      "blancas": 10,
      "lomoMm": 7.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-del-asma-y-la-epoc-cuaderno-de-repaso",
    "slug": "farmacoterapia-del-asma-y-la-epoc-cuaderno-de-repaso",
    "titulo": "Farmacoterapia del asma y la EPOC",
    "subtitulo": "El curso completo en 34 capítulos, del Curso de Farmacoterapia del Asma y la EPOC",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "farmacoterapia-del-asma-y-la-epoc-cuaderno-de-repaso",
    "area": "Farmacología clínica",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de farmacoterapia del asma y la EPOC para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 34 capítulos con conceptos clave, mapas para repasar, figuras clave, 34 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Fundamentos: asma, EPOC, diagnóstico diferencial y contexto colombiano",
        "capitulos": [
          "Introducción al curso: farmacoterapia del asma y la EPOC en 2026",
          "Asma: definición, fenotipos y criterios diagnósticos según GINA 2026",
          "EPOC: definición, factores de riesgo y diagnóstico espirométrico según GOLD 2026",
          "Diagnóstico diferencial entre asma y EPOC y superposición de rasgos",
          "Contexto colombiano: guías nacionales, cobertura y servicio farmacéutico",
          "Caso: adulto exfumador con disnea y espirometría obstructiva"
        ]
      },
      {
        "unidad": "Unidad 2: Farmacología de broncodilatadores, corticoides inhalados y otros controladores",
        "capitulos": [
          "Introducción a la unidad: familias de medicamentos y vía inhalada",
          "SABA y SAMA: salbutamol e ipratropio, uso de rescate y riesgos del sobreuso",
          "LABA y LAMA: formoterol, salmeterol, tiotropio y otros broncodilatadores de mantenimiento",
          "Corticoides inhalados: mecanismo, uso en asma y EPOC y efectos adversos",
          "Montelukast y otros controladores: eficacia comparada y seguridad neuropsiquiátrica",
          "Caso: paciente con asma que solo usa salbutamol y presenta sobreuso"
        ]
      },
      {
        "unidad": "Unidad 3: Farmacoterapia del asma: tratamiento escalonado, MART y asma grave",
        "capitulos": [
          "Introducción a la unidad: metas y ciclo de manejo del asma según GINA 2026",
          "Vías 1 y 2 de GINA 2026 en adultos y adolescentes: pasos 1 a 5",
          "MART con budesonida-formoterol: dosificación, límites y educación",
          "Asma en niños de 6 a 11 años: pasos de tratamiento, crisis y dispositivos",
          "Asma de difícil control vs asma grave: evaluación y opciones del paso 5",
          "Biológicos en asma grave: anti-IgE, anti-IL-5, anti-IL-4Rα y anti-TSLP",
          "Caso: asma no controlada en el paso 4 con MART"
        ]
      },
      {
        "unidad": "Unidad 4: Farmacoterapia de la EPOC y manejo de exacerbaciones",
        "capitulos": [
          "Introducción a la unidad: objetivos del manejo de la EPOC y cambios de GOLD 2026",
          "Clasificación ABE y tratamiento inicial de la EPOC según GOLD 2026",
          "Seguimiento en EPOC: triple terapia, eosinófilos y retiro del corticoide inhalado",
          "Roflumilast, azitromicina y biológicos (dupilumab y mepolizumab) en EPOC",
          "Exacerbaciones del asma: manejo inicial, corticoide oral y alta segura",
          "Exacerbaciones de la EPOC: broncodilatadores, corticoide sistémico y antibióticos",
          "Caso: paciente con EPOC al egreso de una hospitalización por exacerbación"
        ]
      },
      {
        "unidad": "Unidad 5: Dispositivos, adherencia, prevención y seguimiento farmacoterapéutico",
        "capitulos": [
          "Introducción a la unidad: técnica, adherencia, prevención y seguimiento",
          "Tipos de dispositivos de inhalación y criterios de selección",
          "Enseñanza y verificación de la técnica inhalatoria: pMDI con cámara y polvo seco",
          "Adherencia al tratamiento inhalado: medición e intervenciones del QF",
          "Vacunación y prevención en asma y EPOC: influenza, neumococo, VSR y cesación tabáquica",
          "Seguimiento farmacoterapéutico en asma y EPOC: herramientas e indicadores",
          "Farmacovigilancia de medicamentos respiratorios: señales, reporte y normativa INVIMA",
          "Caso integrador: paciente con rasgos de asma y EPOC, sin corticoide inhalado y con reacción adversa"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-del-asma-y-la-epoc-cuaderno-de-repaso.webp",
    "capitulos": 34,
    "figuras": 83,
    "imagenes": 34,
    "referencias": 353,
    "paginas": 224,
    "imprenta": {
      "paginas": 228,
      "blancas": 4,
      "lomoMm": 11.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-del-asma-y-la-epoc",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-1",
    "slug": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-1",
    "titulo": "Fundamentos y marco normativo de la auditoría farmacéutica",
    "subtitulo": "Unidad 1 del Curso de Auditoría de Calidad Farmacéutica: capítulos 1 a 6",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos y marco normativo de la auditoría farmacéutica: 6 capítulos con lectura citada en normas Vancouver (41 referencias), 13 figuras para decidir, 13 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la auditoría como herramienta de calidad farmacéutica",
          "Definiciones clave y los siete principios de auditoría",
          "Tipos de auditoría: primera, segunda y tercera parte, autoinspección e inspección regulatoria",
          "Resoluciones 1160 de 2016 y 3619 de 2013 como criterios de auditoría",
          "Decreto 780 de 2016 y Resolución 1403 de 2007: criterios para auditar el servicio farmacéutico",
          "La inspección INVIMA: certificaciones, actas y medidas sanitarias"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-profesional-vol-1.webp",
    "capitulos": 6,
    "figuras": 13,
    "imagenes": 13,
    "referencias": 41,
    "paginas": 70,
    "imprenta": {
      "paginas": 76,
      "blancas": 6,
      "lomoMm": 4.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-2",
    "slug": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-2",
    "titulo": "Gestión del programa de auditoría y competencias del auditor",
    "subtitulo": "Unidad 2 del Curso de Auditoría de Calidad Farmacéutica: capítulos 7 a 11",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre gestión del programa de auditoría y competencias del auditor: 5 capítulos con lectura citada en normas Vancouver (41 referencias), 17 figuras para decidir, 11 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: del auditor individual al programa de auditoría",
          "Establecer objetivos, alcance y recursos del programa de auditoría",
          "Auditoría basada en riesgos: priorización de áreas, procesos y proveedores",
          "Competencias, selección y evaluación de auditores (capítulo 7 ISO 19011)",
          "Ética, comunicación y comportamiento del auditor en campo"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-profesional-vol-2.webp",
    "capitulos": 5,
    "figuras": 17,
    "imagenes": 11,
    "referencias": 41,
    "paginas": 65,
    "imprenta": {
      "paginas": 72,
      "blancas": 7,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-3",
    "slug": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-3",
    "titulo": "Planificación y ejecución de la auditoría",
    "subtitulo": "Unidad 3 del Curso de Auditoría de Calidad Farmacéutica: capítulos 12 a 19",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre planificación y ejecución de la auditoría: 8 capítulos con lectura citada en normas Vancouver (42 referencias), 29 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el ciclo de una auditoría individual",
          "Elaboración del plan de auditoría",
          "Listas de verificación basadas en las guías de inspección INVIMA",
          "La reunión de apertura",
          "Técnicas de entrevista y recolección de evidencia objetiva",
          "Recorrido de planta y técnicas de muestreo",
          "Auditoría a proveedores y fabricantes por contrato",
          "Auditorías remotas e híbridas"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-profesional-vol-3.webp",
    "capitulos": 8,
    "figuras": 29,
    "imagenes": 16,
    "referencias": 42,
    "paginas": 89,
    "imprenta": {
      "paginas": 96,
      "blancas": 7,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-4",
    "slug": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-4",
    "titulo": "Hallazgos, informe y seguimiento",
    "subtitulo": "Unidad 4 del Curso de Auditoría de Calidad Farmacéutica: capítulos 20 a 26",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre hallazgos, informe y seguimiento: 7 capítulos con lectura citada en normas Vancouver (54 referencias), 18 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: de la evidencia a la mejora",
          "Redacción de hallazgos: no conformidad, observación y oportunidad de mejora",
          "Clasificación de hallazgos: crítico, mayor y menor",
          "La reunión de cierre",
          "Elaboración y distribución del informe de auditoría",
          "Seguimiento y cierre de hallazgos: evaluación de planes de acción y verificación de eficacia",
          "Evaluación y mejora del programa de auditoría"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-profesional-vol-4.webp",
    "capitulos": 7,
    "figuras": 18,
    "imagenes": 15,
    "referencias": 54,
    "paginas": 79,
    "imprenta": {
      "paginas": 84,
      "blancas": 5,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-5",
    "slug": "auditoria-de-calidad-farmaceutica-guia-profesional-vol-5",
    "titulo": "Auditoría a servicios farmacéuticos y preparación para visitas del INVIMA",
    "subtitulo": "Unidad 5 del Curso de Auditoría de Calidad Farmacéutica: capítulos 27 a 32",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre auditoría a servicios farmacéuticos y preparación para visitas del INVIMA: 6 capítulos con lectura citada en normas Vancouver (48 referencias), 19 figuras para decidir, 14 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: auditar el servicio farmacéutico y prepararse para la autoridad",
          "Auditoría al servicio farmacéutico hospitalario y ambulatorio",
          "Auditoría e inspección a droguerías y establecimientos farmacéuticos minoristas",
          "Preparación previa: autoinspección integral y alistamiento documental",
          "Durante y después de la visita: atención al inspector, acta y plan de mejoramiento",
          "Caso integrador: simulacro de inspección BPM"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-profesional-vol-5.webp",
    "capitulos": 6,
    "figuras": 19,
    "imagenes": 14,
    "referencias": 48,
    "paginas": 71,
    "imprenta": {
      "paginas": 76,
      "blancas": 5,
      "lomoMm": 4.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-1",
    "slug": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-1",
    "titulo": "Fundamentos y marco normativo de la auditoría farmacéutica",
    "subtitulo": "Unidad 1 del Curso de Auditoría de Calidad Farmacéutica: capítulos 1 a 6",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos y marco normativo de la auditoría farmacéutica: 6 capítulos con objetivos, conceptos clave, lectura citada (41 referencias), 13 figuras, 13 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la auditoría como herramienta de calidad farmacéutica",
          "Definiciones clave y los siete principios de auditoría",
          "Tipos de auditoría: primera, segunda y tercera parte, autoinspección e inspección regulatoria",
          "Resoluciones 1160 de 2016 y 3619 de 2013 como criterios de auditoría",
          "Decreto 780 de 2016 y Resolución 1403 de 2007: criterios para auditar el servicio farmacéutico",
          "La inspección INVIMA: certificaciones, actas y medidas sanitarias"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-1.webp",
    "capitulos": 6,
    "figuras": 13,
    "imagenes": 13,
    "referencias": 41,
    "paginas": 98,
    "imprenta": {
      "paginas": 108,
      "blancas": 10,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-2",
    "slug": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-2",
    "titulo": "Gestión del programa de auditoría y competencias del auditor",
    "subtitulo": "Unidad 2 del Curso de Auditoría de Calidad Farmacéutica: capítulos 7 a 11",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre gestión del programa de auditoría y competencias del auditor: 5 capítulos con objetivos, conceptos clave, lectura citada (41 referencias), 17 figuras, 11 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: del auditor individual al programa de auditoría",
          "Establecer objetivos, alcance y recursos del programa de auditoría",
          "Auditoría basada en riesgos: priorización de áreas, procesos y proveedores",
          "Competencias, selección y evaluación de auditores (capítulo 7 ISO 19011)",
          "Ética, comunicación y comportamiento del auditor en campo"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-2.webp",
    "capitulos": 5,
    "figuras": 17,
    "imagenes": 11,
    "referencias": 41,
    "paginas": 87,
    "imprenta": {
      "paginas": 92,
      "blancas": 5,
      "lomoMm": 5.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-3",
    "slug": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-3",
    "titulo": "Planificación y ejecución de la auditoría",
    "subtitulo": "Unidad 3 del Curso de Auditoría de Calidad Farmacéutica: capítulos 12 a 19",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre planificación y ejecución de la auditoría: 8 capítulos con objetivos, conceptos clave, lectura citada (42 referencias), 29 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el ciclo de una auditoría individual",
          "Elaboración del plan de auditoría",
          "Listas de verificación basadas en las guías de inspección INVIMA",
          "La reunión de apertura",
          "Técnicas de entrevista y recolección de evidencia objetiva",
          "Recorrido de planta y técnicas de muestreo",
          "Auditoría a proveedores y fabricantes por contrato",
          "Auditorías remotas e híbridas"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-3.webp",
    "capitulos": 8,
    "figuras": 29,
    "imagenes": 16,
    "referencias": 42,
    "paginas": 122,
    "imprenta": {
      "paginas": 132,
      "blancas": 10,
      "lomoMm": 7.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-4",
    "slug": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-4",
    "titulo": "Hallazgos, informe y seguimiento",
    "subtitulo": "Unidad 4 del Curso de Auditoría de Calidad Farmacéutica: capítulos 20 a 26",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre hallazgos, informe y seguimiento: 7 capítulos con objetivos, conceptos clave, lectura citada (54 referencias), 18 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: de la evidencia a la mejora",
          "Redacción de hallazgos: no conformidad, observación y oportunidad de mejora",
          "Clasificación de hallazgos: crítico, mayor y menor",
          "La reunión de cierre",
          "Elaboración y distribución del informe de auditoría",
          "Seguimiento y cierre de hallazgos: evaluación de planes de acción y verificación de eficacia",
          "Evaluación y mejora del programa de auditoría"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-4.webp",
    "capitulos": 7,
    "figuras": 18,
    "imagenes": 15,
    "referencias": 54,
    "paginas": 108,
    "imprenta": {
      "paginas": 116,
      "blancas": 8,
      "lomoMm": 6.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-5",
    "slug": "auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-5",
    "titulo": "Auditoría a servicios farmacéuticos y preparación para visitas del INVIMA",
    "subtitulo": "Unidad 5 del Curso de Auditoría de Calidad Farmacéutica: capítulos 27 a 32",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "auditoria-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre auditoría a servicios farmacéuticos y preparación para visitas del INVIMA: 6 capítulos con objetivos, conceptos clave, lectura citada (48 referencias), 19 figuras, 14 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: auditar el servicio farmacéutico y prepararse para la autoridad",
          "Auditoría al servicio farmacéutico hospitalario y ambulatorio",
          "Auditoría e inspección a droguerías y establecimientos farmacéuticos minoristas",
          "Preparación previa: autoinspección integral y alistamiento documental",
          "Durante y después de la visita: atención al inspector, acta y plan de mejoramiento",
          "Caso integrador: simulacro de inspección BPM"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-guia-de-estudio-vol-5.webp",
    "capitulos": 6,
    "figuras": 19,
    "imagenes": 14,
    "referencias": 48,
    "paginas": 96,
    "imprenta": {
      "paginas": 104,
      "blancas": 8,
      "lomoMm": 5.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "auditoria-de-calidad-farmaceutica-cuaderno-de-repaso",
    "slug": "auditoria-de-calidad-farmaceutica-cuaderno-de-repaso",
    "titulo": "Auditoría de calidad farmacéutica",
    "subtitulo": "El curso completo en 32 capítulos, del Curso de Auditoría de Calidad Farmacéutica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "auditoria-de-calidad-farmaceutica-cuaderno-de-repaso",
    "area": "Calidad",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de auditoría de calidad farmacéutica para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 32 capítulos con conceptos clave, mapas para repasar, figuras clave, 32 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Fundamentos y marco normativo de la auditoría farmacéutica",
        "capitulos": [
          "Introducción al curso: la auditoría como herramienta de calidad farmacéutica",
          "Definiciones clave y los siete principios de auditoría",
          "Tipos de auditoría: primera, segunda y tercera parte, autoinspección e inspección regulatoria",
          "Resoluciones 1160 de 2016 y 3619 de 2013 como criterios de auditoría",
          "Decreto 780 de 2016 y Resolución 1403 de 2007: criterios para auditar el servicio farmacéutico",
          "La inspección INVIMA: certificaciones, actas y medidas sanitarias"
        ]
      },
      {
        "unidad": "Unidad 2: Gestión del programa de auditoría y competencias del auditor",
        "capitulos": [
          "Introducción a la unidad: del auditor individual al programa de auditoría",
          "Establecer objetivos, alcance y recursos del programa de auditoría",
          "Auditoría basada en riesgos: priorización de áreas, procesos y proveedores",
          "Competencias, selección y evaluación de auditores (capítulo 7 ISO 19011)",
          "Ética, comunicación y comportamiento del auditor en campo"
        ]
      },
      {
        "unidad": "Unidad 3: Planificación y ejecución de la auditoría",
        "capitulos": [
          "Introducción a la unidad: el ciclo de una auditoría individual",
          "Elaboración del plan de auditoría",
          "Listas de verificación basadas en las guías de inspección INVIMA",
          "La reunión de apertura",
          "Técnicas de entrevista y recolección de evidencia objetiva",
          "Recorrido de planta y técnicas de muestreo",
          "Auditoría a proveedores y fabricantes por contrato",
          "Auditorías remotas e híbridas"
        ]
      },
      {
        "unidad": "Unidad 4: Hallazgos, informe y seguimiento",
        "capitulos": [
          "Introducción a la unidad: de la evidencia a la mejora",
          "Redacción de hallazgos: no conformidad, observación y oportunidad de mejora",
          "Clasificación de hallazgos: crítico, mayor y menor",
          "La reunión de cierre",
          "Elaboración y distribución del informe de auditoría",
          "Seguimiento y cierre de hallazgos: evaluación de planes de acción y verificación de eficacia",
          "Evaluación y mejora del programa de auditoría"
        ]
      },
      {
        "unidad": "Unidad 5: Auditoría a servicios farmacéuticos y preparación para visitas del INVIMA",
        "capitulos": [
          "Introducción a la unidad: auditar el servicio farmacéutico y prepararse para la autoridad",
          "Auditoría al servicio farmacéutico hospitalario y ambulatorio",
          "Auditoría e inspección a droguerías y establecimientos farmacéuticos minoristas",
          "Preparación previa: autoinspección integral y alistamiento documental",
          "Durante y después de la visita: atención al inspector, acta y plan de mejoramiento",
          "Caso integrador: simulacro de inspección BPM"
        ]
      }
    ],
    "portada": "/img/ebooks/auditoria-de-calidad-farmaceutica-cuaderno-de-repaso.webp",
    "capitulos": 32,
    "figuras": 75,
    "imagenes": 32,
    "referencias": 226,
    "paginas": 195,
    "imprenta": {
      "paginas": 200,
      "blancas": 5,
      "lomoMm": 10.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-auditoria-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-profesional-vol-1",
    "slug": "farmacologia-endocrina-guia-profesional-vol-1",
    "titulo": "Diabetes mellitus: bases terapéuticas e insulinoterapia",
    "subtitulo": "Unidad 1 del Curso de Farmacología Endocrina: capítulos 1 a 8",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-endocrina-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre diabetes mellitus: bases terapéuticas e insulinoterapia: 8 capítulos con lectura citada en normas Vancouver (76 referencias), 24 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: farmacología endocrina para el QF en Colombia",
          "Fisiopatología de la DM1 y DM2 y dianas farmacológicas",
          "Metas glucémicas y guías: GPC MinSalud/IETS y ADA Standards of Care 2026",
          "Tipos de insulina y perfiles de acción",
          "Esquemas de insulinización: basal, basal-plus y basal-bolo",
          "Dispositivos, técnica de inyección y conservación de la insulina",
          "Hipoglucemia: clasificación, causas farmacológicas y tratamiento",
          "Caso: rol del QF en la educación del paciente con DM1 en insulinoterapia"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-profesional-vol-1.webp",
    "capitulos": 8,
    "figuras": 24,
    "imagenes": 16,
    "referencias": 76,
    "paginas": 92,
    "imprenta": {
      "paginas": 100,
      "blancas": 8,
      "lomoMm": 5.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-profesional-vol-2",
    "slug": "farmacologia-endocrina-guia-profesional-vol-2",
    "titulo": "Antidiabéticos no insulínicos y farmacoterapia de la obesidad",
    "subtitulo": "Unidad 2 del Curso de Farmacología Endocrina: capítulos 9 a 17",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-endocrina-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre antidiabéticos no insulínicos y farmacoterapia de la obesidad: 9 capítulos con lectura citada en normas Vancouver (110 referencias), 28 figuras para decidir, 19 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: del control glucémico al beneficio cardiorrenal",
          "Metformina: mecanismo, farmacocinética, función renal y seguridad",
          "Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y riesgos",
          "Inhibidores de la DPP-4",
          "Agonistas del receptor de GLP-1 y agonista dual GIP/GLP-1: semaglutida y tirzepatida",
          "Inhibidores de SGLT2: beneficio cardiorrenal y seguridad",
          "Algoritmo de tratamiento de la DM2 centrado en comorbilidades",
          "Farmacoterapia actual de la obesidad",
          "Caso: DM2 con enfermedad renal crónica e insuficiencia cardiaca"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-profesional-vol-2.webp",
    "capitulos": 9,
    "figuras": 28,
    "imagenes": 19,
    "referencias": 110,
    "paginas": 107,
    "imprenta": {
      "paginas": 120,
      "blancas": 13,
      "lomoMm": 6.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-profesional-vol-3",
    "slug": "farmacologia-endocrina-guia-profesional-vol-3",
    "titulo": "Tiroides y glucocorticoides",
    "subtitulo": "Unidad 3 del Curso de Farmacología Endocrina: capítulos 18 a 23",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-endocrina-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre tiroides y glucocorticoides: 6 capítulos con lectura citada en normas Vancouver (44 referencias), 23 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el eje tiroideo y el eje hipotálamo-hipófisis-suprarrenal",
          "Levotiroxina: absorción, interacciones y monitorización",
          "Antitiroideos: metimazol y propiltiouracilo; agranulocitosis y hepatotoxicidad",
          "Caso: hipotiroidismo descompensado por interacciones y cambio de marca",
          "Glucocorticoides: mecanismo, equivalencias y efectos adversos",
          "Supresión del eje HHS, retiro gradual y dosis de estrés"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-profesional-vol-3.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 15,
    "referencias": 44,
    "paginas": 75,
    "imprenta": {
      "paginas": 80,
      "blancas": 5,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-profesional-vol-4",
    "slug": "farmacologia-endocrina-guia-profesional-vol-4",
    "titulo": "Metabolismo óseo e hipófisis",
    "subtitulo": "Unidad 4 del Curso de Farmacología Endocrina: capítulos 24 a 29",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-endocrina-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre metabolismo óseo e hipófisis: 6 capítulos con lectura citada en normas Vancouver (38 referencias), 20 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: remodelado óseo y regulación hipofisaria",
          "Calcio, vitamina D y bisfosfonatos",
          "Denosumab, teriparatida y romosozumab",
          "Caso: osteoporosis inducida por glucocorticoides y discontinuación de denosumab",
          "Hormona de crecimiento (somatropina): indicaciones y seguimiento",
          "Desmopresina: diabetes insípida, enuresis y riesgo de hiponatremia"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-profesional-vol-4.webp",
    "capitulos": 6,
    "figuras": 20,
    "imagenes": 15,
    "referencias": 38,
    "paginas": 76,
    "imprenta": {
      "paginas": 84,
      "blancas": 8,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-profesional-vol-5",
    "slug": "farmacologia-endocrina-guia-profesional-vol-5",
    "titulo": "Hormonas sexuales",
    "subtitulo": "Unidad 5 del Curso de Farmacología Endocrina: capítulos 30 a 35",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-endocrina-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre hormonas sexuales: 6 capítulos con lectura citada en normas Vancouver (30 referencias), 14 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: estrógenos, progestágenos y andrógenos",
          "Tipos de anticoncepción hormonal",
          "Criterios médicos de elegibilidad OMS e interacciones",
          "Caso: anticoncepción combinada en mujer fumadora con migraña con aura",
          "Terapia hormonal de la menopausia",
          "Testosterona: hipogonadismo masculino, monitorización y uso indebido"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-profesional-vol-5.webp",
    "capitulos": 6,
    "figuras": 14,
    "imagenes": 15,
    "referencias": 30,
    "paginas": 69,
    "imprenta": {
      "paginas": 72,
      "blancas": 3,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-de-estudio-vol-1",
    "slug": "farmacologia-endocrina-guia-de-estudio-vol-1",
    "titulo": "Diabetes mellitus: bases terapéuticas e insulinoterapia",
    "subtitulo": "Unidad 1 del Curso de Farmacología Endocrina: capítulos 1 a 8",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-endocrina-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre diabetes mellitus: bases terapéuticas e insulinoterapia: 8 capítulos con objetivos, conceptos clave, lectura citada (76 referencias), 24 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: farmacología endocrina para el QF en Colombia",
          "Fisiopatología de la DM1 y DM2 y dianas farmacológicas",
          "Metas glucémicas y guías: GPC MinSalud/IETS y ADA Standards of Care 2026",
          "Tipos de insulina y perfiles de acción",
          "Esquemas de insulinización: basal, basal-plus y basal-bolo",
          "Dispositivos, técnica de inyección y conservación de la insulina",
          "Hipoglucemia: clasificación, causas farmacológicas y tratamiento",
          "Caso: rol del QF en la educación del paciente con DM1 en insulinoterapia"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-de-estudio-vol-1.webp",
    "capitulos": 8,
    "figuras": 24,
    "imagenes": 16,
    "referencias": 76,
    "paginas": 125,
    "imprenta": {
      "paginas": 136,
      "blancas": 11,
      "lomoMm": 7.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-de-estudio-vol-2",
    "slug": "farmacologia-endocrina-guia-de-estudio-vol-2",
    "titulo": "Antidiabéticos no insulínicos y farmacoterapia de la obesidad",
    "subtitulo": "Unidad 2 del Curso de Farmacología Endocrina: capítulos 9 a 17",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-endocrina-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre antidiabéticos no insulínicos y farmacoterapia de la obesidad: 9 capítulos con objetivos, conceptos clave, lectura citada (110 referencias), 28 figuras, 19 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: del control glucémico al beneficio cardiorrenal",
          "Metformina: mecanismo, farmacocinética, función renal y seguridad",
          "Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y riesgos",
          "Inhibidores de la DPP-4",
          "Agonistas del receptor de GLP-1 y agonista dual GIP/GLP-1: semaglutida y tirzepatida",
          "Inhibidores de SGLT2: beneficio cardiorrenal y seguridad",
          "Algoritmo de tratamiento de la DM2 centrado en comorbilidades",
          "Farmacoterapia actual de la obesidad",
          "Caso: DM2 con enfermedad renal crónica e insuficiencia cardiaca"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-de-estudio-vol-2.webp",
    "capitulos": 9,
    "figuras": 28,
    "imagenes": 19,
    "referencias": 110,
    "paginas": 144,
    "imprenta": {
      "paginas": 156,
      "blancas": 12,
      "lomoMm": 8.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-de-estudio-vol-3",
    "slug": "farmacologia-endocrina-guia-de-estudio-vol-3",
    "titulo": "Tiroides y glucocorticoides",
    "subtitulo": "Unidad 3 del Curso de Farmacología Endocrina: capítulos 18 a 23",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-endocrina-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre tiroides y glucocorticoides: 6 capítulos con objetivos, conceptos clave, lectura citada (44 referencias), 23 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el eje tiroideo y el eje hipotálamo-hipófisis-suprarrenal",
          "Levotiroxina: absorción, interacciones y monitorización",
          "Antitiroideos: metimazol y propiltiouracilo; agranulocitosis y hepatotoxicidad",
          "Caso: hipotiroidismo descompensado por interacciones y cambio de marca",
          "Glucocorticoides: mecanismo, equivalencias y efectos adversos",
          "Supresión del eje HHS, retiro gradual y dosis de estrés"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-de-estudio-vol-3.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 15,
    "referencias": 44,
    "paginas": 102,
    "imprenta": {
      "paginas": 112,
      "blancas": 10,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-de-estudio-vol-4",
    "slug": "farmacologia-endocrina-guia-de-estudio-vol-4",
    "titulo": "Metabolismo óseo e hipófisis",
    "subtitulo": "Unidad 4 del Curso de Farmacología Endocrina: capítulos 24 a 29",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-endocrina-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre metabolismo óseo e hipófisis: 6 capítulos con objetivos, conceptos clave, lectura citada (38 referencias), 20 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: remodelado óseo y regulación hipofisaria",
          "Calcio, vitamina D y bisfosfonatos",
          "Denosumab, teriparatida y romosozumab",
          "Caso: osteoporosis inducida por glucocorticoides y discontinuación de denosumab",
          "Hormona de crecimiento (somatropina): indicaciones y seguimiento",
          "Desmopresina: diabetes insípida, enuresis y riesgo de hiponatremia"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-de-estudio-vol-4.webp",
    "capitulos": 6,
    "figuras": 20,
    "imagenes": 15,
    "referencias": 38,
    "paginas": 104,
    "imprenta": {
      "paginas": 112,
      "blancas": 8,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-guia-de-estudio-vol-5",
    "slug": "farmacologia-endocrina-guia-de-estudio-vol-5",
    "titulo": "Hormonas sexuales",
    "subtitulo": "Unidad 5 del Curso de Farmacología Endocrina: capítulos 30 a 35",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-endocrina-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre hormonas sexuales: 6 capítulos con objetivos, conceptos clave, lectura citada (30 referencias), 14 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: estrógenos, progestágenos y andrógenos",
          "Tipos de anticoncepción hormonal",
          "Criterios médicos de elegibilidad OMS e interacciones",
          "Caso: anticoncepción combinada en mujer fumadora con migraña con aura",
          "Terapia hormonal de la menopausia",
          "Testosterona: hipogonadismo masculino, monitorización y uso indebido"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-guia-de-estudio-vol-5.webp",
    "capitulos": 6,
    "figuras": 14,
    "imagenes": 15,
    "referencias": 30,
    "paginas": 102,
    "imprenta": {
      "paginas": 108,
      "blancas": 6,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-endocrina-cuaderno-de-repaso",
    "slug": "farmacologia-endocrina-cuaderno-de-repaso",
    "titulo": "Farmacología endocrina",
    "subtitulo": "El curso completo en 35 capítulos, del Curso de Farmacología Endocrina",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "farmacologia-endocrina-cuaderno-de-repaso",
    "area": "Farmacología clínica",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de farmacología endocrina para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 35 capítulos con conceptos clave, mapas para repasar, figuras clave, 35 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Diabetes mellitus: bases terapéuticas e insulinoterapia",
        "capitulos": [
          "Introducción al curso: farmacología endocrina para el QF en Colombia",
          "Fisiopatología de la DM1 y DM2 y dianas farmacológicas",
          "Metas glucémicas y guías: GPC MinSalud/IETS y ADA Standards of Care 2026",
          "Tipos de insulina y perfiles de acción",
          "Esquemas de insulinización: basal, basal-plus y basal-bolo",
          "Dispositivos, técnica de inyección y conservación de la insulina",
          "Hipoglucemia: clasificación, causas farmacológicas y tratamiento",
          "Caso: rol del QF en la educación del paciente con DM1 en insulinoterapia"
        ]
      },
      {
        "unidad": "Unidad 2: Antidiabéticos no insulínicos y farmacoterapia de la obesidad",
        "capitulos": [
          "Introducción a la unidad: del control glucémico al beneficio cardiorrenal",
          "Metformina: mecanismo, farmacocinética, función renal y seguridad",
          "Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y riesgos",
          "Inhibidores de la DPP-4",
          "Agonistas del receptor de GLP-1 y agonista dual GIP/GLP-1: semaglutida y tirzepatida",
          "Inhibidores de SGLT2: beneficio cardiorrenal y seguridad",
          "Algoritmo de tratamiento de la DM2 centrado en comorbilidades",
          "Farmacoterapia actual de la obesidad",
          "Caso: DM2 con enfermedad renal crónica e insuficiencia cardiaca"
        ]
      },
      {
        "unidad": "Unidad 3: Tiroides y glucocorticoides",
        "capitulos": [
          "Introducción a la unidad: el eje tiroideo y el eje hipotálamo-hipófisis-suprarrenal",
          "Levotiroxina: absorción, interacciones y monitorización",
          "Antitiroideos: metimazol y propiltiouracilo; agranulocitosis y hepatotoxicidad",
          "Caso: hipotiroidismo descompensado por interacciones y cambio de marca",
          "Glucocorticoides: mecanismo, equivalencias y efectos adversos",
          "Supresión del eje HHS, retiro gradual y dosis de estrés"
        ]
      },
      {
        "unidad": "Unidad 4: Metabolismo óseo e hipófisis",
        "capitulos": [
          "Introducción a la unidad: remodelado óseo y regulación hipofisaria",
          "Calcio, vitamina D y bisfosfonatos",
          "Denosumab, teriparatida y romosozumab",
          "Caso: osteoporosis inducida por glucocorticoides y discontinuación de denosumab",
          "Hormona de crecimiento (somatropina): indicaciones y seguimiento",
          "Desmopresina: diabetes insípida, enuresis y riesgo de hiponatremia"
        ]
      },
      {
        "unidad": "Unidad 5: Hormonas sexuales",
        "capitulos": [
          "Introducción a la unidad: estrógenos, progestágenos y andrógenos",
          "Tipos de anticoncepción hormonal",
          "Criterios médicos de elegibilidad OMS e interacciones",
          "Caso: anticoncepción combinada en mujer fumadora con migraña con aura",
          "Terapia hormonal de la menopausia",
          "Testosterona: hipogonadismo masculino, monitorización y uso indebido"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-endocrina-cuaderno-de-repaso.webp",
    "capitulos": 35,
    "figuras": 86,
    "imagenes": 35,
    "referencias": 298,
    "paginas": 222,
    "imprenta": {
      "paginas": 228,
      "blancas": 6,
      "lomoMm": 11.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-endocrina",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-profesional-vol-1",
    "slug": "farmacologia-gastrointestinal-guia-profesional-vol-1",
    "titulo": "Secreción ácida gástrica y fármacos antisecretores",
    "subtitulo": "Unidad 1 del Curso de Farmacología Gastrointestinal: capítulos 1 a 9",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-gastrointestinal-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre secreción ácida gástrica y fármacos antisecretores: 9 capítulos con lectura citada en normas Vancouver (101 referencias), 28 figuras para decidir, 19 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: el QF frente a la farmacoterapia digestiva",
          "Regulación de la secreción ácida: célula parietal, histamina, gastrina y acetilcolina",
          "IBP: mecanismo, farmacocinética, CYP2C19 e interacciones",
          "Seguridad de los IBP: evidencia sobre efectos adversos del uso prolongado",
          "AntiH2 y el retiro de la ranitidina por NDMA: alertas INVIMA 2020",
          "Vonoprazán y los P-CAB: un nuevo paradigma antisecretor",
          "Antiácidos, alginatos y protectores de mucosa",
          "Protocolo de deprescripción de IBP",
          "Caso clínico: polifarmacia en el adulto mayor con IBP crónico sin indicación"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-profesional-vol-1.webp",
    "capitulos": 9,
    "figuras": 28,
    "imagenes": 19,
    "referencias": 101,
    "paginas": 102,
    "imprenta": {
      "paginas": 112,
      "blancas": 10,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-profesional-vol-2",
    "slug": "farmacologia-gastrointestinal-guia-profesional-vol-2",
    "titulo": "ERGE, úlcera péptica y erradicación de Helicobacter pylori",
    "subtitulo": "Unidad 2 del Curso de Farmacología Gastrointestinal: capítulos 10 a 16",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-gastrointestinal-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre ERGE, úlcera péptica y erradicación de Helicobacter pylori: 7 capítulos con lectura citada en normas Vancouver (78 referencias), 27 figuras para decidir, 14 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: enfermedad ácido-péptica y H. pylori en Colombia",
          "ERGE: escalonamiento terapéutico, IBP a dosis estándar o doble y terapia a demanda",
          "Poblaciones especiales: ERGE en embarazo, pediatría y adulto mayor",
          "Úlcera péptica: H. pylori, AINE y gastroprotección",
          "Maastricht VI/Florencia: esquemas actuales de erradicación",
          "Resistencia antimicrobiana de H. pylori en Colombia",
          "Caso clínico: fracaso de la triple terapia y rescate con cuádruple con bismuto"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-profesional-vol-2.webp",
    "capitulos": 7,
    "figuras": 27,
    "imagenes": 14,
    "referencias": 78,
    "paginas": 90,
    "imprenta": {
      "paginas": 96,
      "blancas": 6,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-profesional-vol-3",
    "slug": "farmacologia-gastrointestinal-guia-profesional-vol-3",
    "titulo": "Motilidad digestiva: antieméticos, procinéticos, laxantes, antidiarreicos, SII y probióticos",
    "subtitulo": "Unidad 3 del Curso de Farmacología Gastrointestinal: capítulos 17 a 25",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-gastrointestinal-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre motilidad digestiva: antieméticos, procinéticos, laxantes, antidiarreicos, SII y probióticos: 9 capítulos con lectura citada en normas Vancouver (77 referencias), 28 figuras para decidir, 19 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: control de la motilidad y del vómito",
          "Metoclopramida: advertencias de seguridad (máximo 5 días, discinesia tardía)",
          "Domperidona: riesgo de prolongación del QT e interacciones con inhibidores del CYP3A4",
          "Náuseas y vómitos en el embarazo, la gastroenteritis y el postoperatorio",
          "Laxantes: formadores de masa, osmóticos, estimulantes, emolientes y secretagogos",
          "Antidiarreicos y rehidratación: loperamida, racecadotrilo y SRO",
          "Síndrome de intestino irritable: abordaje farmacológico por subtipo",
          "Probióticos: lo que dice la evidencia",
          "Caso clínico: adulto mayor con náuseas, polifarmacia y prolongación del QT"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-profesional-vol-3.webp",
    "capitulos": 9,
    "figuras": 28,
    "imagenes": 19,
    "referencias": 77,
    "paginas": 104,
    "imprenta": {
      "paginas": 112,
      "blancas": 8,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-profesional-vol-4",
    "slug": "farmacologia-gastrointestinal-guia-profesional-vol-4",
    "titulo": "Enfermedad inflamatoria intestinal",
    "subtitulo": "Unidad 4 del Curso de Farmacología Gastrointestinal: capítulos 26 a 33",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-gastrointestinal-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre enfermedad inflamatoria intestinal: 8 capítulos con lectura citada en normas Vancouver (107 referencias), 28 figuras para decidir, 23 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: colitis ulcerosa y enfermedad de Crohn",
          "Aminosalicilatos y corticoides (budesonida, prednisona)",
          "Tiopurinas y TPMT; metotrexato",
          "Anti-TNF (infliximab, adalimumab) y biosimilares",
          "Vedolizumab y ustekinumab: selectividad intestinal y vía IL-12/23",
          "Inhibidores JAK (tofacitinib, upadacitinib) y restricciones de seguridad",
          "Monitorización, vacunación y embarazo en pacientes con EII",
          "Caso clínico: inicio de infliximab con azatioprina en el sistema de salud colombiano"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-profesional-vol-4.webp",
    "capitulos": 8,
    "figuras": 28,
    "imagenes": 23,
    "referencias": 107,
    "paginas": 104,
    "imprenta": {
      "paginas": 108,
      "blancas": 4,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-profesional-vol-5",
    "slug": "farmacologia-gastrointestinal-guia-profesional-vol-5",
    "titulo": "Hígado y páncreas: cirrosis, hepatotoxicidad y enzimas pancreáticas",
    "subtitulo": "Unidad 5 del Curso de Farmacología Gastrointestinal: capítulos 34 a 40",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacologia-gastrointestinal-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre hígado y páncreas: cirrosis, hepatotoxicidad y enzimas pancreáticas: 7 capítulos con lectura citada en normas Vancouver (47 referencias), 25 figuras para decidir, 17 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: el hígado como órgano de biotransformación",
          "Cambios farmacocinéticos y farmacodinámicos en la cirrosis",
          "Ajuste de dosis según Child-Pugh: procedimiento con ficha técnica",
          "DILI: mecanismos, patrones (índice R) y fármacos implicados",
          "Evaluación de causalidad (RUCAM/RECAM) y manejo",
          "Caso clínico: ictericia colestásica tras amoxicilina-clavulánico y un producto herbal",
          "Terapia de reemplazo con enzimas pancreáticas"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-profesional-vol-5.webp",
    "capitulos": 7,
    "figuras": 25,
    "imagenes": 17,
    "referencias": 47,
    "paginas": 84,
    "imprenta": {
      "paginas": 88,
      "blancas": 4,
      "lomoMm": 4.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-de-estudio-vol-1",
    "slug": "farmacologia-gastrointestinal-guia-de-estudio-vol-1",
    "titulo": "Secreción ácida gástrica y fármacos antisecretores",
    "subtitulo": "Unidad 1 del Curso de Farmacología Gastrointestinal: capítulos 1 a 9",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-gastrointestinal-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre secreción ácida gástrica y fármacos antisecretores: 9 capítulos con objetivos, conceptos clave, lectura citada (101 referencias), 28 figuras, 19 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: el QF frente a la farmacoterapia digestiva",
          "Regulación de la secreción ácida: célula parietal, histamina, gastrina y acetilcolina",
          "IBP: mecanismo, farmacocinética, CYP2C19 e interacciones",
          "Seguridad de los IBP: evidencia sobre efectos adversos del uso prolongado",
          "AntiH2 y el retiro de la ranitidina por NDMA: alertas INVIMA 2020",
          "Vonoprazán y los P-CAB: un nuevo paradigma antisecretor",
          "Antiácidos, alginatos y protectores de mucosa",
          "Protocolo de deprescripción de IBP",
          "Caso clínico: polifarmacia en el adulto mayor con IBP crónico sin indicación"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-de-estudio-vol-1.webp",
    "capitulos": 9,
    "figuras": 28,
    "imagenes": 19,
    "referencias": 101,
    "paginas": 141,
    "imprenta": {
      "paginas": 152,
      "blancas": 11,
      "lomoMm": 8.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-de-estudio-vol-2",
    "slug": "farmacologia-gastrointestinal-guia-de-estudio-vol-2",
    "titulo": "ERGE, úlcera péptica y erradicación de Helicobacter pylori",
    "subtitulo": "Unidad 2 del Curso de Farmacología Gastrointestinal: capítulos 10 a 16",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-gastrointestinal-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre ERGE, úlcera péptica y erradicación de Helicobacter pylori: 7 capítulos con objetivos, conceptos clave, lectura citada (78 referencias), 27 figuras, 14 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: enfermedad ácido-péptica y H. pylori en Colombia",
          "ERGE: escalonamiento terapéutico, IBP a dosis estándar o doble y terapia a demanda",
          "Poblaciones especiales: ERGE en embarazo, pediatría y adulto mayor",
          "Úlcera péptica: H. pylori, AINE y gastroprotección",
          "Maastricht VI/Florencia: esquemas actuales de erradicación",
          "Resistencia antimicrobiana de H. pylori en Colombia",
          "Caso clínico: fracaso de la triple terapia y rescate con cuádruple con bismuto"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-de-estudio-vol-2.webp",
    "capitulos": 7,
    "figuras": 27,
    "imagenes": 14,
    "referencias": 78,
    "paginas": 122,
    "imprenta": {
      "paginas": 128,
      "blancas": 6,
      "lomoMm": 6.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-de-estudio-vol-3",
    "slug": "farmacologia-gastrointestinal-guia-de-estudio-vol-3",
    "titulo": "Motilidad digestiva: antieméticos, procinéticos, laxantes, antidiarreicos, SII y probióticos",
    "subtitulo": "Unidad 3 del Curso de Farmacología Gastrointestinal: capítulos 17 a 25",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-gastrointestinal-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre motilidad digestiva: antieméticos, procinéticos, laxantes, antidiarreicos, SII y probióticos: 9 capítulos con objetivos, conceptos clave, lectura citada (77 referencias), 28 figuras, 19 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: control de la motilidad y del vómito",
          "Metoclopramida: advertencias de seguridad (máximo 5 días, discinesia tardía)",
          "Domperidona: riesgo de prolongación del QT e interacciones con inhibidores del CYP3A4",
          "Náuseas y vómitos en el embarazo, la gastroenteritis y el postoperatorio",
          "Laxantes: formadores de masa, osmóticos, estimulantes, emolientes y secretagogos",
          "Antidiarreicos y rehidratación: loperamida, racecadotrilo y SRO",
          "Síndrome de intestino irritable: abordaje farmacológico por subtipo",
          "Probióticos: lo que dice la evidencia",
          "Caso clínico: adulto mayor con náuseas, polifarmacia y prolongación del QT"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-de-estudio-vol-3.webp",
    "capitulos": 9,
    "figuras": 28,
    "imagenes": 19,
    "referencias": 77,
    "paginas": 141,
    "imprenta": {
      "paginas": 156,
      "blancas": 15,
      "lomoMm": 8.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-de-estudio-vol-4",
    "slug": "farmacologia-gastrointestinal-guia-de-estudio-vol-4",
    "titulo": "Enfermedad inflamatoria intestinal",
    "subtitulo": "Unidad 4 del Curso de Farmacología Gastrointestinal: capítulos 26 a 33",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-gastrointestinal-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre enfermedad inflamatoria intestinal: 8 capítulos con objetivos, conceptos clave, lectura citada (107 referencias), 28 figuras, 23 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: colitis ulcerosa y enfermedad de Crohn",
          "Aminosalicilatos y corticoides (budesonida, prednisona)",
          "Tiopurinas y TPMT; metotrexato",
          "Anti-TNF (infliximab, adalimumab) y biosimilares",
          "Vedolizumab y ustekinumab: selectividad intestinal y vía IL-12/23",
          "Inhibidores JAK (tofacitinib, upadacitinib) y restricciones de seguridad",
          "Monitorización, vacunación y embarazo en pacientes con EII",
          "Caso clínico: inicio de infliximab con azatioprina en el sistema de salud colombiano"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-de-estudio-vol-4.webp",
    "capitulos": 8,
    "figuras": 28,
    "imagenes": 23,
    "referencias": 107,
    "paginas": 141,
    "imprenta": {
      "paginas": 152,
      "blancas": 11,
      "lomoMm": 8.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-guia-de-estudio-vol-5",
    "slug": "farmacologia-gastrointestinal-guia-de-estudio-vol-5",
    "titulo": "Hígado y páncreas: cirrosis, hepatotoxicidad y enzimas pancreáticas",
    "subtitulo": "Unidad 5 del Curso de Farmacología Gastrointestinal: capítulos 34 a 40",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacologia-gastrointestinal-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre hígado y páncreas: cirrosis, hepatotoxicidad y enzimas pancreáticas: 7 capítulos con objetivos, conceptos clave, lectura citada (47 referencias), 25 figuras, 17 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción: el hígado como órgano de biotransformación",
          "Cambios farmacocinéticos y farmacodinámicos en la cirrosis",
          "Ajuste de dosis según Child-Pugh: procedimiento con ficha técnica",
          "DILI: mecanismos, patrones (índice R) y fármacos implicados",
          "Evaluación de causalidad (RUCAM/RECAM) y manejo",
          "Caso clínico: ictericia colestásica tras amoxicilina-clavulánico y un producto herbal",
          "Terapia de reemplazo con enzimas pancreáticas"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-guia-de-estudio-vol-5.webp",
    "capitulos": 7,
    "figuras": 25,
    "imagenes": 17,
    "referencias": 47,
    "paginas": 116,
    "imprenta": {
      "paginas": 124,
      "blancas": 8,
      "lomoMm": 6.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacologia-gastrointestinal-cuaderno-de-repaso",
    "slug": "farmacologia-gastrointestinal-cuaderno-de-repaso",
    "titulo": "Farmacología gastrointestinal",
    "subtitulo": "El curso completo en 40 capítulos, del Curso de Farmacología Gastrointestinal",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "farmacologia-gastrointestinal-cuaderno-de-repaso",
    "area": "Farmacología clínica",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de farmacología gastrointestinal para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 40 capítulos con conceptos clave, mapas para repasar, figuras clave, 40 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Secreción ácida gástrica y fármacos antisecretores",
        "capitulos": [
          "Introducción al curso: el QF frente a la farmacoterapia digestiva",
          "Regulación de la secreción ácida: célula parietal, histamina, gastrina y acetilcolina",
          "IBP: mecanismo, farmacocinética, CYP2C19 e interacciones",
          "Seguridad de los IBP: evidencia sobre efectos adversos del uso prolongado",
          "AntiH2 y el retiro de la ranitidina por NDMA: alertas INVIMA 2020",
          "Vonoprazán y los P-CAB: un nuevo paradigma antisecretor",
          "Antiácidos, alginatos y protectores de mucosa",
          "Protocolo de deprescripción de IBP",
          "Caso clínico: polifarmacia en el adulto mayor con IBP crónico sin indicación"
        ]
      },
      {
        "unidad": "Unidad 2: ERGE, úlcera péptica y erradicación de Helicobacter pylori",
        "capitulos": [
          "Introducción: enfermedad ácido-péptica y H. pylori en Colombia",
          "ERGE: escalonamiento terapéutico, IBP a dosis estándar o doble y terapia a demanda",
          "Poblaciones especiales: ERGE en embarazo, pediatría y adulto mayor",
          "Úlcera péptica: H. pylori, AINE y gastroprotección",
          "Maastricht VI/Florencia: esquemas actuales de erradicación",
          "Resistencia antimicrobiana de H. pylori en Colombia",
          "Caso clínico: fracaso de la triple terapia y rescate con cuádruple con bismuto"
        ]
      },
      {
        "unidad": "Unidad 3: Motilidad digestiva: antieméticos, procinéticos, laxantes, antidiarreicos, SII y probióticos",
        "capitulos": [
          "Introducción: control de la motilidad y del vómito",
          "Metoclopramida: advertencias de seguridad (máximo 5 días, discinesia tardía)",
          "Domperidona: riesgo de prolongación del QT e interacciones con inhibidores del CYP3A4",
          "Náuseas y vómitos en el embarazo, la gastroenteritis y el postoperatorio",
          "Laxantes: formadores de masa, osmóticos, estimulantes, emolientes y secretagogos",
          "Antidiarreicos y rehidratación: loperamida, racecadotrilo y SRO",
          "Síndrome de intestino irritable: abordaje farmacológico por subtipo",
          "Probióticos: lo que dice la evidencia",
          "Caso clínico: adulto mayor con náuseas, polifarmacia y prolongación del QT"
        ]
      },
      {
        "unidad": "Unidad 4: Enfermedad inflamatoria intestinal",
        "capitulos": [
          "Introducción: colitis ulcerosa y enfermedad de Crohn",
          "Aminosalicilatos y corticoides (budesonida, prednisona)",
          "Tiopurinas y TPMT; metotrexato",
          "Anti-TNF (infliximab, adalimumab) y biosimilares",
          "Vedolizumab y ustekinumab: selectividad intestinal y vía IL-12/23",
          "Inhibidores JAK (tofacitinib, upadacitinib) y restricciones de seguridad",
          "Monitorización, vacunación y embarazo en pacientes con EII",
          "Caso clínico: inicio de infliximab con azatioprina en el sistema de salud colombiano"
        ]
      },
      {
        "unidad": "Unidad 5: Hígado y páncreas: cirrosis, hepatotoxicidad y enzimas pancreáticas",
        "capitulos": [
          "Introducción: el hígado como órgano de biotransformación",
          "Cambios farmacocinéticos y farmacodinámicos en la cirrosis",
          "Ajuste de dosis según Child-Pugh: procedimiento con ficha técnica",
          "DILI: mecanismos, patrones (índice R) y fármacos implicados",
          "Evaluación de causalidad (RUCAM/RECAM) y manejo",
          "Caso clínico: ictericia colestásica tras amoxicilina-clavulánico y un producto herbal",
          "Terapia de reemplazo con enzimas pancreáticas"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacologia-gastrointestinal-cuaderno-de-repaso.webp",
    "capitulos": 40,
    "figuras": 96,
    "imagenes": 40,
    "referencias": 410,
    "paginas": 255,
    "imprenta": {
      "paginas": 260,
      "blancas": 5,
      "lomoMm": 13.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacologia-gastrointestinal",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-profesional-vol-1",
    "slug": "farmacoterapia-de-la-diabetes-guia-profesional-vol-1",
    "titulo": "Fundamentos de la diabetes, diagnóstico y metas terapéuticas",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia de la Diabetes: capítulos 1 a 6",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos de la diabetes, diagnóstico y metas terapéuticas: 6 capítulos con lectura citada en normas Vancouver (34 referencias), 24 figuras para decidir, 13 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la farmacoterapia de la diabetes en Colombia y el papel del QF",
          "Fisiopatología y clasificación de la diabetes: tipo 1, tipo 2 y otros tipos",
          "Criterios diagnósticos de diabetes y prediabetes, y tamizaje",
          "Metas glucémicas individualizadas: HbA1c, tiempo en rango y metas de riesgo cardiovascular",
          "Algoritmo de tratamiento de la DM2 según ADA 2026: selección por comorbilidad",
          "Caso: evaluación inicial de una persona con DM2 recién diagnosticada y albuminuria"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-profesional-vol-1.webp",
    "capitulos": 6,
    "figuras": 24,
    "imagenes": 13,
    "referencias": 34,
    "paginas": 74,
    "imprenta": {
      "paginas": 80,
      "blancas": 6,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-profesional-vol-2",
    "slug": "farmacoterapia-de-la-diabetes-guia-profesional-vol-2",
    "titulo": "Metformina, iDPP-4, sulfonilureas y otros antidiabéticos orales",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia de la Diabetes: capítulos 7 a 12",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre metformina, iDPP-4, sulfonilureas y otros antidiabéticos orales: 6 capítulos con lectura citada en normas Vancouver (95 referencias), 30 figuras para decidir, 13 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: antidiabéticos orales clásicos y su lugar en 2026",
          "Metformina: mecanismo, indicaciones, dosificación y ajuste por función renal",
          "Seguridad de la metformina: efectos digestivos, vitamina B12, acidosis láctica, contraste y cirugía",
          "Inhibidores de la DPP-4: mecanismo, perfil de seguridad y uso en poblaciones especiales",
          "Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y desintensificación",
          "Caso: adulto mayor con ERC en tratamiento con metformina y glibenclamida"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-profesional-vol-2.webp",
    "capitulos": 6,
    "figuras": 30,
    "imagenes": 13,
    "referencias": 95,
    "paginas": 81,
    "imprenta": {
      "paginas": 88,
      "blancas": 7,
      "lomoMm": 4.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-profesional-vol-3",
    "slug": "farmacoterapia-de-la-diabetes-guia-profesional-vol-3",
    "titulo": "iSGLT2, agonistas del receptor GLP-1 y tirzepatida",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia de la Diabetes: capítulos 13 a 20",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre iSGLT2, agonistas del receptor GLP-1 y tirzepatida: 8 capítulos con lectura citada en normas Vancouver (90 referencias), 31 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: iSGLT2, agonistas GLP-1 y tirzepatida, más allá de la glucosa",
          "iSGLT2: mecanismo, indicaciones y beneficios en insuficiencia cardiaca y enfermedad renal",
          "Seguridad de los iSGLT2: cetoacidosis euglucémica, depleción de volumen, infecciones y reglas de días de enfermedad",
          "Liraglutida: mecanismo, esquemas de titulación y evidencia en diabetes tipo 2 y obesidad",
          "Semaglutida subcutánea y oral: dosificación, evidencia cardiorrenal y seguridad",
          "Tirzepatida: agonista dual GIP/GLP-1, titulación, seguridad y alertas",
          "Cómo elegir entre iSGLT2, agonista GLP-1 y tirzepatida según el perfil del paciente",
          "Caso: inicio de iSGLT2 y agonista GLP-1 en una persona con insuficiencia cardiaca, ERC e insulina"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-profesional-vol-3.webp",
    "capitulos": 8,
    "figuras": 31,
    "imagenes": 16,
    "referencias": 90,
    "paginas": 100,
    "imprenta": {
      "paginas": 108,
      "blancas": 8,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-profesional-vol-4",
    "slug": "farmacoterapia-de-la-diabetes-guia-profesional-vol-4",
    "titulo": "Insulinoterapia, dispositivos e hipoglucemia",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia de la Diabetes: capítulos 21 a 28",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre insulinoterapia, dispositivos e hipoglucemia: 8 capítulos con lectura citada en normas Vancouver (53 referencias), 24 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: la insulina en la diabetes tipo 1 y tipo 2",
          "Tipos de insulina y perfiles de acción: rápidas, regular, NPH, basales y premezcladas",
          "Inicio y titulación de insulina basal en DM2 y combinación con agonistas GLP-1",
          "Diabetes tipo 1: esquema basal-bolo, conteo de carbohidratos, bombas y sistemas automatizados",
          "Técnica de inyección con pluma, rotación de sitios, lipohipertrofia y conservación",
          "Monitoreo continuo de glucosa y glucometría: interpretación del reporte AGP",
          "Hipoglucemia: clasificación, regla de los 15, glucagón y prevención",
          "Caso: inicio de insulina basal en una persona con DM2 e hiperglucemia grave"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-profesional-vol-4.webp",
    "capitulos": 8,
    "figuras": 24,
    "imagenes": 16,
    "referencias": 53,
    "paginas": 90,
    "imprenta": {
      "paginas": 96,
      "blancas": 6,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-profesional-vol-5",
    "slug": "farmacoterapia-de-la-diabetes-guia-profesional-vol-5",
    "titulo": "Comorbilidad cardiorrenal, obesidad, seguimiento farmacoterapéutico y farmacovigilancia",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia de la Diabetes: capítulos 29 a 35",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre comorbilidad cardiorrenal, obesidad, seguimiento farmacoterapéutico y farmacovigilancia: 7 capítulos con lectura citada en normas Vancouver (69 referencias), 31 figuras para decidir, 14 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: la persona con diabetes y múltiples comorbilidades",
          "Diabetes, enfermedad cardiovascular e insuficiencia cardiaca: manejo farmacológico integral",
          "Enfermedad renal crónica y diabetes: tamizaje, nefroprotección y ajuste de antidiabéticos",
          "Obesidad y diabetes tipo 2: tratamiento farmacológico del peso y uso responsable",
          "Seguimiento farmacoterapéutico de la persona con diabetes en el servicio farmacéutico colombiano",
          "Farmacovigilancia de antidiabéticos: alertas recientes, productos falsificados y reporte al INVIMA",
          "Caso integrador: DM2 con enfermedad cardiorrenal, obesidad, polifarmacia y uso de un producto fraudulento"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-profesional-vol-5.webp",
    "capitulos": 7,
    "figuras": 31,
    "imagenes": 14,
    "referencias": 69,
    "paginas": 90,
    "imprenta": {
      "paginas": 96,
      "blancas": 6,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-1",
    "slug": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-1",
    "titulo": "Fundamentos de la diabetes, diagnóstico y metas terapéuticas",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia de la Diabetes: capítulos 1 a 6",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos de la diabetes, diagnóstico y metas terapéuticas: 6 capítulos con objetivos, conceptos clave, lectura citada (34 referencias), 24 figuras, 13 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la farmacoterapia de la diabetes en Colombia y el papel del QF",
          "Fisiopatología y clasificación de la diabetes: tipo 1, tipo 2 y otros tipos",
          "Criterios diagnósticos de diabetes y prediabetes, y tamizaje",
          "Metas glucémicas individualizadas: HbA1c, tiempo en rango y metas de riesgo cardiovascular",
          "Algoritmo de tratamiento de la DM2 según ADA 2026: selección por comorbilidad",
          "Caso: evaluación inicial de una persona con DM2 recién diagnosticada y albuminuria"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-de-estudio-vol-1.webp",
    "capitulos": 6,
    "figuras": 24,
    "imagenes": 13,
    "referencias": 34,
    "paginas": 106,
    "imprenta": {
      "paginas": 112,
      "blancas": 6,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-2",
    "slug": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-2",
    "titulo": "Metformina, iDPP-4, sulfonilureas y otros antidiabéticos orales",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia de la Diabetes: capítulos 7 a 12",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre metformina, iDPP-4, sulfonilureas y otros antidiabéticos orales: 6 capítulos con objetivos, conceptos clave, lectura citada (95 referencias), 30 figuras, 13 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: antidiabéticos orales clásicos y su lugar en 2026",
          "Metformina: mecanismo, indicaciones, dosificación y ajuste por función renal",
          "Seguridad de la metformina: efectos digestivos, vitamina B12, acidosis láctica, contraste y cirugía",
          "Inhibidores de la DPP-4: mecanismo, perfil de seguridad y uso en poblaciones especiales",
          "Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y desintensificación",
          "Caso: adulto mayor con ERC en tratamiento con metformina y glibenclamida"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-de-estudio-vol-2.webp",
    "capitulos": 6,
    "figuras": 30,
    "imagenes": 13,
    "referencias": 95,
    "paginas": 110,
    "imprenta": {
      "paginas": 116,
      "blancas": 6,
      "lomoMm": 6.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-3",
    "slug": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-3",
    "titulo": "iSGLT2, agonistas del receptor GLP-1 y tirzepatida",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia de la Diabetes: capítulos 13 a 20",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre iSGLT2, agonistas del receptor GLP-1 y tirzepatida: 8 capítulos con objetivos, conceptos clave, lectura citada (90 referencias), 31 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: iSGLT2, agonistas GLP-1 y tirzepatida, más allá de la glucosa",
          "iSGLT2: mecanismo, indicaciones y beneficios en insuficiencia cardiaca y enfermedad renal",
          "Seguridad de los iSGLT2: cetoacidosis euglucémica, depleción de volumen, infecciones y reglas de días de enfermedad",
          "Liraglutida: mecanismo, esquemas de titulación y evidencia en diabetes tipo 2 y obesidad",
          "Semaglutida subcutánea y oral: dosificación, evidencia cardiorrenal y seguridad",
          "Tirzepatida: agonista dual GIP/GLP-1, titulación, seguridad y alertas",
          "Cómo elegir entre iSGLT2, agonista GLP-1 y tirzepatida según el perfil del paciente",
          "Caso: inicio de iSGLT2 y agonista GLP-1 en una persona con insuficiencia cardiaca, ERC e insulina"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-de-estudio-vol-3.webp",
    "capitulos": 8,
    "figuras": 31,
    "imagenes": 16,
    "referencias": 90,
    "paginas": 142,
    "imprenta": {
      "paginas": 152,
      "blancas": 10,
      "lomoMm": 8.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-4",
    "slug": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-4",
    "titulo": "Insulinoterapia, dispositivos e hipoglucemia",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia de la Diabetes: capítulos 21 a 28",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre insulinoterapia, dispositivos e hipoglucemia: 8 capítulos con objetivos, conceptos clave, lectura citada (53 referencias), 24 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: la insulina en la diabetes tipo 1 y tipo 2",
          "Tipos de insulina y perfiles de acción: rápidas, regular, NPH, basales y premezcladas",
          "Inicio y titulación de insulina basal en DM2 y combinación con agonistas GLP-1",
          "Diabetes tipo 1: esquema basal-bolo, conteo de carbohidratos, bombas y sistemas automatizados",
          "Técnica de inyección con pluma, rotación de sitios, lipohipertrofia y conservación",
          "Monitoreo continuo de glucosa y glucometría: interpretación del reporte AGP",
          "Hipoglucemia: clasificación, regla de los 15, glucagón y prevención",
          "Caso: inicio de insulina basal en una persona con DM2 e hiperglucemia grave"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-de-estudio-vol-4.webp",
    "capitulos": 8,
    "figuras": 24,
    "imagenes": 16,
    "referencias": 53,
    "paginas": 127,
    "imprenta": {
      "paginas": 140,
      "blancas": 13,
      "lomoMm": 7.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-5",
    "slug": "farmacoterapia-de-la-diabetes-guia-de-estudio-vol-5",
    "titulo": "Comorbilidad cardiorrenal, obesidad, seguimiento farmacoterapéutico y farmacovigilancia",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia de la Diabetes: capítulos 29 a 35",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-diabetes-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre comorbilidad cardiorrenal, obesidad, seguimiento farmacoterapéutico y farmacovigilancia: 7 capítulos con objetivos, conceptos clave, lectura citada (69 referencias), 31 figuras, 14 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: la persona con diabetes y múltiples comorbilidades",
          "Diabetes, enfermedad cardiovascular e insuficiencia cardiaca: manejo farmacológico integral",
          "Enfermedad renal crónica y diabetes: tamizaje, nefroprotección y ajuste de antidiabéticos",
          "Obesidad y diabetes tipo 2: tratamiento farmacológico del peso y uso responsable",
          "Seguimiento farmacoterapéutico de la persona con diabetes en el servicio farmacéutico colombiano",
          "Farmacovigilancia de antidiabéticos: alertas recientes, productos falsificados y reporte al INVIMA",
          "Caso integrador: DM2 con enfermedad cardiorrenal, obesidad, polifarmacia y uso de un producto fraudulento"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-guia-de-estudio-vol-5.webp",
    "capitulos": 7,
    "figuras": 31,
    "imagenes": 14,
    "referencias": 69,
    "paginas": 122,
    "imprenta": {
      "paginas": 128,
      "blancas": 6,
      "lomoMm": 6.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-diabetes-cuaderno-de-repaso",
    "slug": "farmacoterapia-de-la-diabetes-cuaderno-de-repaso",
    "titulo": "Farmacoterapia de la diabetes",
    "subtitulo": "El curso completo en 35 capítulos, del Curso de Farmacoterapia de la Diabetes",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "farmacoterapia-de-la-diabetes-cuaderno-de-repaso",
    "area": "Farmacología clínica",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de farmacoterapia de la diabetes para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 35 capítulos con conceptos clave, mapas para repasar, figuras clave, 35 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Fundamentos de la diabetes, diagnóstico y metas terapéuticas",
        "capitulos": [
          "Introducción al curso: la farmacoterapia de la diabetes en Colombia y el papel del QF",
          "Fisiopatología y clasificación de la diabetes: tipo 1, tipo 2 y otros tipos",
          "Criterios diagnósticos de diabetes y prediabetes, y tamizaje",
          "Metas glucémicas individualizadas: HbA1c, tiempo en rango y metas de riesgo cardiovascular",
          "Algoritmo de tratamiento de la DM2 según ADA 2026: selección por comorbilidad",
          "Caso: evaluación inicial de una persona con DM2 recién diagnosticada y albuminuria"
        ]
      },
      {
        "unidad": "Unidad 2: Metformina, iDPP-4, sulfonilureas y otros antidiabéticos orales",
        "capitulos": [
          "Introducción a la unidad: antidiabéticos orales clásicos y su lugar en 2026",
          "Metformina: mecanismo, indicaciones, dosificación y ajuste por función renal",
          "Seguridad de la metformina: efectos digestivos, vitamina B12, acidosis láctica, contraste y cirugía",
          "Inhibidores de la DPP-4: mecanismo, perfil de seguridad y uso en poblaciones especiales",
          "Sulfonilureas y pioglitazona: eficacia, hipoglucemia, peso y desintensificación",
          "Caso: adulto mayor con ERC en tratamiento con metformina y glibenclamida"
        ]
      },
      {
        "unidad": "Unidad 3: iSGLT2, agonistas del receptor GLP-1 y tirzepatida",
        "capitulos": [
          "Introducción a la unidad: iSGLT2, agonistas GLP-1 y tirzepatida, más allá de la glucosa",
          "iSGLT2: mecanismo, indicaciones y beneficios en insuficiencia cardiaca y enfermedad renal",
          "Seguridad de los iSGLT2: cetoacidosis euglucémica, depleción de volumen, infecciones y reglas de días de enfermedad",
          "Liraglutida: mecanismo, esquemas de titulación y evidencia en diabetes tipo 2 y obesidad",
          "Semaglutida subcutánea y oral: dosificación, evidencia cardiorrenal y seguridad",
          "Tirzepatida: agonista dual GIP/GLP-1, titulación, seguridad y alertas",
          "Cómo elegir entre iSGLT2, agonista GLP-1 y tirzepatida según el perfil del paciente",
          "Caso: inicio de iSGLT2 y agonista GLP-1 en una persona con insuficiencia cardiaca, ERC e insulina"
        ]
      },
      {
        "unidad": "Unidad 4: Insulinoterapia, dispositivos e hipoglucemia",
        "capitulos": [
          "Introducción a la unidad: la insulina en la diabetes tipo 1 y tipo 2",
          "Tipos de insulina y perfiles de acción: rápidas, regular, NPH, basales y premezcladas",
          "Inicio y titulación de insulina basal en DM2 y combinación con agonistas GLP-1",
          "Diabetes tipo 1: esquema basal-bolo, conteo de carbohidratos, bombas y sistemas automatizados",
          "Técnica de inyección con pluma, rotación de sitios, lipohipertrofia y conservación",
          "Monitoreo continuo de glucosa y glucometría: interpretación del reporte AGP",
          "Hipoglucemia: clasificación, regla de los 15, glucagón y prevención",
          "Caso: inicio de insulina basal en una persona con DM2 e hiperglucemia grave"
        ]
      },
      {
        "unidad": "Unidad 5: Comorbilidad cardiorrenal, obesidad, seguimiento farmacoterapéutico y farmacovigilancia",
        "capitulos": [
          "Introducción a la unidad: la persona con diabetes y múltiples comorbilidades",
          "Diabetes, enfermedad cardiovascular e insuficiencia cardiaca: manejo farmacológico integral",
          "Enfermedad renal crónica y diabetes: tamizaje, nefroprotección y ajuste de antidiabéticos",
          "Obesidad y diabetes tipo 2: tratamiento farmacológico del peso y uso responsable",
          "Seguimiento farmacoterapéutico de la persona con diabetes en el servicio farmacéutico colombiano",
          "Farmacovigilancia de antidiabéticos: alertas recientes, productos falsificados y reporte al INVIMA",
          "Caso integrador: DM2 con enfermedad cardiorrenal, obesidad, polifarmacia y uso de un producto fraudulento"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-diabetes-cuaderno-de-repaso.webp",
    "capitulos": 35,
    "figuras": 86,
    "imagenes": 35,
    "referencias": 341,
    "paginas": 233,
    "imprenta": {
      "paginas": 240,
      "blancas": 7,
      "lomoMm": 12.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-diabetes",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "fundamentos-del-marketing-farmaceutico-guia-profesional",
    "slug": "fundamentos-del-marketing-farmaceutico-guia-profesional",
    "titulo": "Fundamentos del marketing farmacéutico",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Fundamentos del Marketing Farmacéutico",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "fundamentos-del-marketing-farmaceutico-guia-profesional",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos del marketing farmacéutico: 12 capítulos con lectura citada en normas Vancouver (84 referencias), 37 figuras para decidir, 26 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": "Unidad 1: El mercado farmacéutico y quién decide",
        "capitulos": [
          "Introducción al curso: qué hace distinto al marketing de medicamentos",
          "El mapa de actores: quién prescribe, quién dispensa, quién paga y quién usa",
          "Tres mercados con reglas propias: prescripción, venta libre y genéricos"
        ]
      },
      {
        "unidad": "Unidad 2: Del paciente a la propuesta de valor",
        "capitulos": [
          "Insight del paciente y del profesional: investigar antes de comunicar",
          "Segmentación y público objetivo en salud",
          "Posicionamiento y propuesta de valor sostenida en evidencia"
        ]
      },
      {
        "unidad": "Unidad 3: El producto a lo largo de su vida",
        "capitulos": [
          "Ciclo de vida del medicamento: lanzamiento, madurez y pérdida de exclusividad",
          "Genéricos, biosimilares y marcas: competir sin confundir",
          "Precio y acceso: regulación de precios y decisión de compra en Colombia"
        ]
      },
      {
        "unidad": "Unidad 4: El plan de marketing y su medición",
        "capitulos": [
          "El plan de marketing farmacéutico paso a paso",
          "Indicadores que miden resultados y no solo actividad",
          "Proyecto final: plan de marketing para un producto de venta libre"
        ]
      }
    ],
    "portada": "/img/ebooks/fundamentos-del-marketing-farmaceutico-guia-profesional.webp",
    "capitulos": 12,
    "figuras": 37,
    "imagenes": 26,
    "referencias": 84,
    "paginas": 139,
    "imprenta": {
      "paginas": 148,
      "blancas": 9,
      "lomoMm": 7.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-fundamentos-del-marketing-farmaceutico",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "fundamentos-del-marketing-farmaceutico-guia-de-estudio",
    "slug": "fundamentos-del-marketing-farmaceutico-guia-de-estudio",
    "titulo": "Fundamentos del marketing farmacéutico",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Fundamentos del Marketing Farmacéutico",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "fundamentos-del-marketing-farmaceutico-guia-de-estudio",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos del marketing farmacéutico: 12 capítulos con objetivos, conceptos clave, lectura citada (84 referencias), 37 figuras, 26 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": "Unidad 1: El mercado farmacéutico y quién decide",
        "capitulos": [
          "Introducción al curso: qué hace distinto al marketing de medicamentos",
          "El mapa de actores: quién prescribe, quién dispensa, quién paga y quién usa",
          "Tres mercados con reglas propias: prescripción, venta libre y genéricos"
        ]
      },
      {
        "unidad": "Unidad 2: Del paciente a la propuesta de valor",
        "capitulos": [
          "Insight del paciente y del profesional: investigar antes de comunicar",
          "Segmentación y público objetivo en salud",
          "Posicionamiento y propuesta de valor sostenida en evidencia"
        ]
      },
      {
        "unidad": "Unidad 3: El producto a lo largo de su vida",
        "capitulos": [
          "Ciclo de vida del medicamento: lanzamiento, madurez y pérdida de exclusividad",
          "Genéricos, biosimilares y marcas: competir sin confundir",
          "Precio y acceso: regulación de precios y decisión de compra en Colombia"
        ]
      },
      {
        "unidad": "Unidad 4: El plan de marketing y su medición",
        "capitulos": [
          "El plan de marketing farmacéutico paso a paso",
          "Indicadores que miden resultados y no solo actividad",
          "Proyecto final: plan de marketing para un producto de venta libre"
        ]
      }
    ],
    "portada": "/img/ebooks/fundamentos-del-marketing-farmaceutico-guia-de-estudio.webp",
    "capitulos": 12,
    "figuras": 37,
    "imagenes": 26,
    "referencias": 84,
    "paginas": 192,
    "imprenta": {
      "paginas": 208,
      "blancas": 16,
      "lomoMm": 10.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-fundamentos-del-marketing-farmaceutico",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "fundamentos-del-marketing-farmaceutico-cuaderno-de-repaso",
    "slug": "fundamentos-del-marketing-farmaceutico-cuaderno-de-repaso",
    "titulo": "Fundamentos del marketing farmacéutico",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Fundamentos del Marketing Farmacéutico",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "fundamentos-del-marketing-farmaceutico-cuaderno-de-repaso",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de fundamentos del marketing farmacéutico para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 12 capítulos con conceptos clave, mapas para repasar, figuras clave, 12 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: El mercado farmacéutico y quién decide",
        "capitulos": [
          "Introducción al curso: qué hace distinto al marketing de medicamentos",
          "El mapa de actores: quién prescribe, quién dispensa, quién paga y quién usa",
          "Tres mercados con reglas propias: prescripción, venta libre y genéricos"
        ]
      },
      {
        "unidad": "Unidad 2: Del paciente a la propuesta de valor",
        "capitulos": [
          "Insight del paciente y del profesional: investigar antes de comunicar",
          "Segmentación y público objetivo en salud",
          "Posicionamiento y propuesta de valor sostenida en evidencia"
        ]
      },
      {
        "unidad": "Unidad 3: El producto a lo largo de su vida",
        "capitulos": [
          "Ciclo de vida del medicamento: lanzamiento, madurez y pérdida de exclusividad",
          "Genéricos, biosimilares y marcas: competir sin confundir",
          "Precio y acceso: regulación de precios y decisión de compra en Colombia"
        ]
      },
      {
        "unidad": "Unidad 4: El plan de marketing y su medición",
        "capitulos": [
          "El plan de marketing farmacéutico paso a paso",
          "Indicadores que miden resultados y no solo actividad",
          "Proyecto final: plan de marketing para un producto de venta libre"
        ]
      }
    ],
    "portada": "/img/ebooks/fundamentos-del-marketing-farmaceutico-cuaderno-de-repaso.webp",
    "capitulos": 12,
    "figuras": 27,
    "imagenes": 12,
    "referencias": 84,
    "paginas": 80,
    "imprenta": {
      "paginas": 84,
      "blancas": 4,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-fundamentos-del-marketing-farmaceutico",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-profesional-vol-1",
    "slug": "gestion-de-calidad-farmaceutica-guia-profesional-vol-1",
    "titulo": "Fundamentos de la gestión de calidad farmacéutica",
    "subtitulo": "Unidad 1 del Curso de Gestión de Calidad Farmacéutica: capítulos 1 a 6",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos de la gestión de calidad farmacéutica: 6 capítulos con lectura citada en normas Vancouver (59 referencias), 18 figuras para decidir, 13 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la calidad como sistema en la industria y los servicios farmacéuticos",
          "Evolución histórica de la calidad: de la inspección a la gestión total",
          "Aportes de Deming, Juran y Crosby a la gestión de calidad farmacéutica",
          "Calidad del medicamento: por qué la industria farmacéutica requiere un sistema propio",
          "Los siete principios de la gestión de la calidad (ISO 9000:2026)",
          "Vocabulario esencial del SGC: requisito, conformidad, proceso, eficacia, eficiencia"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-profesional-vol-1.webp",
    "capitulos": 6,
    "figuras": 18,
    "imagenes": 13,
    "referencias": 59,
    "paginas": 74,
    "imprenta": {
      "paginas": 80,
      "blancas": 6,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-profesional-vol-2",
    "slug": "gestion-de-calidad-farmaceutica-guia-profesional-vol-2",
    "titulo": "Marco normativo colombiano de la calidad farmacéutica",
    "subtitulo": "Unidad 2 del Curso de Gestión de Calidad Farmacéutica: capítulos 7 a 13",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre marco normativo colombiano de la calidad farmacéutica: 7 capítulos con lectura citada en normas Vancouver (54 referencias), 29 figuras para decidir, 14 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: mapa de la regulación de calidad en Colombia",
          "Decreto 677 de 1995: registros, licencias, control de calidad y vigilancia sanitaria",
          "Cambios con impacto en la calidad y su trámite ante el INVIMA",
          "Resolución 1160 de 2016 y la adopción del Informe 37 OMS: alcance para el SGC",
          "Principios generales de BPM de la OMS y el sistema de calidad farmacéutico",
          "Servicio farmacéutico en el Decreto 780 de 2016 y Decreto 2200 de 2005",
          "Resolución 1403 de 2007: sistema de gestión de calidad del servicio farmacéutico"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-profesional-vol-2.webp",
    "capitulos": 7,
    "figuras": 29,
    "imagenes": 14,
    "referencias": 54,
    "paginas": 88,
    "imprenta": {
      "paginas": 96,
      "blancas": 8,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-profesional-vol-3",
    "slug": "gestion-de-calidad-farmaceutica-guia-profesional-vol-3",
    "titulo": "Modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026",
    "subtitulo": "Unidad 3 del Curso de Gestión de Calidad Farmacéutica: capítulos 14 a 21",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026: 8 capítulos con lectura citada en normas Vancouver (56 referencias), 23 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: modelos de SGC aplicables al sector farmacéutico",
          "Modelo ICH Q10: objetivos, ciclo de vida y responsabilidad de la dirección",
          "Habilitadores del PQS: gestión del conocimiento y gestión de riesgos de calidad",
          "Los cuatro elementos del PQS y su equivalente en las BPM europeas/PIC/S",
          "Estructura armonizada de ISO 9001:2026, contexto y partes interesadas",
          "Liderazgo, política y objetivos de calidad",
          "Pensamiento basado en riesgos: riesgos y oportunidades en el SGC",
          "ICH Q10 vs. ISO 9001 vs. BPM: comparación e integración"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-profesional-vol-3.webp",
    "capitulos": 8,
    "figuras": 23,
    "imagenes": 16,
    "referencias": 56,
    "paginas": 93,
    "imprenta": {
      "paginas": 100,
      "blancas": 7,
      "lomoMm": 5.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-profesional-vol-4",
    "slug": "gestion-de-calidad-farmaceutica-guia-profesional-vol-4",
    "titulo": "Enfoque por procesos, indicadores y revisión por la dirección",
    "subtitulo": "Unidad 4 del Curso de Gestión de Calidad Farmacéutica: capítulos 22 a 28",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre enfoque por procesos, indicadores y revisión por la dirección: 7 capítulos con lectura citada en normas Vancouver (49 referencias), 25 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: gestionar la calidad con procesos y datos",
          "Enfoque basado en procesos: entradas, salidas, interacciones y dueños",
          "Mapa de procesos y caracterización de procesos de un laboratorio farmacéutico",
          "Diseño de indicadores de calidad: fórmula, meta, frecuencia y responsable",
          "Métricas de calidad farmacéutica: lotes rechazados, quejas, desviaciones y CAPA",
          "Revisión por la dirección: entradas, salidas y requisitos (ISO 9001 9.3 e ICH Q10)",
          "Caso: ejecutar la revisión por la dirección en un laboratorio colombiano"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-profesional-vol-4.webp",
    "capitulos": 7,
    "figuras": 25,
    "imagenes": 16,
    "referencias": 49,
    "paginas": 86,
    "imprenta": {
      "paginas": 92,
      "blancas": 6,
      "lomoMm": 5.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-profesional-vol-5",
    "slug": "gestion-de-calidad-farmaceutica-guia-profesional-vol-5",
    "titulo": "Mejora continua, gestión del cambio y cultura de calidad",
    "subtitulo": "Unidad 5 del Curso de Gestión de Calidad Farmacéutica: capítulos 29 a 35",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre mejora continua, gestión del cambio y cultura de calidad: 7 capítulos con lectura citada en normas Vancouver (70 referencias), 27 figuras para decidir, 14 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: un SGC vivo que mejora, cambia de forma controlada y se apoya en las personas",
          "Ciclo PHVA aplicado a la planta y al servicio farmacéutico",
          "Herramientas de mejora: Kaizen, Lean y mejora del desempeño del proceso (ICH Q10)",
          "Sistema de gestión del cambio según ICH Q10: evaluación, aprobación, implementación y verificación",
          "Clasificación de cambios e impacto regulatorio: ICH Q12 y guía de modificaciones INVIMA",
          "Cultura de calidad: liderazgo, comportamiento y medición",
          "Hoja de ruta para implementar o fortalecer un SGC farmacéutico"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-profesional-vol-5.webp",
    "capitulos": 7,
    "figuras": 27,
    "imagenes": 14,
    "referencias": 70,
    "paginas": 87,
    "imprenta": {
      "paginas": 96,
      "blancas": 9,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-1",
    "slug": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-1",
    "titulo": "Fundamentos de la gestión de calidad farmacéutica",
    "subtitulo": "Unidad 1 del Curso de Gestión de Calidad Farmacéutica: capítulos 1 a 6",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos de la gestión de calidad farmacéutica: 6 capítulos con objetivos, conceptos clave, lectura citada (59 referencias), 18 figuras, 13 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la calidad como sistema en la industria y los servicios farmacéuticos",
          "Evolución histórica de la calidad: de la inspección a la gestión total",
          "Aportes de Deming, Juran y Crosby a la gestión de calidad farmacéutica",
          "Calidad del medicamento: por qué la industria farmacéutica requiere un sistema propio",
          "Los siete principios de la gestión de la calidad (ISO 9000:2026)",
          "Vocabulario esencial del SGC: requisito, conformidad, proceso, eficacia, eficiencia"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-de-estudio-vol-1.webp",
    "capitulos": 6,
    "figuras": 18,
    "imagenes": 13,
    "referencias": 59,
    "paginas": 103,
    "imprenta": {
      "paginas": 108,
      "blancas": 5,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-2",
    "slug": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-2",
    "titulo": "Marco normativo colombiano de la calidad farmacéutica",
    "subtitulo": "Unidad 2 del Curso de Gestión de Calidad Farmacéutica: capítulos 7 a 13",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre marco normativo colombiano de la calidad farmacéutica: 7 capítulos con objetivos, conceptos clave, lectura citada (54 referencias), 29 figuras, 14 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: mapa de la regulación de calidad en Colombia",
          "Decreto 677 de 1995: registros, licencias, control de calidad y vigilancia sanitaria",
          "Cambios con impacto en la calidad y su trámite ante el INVIMA",
          "Resolución 1160 de 2016 y la adopción del Informe 37 OMS: alcance para el SGC",
          "Principios generales de BPM de la OMS y el sistema de calidad farmacéutico",
          "Servicio farmacéutico en el Decreto 780 de 2016 y Decreto 2200 de 2005",
          "Resolución 1403 de 2007: sistema de gestión de calidad del servicio farmacéutico"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-de-estudio-vol-2.webp",
    "capitulos": 7,
    "figuras": 29,
    "imagenes": 14,
    "referencias": 54,
    "paginas": 124,
    "imprenta": {
      "paginas": 132,
      "blancas": 8,
      "lomoMm": 7.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-3",
    "slug": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-3",
    "titulo": "Modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026",
    "subtitulo": "Unidad 3 del Curso de Gestión de Calidad Farmacéutica: capítulos 14 a 21",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026: 8 capítulos con objetivos, conceptos clave, lectura citada (56 referencias), 23 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: modelos de SGC aplicables al sector farmacéutico",
          "Modelo ICH Q10: objetivos, ciclo de vida y responsabilidad de la dirección",
          "Habilitadores del PQS: gestión del conocimiento y gestión de riesgos de calidad",
          "Los cuatro elementos del PQS y su equivalente en las BPM europeas/PIC/S",
          "Estructura armonizada de ISO 9001:2026, contexto y partes interesadas",
          "Liderazgo, política y objetivos de calidad",
          "Pensamiento basado en riesgos: riesgos y oportunidades en el SGC",
          "ICH Q10 vs. ISO 9001 vs. BPM: comparación e integración"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-de-estudio-vol-3.webp",
    "capitulos": 8,
    "figuras": 23,
    "imagenes": 16,
    "referencias": 56,
    "paginas": 125,
    "imprenta": {
      "paginas": 132,
      "blancas": 7,
      "lomoMm": 7.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-4",
    "slug": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-4",
    "titulo": "Enfoque por procesos, indicadores y revisión por la dirección",
    "subtitulo": "Unidad 4 del Curso de Gestión de Calidad Farmacéutica: capítulos 22 a 28",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre enfoque por procesos, indicadores y revisión por la dirección: 7 capítulos con objetivos, conceptos clave, lectura citada (49 referencias), 25 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: gestionar la calidad con procesos y datos",
          "Enfoque basado en procesos: entradas, salidas, interacciones y dueños",
          "Mapa de procesos y caracterización de procesos de un laboratorio farmacéutico",
          "Diseño de indicadores de calidad: fórmula, meta, frecuencia y responsable",
          "Métricas de calidad farmacéutica: lotes rechazados, quejas, desviaciones y CAPA",
          "Revisión por la dirección: entradas, salidas y requisitos (ISO 9001 9.3 e ICH Q10)",
          "Caso: ejecutar la revisión por la dirección en un laboratorio colombiano"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-de-estudio-vol-4.webp",
    "capitulos": 7,
    "figuras": 25,
    "imagenes": 16,
    "referencias": 49,
    "paginas": 119,
    "imprenta": {
      "paginas": 124,
      "blancas": 5,
      "lomoMm": 6.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-5",
    "slug": "gestion-de-calidad-farmaceutica-guia-de-estudio-vol-5",
    "titulo": "Mejora continua, gestión del cambio y cultura de calidad",
    "subtitulo": "Unidad 5 del Curso de Gestión de Calidad Farmacéutica: capítulos 29 a 35",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre mejora continua, gestión del cambio y cultura de calidad: 7 capítulos con objetivos, conceptos clave, lectura citada (70 referencias), 27 figuras, 14 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: un SGC vivo que mejora, cambia de forma controlada y se apoya en las personas",
          "Ciclo PHVA aplicado a la planta y al servicio farmacéutico",
          "Herramientas de mejora: Kaizen, Lean y mejora del desempeño del proceso (ICH Q10)",
          "Sistema de gestión del cambio según ICH Q10: evaluación, aprobación, implementación y verificación",
          "Clasificación de cambios e impacto regulatorio: ICH Q12 y guía de modificaciones INVIMA",
          "Cultura de calidad: liderazgo, comportamiento y medición",
          "Hoja de ruta para implementar o fortalecer un SGC farmacéutico"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-guia-de-estudio-vol-5.webp",
    "capitulos": 7,
    "figuras": 27,
    "imagenes": 14,
    "referencias": 70,
    "paginas": 119,
    "imprenta": {
      "paginas": 124,
      "blancas": 5,
      "lomoMm": 6.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-calidad-farmaceutica-cuaderno-de-repaso",
    "slug": "gestion-de-calidad-farmaceutica-cuaderno-de-repaso",
    "titulo": "Gestión de calidad farmacéutica",
    "subtitulo": "El curso completo en 35 capítulos, del Curso de Gestión de Calidad Farmacéutica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "gestion-de-calidad-farmaceutica-cuaderno-de-repaso",
    "area": "Calidad",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de gestión de calidad farmacéutica para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 35 capítulos con conceptos clave, mapas para repasar, figuras clave, 35 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Fundamentos de la gestión de calidad farmacéutica",
        "capitulos": [
          "Introducción al curso: la calidad como sistema en la industria y los servicios farmacéuticos",
          "Evolución histórica de la calidad: de la inspección a la gestión total",
          "Aportes de Deming, Juran y Crosby a la gestión de calidad farmacéutica",
          "Calidad del medicamento: por qué la industria farmacéutica requiere un sistema propio",
          "Los siete principios de la gestión de la calidad (ISO 9000:2026)",
          "Vocabulario esencial del SGC: requisito, conformidad, proceso, eficacia, eficiencia"
        ]
      },
      {
        "unidad": "Unidad 2: Marco normativo colombiano de la calidad farmacéutica",
        "capitulos": [
          "Introducción a la unidad: mapa de la regulación de calidad en Colombia",
          "Decreto 677 de 1995: registros, licencias, control de calidad y vigilancia sanitaria",
          "Cambios con impacto en la calidad y su trámite ante el INVIMA",
          "Resolución 1160 de 2016 y la adopción del Informe 37 OMS: alcance para el SGC",
          "Principios generales de BPM de la OMS y el sistema de calidad farmacéutico",
          "Servicio farmacéutico en el Decreto 780 de 2016 y Decreto 2200 de 2005",
          "Resolución 1403 de 2007: sistema de gestión de calidad del servicio farmacéutico"
        ]
      },
      {
        "unidad": "Unidad 3: Modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026",
        "capitulos": [
          "Introducción a la unidad: modelos de SGC aplicables al sector farmacéutico",
          "Modelo ICH Q10: objetivos, ciclo de vida y responsabilidad de la dirección",
          "Habilitadores del PQS: gestión del conocimiento y gestión de riesgos de calidad",
          "Los cuatro elementos del PQS y su equivalente en las BPM europeas/PIC/S",
          "Estructura armonizada de ISO 9001:2026, contexto y partes interesadas",
          "Liderazgo, política y objetivos de calidad",
          "Pensamiento basado en riesgos: riesgos y oportunidades en el SGC",
          "ICH Q10 vs. ISO 9001 vs. BPM: comparación e integración"
        ]
      },
      {
        "unidad": "Unidad 4: Enfoque por procesos, indicadores y revisión por la dirección",
        "capitulos": [
          "Introducción a la unidad: gestionar la calidad con procesos y datos",
          "Enfoque basado en procesos: entradas, salidas, interacciones y dueños",
          "Mapa de procesos y caracterización de procesos de un laboratorio farmacéutico",
          "Diseño de indicadores de calidad: fórmula, meta, frecuencia y responsable",
          "Métricas de calidad farmacéutica: lotes rechazados, quejas, desviaciones y CAPA",
          "Revisión por la dirección: entradas, salidas y requisitos (ISO 9001 9.3 e ICH Q10)",
          "Caso: ejecutar la revisión por la dirección en un laboratorio colombiano"
        ]
      },
      {
        "unidad": "Unidad 5: Mejora continua, gestión del cambio y cultura de calidad",
        "capitulos": [
          "Introducción a la unidad: un SGC vivo que mejora, cambia de forma controlada y se apoya en las personas",
          "Ciclo PHVA aplicado a la planta y al servicio farmacéutico",
          "Herramientas de mejora: Kaizen, Lean y mejora del desempeño del proceso (ICH Q10)",
          "Sistema de gestión del cambio según ICH Q10: evaluación, aprobación, implementación y verificación",
          "Clasificación de cambios e impacto regulatorio: ICH Q12 y guía de modificaciones INVIMA",
          "Cultura de calidad: liderazgo, comportamiento y medición",
          "Hoja de ruta para implementar o fortalecer un SGC farmacéutico"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-calidad-farmaceutica-cuaderno-de-repaso.webp",
    "capitulos": 35,
    "figuras": 88,
    "imagenes": 35,
    "referencias": 288,
    "paginas": 225,
    "imprenta": {
      "paginas": 232,
      "blancas": 7,
      "lomoMm": 12.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-1",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-1",
    "titulo": "Fundamentos y marco normativo de la gestión de riesgos para la calidad",
    "subtitulo": "Unidad 1 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 1 a 6",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos y marco normativo de la gestión de riesgos para la calidad: 6 capítulos con lectura citada en normas Vancouver (40 referencias), 15 figuras para decidir, 12 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: por qué gestionar el riesgo en la calidad farmacéutica",
          "Vocabulario esencial: peligro, daño, riesgo, severidad, probabilidad y detectabilidad",
          "Marco internacional: ICH Q9(R1), OMS TRS 981 Anexo 2 e ISO 31000",
          "La gestión de riesgos en la normativa colombiana: INVIMA y Resolución 1160 de 2016",
          "Novedades de ICH Q9(R1): subjetividad, formalidad, decisiones basadas en riesgo y disponibilidad",
          "Integración de la QRM con ICH Q8 (desarrollo) e ICH Q10 (sistema de calidad farmacéutico)"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-1.webp",
    "capitulos": 6,
    "figuras": 15,
    "imagenes": 12,
    "referencias": 40,
    "paginas": 69,
    "imprenta": {
      "paginas": 72,
      "blancas": 3,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-2",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-2",
    "titulo": "El proceso de gestión de riesgos para la calidad según ICH Q9(R1)",
    "subtitulo": "Unidad 2 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 7 a 12",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre el proceso de gestión de riesgos para la calidad según ICH Q9(R1): 6 capítulos con lectura citada en normas Vancouver (40 referencias), 18 figuras para decidir, 12 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el ciclo de la QRM",
          "Inicio del proceso: definir la pregunta de riesgo, el alcance y el equipo",
          "Evaluación del riesgo: identificación de peligros, análisis y valoración",
          "Control del riesgo: reducción y aceptación",
          "Comunicación y revisión del riesgo",
          "Gestión de la subjetividad y elección del nivel de formalidad en la práctica"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-2.webp",
    "capitulos": 6,
    "figuras": 18,
    "imagenes": 12,
    "referencias": 40,
    "paginas": 69,
    "imprenta": {
      "paginas": 72,
      "blancas": 3,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-3",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-3",
    "titulo": "Herramientas de gestión de riesgos",
    "subtitulo": "Unidad 3 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 13 a 20",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre herramientas de gestión de riesgos: 8 capítulos con lectura citada en normas Vancouver (51 referencias), 28 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: panorama de las herramientas de QRM",
          "Diagrama de Ishikawa y diagramas de flujo para identificar peligros",
          "Análisis Preliminar de Peligros (PHA)",
          "Matrices de riesgo y ranking y filtrado de riesgos",
          "AMEF/FMEA paso a paso: severidad, ocurrencia, detección y NPR",
          "FMECA y análisis por árbol de fallos (FTA)",
          "HACCP/APPCC aplicado a la industria farmacéutica",
          "Cómo seleccionar y combinar herramientas de riesgo"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-3.webp",
    "capitulos": 8,
    "figuras": 28,
    "imagenes": 16,
    "referencias": 51,
    "paginas": 94,
    "imprenta": {
      "paginas": 104,
      "blancas": 10,
      "lomoMm": 5.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-4",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-4",
    "titulo": "Aplicaciones de la gestión de riesgos en el ciclo de vida del producto",
    "subtitulo": "Unidad 4 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 21 a 28",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre aplicaciones de la gestión de riesgos en el ciclo de vida del producto: 8 capítulos con lectura citada en normas Vancouver (56 referencias), 24 figuras para decidir, 16 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: dónde se aplica la QRM en una operación farmacéutica",
          "Contaminación cruzada y límites basados en salud (PDE/ADE)",
          "Calificación y validación basadas en riesgo",
          "Control de cambios basado en riesgo",
          "Clasificación y gestión de desviaciones con enfoque de riesgo",
          "Gestión de riesgos de proveedores y fabricantes por contrato",
          "Riesgos en la cadena de frío, el almacenamiento y la distribución",
          "Gestión de riesgos aplicada a la integridad de datos"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-4.webp",
    "capitulos": 8,
    "figuras": 24,
    "imagenes": 16,
    "referencias": 56,
    "paginas": 93,
    "imprenta": {
      "paginas": 100,
      "blancas": 7,
      "lomoMm": 5.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-5",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-5",
    "titulo": "La gestión de riesgos en la práctica regulatoria y caso integrador",
    "subtitulo": "Unidad 5 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 29 a 33",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional",
    "area": "Calidad",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre la gestión de riesgos en la práctica regulatoria y caso integrador: 5 capítulos con lectura citada en normas Vancouver (35 referencias), 17 figuras para decidir, 11 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: de la teoría a la práctica regulatoria",
          "El enfoque de riesgo en la inspección y vigilancia del INVIMA",
          "Riesgos para la disponibilidad del producto y prevención del desabastecimiento",
          "Caso integrador: introducción de un nuevo producto en una planta multiproducto",
          "Diseño del programa de QRM de la empresa e informe de evaluación de riesgos"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-profesional-vol-5.webp",
    "capitulos": 5,
    "figuras": 17,
    "imagenes": 11,
    "referencias": 35,
    "paginas": 64,
    "imprenta": {
      "paginas": 68,
      "blancas": 4,
      "lomoMm": 3.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-1",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-1",
    "titulo": "Fundamentos y marco normativo de la gestión de riesgos para la calidad",
    "subtitulo": "Unidad 1 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 1 a 6",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos y marco normativo de la gestión de riesgos para la calidad: 6 capítulos con objetivos, conceptos clave, lectura citada (40 referencias), 15 figuras, 12 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: por qué gestionar el riesgo en la calidad farmacéutica",
          "Vocabulario esencial: peligro, daño, riesgo, severidad, probabilidad y detectabilidad",
          "Marco internacional: ICH Q9(R1), OMS TRS 981 Anexo 2 e ISO 31000",
          "La gestión de riesgos en la normativa colombiana: INVIMA y Resolución 1160 de 2016",
          "Novedades de ICH Q9(R1): subjetividad, formalidad, decisiones basadas en riesgo y disponibilidad",
          "Integración de la QRM con ICH Q8 (desarrollo) e ICH Q10 (sistema de calidad farmacéutico)"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-1.webp",
    "capitulos": 6,
    "figuras": 15,
    "imagenes": 12,
    "referencias": 40,
    "paginas": 95,
    "imprenta": {
      "paginas": 104,
      "blancas": 9,
      "lomoMm": 5.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-2",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-2",
    "titulo": "El proceso de gestión de riesgos para la calidad según ICH Q9(R1)",
    "subtitulo": "Unidad 2 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 7 a 12",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre el proceso de gestión de riesgos para la calidad según ICH Q9(R1): 6 capítulos con objetivos, conceptos clave, lectura citada (40 referencias), 18 figuras, 12 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el ciclo de la QRM",
          "Inicio del proceso: definir la pregunta de riesgo, el alcance y el equipo",
          "Evaluación del riesgo: identificación de peligros, análisis y valoración",
          "Control del riesgo: reducción y aceptación",
          "Comunicación y revisión del riesgo",
          "Gestión de la subjetividad y elección del nivel de formalidad en la práctica"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-2.webp",
    "capitulos": 6,
    "figuras": 18,
    "imagenes": 12,
    "referencias": 40,
    "paginas": 98,
    "imprenta": {
      "paginas": 108,
      "blancas": 10,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-3",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-3",
    "titulo": "Herramientas de gestión de riesgos",
    "subtitulo": "Unidad 3 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 13 a 20",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre herramientas de gestión de riesgos: 8 capítulos con objetivos, conceptos clave, lectura citada (51 referencias), 28 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: panorama de las herramientas de QRM",
          "Diagrama de Ishikawa y diagramas de flujo para identificar peligros",
          "Análisis Preliminar de Peligros (PHA)",
          "Matrices de riesgo y ranking y filtrado de riesgos",
          "AMEF/FMEA paso a paso: severidad, ocurrencia, detección y NPR",
          "FMECA y análisis por árbol de fallos (FTA)",
          "HACCP/APPCC aplicado a la industria farmacéutica",
          "Cómo seleccionar y combinar herramientas de riesgo"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-3.webp",
    "capitulos": 8,
    "figuras": 28,
    "imagenes": 16,
    "referencias": 51,
    "paginas": 131,
    "imprenta": {
      "paginas": 140,
      "blancas": 9,
      "lomoMm": 7.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-4",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-4",
    "titulo": "Aplicaciones de la gestión de riesgos en el ciclo de vida del producto",
    "subtitulo": "Unidad 4 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 21 a 28",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre aplicaciones de la gestión de riesgos en el ciclo de vida del producto: 8 capítulos con objetivos, conceptos clave, lectura citada (56 referencias), 24 figuras, 16 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: dónde se aplica la QRM en una operación farmacéutica",
          "Contaminación cruzada y límites basados en salud (PDE/ADE)",
          "Calificación y validación basadas en riesgo",
          "Control de cambios basado en riesgo",
          "Clasificación y gestión de desviaciones con enfoque de riesgo",
          "Gestión de riesgos de proveedores y fabricantes por contrato",
          "Riesgos en la cadena de frío, el almacenamiento y la distribución",
          "Gestión de riesgos aplicada a la integridad de datos"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-4.webp",
    "capitulos": 8,
    "figuras": 24,
    "imagenes": 16,
    "referencias": 56,
    "paginas": 133,
    "imprenta": {
      "paginas": 144,
      "blancas": 11,
      "lomoMm": 7.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-5",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-5",
    "titulo": "La gestión de riesgos en la práctica regulatoria y caso integrador",
    "subtitulo": "Unidad 5 del Curso de Gestión de Riesgos en la Calidad Farmacéutica: capítulos 29 a 33",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio",
    "area": "Calidad",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre la gestión de riesgos en la práctica regulatoria y caso integrador: 5 capítulos con objetivos, conceptos clave, lectura citada (35 referencias), 17 figuras, 11 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: de la teoría a la práctica regulatoria",
          "El enfoque de riesgo en la inspección y vigilancia del INVIMA",
          "Riesgos para la disponibilidad del producto y prevención del desabastecimiento",
          "Caso integrador: introducción de un nuevo producto en una planta multiproducto",
          "Diseño del programa de QRM de la empresa e informe de evaluación de riesgos"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-guia-de-estudio-vol-5.webp",
    "capitulos": 5,
    "figuras": 17,
    "imagenes": 11,
    "referencias": 35,
    "paginas": 88,
    "imprenta": {
      "paginas": 96,
      "blancas": 8,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "gestion-de-riesgos-en-la-calidad-farmaceutica-cuaderno-de-repaso",
    "slug": "gestion-de-riesgos-en-la-calidad-farmaceutica-cuaderno-de-repaso",
    "titulo": "Gestión de riesgos en la calidad farmacéutica",
    "subtitulo": "El curso completo en 33 capítulos, del Curso de Gestión de Riesgos en la Calidad Farmacéutica",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "gestion-de-riesgos-en-la-calidad-farmaceutica-cuaderno-de-repaso",
    "area": "Calidad",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de gestión de riesgos en la calidad farmacéutica para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 33 capítulos con conceptos clave, mapas para repasar, figuras clave, 33 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Fundamentos y marco normativo de la gestión de riesgos para la calidad",
        "capitulos": [
          "Introducción al curso: por qué gestionar el riesgo en la calidad farmacéutica",
          "Vocabulario esencial: peligro, daño, riesgo, severidad, probabilidad y detectabilidad",
          "Marco internacional: ICH Q9(R1), OMS TRS 981 Anexo 2 e ISO 31000",
          "La gestión de riesgos en la normativa colombiana: INVIMA y Resolución 1160 de 2016",
          "Novedades de ICH Q9(R1): subjetividad, formalidad, decisiones basadas en riesgo y disponibilidad",
          "Integración de la QRM con ICH Q8 (desarrollo) e ICH Q10 (sistema de calidad farmacéutico)"
        ]
      },
      {
        "unidad": "Unidad 2: El proceso de gestión de riesgos para la calidad según ICH Q9(R1)",
        "capitulos": [
          "Introducción a la unidad: el ciclo de la QRM",
          "Inicio del proceso: definir la pregunta de riesgo, el alcance y el equipo",
          "Evaluación del riesgo: identificación de peligros, análisis y valoración",
          "Control del riesgo: reducción y aceptación",
          "Comunicación y revisión del riesgo",
          "Gestión de la subjetividad y elección del nivel de formalidad en la práctica"
        ]
      },
      {
        "unidad": "Unidad 3: Herramientas de gestión de riesgos",
        "capitulos": [
          "Introducción a la unidad: panorama de las herramientas de QRM",
          "Diagrama de Ishikawa y diagramas de flujo para identificar peligros",
          "Análisis Preliminar de Peligros (PHA)",
          "Matrices de riesgo y ranking y filtrado de riesgos",
          "AMEF/FMEA paso a paso: severidad, ocurrencia, detección y NPR",
          "FMECA y análisis por árbol de fallos (FTA)",
          "HACCP/APPCC aplicado a la industria farmacéutica",
          "Cómo seleccionar y combinar herramientas de riesgo"
        ]
      },
      {
        "unidad": "Unidad 4: Aplicaciones de la gestión de riesgos en el ciclo de vida del producto",
        "capitulos": [
          "Introducción a la unidad: dónde se aplica la QRM en una operación farmacéutica",
          "Contaminación cruzada y límites basados en salud (PDE/ADE)",
          "Calificación y validación basadas en riesgo",
          "Control de cambios basado en riesgo",
          "Clasificación y gestión de desviaciones con enfoque de riesgo",
          "Gestión de riesgos de proveedores y fabricantes por contrato",
          "Riesgos en la cadena de frío, el almacenamiento y la distribución",
          "Gestión de riesgos aplicada a la integridad de datos"
        ]
      },
      {
        "unidad": "Unidad 5: La gestión de riesgos en la práctica regulatoria y caso integrador",
        "capitulos": [
          "Introducción a la unidad: de la teoría a la práctica regulatoria",
          "El enfoque de riesgo en la inspección y vigilancia del INVIMA",
          "Riesgos para la disponibilidad del producto y prevención del desabastecimiento",
          "Caso integrador: introducción de un nuevo producto en una planta multiproducto",
          "Diseño del programa de QRM de la empresa e informe de evaluación de riesgos"
        ]
      }
    ],
    "portada": "/img/ebooks/gestion-de-riesgos-en-la-calidad-farmaceutica-cuaderno-de-repaso.webp",
    "capitulos": 33,
    "figuras": 77,
    "imagenes": 33,
    "referencias": 222,
    "paginas": 206,
    "imprenta": {
      "paginas": 212,
      "blancas": 6,
      "lomoMm": 11.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-1",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-1",
    "titulo": "Fundamentos: diagnóstico, riesgo cardiovascular y metas de presión arterial",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 1 a 6",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos: diagnóstico, riesgo cardiovascular y metas de presión arterial: 6 capítulos con lectura citada en normas Vancouver (62 referencias), 23 figuras para decidir, 13 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la hipertensión arterial en Colombia y el rol del químico farmacéutico",
          "Definición y clasificación de la presión arterial: ESC 2024 frente a AHA/ACC 2025",
          "Medición correcta de la presión arterial: consultorio, MAPA y AMPA",
          "Estratificación del riesgo cardiovascular y daño de órgano mediado por hipertensión",
          "Umbrales de tratamiento y metas de presión arterial",
          "Caso: clasificación, riesgo y meta en una paciente con diabetes y albuminuria"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-1.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 13,
    "referencias": 62,
    "paginas": 73,
    "imprenta": {
      "paginas": 80,
      "blancas": 7,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-2",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-2",
    "titulo": "Bloqueo del sistema renina-angiotensina y calcioantagonistas",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 7 a 12",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre bloqueo del sistema renina-angiotensina y calcioantagonistas: 6 capítulos con lectura citada en normas Vancouver (71 referencias), 18 figuras para decidir, 12 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: los fármacos de primera línea y el sistema renina-angiotensina-aldosterona",
          "IECA: enalapril — mecanismo, posología, tos, angioedema y calidad",
          "ARA-II: losartán y otros sartanes",
          "Farmacovigilancia de los sartanes: impurezas tipo nitrosamina y azido",
          "Calcioantagonistas dihidropiridínicos y no dihidropiridínicos: amlodipino",
          "Caso: tos por enalapril, edema por amlodipino e interacción con simvastatina"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-2.webp",
    "capitulos": 6,
    "figuras": 18,
    "imagenes": 12,
    "referencias": 71,
    "paginas": 70,
    "imprenta": {
      "paginas": 76,
      "blancas": 6,
      "lomoMm": 4.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-3",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-3",
    "titulo": "Diuréticos, betabloqueadores y otros antihipertensivos",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 13 a 18",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre diuréticos, betabloqueadores y otros antihipertensivos: 6 capítulos con lectura citada en normas Vancouver (78 referencias), 23 figuras para decidir, 12 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: diuréticos, betabloqueadores y fármacos de segunda línea",
          "Tiazidas y similares: hidroclorotiazida, clortalidona e indapamida",
          "Antagonistas de mineralocorticoides, otros ahorradores de potasio y diuréticos de asa",
          "Betabloqueadores: indicaciones preferentes y diferencias entre moléculas",
          "Otros antihipertensivos y nuevas moléculas para HTA resistente",
          "Caso: hipopotasemia por tiazida y elección de betabloqueador en una paciente con angina"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-3.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 12,
    "referencias": 78,
    "paginas": 73,
    "imprenta": {
      "paginas": 80,
      "blancas": 7,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-4",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-4",
    "titulo": "Estrategia terapéutica, HTA resistente y poblaciones especiales",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 19 a 26",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre estrategia terapéutica, HTA resistente y poblaciones especiales: 8 capítulos con lectura citada en normas Vancouver (86 referencias), 33 figuras para decidir, 17 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: algoritmos de tratamiento y protocolos estandarizados",
          "Terapia combinada inicial y combinaciones en dosis fija",
          "HTA resistente: pseudorresistencia, causas secundarias, espironolactona y denervación renal",
          "HTA en enfermedad renal crónica y diabetes",
          "HTA en el embarazo y la lactancia",
          "HTA en el adulto mayor y la persona frágil",
          "Crisis hipertensivas: emergencia hipertensiva frente a hipertensión grave sin daño agudo de órgano",
          "Caso: HTA aparentemente resistente en un paciente con diabetes y enfermedad renal crónica"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-4.webp",
    "capitulos": 8,
    "figuras": 33,
    "imagenes": 17,
    "referencias": 86,
    "paginas": 95,
    "imprenta": {
      "paginas": 104,
      "blancas": 9,
      "lomoMm": 5.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-5",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-5",
    "titulo": "Adherencia, seguimiento farmacoterapéutico y farmacovigilancia",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 27 a 33",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre adherencia, seguimiento farmacoterapéutico y farmacovigilancia: 7 capítulos con lectura citada en normas Vancouver (97 referencias), 25 figuras para decidir, 14 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el servicio farmacéutico y el trabajo en equipo en el control de la HTA",
          "Adherencia al tratamiento antihipertensivo: medición, barreras e intervenciones",
          "Educación al paciente: automedida de la PA, sal, potasio y estilo de vida",
          "Seguimiento farmacoterapéutico en HTA: problemas relacionados con medicamentos e indicadores",
          "Interacciones y reacciones adversas relevantes: AINE, potasio, litio y la «triple amenaza»",
          "Farmacovigilancia de antihipertensivos en Colombia: reporte, alertas y calidad",
          "Caso integrador: de la sospecha diagnóstica al seguimiento y la farmacovigilancia"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-profesional-vol-5.webp",
    "capitulos": 7,
    "figuras": 25,
    "imagenes": 14,
    "referencias": 97,
    "paginas": 86,
    "imprenta": {
      "paginas": 92,
      "blancas": 6,
      "lomoMm": 5.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-1",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-1",
    "titulo": "Fundamentos: diagnóstico, riesgo cardiovascular y metas de presión arterial",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 1 a 6",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos: diagnóstico, riesgo cardiovascular y metas de presión arterial: 6 capítulos con objetivos, conceptos clave, lectura citada (62 referencias), 23 figuras, 13 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: la hipertensión arterial en Colombia y el rol del químico farmacéutico",
          "Definición y clasificación de la presión arterial: ESC 2024 frente a AHA/ACC 2025",
          "Medición correcta de la presión arterial: consultorio, MAPA y AMPA",
          "Estratificación del riesgo cardiovascular y daño de órgano mediado por hipertensión",
          "Umbrales de tratamiento y metas de presión arterial",
          "Caso: clasificación, riesgo y meta en una paciente con diabetes y albuminuria"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-1.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 13,
    "referencias": 62,
    "paginas": 100,
    "imprenta": {
      "paginas": 108,
      "blancas": 8,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-2",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-2",
    "titulo": "Bloqueo del sistema renina-angiotensina y calcioantagonistas",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 7 a 12",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre bloqueo del sistema renina-angiotensina y calcioantagonistas: 6 capítulos con objetivos, conceptos clave, lectura citada (71 referencias), 18 figuras, 12 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: los fármacos de primera línea y el sistema renina-angiotensina-aldosterona",
          "IECA: enalapril — mecanismo, posología, tos, angioedema y calidad",
          "ARA-II: losartán y otros sartanes",
          "Farmacovigilancia de los sartanes: impurezas tipo nitrosamina y azido",
          "Calcioantagonistas dihidropiridínicos y no dihidropiridínicos: amlodipino",
          "Caso: tos por enalapril, edema por amlodipino e interacción con simvastatina"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-2.webp",
    "capitulos": 6,
    "figuras": 18,
    "imagenes": 12,
    "referencias": 71,
    "paginas": 97,
    "imprenta": {
      "paginas": 108,
      "blancas": 11,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-3",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-3",
    "titulo": "Diuréticos, betabloqueadores y otros antihipertensivos",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 13 a 18",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre diuréticos, betabloqueadores y otros antihipertensivos: 6 capítulos con objetivos, conceptos clave, lectura citada (78 referencias), 23 figuras, 12 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: diuréticos, betabloqueadores y fármacos de segunda línea",
          "Tiazidas y similares: hidroclorotiazida, clortalidona e indapamida",
          "Antagonistas de mineralocorticoides, otros ahorradores de potasio y diuréticos de asa",
          "Betabloqueadores: indicaciones preferentes y diferencias entre moléculas",
          "Otros antihipertensivos y nuevas moléculas para HTA resistente",
          "Caso: hipopotasemia por tiazida y elección de betabloqueador en una paciente con angina"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-3.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 12,
    "referencias": 78,
    "paginas": 104,
    "imprenta": {
      "paginas": 108,
      "blancas": 4,
      "lomoMm": 5.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-4",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-4",
    "titulo": "Estrategia terapéutica, HTA resistente y poblaciones especiales",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 19 a 26",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre estrategia terapéutica, HTA resistente y poblaciones especiales: 8 capítulos con objetivos, conceptos clave, lectura citada (86 referencias), 33 figuras, 17 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: algoritmos de tratamiento y protocolos estandarizados",
          "Terapia combinada inicial y combinaciones en dosis fija",
          "HTA resistente: pseudorresistencia, causas secundarias, espironolactona y denervación renal",
          "HTA en enfermedad renal crónica y diabetes",
          "HTA en el embarazo y la lactancia",
          "HTA en el adulto mayor y la persona frágil",
          "Crisis hipertensivas: emergencia hipertensiva frente a hipertensión grave sin daño agudo de órgano",
          "Caso: HTA aparentemente resistente en un paciente con diabetes y enfermedad renal crónica"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-4.webp",
    "capitulos": 8,
    "figuras": 33,
    "imagenes": 17,
    "referencias": 86,
    "paginas": 128,
    "imprenta": {
      "paginas": 136,
      "blancas": 8,
      "lomoMm": 7.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-5",
    "slug": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-5",
    "titulo": "Adherencia, seguimiento farmacoterapéutico y farmacovigilancia",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia de la Hipertensión Arterial: capítulos 27 a 33",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre adherencia, seguimiento farmacoterapéutico y farmacovigilancia: 7 capítulos con objetivos, conceptos clave, lectura citada (97 referencias), 25 figuras, 14 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: el servicio farmacéutico y el trabajo en equipo en el control de la HTA",
          "Adherencia al tratamiento antihipertensivo: medición, barreras e intervenciones",
          "Educación al paciente: automedida de la PA, sal, potasio y estilo de vida",
          "Seguimiento farmacoterapéutico en HTA: problemas relacionados con medicamentos e indicadores",
          "Interacciones y reacciones adversas relevantes: AINE, potasio, litio y la «triple amenaza»",
          "Farmacovigilancia de antihipertensivos en Colombia: reporte, alertas y calidad",
          "Caso integrador: de la sospecha diagnóstica al seguimiento y la farmacovigilancia"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-guia-de-estudio-vol-5.webp",
    "capitulos": 7,
    "figuras": 25,
    "imagenes": 14,
    "referencias": 97,
    "paginas": 118,
    "imprenta": {
      "paginas": 128,
      "blancas": 10,
      "lomoMm": 6.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-hipertension-arterial-cuaderno-de-repaso",
    "slug": "farmacoterapia-de-la-hipertension-arterial-cuaderno-de-repaso",
    "titulo": "Farmacoterapia de la hipertensión arterial",
    "subtitulo": "El curso completo en 33 capítulos, del Curso de Farmacoterapia de la Hipertensión Arterial",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "farmacoterapia-de-la-hipertension-arterial-cuaderno-de-repaso",
    "area": "Farmacología clínica",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de farmacoterapia de la hipertensión arterial para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 33 capítulos con conceptos clave, mapas para repasar, figuras clave, 33 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Fundamentos: diagnóstico, riesgo cardiovascular y metas de presión arterial",
        "capitulos": [
          "Introducción al curso: la hipertensión arterial en Colombia y el rol del químico farmacéutico",
          "Definición y clasificación de la presión arterial: ESC 2024 frente a AHA/ACC 2025",
          "Medición correcta de la presión arterial: consultorio, MAPA y AMPA",
          "Estratificación del riesgo cardiovascular y daño de órgano mediado por hipertensión",
          "Umbrales de tratamiento y metas de presión arterial",
          "Caso: clasificación, riesgo y meta en una paciente con diabetes y albuminuria"
        ]
      },
      {
        "unidad": "Unidad 2: Bloqueo del sistema renina-angiotensina y calcioantagonistas",
        "capitulos": [
          "Introducción a la unidad: los fármacos de primera línea y el sistema renina-angiotensina-aldosterona",
          "IECA: enalapril — mecanismo, posología, tos, angioedema y calidad",
          "ARA-II: losartán y otros sartanes",
          "Farmacovigilancia de los sartanes: impurezas tipo nitrosamina y azido",
          "Calcioantagonistas dihidropiridínicos y no dihidropiridínicos: amlodipino",
          "Caso: tos por enalapril, edema por amlodipino e interacción con simvastatina"
        ]
      },
      {
        "unidad": "Unidad 3: Diuréticos, betabloqueadores y otros antihipertensivos",
        "capitulos": [
          "Introducción a la unidad: diuréticos, betabloqueadores y fármacos de segunda línea",
          "Tiazidas y similares: hidroclorotiazida, clortalidona e indapamida",
          "Antagonistas de mineralocorticoides, otros ahorradores de potasio y diuréticos de asa",
          "Betabloqueadores: indicaciones preferentes y diferencias entre moléculas",
          "Otros antihipertensivos y nuevas moléculas para HTA resistente",
          "Caso: hipopotasemia por tiazida y elección de betabloqueador en una paciente con angina"
        ]
      },
      {
        "unidad": "Unidad 4: Estrategia terapéutica, HTA resistente y poblaciones especiales",
        "capitulos": [
          "Introducción a la unidad: algoritmos de tratamiento y protocolos estandarizados",
          "Terapia combinada inicial y combinaciones en dosis fija",
          "HTA resistente: pseudorresistencia, causas secundarias, espironolactona y denervación renal",
          "HTA en enfermedad renal crónica y diabetes",
          "HTA en el embarazo y la lactancia",
          "HTA en el adulto mayor y la persona frágil",
          "Crisis hipertensivas: emergencia hipertensiva frente a hipertensión grave sin daño agudo de órgano",
          "Caso: HTA aparentemente resistente en un paciente con diabetes y enfermedad renal crónica"
        ]
      },
      {
        "unidad": "Unidad 5: Adherencia, seguimiento farmacoterapéutico y farmacovigilancia",
        "capitulos": [
          "Introducción a la unidad: el servicio farmacéutico y el trabajo en equipo en el control de la HTA",
          "Adherencia al tratamiento antihipertensivo: medición, barreras e intervenciones",
          "Educación al paciente: automedida de la PA, sal, potasio y estilo de vida",
          "Seguimiento farmacoterapéutico en HTA: problemas relacionados con medicamentos e indicadores",
          "Interacciones y reacciones adversas relevantes: AINE, potasio, litio y la «triple amenaza»",
          "Farmacovigilancia de antihipertensivos en Colombia: reporte, alertas y calidad",
          "Caso integrador: de la sospecha diagnóstica al seguimiento y la farmacovigilancia"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-hipertension-arterial-cuaderno-de-repaso.webp",
    "capitulos": 33,
    "figuras": 86,
    "imagenes": 33,
    "referencias": 394,
    "paginas": 218,
    "imprenta": {
      "paginas": 224,
      "blancas": 6,
      "lomoMm": 11.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-hipertension-arterial",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-1",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-1",
    "titulo": "Fundamentos: fisiopatología, definición, diagnóstico y clasificación de la insuficiencia cardíaca",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 1 a 6",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre fundamentos: fisiopatología, definición, diagnóstico y clasificación de la insuficiencia cardíaca: 6 capítulos con lectura citada en normas Vancouver (46 referencias), 24 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: farmacoterapia de la insuficiencia cardíaca en Colombia y guías vigentes a 2026",
          "Fisiopatología de la insuficiencia cardíaca: activación neurohormonal, remodelado y congestión",
          "Definición universal de la IC (2026), etapas A–D, clase funcional NYHA e IC izquierda y derecha",
          "Clasificación por FEVI: FEVIr, FEVIlr, FEVIp y FEVI mejorada — de ESC 2021/2023 a ESC 2026",
          "Diagnóstico de la IC: síntomas y signos, péptidos natriuréticos, ECG, ecocardiograma y búsqueda de la causa",
          "Caso: mujer de 68 años en Barranquilla con disnea y edemas — del diagnóstico a la clasificación y la revisión de la fórmula"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-1.webp",
    "capitulos": 6,
    "figuras": 24,
    "imagenes": 15,
    "referencias": 46,
    "paginas": 75,
    "imprenta": {
      "paginas": 84,
      "blancas": 9,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-2",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-2",
    "titulo": "Terapia médica fundamental en la IC con FEVI reducida: los cuatro pilares",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 7 a 13",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre terapia médica fundamental en la IC con FEVI reducida: los cuatro pilares: 7 capítulos con lectura citada en normas Vancouver (79 referencias), 21 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: la terapia médica fundamental de la IC con FEVI reducida (los cuatro pilares)",
          "ARNI: sacubitrilo/valsartán — mecanismo, inicio, titulación y transición desde IECA",
          "IECA y ARA-II en la IC con FEVI reducida: cuándo usarlos, dosis objetivo y efectos adversos",
          "Betabloqueadores con evidencia en IC: bisoprolol, carvedilol, metoprolol succinato y nebivolol",
          "Antagonistas del receptor mineralocorticoide: espironolactona, eplerenona y finerenona",
          "Inhibidores de SGLT2 en IC: dapagliflozina y empagliflozina",
          "Caso: hombre de 58 años en Medellín con FEVI reducida de novo — plan de inicio de la terapia fundamental"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-2.webp",
    "capitulos": 7,
    "figuras": 21,
    "imagenes": 15,
    "referencias": 79,
    "paginas": 85,
    "imprenta": {
      "paginas": 92,
      "blancas": 7,
      "lomoMm": 5.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-3",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-3",
    "titulo": "Implementación segura: titulación, diuréticos, potasio y función renal",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 14 a 21",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre implementación segura: titulación, diuréticos, potasio y función renal: 8 capítulos con lectura citada en normas Vancouver (66 referencias), 28 figuras para decidir, 17 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: de la fórmula a la dosis óptima, implementación segura de la terapia fundamental",
          "Secuenciación y titulación de la terapia fundamental: inicio simultáneo o escalonado y metas de dosis",
          "Hipotensión, bradicardia, fatiga y otras barreras de la titulación: qué ajustar primero",
          "Diuréticos de asa en IC: furosemida, torasemida y bumetanida — dosis, equivalencias y autoajuste",
          "Resistencia diurética: evaluación con sodio urinario y bloqueo secuencial de la nefrona",
          "Hiperpotasemia en IC: umbrales de acción, ajuste de ARM y ARNI/IECA, y quelantes de potasio",
          "Función renal y terapia fundamental: la caída esperada de la TFG y cuándo preocuparse",
          "Caso: hiperpotasemia y creatinina en ascenso en un paciente con FEVI reducida en Cali"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-3.webp",
    "capitulos": 8,
    "figuras": 28,
    "imagenes": 17,
    "referencias": 66,
    "paginas": 93,
    "imprenta": {
      "paginas": 100,
      "blancas": 7,
      "lomoMm": 5.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-4",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-4",
    "titulo": "IC descompensada, terapias adicionales e IC con FEVI preservada",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 22 a 28",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre IC descompensada, terapias adicionales e IC con FEVI preservada: 7 capítulos con lectura citada en normas Vancouver (80 referencias), 21 figuras para decidir, 15 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: IC descompensada, terapias adicionales e IC con FEVI preservada",
          "IC descompensada: perfiles clínicos, desencadenantes, diuréticos intravenosos, vasodilatadores e inotrópicos",
          "Transición al alta: optimización de la terapia fundamental, iSGLT2 intrahospitalario y seguimiento temprano",
          "Terapia médica adicional en FEVI reducida: ivabradina, vericiguat y digoxina/digitoxina",
          "Déficit de hierro en IC: diagnóstico con ferritina y saturación de transferrina, y hierro intravenoso",
          "Tratamiento de la IC con FEVI preservada (y del antiguo rango levemente reducido): iSGLT2, ARM, diuréticos, comorbilidades y aGLP-1",
          "Caso: mujer de 74 años en Bucaramanga con FEVI preservada, obesidad, diabetes y fibrilación auricular"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-4.webp",
    "capitulos": 7,
    "figuras": 21,
    "imagenes": 15,
    "referencias": 80,
    "paginas": 85,
    "imprenta": {
      "paginas": 92,
      "blancas": 7,
      "lomoMm": 5.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-5",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-5",
    "titulo": "Seguridad, seguimiento farmacoterapéutico y educación del paciente con IC",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 29 a 34",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "atenfarma",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía profesional para químicos farmacéuticos sobre seguridad, seguimiento farmacoterapéutico y educación del paciente con IC: 6 capítulos con lectura citada en normas Vancouver (69 referencias), 23 figuras para decidir, 14 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: seguridad, seguimiento farmacoterapéutico y educación en IC dentro del servicio farmacéutico colombiano",
          "Fármacos que causan o empeoran la insuficiencia cardíaca",
          "Interacciones clínicamente relevantes en IC y notificación de eventos adversos al INVIMA",
          "Seguimiento farmacoterapéutico del paciente con IC: parámetros, adherencia, polifarmacia y continuidad",
          "Educación al paciente con IC y autocuidado: signos de alarma, peso diario, sal, adherencia y vacunación",
          "Caso integrador: hombre de 72 años en Bogotá reingresado por IC descompensada, con polifarmacia, ERC y automedicación"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-profesional-vol-5.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 14,
    "referencias": 69,
    "paginas": 79,
    "imprenta": {
      "paginas": 88,
      "blancas": 9,
      "lomoMm": 4.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-1",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-1",
    "titulo": "Fundamentos: fisiopatología, definición, diagnóstico y clasificación de la insuficiencia cardíaca",
    "subtitulo": "Unidad 1 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 1 a 6",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre fundamentos: fisiopatología, definición, diagnóstico y clasificación de la insuficiencia cardíaca: 6 capítulos con objetivos, conceptos clave, lectura citada (46 referencias), 24 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción al curso: farmacoterapia de la insuficiencia cardíaca en Colombia y guías vigentes a 2026",
          "Fisiopatología de la insuficiencia cardíaca: activación neurohormonal, remodelado y congestión",
          "Definición universal de la IC (2026), etapas A–D, clase funcional NYHA e IC izquierda y derecha",
          "Clasificación por FEVI: FEVIr, FEVIlr, FEVIp y FEVI mejorada — de ESC 2021/2023 a ESC 2026",
          "Diagnóstico de la IC: síntomas y signos, péptidos natriuréticos, ECG, ecocardiograma y búsqueda de la causa",
          "Caso: mujer de 68 años en Barranquilla con disnea y edemas — del diagnóstico a la clasificación y la revisión de la fórmula"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-1.webp",
    "capitulos": 6,
    "figuras": 24,
    "imagenes": 15,
    "referencias": 46,
    "paginas": 107,
    "imprenta": {
      "paginas": 112,
      "blancas": 5,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-2",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-2",
    "titulo": "Terapia médica fundamental en la IC con FEVI reducida: los cuatro pilares",
    "subtitulo": "Unidad 2 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 7 a 13",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre terapia médica fundamental en la IC con FEVI reducida: los cuatro pilares: 7 capítulos con objetivos, conceptos clave, lectura citada (79 referencias), 21 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: la terapia médica fundamental de la IC con FEVI reducida (los cuatro pilares)",
          "ARNI: sacubitrilo/valsartán — mecanismo, inicio, titulación y transición desde IECA",
          "IECA y ARA-II en la IC con FEVI reducida: cuándo usarlos, dosis objetivo y efectos adversos",
          "Betabloqueadores con evidencia en IC: bisoprolol, carvedilol, metoprolol succinato y nebivolol",
          "Antagonistas del receptor mineralocorticoide: espironolactona, eplerenona y finerenona",
          "Inhibidores de SGLT2 en IC: dapagliflozina y empagliflozina",
          "Caso: hombre de 58 años en Medellín con FEVI reducida de novo — plan de inicio de la terapia fundamental"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-2.webp",
    "capitulos": 7,
    "figuras": 21,
    "imagenes": 15,
    "referencias": 79,
    "paginas": 117,
    "imprenta": {
      "paginas": 124,
      "blancas": 7,
      "lomoMm": 6.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-3",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-3",
    "titulo": "Implementación segura: titulación, diuréticos, potasio y función renal",
    "subtitulo": "Unidad 3 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 14 a 21",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre implementación segura: titulación, diuréticos, potasio y función renal: 8 capítulos con objetivos, conceptos clave, lectura citada (66 referencias), 28 figuras, 17 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: de la fórmula a la dosis óptima, implementación segura de la terapia fundamental",
          "Secuenciación y titulación de la terapia fundamental: inicio simultáneo o escalonado y metas de dosis",
          "Hipotensión, bradicardia, fatiga y otras barreras de la titulación: qué ajustar primero",
          "Diuréticos de asa en IC: furosemida, torasemida y bumetanida — dosis, equivalencias y autoajuste",
          "Resistencia diurética: evaluación con sodio urinario y bloqueo secuencial de la nefrona",
          "Hiperpotasemia en IC: umbrales de acción, ajuste de ARM y ARNI/IECA, y quelantes de potasio",
          "Función renal y terapia fundamental: la caída esperada de la TFG y cuándo preocuparse",
          "Caso: hiperpotasemia y creatinina en ascenso en un paciente con FEVI reducida en Cali"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-3.webp",
    "capitulos": 8,
    "figuras": 28,
    "imagenes": 17,
    "referencias": 66,
    "paginas": 129,
    "imprenta": {
      "paginas": 136,
      "blancas": 7,
      "lomoMm": 7.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-4",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-4",
    "titulo": "IC descompensada, terapias adicionales e IC con FEVI preservada",
    "subtitulo": "Unidad 4 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 22 a 28",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre IC descompensada, terapias adicionales e IC con FEVI preservada: 7 capítulos con objetivos, conceptos clave, lectura citada (80 referencias), 21 figuras, 15 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: IC descompensada, terapias adicionales e IC con FEVI preservada",
          "IC descompensada: perfiles clínicos, desencadenantes, diuréticos intravenosos, vasodilatadores e inotrópicos",
          "Transición al alta: optimización de la terapia fundamental, iSGLT2 intrahospitalario y seguimiento temprano",
          "Terapia médica adicional en FEVI reducida: ivabradina, vericiguat y digoxina/digitoxina",
          "Déficit de hierro en IC: diagnóstico con ferritina y saturación de transferrina, y hierro intravenoso",
          "Tratamiento de la IC con FEVI preservada (y del antiguo rango levemente reducido): iSGLT2, ARM, diuréticos, comorbilidades y aGLP-1",
          "Caso: mujer de 74 años en Bucaramanga con FEVI preservada, obesidad, diabetes y fibrilación auricular"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-4.webp",
    "capitulos": 7,
    "figuras": 21,
    "imagenes": 15,
    "referencias": 80,
    "paginas": 112,
    "imprenta": {
      "paginas": 120,
      "blancas": 8,
      "lomoMm": 6.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-5",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-5",
    "titulo": "Seguridad, seguimiento farmacoterapéutico y educación del paciente con IC",
    "subtitulo": "Unidad 5 del Curso de Farmacoterapia de la Insuficiencia Cardíaca: capítulos 29 a 34",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 5
    },
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre seguridad, seguimiento farmacoterapéutico y educación del paciente con IC: 6 capítulos con objetivos, conceptos clave, lectura citada (69 referencias), 23 figuras, 14 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Introducción a la unidad: seguridad, seguimiento farmacoterapéutico y educación en IC dentro del servicio farmacéutico colombiano",
          "Fármacos que causan o empeoran la insuficiencia cardíaca",
          "Interacciones clínicamente relevantes en IC y notificación de eventos adversos al INVIMA",
          "Seguimiento farmacoterapéutico del paciente con IC: parámetros, adherencia, polifarmacia y continuidad",
          "Educación al paciente con IC y autocuidado: signos de alarma, peso diario, sal, adherencia y vacunación",
          "Caso integrador: hombre de 72 años en Bogotá reingresado por IC descompensada, con polifarmacia, ERC y automedicación"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-guia-de-estudio-vol-5.webp",
    "capitulos": 6,
    "figuras": 23,
    "imagenes": 14,
    "referencias": 69,
    "paginas": 106,
    "imprenta": {
      "paginas": 116,
      "blancas": 10,
      "lomoMm": 6.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "farmacoterapia-de-la-insuficiencia-cardiaca-cuaderno-de-repaso",
    "slug": "farmacoterapia-de-la-insuficiencia-cardiaca-cuaderno-de-repaso",
    "titulo": "Farmacoterapia de la insuficiencia cardíaca",
    "subtitulo": "El curso completo en 34 capítulos, del Curso de Farmacoterapia de la Insuficiencia Cardíaca",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "farmacoterapia-de-la-insuficiencia-cardiaca-cuaderno-de-repaso",
    "area": "Farmacología clínica",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de farmacoterapia de la insuficiencia cardíaca para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 34 capítulos con conceptos clave, mapas para repasar, figuras clave, 34 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Fundamentos: fisiopatología, definición, diagnóstico y clasificación de la insuficiencia cardíaca",
        "capitulos": [
          "Introducción al curso: farmacoterapia de la insuficiencia cardíaca en Colombia y guías vigentes a 2026",
          "Fisiopatología de la insuficiencia cardíaca: activación neurohormonal, remodelado y congestión",
          "Definición universal de la IC (2026), etapas A–D, clase funcional NYHA e IC izquierda y derecha",
          "Clasificación por FEVI: FEVIr, FEVIlr, FEVIp y FEVI mejorada — de ESC 2021/2023 a ESC 2026",
          "Diagnóstico de la IC: síntomas y signos, péptidos natriuréticos, ECG, ecocardiograma y búsqueda de la causa",
          "Caso: mujer de 68 años en Barranquilla con disnea y edemas — del diagnóstico a la clasificación y la revisión de la fórmula"
        ]
      },
      {
        "unidad": "Unidad 2: Terapia médica fundamental en la IC con FEVI reducida: los cuatro pilares",
        "capitulos": [
          "Introducción a la unidad: la terapia médica fundamental de la IC con FEVI reducida (los cuatro pilares)",
          "ARNI: sacubitrilo/valsartán — mecanismo, inicio, titulación y transición desde IECA",
          "IECA y ARA-II en la IC con FEVI reducida: cuándo usarlos, dosis objetivo y efectos adversos",
          "Betabloqueadores con evidencia en IC: bisoprolol, carvedilol, metoprolol succinato y nebivolol",
          "Antagonistas del receptor mineralocorticoide: espironolactona, eplerenona y finerenona",
          "Inhibidores de SGLT2 en IC: dapagliflozina y empagliflozina",
          "Caso: hombre de 58 años en Medellín con FEVI reducida de novo — plan de inicio de la terapia fundamental"
        ]
      },
      {
        "unidad": "Unidad 3: Implementación segura: titulación, diuréticos, potasio y función renal",
        "capitulos": [
          "Introducción a la unidad: de la fórmula a la dosis óptima, implementación segura de la terapia fundamental",
          "Secuenciación y titulación de la terapia fundamental: inicio simultáneo o escalonado y metas de dosis",
          "Hipotensión, bradicardia, fatiga y otras barreras de la titulación: qué ajustar primero",
          "Diuréticos de asa en IC: furosemida, torasemida y bumetanida — dosis, equivalencias y autoajuste",
          "Resistencia diurética: evaluación con sodio urinario y bloqueo secuencial de la nefrona",
          "Hiperpotasemia en IC: umbrales de acción, ajuste de ARM y ARNI/IECA, y quelantes de potasio",
          "Función renal y terapia fundamental: la caída esperada de la TFG y cuándo preocuparse",
          "Caso: hiperpotasemia y creatinina en ascenso en un paciente con FEVI reducida en Cali"
        ]
      },
      {
        "unidad": "Unidad 4: IC descompensada, terapias adicionales e IC con FEVI preservada",
        "capitulos": [
          "Introducción a la unidad: IC descompensada, terapias adicionales e IC con FEVI preservada",
          "IC descompensada: perfiles clínicos, desencadenantes, diuréticos intravenosos, vasodilatadores e inotrópicos",
          "Transición al alta: optimización de la terapia fundamental, iSGLT2 intrahospitalario y seguimiento temprano",
          "Terapia médica adicional en FEVI reducida: ivabradina, vericiguat y digoxina/digitoxina",
          "Déficit de hierro en IC: diagnóstico con ferritina y saturación de transferrina, y hierro intravenoso",
          "Tratamiento de la IC con FEVI preservada (y del antiguo rango levemente reducido): iSGLT2, ARM, diuréticos, comorbilidades y aGLP-1",
          "Caso: mujer de 74 años en Bucaramanga con FEVI preservada, obesidad, diabetes y fibrilación auricular"
        ]
      },
      {
        "unidad": "Unidad 5: Seguridad, seguimiento farmacoterapéutico y educación del paciente con IC",
        "capitulos": [
          "Introducción a la unidad: seguridad, seguimiento farmacoterapéutico y educación en IC dentro del servicio farmacéutico colombiano",
          "Fármacos que causan o empeoran la insuficiencia cardíaca",
          "Interacciones clínicamente relevantes en IC y notificación de eventos adversos al INVIMA",
          "Seguimiento farmacoterapéutico del paciente con IC: parámetros, adherencia, polifarmacia y continuidad",
          "Educación al paciente con IC y autocuidado: signos de alarma, peso diario, sal, adherencia y vacunación",
          "Caso integrador: hombre de 72 años en Bogotá reingresado por IC descompensada, con polifarmacia, ERC y automedicación"
        ]
      }
    ],
    "portada": "/img/ebooks/farmacoterapia-de-la-insuficiencia-cardiaca-cuaderno-de-repaso.webp",
    "capitulos": 34,
    "figuras": 89,
    "imagenes": 34,
    "referencias": 340,
    "paginas": 225,
    "imprenta": {
      "paginas": 232,
      "blancas": 7,
      "lomoMm": 12.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-farmacoterapia-de-la-insuficiencia-cardiaca",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "marketing-digital-farmaceutico-guia-profesional",
    "slug": "marketing-digital-farmaceutico-guia-profesional",
    "titulo": "Marketing digital farmacéutico",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Marketing Digital Farmacéutico",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "marketing-digital-farmaceutico-guia-profesional",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía profesional para químicos farmacéuticos sobre marketing digital farmacéutico: 12 capítulos con lectura citada en normas Vancouver (82 referencias), 35 figuras para decidir, 24 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": "Unidad 1: Salud en internet: cómo buscan y qué encuentran",
        "capitulos": [
          "Introducción al curso: cómo buscan información de salud pacientes y profesionales",
          "Calidad de la información de salud en internet y desinformación",
          "Datos de salud y privacidad: lo que exige la ley colombiana"
        ]
      },
      {
        "unidad": "Unidad 2: Contenido y posicionamiento",
        "capitulos": [
          "Estrategia de contenidos educativos en salud",
          "SEO para salud: responder bien lo que la gente pregunta",
          "Lenguaje claro y accesibilidad en contenidos de salud"
        ]
      },
      {
        "unidad": "Unidad 3: Redes sociales y comunidad",
        "capitulos": [
          "Redes sociales en salud: qué funciona y qué riesgos trae",
          "Influenciadores de salud y medicamentos: límites y transparencia",
          "Comunidades de pacientes y programas de apoyo"
        ]
      },
      {
        "unidad": "Unidad 4: Inteligencia artificial, medición y proyecto",
        "capitulos": [
          "Inteligencia artificial en contenidos de salud: usos, riesgos y verificación",
          "Analítica digital y canales propios: métricas que importan",
          "Proyecto final: plan digital para un programa de educación en salud"
        ]
      }
    ],
    "portada": "/img/ebooks/marketing-digital-farmaceutico-guia-profesional.webp",
    "capitulos": 12,
    "figuras": 35,
    "imagenes": 24,
    "referencias": 82,
    "paginas": 131,
    "imprenta": {
      "paginas": 140,
      "blancas": 9,
      "lomoMm": 7.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-marketing-digital-farmaceutico",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "marketing-digital-farmaceutico-guia-de-estudio",
    "slug": "marketing-digital-farmaceutico-guia-de-estudio",
    "titulo": "Marketing digital farmacéutico",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Marketing Digital Farmacéutico",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "marketing-digital-farmaceutico-guia-de-estudio",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre marketing digital farmacéutico: 12 capítulos con objetivos, conceptos clave, lectura citada (82 referencias), 35 figuras, 24 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": "Unidad 1: Salud en internet: cómo buscan y qué encuentran",
        "capitulos": [
          "Introducción al curso: cómo buscan información de salud pacientes y profesionales",
          "Calidad de la información de salud en internet y desinformación",
          "Datos de salud y privacidad: lo que exige la ley colombiana"
        ]
      },
      {
        "unidad": "Unidad 2: Contenido y posicionamiento",
        "capitulos": [
          "Estrategia de contenidos educativos en salud",
          "SEO para salud: responder bien lo que la gente pregunta",
          "Lenguaje claro y accesibilidad en contenidos de salud"
        ]
      },
      {
        "unidad": "Unidad 3: Redes sociales y comunidad",
        "capitulos": [
          "Redes sociales en salud: qué funciona y qué riesgos trae",
          "Influenciadores de salud y medicamentos: límites y transparencia",
          "Comunidades de pacientes y programas de apoyo"
        ]
      },
      {
        "unidad": "Unidad 4: Inteligencia artificial, medición y proyecto",
        "capitulos": [
          "Inteligencia artificial en contenidos de salud: usos, riesgos y verificación",
          "Analítica digital y canales propios: métricas que importan",
          "Proyecto final: plan digital para un programa de educación en salud"
        ]
      }
    ],
    "portada": "/img/ebooks/marketing-digital-farmaceutico-guia-de-estudio.webp",
    "capitulos": 12,
    "figuras": 35,
    "imagenes": 24,
    "referencias": 82,
    "paginas": 185,
    "imprenta": {
      "paginas": 204,
      "blancas": 19,
      "lomoMm": 10.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-marketing-digital-farmaceutico",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "marketing-digital-farmaceutico-cuaderno-de-repaso",
    "slug": "marketing-digital-farmaceutico-cuaderno-de-repaso",
    "titulo": "Marketing digital farmacéutico",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Marketing Digital Farmacéutico",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "marketing-digital-farmaceutico-cuaderno-de-repaso",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de marketing digital farmacéutico para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 12 capítulos con conceptos clave, mapas para repasar, figuras clave, 12 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Salud en internet: cómo buscan y qué encuentran",
        "capitulos": [
          "Introducción al curso: cómo buscan información de salud pacientes y profesionales",
          "Calidad de la información de salud en internet y desinformación",
          "Datos de salud y privacidad: lo que exige la ley colombiana"
        ]
      },
      {
        "unidad": "Unidad 2: Contenido y posicionamiento",
        "capitulos": [
          "Estrategia de contenidos educativos en salud",
          "SEO para salud: responder bien lo que la gente pregunta",
          "Lenguaje claro y accesibilidad en contenidos de salud"
        ]
      },
      {
        "unidad": "Unidad 3: Redes sociales y comunidad",
        "capitulos": [
          "Redes sociales en salud: qué funciona y qué riesgos trae",
          "Influenciadores de salud y medicamentos: límites y transparencia",
          "Comunidades de pacientes y programas de apoyo"
        ]
      },
      {
        "unidad": "Unidad 4: Inteligencia artificial, medición y proyecto",
        "capitulos": [
          "Inteligencia artificial en contenidos de salud: usos, riesgos y verificación",
          "Analítica digital y canales propios: métricas que importan",
          "Proyecto final: plan digital para un programa de educación en salud"
        ]
      }
    ],
    "portada": "/img/ebooks/marketing-digital-farmaceutico-cuaderno-de-repaso.webp",
    "capitulos": 12,
    "figuras": 24,
    "imagenes": 12,
    "referencias": 82,
    "paginas": 78,
    "imprenta": {
      "paginas": 84,
      "blancas": 6,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-marketing-digital-farmaceutico",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "marketing-en-droguerias-y-farmacias-guia-profesional",
    "slug": "marketing-en-droguerias-y-farmacias-guia-profesional",
    "titulo": "Marketing en droguerías y farmacias",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Marketing en Droguerías y Farmacias",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "marketing-en-droguerias-y-farmacias-guia-profesional",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía profesional para químicos farmacéuticos sobre marketing en droguerías y farmacias: 12 capítulos con lectura citada en normas Vancouver (88 referencias), 35 figuras para decidir, 24 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": "Unidad 1: La droguería como lugar de decisión",
        "capitulos": [
          "Introducción al curso: la droguería, el consejo y la venta en Colombia",
          "Cómo decide el comprador en la farmacia",
          "Automedicación responsable: el papel del consejo farmacéutico"
        ]
      },
      {
        "unidad": "Unidad 2: Categorías y surtido",
        "capitulos": [
          "Gestión por categorías en la droguería",
          "Surtido, rotación e inventario",
          "Precio, promociones y percepción de valor"
        ]
      },
      {
        "unidad": "Unidad 3: Exhibición y experiencia en el punto de venta",
        "capitulos": [
          "Exhibición y merchandising: lo que se ve y lo que se elige",
          "Empaques, marcas paraguas y riesgo de confusión",
          "Servicio, fidelización y servicios farmacéuticos"
        ]
      },
      {
        "unidad": "Unidad 4: Canales, alianzas y resultados",
        "capitulos": [
          "Domicilios, venta en línea y droguerías digitales",
          "Alianzas con laboratorios y cadenas: negociación y transparencia",
          "Proyecto final: plan de categoría para una droguería de barrio"
        ]
      }
    ],
    "portada": "/img/ebooks/marketing-en-droguerias-y-farmacias-guia-profesional.webp",
    "capitulos": 12,
    "figuras": 35,
    "imagenes": 24,
    "referencias": 88,
    "paginas": 131,
    "imprenta": {
      "paginas": 140,
      "blancas": 9,
      "lomoMm": 7.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-marketing-en-droguerias-y-farmacias",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "marketing-en-droguerias-y-farmacias-guia-de-estudio",
    "slug": "marketing-en-droguerias-y-farmacias-guia-de-estudio",
    "titulo": "Marketing en droguerías y farmacias",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Marketing en Droguerías y Farmacias",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "marketing-en-droguerias-y-farmacias-guia-de-estudio",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre marketing en droguerías y farmacias: 12 capítulos con objetivos, conceptos clave, lectura citada (88 referencias), 35 figuras, 24 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": "Unidad 1: La droguería como lugar de decisión",
        "capitulos": [
          "Introducción al curso: la droguería, el consejo y la venta en Colombia",
          "Cómo decide el comprador en la farmacia",
          "Automedicación responsable: el papel del consejo farmacéutico"
        ]
      },
      {
        "unidad": "Unidad 2: Categorías y surtido",
        "capitulos": [
          "Gestión por categorías en la droguería",
          "Surtido, rotación e inventario",
          "Precio, promociones y percepción de valor"
        ]
      },
      {
        "unidad": "Unidad 3: Exhibición y experiencia en el punto de venta",
        "capitulos": [
          "Exhibición y merchandising: lo que se ve y lo que se elige",
          "Empaques, marcas paraguas y riesgo de confusión",
          "Servicio, fidelización y servicios farmacéuticos"
        ]
      },
      {
        "unidad": "Unidad 4: Canales, alianzas y resultados",
        "capitulos": [
          "Domicilios, venta en línea y droguerías digitales",
          "Alianzas con laboratorios y cadenas: negociación y transparencia",
          "Proyecto final: plan de categoría para una droguería de barrio"
        ]
      }
    ],
    "portada": "/img/ebooks/marketing-en-droguerias-y-farmacias-guia-de-estudio.webp",
    "capitulos": 12,
    "figuras": 35,
    "imagenes": 24,
    "referencias": 88,
    "paginas": 185,
    "imprenta": {
      "paginas": 204,
      "blancas": 19,
      "lomoMm": 10.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-marketing-en-droguerias-y-farmacias",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "marketing-en-droguerias-y-farmacias-cuaderno-de-repaso",
    "slug": "marketing-en-droguerias-y-farmacias-cuaderno-de-repaso",
    "titulo": "Marketing en droguerías y farmacias",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Marketing en Droguerías y Farmacias",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "marketing-en-droguerias-y-farmacias-cuaderno-de-repaso",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de marketing en droguerías y farmacias para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 12 capítulos con conceptos clave, mapas para repasar, figuras clave, 12 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: La droguería como lugar de decisión",
        "capitulos": [
          "Introducción al curso: la droguería, el consejo y la venta en Colombia",
          "Cómo decide el comprador en la farmacia",
          "Automedicación responsable: el papel del consejo farmacéutico"
        ]
      },
      {
        "unidad": "Unidad 2: Categorías y surtido",
        "capitulos": [
          "Gestión por categorías en la droguería",
          "Surtido, rotación e inventario",
          "Precio, promociones y percepción de valor"
        ]
      },
      {
        "unidad": "Unidad 3: Exhibición y experiencia en el punto de venta",
        "capitulos": [
          "Exhibición y merchandising: lo que se ve y lo que se elige",
          "Empaques, marcas paraguas y riesgo de confusión",
          "Servicio, fidelización y servicios farmacéuticos"
        ]
      },
      {
        "unidad": "Unidad 4: Canales, alianzas y resultados",
        "capitulos": [
          "Domicilios, venta en línea y droguerías digitales",
          "Alianzas con laboratorios y cadenas: negociación y transparencia",
          "Proyecto final: plan de categoría para una droguería de barrio"
        ]
      }
    ],
    "portada": "/img/ebooks/marketing-en-droguerias-y-farmacias-cuaderno-de-repaso.webp",
    "capitulos": 12,
    "figuras": 24,
    "imagenes": 12,
    "referencias": 88,
    "paginas": 79,
    "imprenta": {
      "paginas": 84,
      "blancas": 5,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-marketing-en-droguerias-y-farmacias",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "publicidad-y-promocion-etica-de-medicamentos-guia-profesional",
    "slug": "publicidad-y-promocion-etica-de-medicamentos-guia-profesional",
    "titulo": "Publicidad y promoción ética de medicamentos",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Publicidad y Promoción Ética de Medicamentos",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "publicidad-y-promocion-etica-de-medicamentos-guia-profesional",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía profesional para químicos farmacéuticos sobre publicidad y promoción ética de medicamentos: 12 capítulos con lectura citada en normas Vancouver (83 referencias), 37 figuras para decidir, 26 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": "Unidad 1: Promoción, publicidad e información: las reglas de juego",
        "capitulos": [
          "Introducción al curso: por qué se regula la promoción de medicamentos",
          "Los criterios éticos de la OMS y los códigos de la industria",
          "Qué medicamentos se pueden anunciar al público en Colombia"
        ]
      },
      {
        "unidad": "Unidad 2: Publicidad de venta libre al público",
        "capitulos": [
          "Qué debe decir y qué no puede decir un anuncio de venta libre",
          "Revisión de piezas: afirmaciones, advertencias y evidencia",
          "Productos frontera: suplementos, fitoterapéuticos y cosméticos"
        ]
      },
      {
        "unidad": "Unidad 3: Promoción dirigida a profesionales",
        "capitulos": [
          "Material promocional para profesionales: exactitud y referencias",
          "Muestras médicas, obsequios, eventos y patrocinio",
          "Transferencias de valor y conflictos de interés"
        ]
      },
      {
        "unidad": "Unidad 4: Canales digitales, vigilancia y cumplimiento",
        "capitulos": [
          "Redes sociales, influenciadores y publicidad digital de medicamentos",
          "Vigilancia, quejas y sanciones: cómo actúa la autoridad",
          "Proyecto final: auditoría de cumplimiento de una campaña"
        ]
      }
    ],
    "portada": "/img/ebooks/publicidad-y-promocion-etica-de-medicamentos-guia-profesional.webp",
    "capitulos": 12,
    "figuras": 37,
    "imagenes": 26,
    "referencias": 83,
    "paginas": 134,
    "imprenta": {
      "paginas": 148,
      "blancas": 14,
      "lomoMm": 7.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-publicidad-y-promocion-etica-de-medicamentos",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "publicidad-y-promocion-etica-de-medicamentos-guia-de-estudio",
    "slug": "publicidad-y-promocion-etica-de-medicamentos-guia-de-estudio",
    "titulo": "Publicidad y promoción ética de medicamentos",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Publicidad y Promoción Ética de Medicamentos",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "publicidad-y-promocion-etica-de-medicamentos-guia-de-estudio",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre publicidad y promoción ética de medicamentos: 12 capítulos con objetivos, conceptos clave, lectura citada (83 referencias), 37 figuras, 26 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": "Unidad 1: Promoción, publicidad e información: las reglas de juego",
        "capitulos": [
          "Introducción al curso: por qué se regula la promoción de medicamentos",
          "Los criterios éticos de la OMS y los códigos de la industria",
          "Qué medicamentos se pueden anunciar al público en Colombia"
        ]
      },
      {
        "unidad": "Unidad 2: Publicidad de venta libre al público",
        "capitulos": [
          "Qué debe decir y qué no puede decir un anuncio de venta libre",
          "Revisión de piezas: afirmaciones, advertencias y evidencia",
          "Productos frontera: suplementos, fitoterapéuticos y cosméticos"
        ]
      },
      {
        "unidad": "Unidad 3: Promoción dirigida a profesionales",
        "capitulos": [
          "Material promocional para profesionales: exactitud y referencias",
          "Muestras médicas, obsequios, eventos y patrocinio",
          "Transferencias de valor y conflictos de interés"
        ]
      },
      {
        "unidad": "Unidad 4: Canales digitales, vigilancia y cumplimiento",
        "capitulos": [
          "Redes sociales, influenciadores y publicidad digital de medicamentos",
          "Vigilancia, quejas y sanciones: cómo actúa la autoridad",
          "Proyecto final: auditoría de cumplimiento de una campaña"
        ]
      }
    ],
    "portada": "/img/ebooks/publicidad-y-promocion-etica-de-medicamentos-guia-de-estudio.webp",
    "capitulos": 12,
    "figuras": 37,
    "imagenes": 26,
    "referencias": 83,
    "paginas": 188,
    "imprenta": {
      "paginas": 204,
      "blancas": 16,
      "lomoMm": 10.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-publicidad-y-promocion-etica-de-medicamentos",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "publicidad-y-promocion-etica-de-medicamentos-cuaderno-de-repaso",
    "slug": "publicidad-y-promocion-etica-de-medicamentos-cuaderno-de-repaso",
    "titulo": "Publicidad y promoción ética de medicamentos",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Publicidad y Promoción Ética de Medicamentos",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "publicidad-y-promocion-etica-de-medicamentos-cuaderno-de-repaso",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de publicidad y promoción ética de medicamentos para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 12 capítulos con conceptos clave, mapas para repasar, figuras clave, 12 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: Promoción, publicidad e información: las reglas de juego",
        "capitulos": [
          "Introducción al curso: por qué se regula la promoción de medicamentos",
          "Los criterios éticos de la OMS y los códigos de la industria",
          "Qué medicamentos se pueden anunciar al público en Colombia"
        ]
      },
      {
        "unidad": "Unidad 2: Publicidad de venta libre al público",
        "capitulos": [
          "Qué debe decir y qué no puede decir un anuncio de venta libre",
          "Revisión de piezas: afirmaciones, advertencias y evidencia",
          "Productos frontera: suplementos, fitoterapéuticos y cosméticos"
        ]
      },
      {
        "unidad": "Unidad 3: Promoción dirigida a profesionales",
        "capitulos": [
          "Material promocional para profesionales: exactitud y referencias",
          "Muestras médicas, obsequios, eventos y patrocinio",
          "Transferencias de valor y conflictos de interés"
        ]
      },
      {
        "unidad": "Unidad 4: Canales digitales, vigilancia y cumplimiento",
        "capitulos": [
          "Redes sociales, influenciadores y publicidad digital de medicamentos",
          "Vigilancia, quejas y sanciones: cómo actúa la autoridad",
          "Proyecto final: auditoría de cumplimiento de una campaña"
        ]
      }
    ],
    "portada": "/img/ebooks/publicidad-y-promocion-etica-de-medicamentos-cuaderno-de-repaso.webp",
    "capitulos": 12,
    "figuras": 27,
    "imagenes": 12,
    "referencias": 83,
    "paginas": 81,
    "imprenta": {
      "paginas": 84,
      "blancas": 3,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-publicidad-y-promocion-etica-de-medicamentos",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "visita-medica-y-comunicacion-basada-en-evidencia-guia-profesional",
    "slug": "visita-medica-y-comunicacion-basada-en-evidencia-guia-profesional",
    "titulo": "Visita médica y comunicación basada en evidencia",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Visita Médica y Comunicación Basada en Evidencia",
    "publico": "profesionales",
    "edicion": "Guía profesional",
    "marca": "edvanta",
    "coleccion": "visita-medica-y-comunicacion-basada-en-evidencia-guia-profesional",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía profesional para químicos farmacéuticos sobre visita médica y comunicación basada en evidencia: 12 capítulos con lectura citada en normas Vancouver (81 referencias), 36 figuras para decidir, 24 imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.",
    "indice": [
      {
        "unidad": "Unidad 1: La visita médica y su influencia",
        "capitulos": [
          "Introducción al curso: qué es la visita médica y cómo ha cambiado",
          "Cómo influye la visita médica en la prescripción: lo que muestra la investigación",
          "Qué valora el médico de una visita: información, tiempo y confianza"
        ]
      },
      {
        "unidad": "Unidad 2: Entender la evidencia que se comunica",
        "capitulos": [
          "Leer un ensayo clínico para explicarlo: población, comparador y resultado",
          "Riesgo relativo, riesgo absoluto y número necesario a tratar",
          "Seguridad y farmacovigilancia en la conversación con el médico"
        ]
      },
      {
        "unidad": "Unidad 3: La conversación profesional",
        "capitulos": [
          "Preparar la visita: objetivo, perfil y mensaje clave",
          "Preguntar, escuchar y responder objeciones con evidencia",
          "Visual aids y materiales: cómo apoyan sin reemplazar la conversación"
        ]
      },
      {
        "unidad": "Unidad 4: Seguimiento, territorio y omnicanalidad",
        "capitulos": [
          "Planificación del territorio y frecuencia de visita",
          "Visita remota y omnicanalidad",
          "Proyecto final: preparar y simular una visita completa"
        ]
      }
    ],
    "portada": "/img/ebooks/visita-medica-y-comunicacion-basada-en-evidencia-guia-profesional.webp",
    "capitulos": 12,
    "figuras": 36,
    "imagenes": 24,
    "referencias": 81,
    "paginas": 131,
    "imprenta": {
      "paginas": 140,
      "blancas": 9,
      "lomoMm": 7.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-visita-medica-y-comunicacion-basada-en-evidencia",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "visita-medica-y-comunicacion-basada-en-evidencia-guia-de-estudio",
    "slug": "visita-medica-y-comunicacion-basada-en-evidencia-guia-de-estudio",
    "titulo": "Visita médica y comunicación basada en evidencia",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Visita Médica y Comunicación Basada en Evidencia",
    "publico": "universitarios",
    "edicion": "Guía de estudio universitaria",
    "marca": "estudio",
    "coleccion": "visita-medica-y-comunicacion-basada-en-evidencia-guia-de-estudio",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Guía de estudio para estudiantes de Química Farmacéutica sobre visita médica y comunicación basada en evidencia: 12 capítulos con objetivos, conceptos clave, lectura citada (81 referencias), 36 figuras, 24 imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.",
    "indice": [
      {
        "unidad": "Unidad 1: La visita médica y su influencia",
        "capitulos": [
          "Introducción al curso: qué es la visita médica y cómo ha cambiado",
          "Cómo influye la visita médica en la prescripción: lo que muestra la investigación",
          "Qué valora el médico de una visita: información, tiempo y confianza"
        ]
      },
      {
        "unidad": "Unidad 2: Entender la evidencia que se comunica",
        "capitulos": [
          "Leer un ensayo clínico para explicarlo: población, comparador y resultado",
          "Riesgo relativo, riesgo absoluto y número necesario a tratar",
          "Seguridad y farmacovigilancia en la conversación con el médico"
        ]
      },
      {
        "unidad": "Unidad 3: La conversación profesional",
        "capitulos": [
          "Preparar la visita: objetivo, perfil y mensaje clave",
          "Preguntar, escuchar y responder objeciones con evidencia",
          "Visual aids y materiales: cómo apoyan sin reemplazar la conversación"
        ]
      },
      {
        "unidad": "Unidad 4: Seguimiento, territorio y omnicanalidad",
        "capitulos": [
          "Planificación del territorio y frecuencia de visita",
          "Visita remota y omnicanalidad",
          "Proyecto final: preparar y simular una visita completa"
        ]
      }
    ],
    "portada": "/img/ebooks/visita-medica-y-comunicacion-basada-en-evidencia-guia-de-estudio.webp",
    "capitulos": 12,
    "figuras": 36,
    "imagenes": 24,
    "referencias": 81,
    "paginas": 184,
    "imprenta": {
      "paginas": 200,
      "blancas": 16,
      "lomoMm": 10.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-visita-medica-y-comunicacion-basada-en-evidencia",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "visita-medica-y-comunicacion-basada-en-evidencia-cuaderno-de-repaso",
    "slug": "visita-medica-y-comunicacion-basada-en-evidencia-cuaderno-de-repaso",
    "titulo": "Visita médica y comunicación basada en evidencia",
    "subtitulo": "El curso completo en 12 capítulos, del Curso de Visita Médica y Comunicación Basada en Evidencia",
    "publico": "estudiantes",
    "edicion": "Cuaderno de repaso",
    "marca": "repaso",
    "coleccion": "visita-medica-y-comunicacion-basada-en-evidencia-cuaderno-de-repaso",
    "area": "Marketing farmacéutico",
    "volumen": null,
    "descripcion": "Cuaderno de repaso de visita médica y comunicación basada en evidencia para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: 12 capítulos con conceptos clave, mapas para repasar, figuras clave, 12 imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.",
    "indice": [
      {
        "unidad": "Unidad 1: La visita médica y su influencia",
        "capitulos": [
          "Introducción al curso: qué es la visita médica y cómo ha cambiado",
          "Cómo influye la visita médica en la prescripción: lo que muestra la investigación",
          "Qué valora el médico de una visita: información, tiempo y confianza"
        ]
      },
      {
        "unidad": "Unidad 2: Entender la evidencia que se comunica",
        "capitulos": [
          "Leer un ensayo clínico para explicarlo: población, comparador y resultado",
          "Riesgo relativo, riesgo absoluto y número necesario a tratar",
          "Seguridad y farmacovigilancia en la conversación con el médico"
        ]
      },
      {
        "unidad": "Unidad 3: La conversación profesional",
        "capitulos": [
          "Preparar la visita: objetivo, perfil y mensaje clave",
          "Preguntar, escuchar y responder objeciones con evidencia",
          "Visual aids y materiales: cómo apoyan sin reemplazar la conversación"
        ]
      },
      {
        "unidad": "Unidad 4: Seguimiento, territorio y omnicanalidad",
        "capitulos": [
          "Planificación del territorio y frecuencia de visita",
          "Visita remota y omnicanalidad",
          "Proyecto final: preparar y simular una visita completa"
        ]
      }
    ],
    "portada": "/img/ebooks/visita-medica-y-comunicacion-basada-en-evidencia-cuaderno-de-repaso.webp",
    "capitulos": 12,
    "figuras": 24,
    "imagenes": 12,
    "referencias": 81,
    "paginas": 77,
    "imprenta": {
      "paginas": 80,
      "blancas": 3,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": "/curso-de-visita-medica-y-comunicacion-basada-en-evidencia",
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "cancer-de-mama-guia-para-pacientes",
    "slug": "cancer-de-mama-guia-para-pacientes",
    "titulo": "Cáncer de mama",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el cáncer de mama: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el cáncer de mama",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el cáncer de mama",
          "El tratamiento en Colombia",
          "Vivir con el cáncer de mama",
          "Si cuidas a alguien con cáncer de mama",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/cancer-de-mama-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 1,
    "paginas": 19,
    "imprenta": {
      "paginas": 20,
      "blancas": 1,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/cancer-de-mama-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "cancer-colorrectal-guia-para-pacientes",
    "slug": "cancer-colorrectal-guia-para-pacientes",
    "titulo": "Cáncer colorrectal",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el cáncer colorrectal: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el cáncer colorrectal",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el cáncer colorrectal",
          "El tratamiento en Colombia",
          "Vivir con el cáncer colorrectal",
          "Si cuidas a alguien con cáncer colorrectal",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/cancer-colorrectal-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 1,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/cancer-colorrectal-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "cancer-de-pulmon-guia-para-pacientes",
    "slug": "cancer-de-pulmon-guia-para-pacientes",
    "titulo": "Cáncer de pulmón",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el cáncer de pulmón: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el cáncer de pulmón",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el cáncer de pulmón",
          "El tratamiento en Colombia",
          "Vivir con el cáncer de pulmón",
          "Si cuidas a alguien con cáncer de pulmón",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/cancer-de-pulmon-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/cancer-de-pulmon-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "cancer-de-prostata-guia-para-pacientes",
    "slug": "cancer-de-prostata-guia-para-pacientes",
    "titulo": "Cáncer de próstata",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el cáncer de próstata: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el cáncer de próstata",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el cáncer de próstata",
          "El tratamiento en Colombia",
          "Vivir con el cáncer de próstata",
          "Si cuidas a alguien con cáncer de próstata",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/cancer-de-prostata-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/cancer-de-prostata-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "leucemia-mieloide-cronica-guia-para-pacientes",
    "slug": "leucemia-mieloide-cronica-guia-para-pacientes",
    "titulo": "Leucemia mieloide crónica",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la leucemia mieloide crónica: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la leucemia mieloide crónica",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la leucemia mieloide crónica",
          "El tratamiento en Colombia",
          "Vivir con la leucemia mieloide crónica",
          "Si cuidas a alguien con leucemia mieloide crónica",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/leucemia-mieloide-cronica-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 16,
    "imprenta": {
      "paginas": 20,
      "blancas": 4,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/leucemia-mieloide-cronica-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "mieloma-multiple-guia-para-pacientes",
    "slug": "mieloma-multiple-guia-para-pacientes",
    "titulo": "Mieloma múltiple",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el mieloma múltiple: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el mieloma múltiple",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el mieloma múltiple",
          "El tratamiento en Colombia",
          "Vivir con el mieloma múltiple",
          "Si cuidas a alguien con mieloma múltiple",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/mieloma-multiple-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 1,
    "paginas": 16,
    "imprenta": {
      "paginas": 20,
      "blancas": 4,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/mieloma-multiple-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "linfoma-no-hodgkin-guia-para-pacientes",
    "slug": "linfoma-no-hodgkin-guia-para-pacientes",
    "titulo": "Linfoma no Hodgkin",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el linfoma no Hodgkin: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el linfoma no Hodgkin",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el linfoma no Hodgkin",
          "El tratamiento en Colombia",
          "Vivir con el linfoma no Hodgkin",
          "Si cuidas a alguien con linfoma no hodgkin",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/linfoma-no-hodgkin-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 16,
    "imprenta": {
      "paginas": 20,
      "blancas": 4,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/linfoma-no-hodgkin-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "linfoma-de-hodgkin-guia-para-pacientes",
    "slug": "linfoma-de-hodgkin-guia-para-pacientes",
    "titulo": "Linfoma de Hodgkin",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-cancer",
    "area": "Oncología",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el linfoma de Hodgkin: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el linfoma de Hodgkin",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el linfoma de Hodgkin",
          "El tratamiento en Colombia",
          "Vivir con el linfoma de Hodgkin",
          "Si cuidas a alguien con linfoma de hodgkin",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/linfoma-de-hodgkin-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 16,
    "imprenta": {
      "paginas": 20,
      "blancas": 4,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/linfoma-de-hodgkin-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "artritis-reumatoide-guia-para-pacientes",
    "slug": "artritis-reumatoide-guia-para-pacientes",
    "titulo": "Artritis reumatoide",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "enfermedades-cronicas-y-alto-costo",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la artritis reumatoide: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la artritis reumatoide",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la artritis reumatoide",
          "El tratamiento en Colombia",
          "Vivir con la artritis reumatoide",
          "Si cuidas a alguien con artritis reumatoide",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/artritis-reumatoide-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/artritis-reumatoide-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "vih-guia-para-pacientes",
    "slug": "vih-guia-para-pacientes",
    "titulo": "VIH",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "enfermedades-cronicas-y-alto-costo",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el VIH: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el VIH",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el VIH",
          "El tratamiento en Colombia",
          "Vivir con el VIH",
          "Si cuidas a alguien con VIH",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/vih-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/vih-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "hepatitis-c-guia-para-pacientes",
    "slug": "hepatitis-c-guia-para-pacientes",
    "titulo": "Hepatitis C",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "enfermedades-cronicas-y-alto-costo",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la hepatitis C: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la hepatitis C",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la hepatitis C",
          "El tratamiento en Colombia",
          "Vivir con la hepatitis C",
          "Si cuidas a alguien con hepatitis c",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/hepatitis-c-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 1,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/hepatitis-c-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "esclerosis-multiple-guia-para-pacientes",
    "slug": "esclerosis-multiple-guia-para-pacientes",
    "titulo": "Esclerosis múltiple",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "enfermedades-cronicas-y-alto-costo",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la esclerosis múltiple: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con una imagen de revista científica explicada en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la esclerosis múltiple",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la esclerosis múltiple",
          "El tratamiento en Colombia",
          "Vivir con la esclerosis múltiple",
          "Si cuidas a alguien con esclerosis múltiple",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/esclerosis-multiple-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 1,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/esclerosis-multiple-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "hemofilia-guia-para-pacientes",
    "slug": "hemofilia-guia-para-pacientes",
    "titulo": "Hemofilia",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "enfermedades-cronicas-y-alto-costo",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la hemofilia: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la hemofilia",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la hemofilia",
          "El tratamiento en Colombia",
          "Vivir con la hemofilia",
          "Si cuidas a alguien con hemofilia",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/hemofilia-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 17,
    "imprenta": {
      "paginas": 20,
      "blancas": 3,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/hemofilia-sintomas-tratamiento-y-medicamentos",
    "revision": {
      "nombre": "Karla Hernández, Química Farmacéutica",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "diabetes-tipo-2-guia-para-pacientes",
    "slug": "diabetes-tipo-2-guia-para-pacientes",
    "titulo": "Diabetes tipo 2",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-diabetes",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la diabetes tipo 2: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la diabetes tipo 2",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la diabetes tipo 2",
          "El tratamiento en Colombia",
          "Vivir con la diabetes tipo 2",
          "Si cuidas a alguien con diabetes tipo 2",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/diabetes-tipo-2-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 1,
    "paginas": 19,
    "imprenta": {
      "paginas": 20,
      "blancas": 1,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/diabetes-tipo-2-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "enfermedad-renal-cronica-guia-para-pacientes",
    "slug": "enfermedad-renal-cronica-guia-para-pacientes",
    "titulo": "Enfermedad renal crónica",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mis-rinones",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la enfermedad renal crónica: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la enfermedad renal crónica",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la enfermedad renal crónica",
          "El tratamiento en Colombia",
          "Vivir con la enfermedad renal crónica",
          "Si cuidas a alguien con enfermedad renal crónica",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/enfermedad-renal-cronica-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/enfermedad-renal-cronica-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "hipertension-arterial-guia-para-pacientes",
    "slug": "hipertension-arterial-guia-para-pacientes",
    "titulo": "Hipertensión arterial",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mi-corazon",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la hipertensión arterial: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la hipertensión arterial",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la hipertensión arterial",
          "El tratamiento en Colombia",
          "Vivir con la hipertensión arterial",
          "Si cuidas a alguien con hipertensión arterial",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/hipertension-arterial-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 19,
    "imprenta": {
      "paginas": 20,
      "blancas": 1,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/hipertension-arterial-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "insuficiencia-cardiaca-guia-para-pacientes",
    "slug": "insuficiencia-cardiaca-guia-para-pacientes",
    "titulo": "Insuficiencia cardíaca",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mi-corazon",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la insuficiencia cardíaca: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la insuficiencia cardíaca",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la insuficiencia cardíaca",
          "El tratamiento en Colombia",
          "Vivir con la insuficiencia cardíaca",
          "Si cuidas a alguien con insuficiencia cardíaca",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/insuficiencia-cardiaca-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 19,
    "imprenta": {
      "paginas": 20,
      "blancas": 1,
      "lomoMm": 1.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/insuficiencia-cardiaca-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "asma-guia-para-pacientes",
    "slug": "asma-guia-para-pacientes",
    "titulo": "Asma",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "respirar-mejor",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el asma: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el asma",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el asma",
          "El tratamiento en Colombia",
          "Vivir con el asma",
          "Si cuidas a alguien con asma",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/asma-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 3,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/asma-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "epoc-guia-para-pacientes",
    "slug": "epoc-guia-para-pacientes",
    "titulo": "EPOC",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "respirar-mejor",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la EPOC: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la EPOC",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la EPOC",
          "El tratamiento en Colombia",
          "Vivir con la EPOC",
          "Si cuidas a alguien con EPOC",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/epoc-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 3,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/epoc-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "colesterol-alto-guia-para-pacientes",
    "slug": "colesterol-alto-guia-para-pacientes",
    "titulo": "Colesterol alto",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mi-corazon",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el colesterol alto: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el colesterol alto",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el colesterol alto",
          "El tratamiento en Colombia",
          "Vivir con el colesterol alto",
          "Si cuidas a alguien con colesterol alto",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/colesterol-alto-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/colesterol-alto-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "enfermedad-coronaria-guia-para-pacientes",
    "slug": "enfermedad-coronaria-guia-para-pacientes",
    "titulo": "Infarto y enfermedad coronaria",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mi-corazon",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la enfermedad coronaria: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la enfermedad coronaria",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la enfermedad coronaria",
          "El tratamiento en Colombia",
          "Vivir con la enfermedad coronaria",
          "Si cuidas a alguien con infarto y enfermedad coronaria",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/enfermedad-coronaria-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/enfermedad-coronaria-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "accidente-cerebrovascular-guia-para-pacientes",
    "slug": "accidente-cerebrovascular-guia-para-pacientes",
    "titulo": "Accidente cerebrovascular",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mi-corazon",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el accidente cerebrovascular: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el accidente cerebrovascular",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el accidente cerebrovascular",
          "El tratamiento en Colombia",
          "Vivir con el accidente cerebrovascular",
          "Si cuidas a alguien con accidente cerebrovascular",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/accidente-cerebrovascular-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 21,
    "imprenta": {
      "paginas": 24,
      "blancas": 3,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/accidente-cerebrovascular-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "fibrilacion-auricular-guia-para-pacientes",
    "slug": "fibrilacion-auricular-guia-para-pacientes",
    "titulo": "Fibrilación auricular",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mi-corazon",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la fibrilación auricular: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la fibrilación auricular",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la fibrilación auricular",
          "El tratamiento en Colombia",
          "Vivir con la fibrilación auricular",
          "Si cuidas a alguien con fibrilación auricular",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/fibrilacion-auricular-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/fibrilacion-auricular-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "lupus-guia-para-pacientes",
    "slug": "lupus-guia-para-pacientes",
    "titulo": "Lupus",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "enfermedades-cronicas-y-alto-costo",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el lupus: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el lupus",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el lupus",
          "El tratamiento en Colombia",
          "Vivir con el lupus",
          "Si cuidas a alguien con lupus",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/lupus-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/lupus-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "psoriasis-guia-para-pacientes",
    "slug": "psoriasis-guia-para-pacientes",
    "titulo": "Psoriasis",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "enfermedades-cronicas-y-alto-costo",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la psoriasis: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la psoriasis",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la psoriasis",
          "El tratamiento en Colombia",
          "Vivir con la psoriasis",
          "Si cuidas a alguien con psoriasis",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/psoriasis-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 21,
    "imprenta": {
      "paginas": 24,
      "blancas": 3,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/psoriasis-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "osteoporosis-guia-para-pacientes",
    "slug": "osteoporosis-guia-para-pacientes",
    "titulo": "Osteoporosis",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "huesos-fuertes",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la osteoporosis: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la osteoporosis",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la osteoporosis",
          "El tratamiento en Colombia",
          "Vivir con la osteoporosis",
          "Si cuidas a alguien con osteoporosis",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/osteoporosis-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 21,
    "imprenta": {
      "paginas": 24,
      "blancas": 3,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/osteoporosis-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "migrana-guia-para-pacientes",
    "slug": "migrana-guia-para-pacientes",
    "titulo": "Migraña",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cabeza-y-sistema-nervioso",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la migraña: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la migraña",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la migraña",
          "El tratamiento en Colombia",
          "Vivir con la migraña",
          "Si cuidas a alguien con migraña",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/migrana-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/migrana-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "rinitis-alergica-guia-para-pacientes",
    "slug": "rinitis-alergica-guia-para-pacientes",
    "titulo": "Rinitis alérgica",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "respirar-mejor",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la rinitis alérgica: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la rinitis alérgica",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la rinitis alérgica",
          "El tratamiento en Colombia",
          "Vivir con la rinitis alérgica",
          "Si cuidas a alguien con rinitis alérgica",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/rinitis-alergica-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 3,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/rinitis-alergica-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "apnea-del-sueno-guia-para-pacientes",
    "slug": "apnea-del-sueno-guia-para-pacientes",
    "titulo": "Apnea del sueño",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "respirar-mejor",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la apnea del sueño: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la apnea del sueño",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la apnea del sueño",
          "El tratamiento en Colombia",
          "Vivir con la apnea del sueño",
          "Si cuidas a alguien con apnea del sueño",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/apnea-del-sueno-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/apnea-del-sueno-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "calculos-renales-guia-para-pacientes",
    "slug": "calculos-renales-guia-para-pacientes",
    "titulo": "Cálculos renales",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mis-rinones",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el cálculo renal: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el cálculo renal",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el cálculo renal",
          "El tratamiento en Colombia",
          "Vivir con el cálculo renal",
          "Si cuidas a alguien con cálculos renales",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/calculos-renales-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 21,
    "imprenta": {
      "paginas": 24,
      "blancas": 3,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/calculos-renales-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "infeccion-urinaria-guia-para-pacientes",
    "slug": "infeccion-urinaria-guia-para-pacientes",
    "titulo": "Infección urinaria",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "cuidar-mis-rinones",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la infección urinaria: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la infección urinaria",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la infección urinaria",
          "El tratamiento en Colombia",
          "Vivir con la infección urinaria",
          "Si cuidas a alguien con infección urinaria",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/infeccion-urinaria-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 21,
    "imprenta": {
      "paginas": 24,
      "blancas": 3,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/infeccion-urinaria-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "diabetes-tipo-1-guia-para-pacientes",
    "slug": "diabetes-tipo-1-guia-para-pacientes",
    "titulo": "Diabetes tipo 1",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-diabetes",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la diabetes tipo 1: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la diabetes tipo 1",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la diabetes tipo 1",
          "El tratamiento en Colombia",
          "Vivir con la diabetes tipo 1",
          "Si cuidas a alguien con diabetes tipo 1",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/diabetes-tipo-1-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 21,
    "imprenta": {
      "paginas": 24,
      "blancas": 3,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/diabetes-tipo-1-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "prediabetes-guia-para-pacientes",
    "slug": "prediabetes-guia-para-pacientes",
    "titulo": "Prediabetes",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-diabetes",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la prediabetes: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la prediabetes",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la prediabetes",
          "El tratamiento en Colombia",
          "Vivir con la prediabetes",
          "Si cuidas a alguien con prediabetes",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/prediabetes-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/prediabetes-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "obesidad-guia-para-pacientes",
    "slug": "obesidad-guia-para-pacientes",
    "titulo": "Obesidad",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-diabetes",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre la obesidad: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es la obesidad",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de la obesidad",
          "El tratamiento en Colombia",
          "Vivir con la obesidad",
          "Si cuidas a alguien con obesidad",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/obesidad-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 21,
    "imprenta": {
      "paginas": 24,
      "blancas": 3,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/obesidad-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "higado-graso-guia-para-pacientes",
    "slug": "higado-graso-guia-para-pacientes",
    "titulo": "Hígado graso",
    "subtitulo": "Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "vivir-con-diabetes",
    "area": "Crónicas",
    "volumen": null,
    "descripcion": "Guía para pacientes y cuidadores sobre el hígado graso: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con 2 imágenes de revistas científicas explicadas en lenguaje claro.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Lo esencial",
          "Qué es el hígado graso",
          "Síntomas y señales de alarma",
          "Causas y factores de riesgo",
          "Cómo se diagnostica",
          "Tratamiento de el hígado graso",
          "El tratamiento en Colombia",
          "Vivir con el hígado graso",
          "Si cuidas a alguien con hígado graso",
          "Preguntas frecuentes",
          "Mi lista para la próxima cita",
          "Acompañamiento y fuentes"
        ]
      }
    ],
    "portada": "/img/ebooks/higado-graso-guia-para-pacientes.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 2,
    "paginas": 20,
    "imprenta": {
      "paginas": 24,
      "blancas": 4,
      "lomoMm": 1.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": "/articulos/higado-graso-sintomas-tratamiento-y-medicamentos",
    "revision": null,
    "aprobacion": null,
    "estado": "pendiente-de-revision",
    "pendienteDeRevision": "todo el texto",
    "precio": null,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "guia-de-la-tiroides-para-pacientes",
    "slug": "guia-de-la-tiroides-para-pacientes",
    "titulo": "Guía de la tiroides",
    "subtitulo": "Hipotiroidismo, Hashimoto, levotiroxina, hipertiroidismo, nódulos, cáncer de tiroides, vida sin tiroides, metabolismo y nutrición",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "fst",
    "coleccion": "feliz-sin-tiroides",
    "area": "Tiroides",
    "volumen": {
      "n": 1,
      "de": 6
    },
    "descripcion": "Guía de Feliz Sin Tiroides para pacientes y cuidadores: 9 capítulos en lenguaje claro sobre hipotiroidismo, tiroiditis de Hashimoto, levotiroxina, hipertiroidismo, nódulos, cáncer de tiroides, vivir sin tiroides, salud metabólica y nutrición. Cada uno explica qué es, causas, síntomas, diagnóstico, tratamiento sin dosis, seguimiento, errores frecuentes y preguntas frecuentes, con 5 imágenes de revistas científicas explicadas y una lista para la próxima cita.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Hipotiroidismo",
          "Tiroiditis de Hashimoto",
          "Levotiroxina y medicamentos",
          "Hipertiroidismo",
          "Nódulos tiroideos",
          "Cáncer de tiroides",
          "Vivir sin tiroides",
          "Salud metabólica",
          "Nutrición tiroidea",
          "Mi lista para la próxima cita"
        ]
      }
    ],
    "portada": "/img/ebooks/guia-de-la-tiroides-para-pacientes.webp",
    "capitulos": 10,
    "figuras": 0,
    "imagenes": 5,
    "referencias": 0,
    "paginas": 39,
    "imprenta": {
      "paginas": 40,
      "blancas": 1,
      "lomoMm": 2.5,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-09"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "hipotiroidismo-y-hashimoto-para-pacientes",
    "slug": "hipotiroidismo-y-hashimoto-para-pacientes",
    "titulo": "Hipotiroidismo y Hashimoto",
    "subtitulo": "El diagnóstico, los análisis, los síntomas del día a día y cómo preparar cada control",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "fst",
    "coleccion": "feliz-sin-tiroides",
    "area": "Tiroides",
    "volumen": {
      "n": 2,
      "de": 6
    },
    "descripcion": "Volumen 2 de Feliz Sin Tiroides, para pacientes y cuidadores: 19 artículos en lenguaje claro sobre el diagnóstico, los análisis, los síntomas del día a día y cómo preparar cada control. Escritos por Karla Hernández, química farmacéutica, con sus referencias (62 en total), preguntas frecuentes, señales para consultar y 2 imágenes de revistas científicas explicadas. Sin dosis: eso lo decide tu equipo de salud.",
    "indice": [
      {
        "unidad": "Parte 1: El diagnóstico",
        "capitulos": [
          "Me diagnosticaron hipotiroidismo. ¿Por dónde empiezo?",
          "Qué incluye una guía para personas recién diagnosticadas con hipotiroidismo",
          "Cómo se distinguen el hipotiroidismo y el hipertiroidismo",
          "TSH y T4 libre: qué miden, cómo se leen juntas y qué preguntar",
          "Qué significa hipotiroidismo subclínico",
          "Cómo se relacionan Hashimoto e hipotiroidismo",
          "Qué preguntar sobre tus resultados en un control de hipotiroidismo"
        ]
      },
      {
        "unidad": "Parte 2: Los síntomas del día a día",
        "capitulos": [
          "Cambios de peso e hipotiroidismo: qué conversar en consulta",
          "Piel seca e hipotiroidismo: cómo describir el cambio",
          "Caída del cabello y tiroides: qué preguntas ayudan a aclarar la causa",
          "Estreñimiento e hipotiroidismo: causas posibles, medicamentos que influyen y qué registrar",
          "Niebla mental e hipotiroidismo: qué observaciones pueden ayudar",
          "Cómo pedir apoyo cuando te cuesta explicar el cansancio emocional",
          "Cómo contar en consulta los cambios de ánimo que has notado",
          "Insomnio y tiroides: cuándo la tiroides o la levotiroxina influyen y qué revisar",
          "Despertares nocturnos y tiroides: qué contar en consulta",
          "Cómo llevar un diario de sueño para preparar tu consulta",
          "Cómo usar un diario emocional si tienes hipotiroidismo",
          "Qué diferencia hay entre un diario de síntomas y uno de emociones"
        ]
      }
    ],
    "portada": "/img/ebooks/hipotiroidismo-y-hashimoto-para-pacientes.webp",
    "capitulos": 19,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 62,
    "paginas": 79,
    "imprenta": {
      "paginas": 84,
      "blancas": 5,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-12"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "levotiroxina-en-la-vida-diaria",
    "slug": "levotiroxina-en-la-vida-diaria",
    "titulo": "Levotiroxina en la vida diaria",
    "subtitulo": "Horario, café, comidas, suplementos, antiácidos, olvidos, viajes, turnos y cambio de marca",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "fst",
    "coleccion": "feliz-sin-tiroides",
    "area": "Tiroides",
    "volumen": {
      "n": 3,
      "de": 6
    },
    "descripcion": "Volumen 3 de Feliz Sin Tiroides, para pacientes y cuidadores: 12 artículos en lenguaje claro sobre horario, café, comidas, suplementos, antiácidos, olvidos, viajes, turnos y cambio de marca. Escritos por Karla Hernández, química farmacéutica, con sus referencias (43 en total), preguntas frecuentes, señales para consultar y 1 imagen de revistas científicas explicadas. Sin dosis: eso lo decide tu equipo de salud.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Cómo organizar una rutina de levotiroxina",
          "Levotiroxina y café: qué consultar sobre los horarios",
          "Qué preguntar sobre la levotiroxina y las comidas",
          "7 desayunos compatibles con la levotiroxina: ricos, fáciles y seguros",
          "Alimentos y suplementos que pueden interferir con la levotiroxina",
          "Qué revisar si tomas levotiroxina junto con hierro o calcio",
          "Levotiroxina y antiácidos: horarios, omeprazol y qué revisar",
          "Olvidé tomar levotiroxina: qué hacer y qué dicen las fuentes oficiales",
          "Qué preguntar si cambió la marca de tu levotiroxina",
          "Cómo guardar la levotiroxina: calor, humedad, pastillero y viajes",
          "Cómo preparar un viaje si tomas levotiroxina",
          "Cómo planear tu rutina de levotiroxina si trabajas por turnos"
        ]
      }
    ],
    "portada": "/img/ebooks/levotiroxina-en-la-vida-diaria.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 43,
    "paginas": 77,
    "imprenta": {
      "paginas": 80,
      "blancas": 3,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-13"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "despues-de-la-tiroidectomia",
    "slug": "despues-de-la-tiroidectomia",
    "titulo": "Después de la tiroidectomía",
    "subtitulo": "El regreso a casa, el calcio, los controles, el cansancio, el cabello, el cáncer de tiroides y cómo acompañar",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "fst",
    "coleccion": "feliz-sin-tiroides",
    "area": "Tiroides",
    "volumen": {
      "n": 4,
      "de": 6
    },
    "descripcion": "Volumen 4 de Feliz Sin Tiroides, para pacientes y cuidadores: 8 artículos en lenguaje claro sobre el regreso a casa, el calcio, los controles, el cansancio, el cabello, el cáncer de tiroides y cómo acompañar. Escritos por Karla Hernández, química farmacéutica, con sus referencias (28 en total), preguntas frecuentes, señales para consultar y 1 imagen de revistas científicas explicadas. Sin dosis: eso lo decide tu equipo de salud.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Vivir sin tiroides: cómo organizar las dudas del día a día",
          "Cómo organizar tu regreso a casa tras una cirugía de tiroides",
          "Qué llevar a la primera consulta después de una tiroidectomía",
          "Cómo organizar tus resultados y controles después de una tiroidectomía",
          "Cansancio después de una tiroidectomía: causas posibles, qué registrar y qué preguntar",
          "Caída del cabello después de una tiroidectomía: por qué pasa, cuánto dura y qué revisar",
          "Qué preguntar en un control después de cáncer de tiroides",
          "Cómo acompañar a alguien que vive sin tiroides"
        ]
      }
    ],
    "portada": "/img/ebooks/despues-de-la-tiroidectomia.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 28,
    "paginas": 41,
    "imprenta": {
      "paginas": 44,
      "blancas": 3,
      "lomoMm": 2.7,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-13"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "comer-bien-con-hipotiroidismo",
    "slug": "comer-bien-con-hipotiroidismo",
    "titulo": "Comer bien con hipotiroidismo",
    "subtitulo": "Qué dice la evidencia sobre gluten, yodo y selenio, y un recetario para organizar la semana",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "fst",
    "coleccion": "feliz-sin-tiroides",
    "area": "Tiroides",
    "volumen": {
      "n": 5,
      "de": 6
    },
    "descripcion": "Volumen 5 de Feliz Sin Tiroides, para pacientes y cuidadores: 18 artículos en lenguaje claro sobre qué dice la evidencia sobre gluten, yodo y selenio, y un recetario para organizar la semana. Escritos por Karla Hernández, química farmacéutica, con sus referencias (55 en total), preguntas frecuentes, señales para consultar y 1 imagen de revistas científicas explicadas. Sin dosis: eso lo decide tu equipo de salud.",
    "indice": [
      {
        "unidad": "Parte 1: Lo que dice la evidencia",
        "capitulos": [
          "Alimentación e hipotiroidismo: qué sí ayuda, qué no y cómo organizarla con la levotiroxina",
          "Cómo evaluar consejos de alimentación para Hashimoto",
          "Cómo evaluar una propuesta de dieta antiinflamatoria para Hashimoto",
          "Hashimoto y gluten: qué preguntas hacer antes de cambiar tu dieta",
          "Hashimoto y yodo: qué revisar en alimentos y suplementos",
          "Qué dice la evidencia sobre el selenio y Hashimoto",
          "Cómo leer la etiqueta de un suplemento si tienes Hashimoto",
          "Fibra y estreñimiento con hipotiroidismo: cuánta, cómo aumentarla y cómo separarla de la levotiroxina"
        ]
      },
      {
        "unidad": "Parte 2: La cocina de la semana",
        "capitulos": [
          "Cómo organizar un menú semanal si tienes hipotiroidismo",
          "Cómo hacer tu lista de compras si tienes hipotiroidismo",
          "Batch cooking para personas con hipotiroidismo: cocina una vez, come toda la semana",
          "5 almuerzos antiinflamatorios para personas con hipotiroidismo",
          "Cenas ligeras para hipotiroidismo: recetas que no interfieren con tu tratamiento",
          "Sopas y cremas reconfortantes para tu salud tiroidea",
          "Ensaladas completas que apoyan tu salud tiroidea",
          "Proteínas saludables para la tiroides: pescado, pollo, legumbres y más",
          "Snacks saludables para personas con enfermedad tiroidea",
          "Postres saludables compatibles con tu tratamiento tiroideo"
        ]
      }
    ],
    "portada": "/img/ebooks/comer-bien-con-hipotiroidismo.webp",
    "capitulos": 18,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 55,
    "paginas": 113,
    "imprenta": {
      "paginas": 116,
      "blancas": 3,
      "lomoMm": 6.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-12"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "remedios-naturales-y-tiroides",
    "slug": "remedios-naturales-y-tiroides",
    "titulo": "Remedios naturales y tiroides",
    "subtitulo": "Té verde, jengibre, cúrcuma, lino, aloe, magnesio, adaptógenos, aceites esenciales y vinagre: qué dice la evidencia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "fst",
    "coleccion": "feliz-sin-tiroides",
    "area": "Tiroides",
    "volumen": {
      "n": 6,
      "de": 6
    },
    "descripcion": "Volumen 6 de Feliz Sin Tiroides, para pacientes y cuidadores: 10 artículos en lenguaje claro sobre té verde, jengibre, cúrcuma, lino, aloe, magnesio, adaptógenos, aceites esenciales y vinagre: qué dice la evidencia. Escritos por Karla Hernández, química farmacéutica, con sus referencias (38 en total), preguntas frecuentes, señales para consultar y 1 imagen de revistas científicas explicadas. Sin dosis: eso lo decide tu equipo de salud.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Té verde y tiroides: beneficios antioxidantes y lo que debes saber",
          "Infusión de jengibre y cúrcuma: propiedades y precauciones para la tiroides",
          "Batido antiinflamatorio para apoyar tu salud tiroidea",
          "Caldo de huesos: preparación, nutrientes y su relación con la salud tiroidea",
          "Semillas de lino y chía: omega-3 vegetal para tu bienestar tiroideo",
          "Aloe vera: apoyo digestivo para personas con hipotiroidismo",
          "Magnesio y relajación muscular: fuentes naturales y su importancia tiroidea",
          "Adaptógenos y tiroides: lo que dice la evidencia sobre ashwagandha y rhodiola",
          "Aceites esenciales y tiroides: separando mitos de evidencia",
          "Vinagre de manzana: ¿ayuda realmente al metabolismo tiroideo?"
        ]
      }
    ],
    "portada": "/img/ebooks/remedios-naturales-y-tiroides.webp",
    "capitulos": 10,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 38,
    "paginas": 82,
    "imprenta": {
      "paginas": 84,
      "blancas": 2,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-13"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "fundamentos-de-la-atencion-farmaceutica",
    "slug": "fundamentos-de-la-atencion-farmaceutica",
    "titulo": "Fundamentos de la atención farmacéutica",
    "subtitulo": "Modelos de práctica, PRM y RNM, seguimiento farmacoterapéutico, plan de cuidados, entrevista y ética",
    "publico": "profesionales",
    "edicion": "Biblioteca profesional",
    "marca": "atenfarma",
    "coleccion": "biblioteca-atenfarmaclinic",
    "area": "Atención farmacéutica",
    "volumen": {
      "n": 1,
      "de": 4
    },
    "descripcion": "Volumen 1 de la Biblioteca AtenFarmaClinic, para químicos farmacéuticos: 13 artículos de Karla Hernández, química farmacéutica, sobre modelos de práctica, PRM y RNM, seguimiento farmacoterapéutico, plan de cuidados, entrevista y ética. Con tablas, casos clínicos, listas de chequeo, preguntas frecuentes, 66 referencias y 1 imagen de revistas científicas.",
    "indice": [
      {
        "unidad": "Parte 1: Modelos de práctica",
        "capitulos": [
          "Qué es la atención farmacéutica y cómo se aplica en la práctica",
          "Modelo de Minnesota: atención farmacéutica centrada en el paciente",
          "Pharmacotherapy Workup: el método de Cipolle, Strand y Morley explicado",
          "Gestión integral de la farmacoterapia: fundamentos y aplicación clínica",
          "Método Dáder: seguimiento farmacoterapéutico paso a paso",
          "Plan de cuidados farmacoterapéutico: diseño, implementación y seguimiento"
        ]
      },
      {
        "unidad": "Parte 2: Problemas de la farmacoterapia",
        "capitulos": [
          "PRM y RNM: diferencias, clasificación y ejemplos clínicos",
          "Clasificación de PRM y RNM con ejemplos clínicos reales",
          "Problemas farmacoterapéuticos: identificación, clasificación y resolución"
        ]
      },
      {
        "unidad": "Parte 3: Comunicación, ética y evidencia",
        "capitulos": [
          "Técnicas de entrevista farmacéutica para mejorar la adherencia",
          "Entrevista farmacéutica: claves para una comunicación clínica efectiva",
          "Ética farmacéutica en la toma de decisiones clínicas",
          "Práctica farmacéutica basada en evidencia: cómo buscar y aplicar la literatura"
        ]
      }
    ],
    "portada": "/img/ebooks/fundamentos-de-la-atencion-farmaceutica.webp",
    "capitulos": 13,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 66,
    "paginas": 99,
    "imprenta": {
      "paginas": 104,
      "blancas": 5,
      "lomoMm": 5.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-09"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "seguridad-del-paciente-y-del-medicamento",
    "slug": "seguridad-del-paciente-y-del-medicamento",
    "titulo": "Seguridad del paciente y del medicamento",
    "subtitulo": "Conciliación, farmacovigilancia, medicamentos de alto riesgo, errores de medicación, interacciones, polifarmacia y adherencia",
    "publico": "profesionales",
    "edicion": "Biblioteca profesional",
    "marca": "atenfarma",
    "coleccion": "biblioteca-atenfarmaclinic",
    "area": "Atención farmacéutica",
    "volumen": {
      "n": 2,
      "de": 4
    },
    "descripcion": "Volumen 2 de la Biblioteca AtenFarmaClinic, para químicos farmacéuticos: 12 artículos de Karla Hernández, química farmacéutica, sobre conciliación, farmacovigilancia, medicamentos de alto riesgo, errores de medicación, interacciones, polifarmacia y adherencia. Con tablas, casos clínicos, listas de chequeo, preguntas frecuentes, 72 referencias y 1 imagen de revistas científicas.",
    "indice": [
      {
        "unidad": "Parte 1: Seguridad del medicamento",
        "capitulos": [
          "Conciliación medicamentosa paso a paso: ingreso, traslado y egreso",
          "Conciliación medicamentosa: guía práctica para cada transición asistencial",
          "Farmacovigilancia: cómo reportar una sospecha de RAM paso a paso",
          "Medicamentos de alto riesgo: estrategias para reducir errores",
          "Errores de medicación: sistemas de prevención y notificación",
          "Seguridad del medicamento: prevención de errores y gestión de riesgos en farmacia",
          "Interacciones medicamentosas: cómo detectarlas y manejarlas"
        ]
      },
      {
        "unidad": "Parte 2: El paciente y el servicio",
        "capitulos": [
          "Paciente polimedicado: estrategias de manejo farmacoterapéutico integral",
          "Adherencia terapéutica: intervenciones farmacéuticas que funcionan",
          "Servicios profesionales farmacéuticos en farmacia comunitaria",
          "Indicadores de calidad para servicios farmacéuticos",
          "Tecnología aplicada a la farmacia clínica: herramientas digitales"
        ]
      }
    ],
    "portada": "/img/ebooks/seguridad-del-paciente-y-del-medicamento.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 72,
    "paginas": 107,
    "imprenta": {
      "paginas": 112,
      "blancas": 5,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-09"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "poblaciones-especiales-y-antimicrobianos",
    "slug": "poblaciones-especiales-y-antimicrobianos",
    "titulo": "Poblaciones especiales y antimicrobianos",
    "subtitulo": "Ajuste de dosis en insuficiencia renal y hepática, embarazo, pediatría y geriatría, uso racional de antibióticos, PROA y terapias de alta complejidad",
    "publico": "profesionales",
    "edicion": "Biblioteca profesional",
    "marca": "atenfarma",
    "coleccion": "biblioteca-atenfarmaclinic",
    "area": "Atención farmacéutica",
    "volumen": {
      "n": 3,
      "de": 4
    },
    "descripcion": "Volumen 3 de la Biblioteca AtenFarmaClinic, para químicos farmacéuticos: 12 artículos de Karla Hernández, química farmacéutica, sobre ajuste de dosis en insuficiencia renal y hepática, embarazo, pediatría y geriatría, uso racional de antibióticos, PROA y terapias de alta complejidad. Con tablas, casos clínicos, listas de chequeo, preguntas frecuentes, 60 referencias y 2 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": "Parte 1: Ajuste de dosis y poblaciones especiales",
        "capitulos": [
          "Farmacocinética clínica aplicada al ajuste de dosis",
          "Ajuste de fármacos en insuficiencia renal: guía para el farmacéutico",
          "Ajuste de fármacos en insuficiencia hepática: lo que debes saber",
          "Uso seguro de medicamentos en embarazo y lactancia",
          "Farmacoterapia pediátrica: principios de dosificación segura",
          "Criterios de Beers: medicamentos potencialmente inapropiados en adultos mayores"
        ]
      },
      {
        "unidad": "Parte 2: Antimicrobianos",
        "capitulos": [
          "Uso racional de antibióticos: el papel del farmacéutico clínico",
          "Stewardship farmacéutico: el rol del farmacéutico en los programas PROA",
          "Farmacocinética y farmacodinamia de los antibióticos",
          "Dispensación de antibióticos en la droguería"
        ]
      },
      {
        "unidad": "Parte 3: Alta complejidad",
        "capitulos": [
          "Rol del farmacéutico clínico en fibrosis quística: manejo integral",
          "Terapia de reemplazo enzimático: guía farmacéutica para enfermedades de depósito lisosomal"
        ]
      }
    ],
    "portada": "/img/ebooks/poblaciones-especiales-y-antimicrobianos.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 60,
    "paginas": 90,
    "imprenta": {
      "paginas": 96,
      "blancas": 6,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "atencion-farmaceutica-en-enfermedades-cronicas",
    "slug": "atencion-farmaceutica-en-enfermedades-cronicas",
    "titulo": "Atención farmacéutica en enfermedades crónicas",
    "subtitulo": "Diabetes, hipertensión, dislipidemias, anticoagulación, dolor crónico y salud mental",
    "publico": "profesionales",
    "edicion": "Biblioteca profesional",
    "marca": "atenfarma",
    "coleccion": "biblioteca-atenfarmaclinic",
    "area": "Atención farmacéutica",
    "volumen": {
      "n": 4,
      "de": 4
    },
    "descripcion": "Volumen 4 de la Biblioteca AtenFarmaClinic, para químicos farmacéuticos: 8 artículos de Karla Hernández, química farmacéutica, sobre diabetes, hipertensión, dislipidemias, anticoagulación, dolor crónico y salud mental. Con tablas, casos clínicos, listas de chequeo, preguntas frecuentes, 46 referencias y 5 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Atención farmacéutica en pacientes crónicos: modelo de gestión",
          "Seguimiento farmacoterapéutico en diabetes mellitus tipo 2",
          "Intervención farmacéutica en hipertensión arterial",
          "Estrategias farmacéuticas para mejorar el control de la hipertensión arterial",
          "Manejo farmacológico de las dislipidemias: guía para el farmacéutico",
          "Manejo farmacéutico de la anticoagulación oral",
          "Manejo farmacológico seguro del dolor crónico",
          "Psicofármacos: el rol del farmacéutico en salud mental"
        ]
      }
    ],
    "portada": "/img/ebooks/atencion-farmaceutica-en-enfermedades-cronicas.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 5,
    "referencias": 46,
    "paginas": 63,
    "imprenta": {
      "paginas": 64,
      "blancas": 1,
      "lomoMm": 3.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-09"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "diabetes-presion-alta-y-corazon",
    "slug": "diabetes-presion-alta-y-corazon",
    "titulo": "Diabetes, presión alta y corazón",
    "subtitulo": "Diabetes tipo 2, resistencia a la insulina, colesterol, triglicéridos, hígado graso, presión arterial, insuficiencia cardíaca y fibrilación auricular",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "biblioteca-edvanta-contigo",
    "area": "Salud para pacientes y cuidadores",
    "volumen": {
      "n": 1,
      "de": 4
    },
    "descripcion": "Volumen 1 de la Biblioteca Edvanta Contigo, para pacientes y cuidadores: 13 artículos de Karla Hernández, química farmacéutica, sobre diabetes tipo 2, resistencia a la insulina, colesterol, triglicéridos, hígado graso, presión arterial, insuficiencia cardíaca y fibrilación auricular. En lenguaje claro, con señales de alarma, preguntas frecuentes, 53 referencias y 2 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": "Parte 1: Diabetes y metabolismo",
        "capitulos": [
          "Síntomas de diabetes tipo 2: señales tempranas y cómo se diagnostica",
          "Resistencia a la insulina: síntomas, causas y cómo revertirla",
          "Diabetes tipo 2 tratamiento: guía de medicamentos y cuidados",
          "Colesterol alto: síntomas, causas y valores",
          "Triglicéridos altos: valores, causas y cómo bajarlos",
          "Hígado graso: síntomas, causas y tratamiento"
        ]
      },
      {
        "unidad": "Parte 2: La presión arterial",
        "capitulos": [
          "Presión alta: valores, síntomas, causas y cómo bajarla",
          "Presión arterial normal por edad: tabla para adultos, mayores y niños",
          "Cómo tomar la presión arterial en casa: paso a paso y errores comunes",
          "Crisis hipertensiva: qué hacer si la presión está muy alta",
          "Presión alta en el embarazo: preeclampsia, señales de alarma y cuidados"
        ]
      },
      {
        "unidad": "Parte 3: El corazón",
        "capitulos": [
          "Insuficiencia cardíaca: síntomas, tratamiento y cuidados",
          "Fibrilación auricular: síntomas, riesgos y tratamiento"
        ]
      }
    ],
    "portada": "/img/ebooks/diabetes-presion-alta-y-corazon.webp",
    "capitulos": 13,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 53,
    "paginas": 77,
    "imprenta": {
      "paginas": 84,
      "blancas": 7,
      "lomoMm": 4.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "digestion-rinones-y-respiracion",
    "slug": "digestion-rinones-y-respiracion",
    "titulo": "Digestión, riñones y respiración",
    "subtitulo": "Gastritis, reflujo, colon irritable, estreñimiento, infección urinaria, enfermedad renal, cálculos, asma, EPOC, infecciones respiratorias, dengue y anemia",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "biblioteca-edvanta-contigo",
    "area": "Salud para pacientes y cuidadores",
    "volumen": {
      "n": 2,
      "de": 4
    },
    "descripcion": "Volumen 2 de la Biblioteca Edvanta Contigo, para pacientes y cuidadores: 13 artículos de Karla Hernández, química farmacéutica, sobre gastritis, reflujo, colon irritable, estreñimiento, infección urinaria, enfermedad renal, cálculos, asma, EPOC, infecciones respiratorias, dengue y anemia. En lenguaje claro, con señales de alarma, preguntas frecuentes, 48 referencias y 2 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": "Parte 1: La digestión",
        "capitulos": [
          "Gastritis: síntomas, causas y tratamiento",
          "Reflujo gastroesofágico: síntomas, causas y tratamiento",
          "Colon irritable: síntomas, dieta y tratamiento",
          "Estreñimiento crónico: causas, laxantes y qué hacer"
        ]
      },
      {
        "unidad": "Parte 2: Riñones y vías urinarias",
        "capitulos": [
          "Infección urinaria: síntomas, tratamiento y cómo prevenirla",
          "Enfermedad renal crónica: síntomas, etapas y tratamiento",
          "Creatinina alta: qué significa y cuándo preocuparse",
          "Cálculos renales: síntomas, crisis y tratamiento"
        ]
      },
      {
        "unidad": "Parte 3: Respiración, infecciones y sangre",
        "capitulos": [
          "Asma bronquial: qué es, síntomas y tratamiento con inhaladores",
          "EPOC: qué es, síntomas, tratamiento y cómo vivir mejor",
          "Gripa, resfriado o COVID-19: cómo diferenciarlos y qué tomar",
          "Dengue: síntomas, signos de alarma y qué medicamentos no tomar",
          "Anemia: síntomas, causas y alimentos ricos en hierro"
        ]
      }
    ],
    "portada": "/img/ebooks/digestion-rinones-y-respiracion.webp",
    "capitulos": 13,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 48,
    "paginas": 67,
    "imprenta": {
      "paginas": 72,
      "blancas": 5,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "dolor-huesos-piel-y-salud-mental",
    "slug": "dolor-huesos-piel-y-salud-mental",
    "titulo": "Dolor, huesos, piel y salud mental",
    "subtitulo": "Migraña, artrosis, rodilla, fibromialgia, gota, osteoporosis, menopausia, acné, dermatitis, hongos, ansiedad, pánico, depresión e insomnio",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "biblioteca-edvanta-contigo",
    "area": "Salud para pacientes y cuidadores",
    "volumen": {
      "n": 3,
      "de": 4
    },
    "descripcion": "Volumen 3 de la Biblioteca Edvanta Contigo, para pacientes y cuidadores: 14 artículos de Karla Hernández, química farmacéutica, sobre migraña, artrosis, rodilla, fibromialgia, gota, osteoporosis, menopausia, acné, dermatitis, hongos, ansiedad, pánico, depresión e insomnio. En lenguaje claro, con señales de alarma, preguntas frecuentes, 52 referencias y 2 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": "Parte 1: Dolor, huesos y articulaciones",
        "capitulos": [
          "Migraña: síntomas, desencadenantes y tratamiento",
          "Artrosis: síntomas, tratamiento y ejercicio",
          "Dolor de rodilla: causas, cuidados y cuándo consultar",
          "Fibromialgia: síntomas, diagnóstico y tratamiento",
          "Gota: síntomas, crisis y tratamiento",
          "Osteoporosis: síntomas, diagnóstico y tratamiento",
          "Menopausia: síntomas, tratamiento y cuidados"
        ]
      },
      {
        "unidad": "Parte 2: La piel",
        "capitulos": [
          "Acné: tipos, causas y tratamiento",
          "Dermatitis atópica: síntomas, brotes y cuidados",
          "Hongos en la piel: tipos, tratamiento y prevención"
        ]
      },
      {
        "unidad": "Parte 3: Salud mental y sueño",
        "capitulos": [
          "Síntomas físicos de la ansiedad: por qué ocurren y cuándo consultar",
          "Ataque de pánico: síntomas, causas y qué hacer",
          "Depresión: síntomas, diagnóstico y tratamiento",
          "Insomnio: qué hacer para dormir mejor"
        ]
      }
    ],
    "portada": "/img/ebooks/dolor-huesos-piel-y-salud-mental.webp",
    "capitulos": 14,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 52,
    "paginas": 68,
    "imprenta": {
      "paginas": 72,
      "blancas": 4,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "alimentacion-peso-y-plantas-medicinales",
    "slug": "alimentacion-peso-y-plantas-medicinales",
    "titulo": "Alimentación, peso y plantas medicinales",
    "subtitulo": "La alimentación en cada condición, bajar de peso con seguridad, plantas medicinales y cómo reconocer un medicamento seguro",
    "publico": "pacientes",
    "edicion": "Guía para pacientes y cuidadores",
    "marca": "contigo",
    "coleccion": "biblioteca-edvanta-contigo",
    "area": "Salud para pacientes y cuidadores",
    "volumen": {
      "n": 4,
      "de": 4
    },
    "descripcion": "Volumen 4 de la Biblioteca Edvanta Contigo, para pacientes y cuidadores: 22 artículos de Karla Hernández, química farmacéutica, sobre la alimentación en cada condición, bajar de peso con seguridad, plantas medicinales y cómo reconocer un medicamento seguro. En lenguaje claro, con señales de alarma, preguntas frecuentes, 67 referencias y 1 imagen de revistas científicas.",
    "indice": [
      {
        "unidad": "Parte 1: Comer según la condición",
        "capitulos": [
          "Menú semanal saludable para bajar de peso, con lista de mercado",
          "Desayunos para diabéticos: 7 recetas fáciles que no disparan el azúcar",
          "Alimentos para bajar el colesterol: qué comer, qué evitar y 3 recetas",
          "Alimentos para bajar la presión alta: qué comer y qué evitar",
          "Dieta para el ácido úrico alto: alimentos permitidos y prohibidos",
          "Dieta para la gastritis: qué comer, qué evitar y menú de ejemplo",
          "Dieta para enfermedad renal crónica: qué comer y qué evitar",
          "Dieta para cálculos renales: qué ayuda y qué evitar"
        ]
      },
      {
        "unidad": "Parte 2: Bajar de peso con seguridad",
        "capitulos": [
          "Cómo bajar de peso de forma saludable: lo que sí funciona",
          "Déficit calórico: qué es y cómo calcularlo paso a paso",
          "Ayuno intermitente: ¿funciona para bajar de peso? Beneficios y riesgos",
          "Ozempic para bajar de peso: lo que debes saber antes de usarlo",
          "Pastillas y suplementos para adelgazar: cuáles son peligrosos"
        ]
      },
      {
        "unidad": "Parte 3: Plantas medicinales y homeopatía",
        "capitulos": [
          "Plantas medicinales que interactúan con tus medicamentos",
          "Valeriana para dormir: ¿funciona? Evidencia y precauciones",
          "Cúrcuma: beneficios reales, contraindicaciones e interacciones",
          "Moringa: beneficios, riesgos y para quién no es",
          "Manzanilla: para qué sirve y cuándo no tomarla",
          "¿Funciona la homeopatía? Lo que dice la evidencia y cómo se regula en Colombia"
        ]
      },
      {
        "unidad": "Parte 4: Medicamentos seguros",
        "capitulos": [
          "Cómo consultar el registro sanitario INVIMA de un medicamento, alimento o suplemento",
          "Medicamentos genéricos vs. de marca: ¿son iguales?",
          "Cómo reportar un efecto adverso de un medicamento al INVIMA"
        ]
      }
    ],
    "portada": "/img/ebooks/alimentacion-peso-y-plantas-medicinales.webp",
    "capitulos": 22,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 67,
    "paginas": 107,
    "imprenta": {
      "paginas": 112,
      "blancas": 5,
      "lomoMm": 6.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-12"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-28"
  },
  {
    "id": "vademecum-diabetes-tipo-2-y-enfermedad-renal-cronica",
    "slug": "vademecum-diabetes-tipo-2-y-enfermedad-renal-cronica",
    "titulo": "Diabetes tipo 2 y enfermedad renal crónica",
    "subtitulo": "Panorama de dos grupos y 6 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 1,
      "de": 14
    },
    "descripcion": "Volumen 1 del Vademécum Edvanta: el panorama de dos grupos terapéuticos y 6 monografías (metformina, empagliflozina, dapagliflozina, gliclazida, sitagliptina y finerenona). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 58 referencias en total, 8 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": "Parte 1: Medicamentos para la diabetes tipo 2",
        "capitulos": [
          "Medicamentos para la diabetes tipo 2",
          "Metformina",
          "Empagliflozina",
          "Dapagliflozina",
          "Gliclazida",
          "Sitagliptina"
        ]
      },
      {
        "unidad": "Parte 2: Medicamentos para la enfermedad renal crónica",
        "capitulos": [
          "Medicamentos para la enfermedad renal crónica",
          "Finerenona"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-diabetes-tipo-2-y-enfermedad-renal-cronica.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 8,
    "referencias": 58,
    "monografias": 6,
    "tablas": 36,
    "paginas": 73,
    "imprenta": {
      "paginas": 80,
      "blancas": 7,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-obesidad",
    "slug": "vademecum-obesidad",
    "titulo": "Medicamentos para la obesidad",
    "subtitulo": "Panorama del grupo y 6 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 2,
      "de": 14
    },
    "descripcion": "Volumen 2 del Vademécum Edvanta: el panorama del grupo terapéutico y 6 monografías (semaglutida, tirzepatida, liraglutida, orlistat, naltrexona/bupropión y setmelanotida). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 80 referencias en total, 4 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Medicamentos para la obesidad",
          "Semaglutida",
          "Tirzepatida",
          "Liraglutida",
          "Orlistat",
          "Naltrexona/bupropión",
          "Setmelanotida"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-obesidad.webp",
    "capitulos": 7,
    "figuras": 0,
    "imagenes": 4,
    "referencias": 80,
    "monografias": 6,
    "tablas": 38,
    "paginas": 71,
    "imprenta": {
      "paginas": 76,
      "blancas": 5,
      "lomoMm": 4.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-12"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-hipertension-arterial",
    "slug": "vademecum-hipertension-arterial",
    "titulo": "Medicamentos para la hipertensión arterial",
    "subtitulo": "Panorama del grupo y 9 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 3,
      "de": 14
    },
    "descripcion": "Volumen 3 del Vademécum Edvanta: el panorama del grupo terapéutico y 9 monografías (losartán, enalapril, amlodipino, hidroclorotiazida, valsartán, carvedilol, metoprolol, espironolactona y 1 más). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 64 referencias en total, 6 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Medicamentos para la hipertensión arterial",
          "Losartán",
          "Enalapril",
          "Amlodipino",
          "Hidroclorotiazida",
          "Valsartán",
          "Carvedilol",
          "Metoprolol",
          "Espironolactona",
          "Furosemida"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-hipertension-arterial.webp",
    "capitulos": 10,
    "figuras": 0,
    "imagenes": 6,
    "referencias": 64,
    "monografias": 9,
    "tablas": 51,
    "paginas": 86,
    "imprenta": {
      "paginas": 88,
      "blancas": 2,
      "lomoMm": 4.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-dislipidemia-y-anticoagulacion",
    "slug": "vademecum-dislipidemia-y-anticoagulacion",
    "titulo": "Dislipidemia y anticoagulación",
    "subtitulo": "Panorama de dos grupos y 6 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 4,
      "de": 14
    },
    "descripcion": "Volumen 4 del Vademécum Edvanta: el panorama de dos grupos terapéuticos y 6 monografías (atorvastatina, rosuvastatina, ezetimiba, warfarina, apixabán y rivaroxabán). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 65 referencias en total, 4 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": "Parte 1: Medicamentos para la dislipidemia",
        "capitulos": [
          "Medicamentos para la dislipidemia",
          "Atorvastatina",
          "Rosuvastatina",
          "Ezetimiba"
        ]
      },
      {
        "unidad": "Parte 2: Medicamentos anticoagulantes",
        "capitulos": [
          "Medicamentos anticoagulantes",
          "Warfarina",
          "Apixabán",
          "Rivaroxabán"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-dislipidemia-y-anticoagulacion.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 4,
    "referencias": 65,
    "monografias": 6,
    "tablas": 38,
    "paginas": 71,
    "imprenta": {
      "paginas": 76,
      "blancas": 5,
      "lomoMm": 4.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-12"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-antibioticos-de-uso-ambulatorio",
    "slug": "vademecum-antibioticos-de-uso-ambulatorio",
    "titulo": "Antibióticos de uso ambulatorio",
    "subtitulo": "Panorama del grupo y 17 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 5,
      "de": 14
    },
    "descripcion": "Volumen 5 del Vademécum Edvanta: el panorama del grupo terapéutico y 17 monografías (amoxicilina con ácido clavulánico, cefalexina, clindamicina, ciprofloxacino, metronidazol, trimetoprim/sulfametoxazol, nitrofurantoína, secnidazol y 9 más). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 104 referencias en total, 6 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Antibióticos de uso ambulatorio y hospitalario",
          "Amoxicilina con ácido clavulánico",
          "Cefalexina",
          "Clindamicina",
          "Ciprofloxacino",
          "Metronidazol",
          "Trimetoprim/sulfametoxazol",
          "Nitrofurantoína",
          "Secnidazol",
          "Dicloxacilina",
          "Claritromicina",
          "Ceftriaxona",
          "Penicilina benzatínica",
          "Levofloxacino",
          "Doxiciclina",
          "Fosfomicina",
          "Amoxicilina",
          "Azitromicina"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-antibioticos-de-uso-ambulatorio.webp",
    "capitulos": 18,
    "figuras": 0,
    "imagenes": 6,
    "referencias": 104,
    "monografias": 17,
    "tablas": 72,
    "paginas": 117,
    "imprenta": {
      "paginas": 120,
      "blancas": 3,
      "lomoMm": 6.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-antimicoticos-antivirales-y-antiparasitarios",
    "slug": "vademecum-antimicoticos-antivirales-y-antiparasitarios",
    "titulo": "Antimicóticos, antivirales y antiparasitarios",
    "subtitulo": "Panorama del grupo y 7 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 6,
      "de": 14
    },
    "descripcion": "Volumen 6 del Vademécum Edvanta: el panorama del grupo terapéutico y 7 monografías (fluconazol, clotrimazol, nistatina, ketoconazol, aciclovir, albendazol y ivermectina). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 38 referencias en total, 4 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Antimicóticos, antivirales y antiparasitarios",
          "Fluconazol",
          "Clotrimazol",
          "Nistatina",
          "Ketoconazol",
          "Aciclovir",
          "Albendazol",
          "Ivermectina"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-antimicoticos-antivirales-y-antiparasitarios.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 4,
    "referencias": 38,
    "monografias": 7,
    "tablas": 29,
    "paginas": 59,
    "imprenta": {
      "paginas": 64,
      "blancas": 5,
      "lomoMm": 3.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-dolor-e-inflamacion",
    "slug": "vademecum-dolor-e-inflamacion",
    "titulo": "Medicamentos para el dolor y la inflamación",
    "subtitulo": "Panorama del grupo y 13 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 7,
      "de": 14
    },
    "descripcion": "Volumen 7 del Vademécum Edvanta: el panorama del grupo terapéutico y 13 monografías (meloxicam, etoricoxib, celecoxib, ketorolaco, dipirona (metamizol), tramadol, metocarbamol, diclofenaco y 5 más). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 84 referencias en total, 2 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Medicamentos para el dolor y la inflamación",
          "Meloxicam",
          "Etoricoxib",
          "Celecoxib",
          "Ketorolaco",
          "Dipirona (metamizol)",
          "Tramadol",
          "Metocarbamol",
          "Diclofenaco",
          "Ibuprofeno",
          "Naproxeno",
          "Acetaminofén (paracetamol)",
          "Alopurinol",
          "Colchicina"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-dolor-e-inflamacion.webp",
    "capitulos": 14,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 84,
    "monografias": 13,
    "tablas": 69,
    "paginas": 95,
    "imprenta": {
      "paginas": 100,
      "blancas": 5,
      "lomoMm": 5.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-aparato-digestivo",
    "slug": "vademecum-aparato-digestivo",
    "titulo": "Medicamentos para el aparato digestivo",
    "subtitulo": "Panorama del grupo y 12 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 8,
      "de": 14
    },
    "descripcion": "Volumen 8 del Vademécum Edvanta: el panorama del grupo terapéutico y 12 monografías (omeprazol, esomeprazol, lansoprazol, metoclopramida, domperidona, ondansetrón, dimenhidrinato, butilescopolamina (hioscina) y 4 más). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 64 referencias en total, 3 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Medicamentos para el aparato digestivo",
          "Omeprazol",
          "Esomeprazol",
          "Lansoprazol",
          "Metoclopramida",
          "Domperidona",
          "Ondansetrón",
          "Dimenhidrinato",
          "Butilescopolamina (hioscina)",
          "Simeticona",
          "Loperamida",
          "Bisacodilo",
          "Lactulosa"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-aparato-digestivo.webp",
    "capitulos": 13,
    "figuras": 0,
    "imagenes": 3,
    "referencias": 64,
    "monografias": 12,
    "tablas": 58,
    "paginas": 92,
    "imprenta": {
      "paginas": 96,
      "blancas": 4,
      "lomoMm": 5.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-03"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-alergia-y-vias-respiratorias",
    "slug": "vademecum-alergia-y-vias-respiratorias",
    "titulo": "Alergia y vías respiratorias",
    "subtitulo": "Panorama del grupo y 8 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 9,
      "de": 14
    },
    "descripcion": "Volumen 9 del Vademécum Edvanta: el panorama del grupo terapéutico y 8 monografías (loratadina, cetirizina, desloratadina, clorfeniramina (dexclorfeniramina), hidroxizina, montelukast, salbutamol y acetilcisteína). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 44 referencias en total, 1 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Alergia y vías respiratorias",
          "Loratadina",
          "Cetirizina",
          "Desloratadina",
          "Clorfeniramina (dexclorfeniramina)",
          "Hidroxizina",
          "Montelukast",
          "Salbutamol",
          "Acetilcisteína"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-alergia-y-vias-respiratorias.webp",
    "capitulos": 9,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 44,
    "monografias": 8,
    "tablas": 41,
    "paginas": 64,
    "imprenta": {
      "paginas": 68,
      "blancas": 4,
      "lomoMm": 3.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-corticoides-sistemicos-y-tiroides",
    "slug": "vademecum-corticoides-sistemicos-y-tiroides",
    "titulo": "Corticoides sistémicos y tiroides",
    "subtitulo": "Panorama de dos grupos y 6 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 10,
      "de": 14
    },
    "descripcion": "Volumen 10 del Vademécum Edvanta: el panorama de dos grupos terapéuticos y 6 monografías (prednisona, prednisolona, dexametasona, betametasona, hidrocortisona y levotiroxina). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 36 referencias en total, 4 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": "Parte 1: Corticoides sistémicos",
        "capitulos": [
          "Corticoides sistémicos",
          "Prednisona",
          "Prednisolona",
          "Dexametasona",
          "Betametasona",
          "Hidrocortisona"
        ]
      },
      {
        "unidad": "Parte 2: Medicamentos para la tiroides",
        "capitulos": [
          "Medicamentos para la tiroides",
          "Levotiroxina"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-corticoides-sistemicos-y-tiroides.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 4,
    "referencias": 36,
    "monografias": 6,
    "tablas": 32,
    "paginas": 65,
    "imprenta": {
      "paginas": 72,
      "blancas": 7,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-salud-mental-y-sistema-nervioso",
    "slug": "vademecum-salud-mental-y-sistema-nervioso",
    "titulo": "Salud mental y sistema nervioso",
    "subtitulo": "Panorama del grupo y 8 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 11,
      "de": 14
    },
    "descripcion": "Volumen 11 del Vademécum Edvanta: el panorama del grupo terapéutico y 8 monografías (sertralina, fluoxetina, amitriptilina, trazodona, quetiapina, clonazepam, pregabalina y gabapentina). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 46 referencias en total, 1 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Salud mental y sistema nervioso",
          "Sertralina",
          "Fluoxetina",
          "Amitriptilina",
          "Trazodona",
          "Quetiapina",
          "Clonazepam",
          "Pregabalina",
          "Gabapentina"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-salud-mental-y-sistema-nervioso.webp",
    "capitulos": 9,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 46,
    "monografias": 8,
    "tablas": 41,
    "paginas": 68,
    "imprenta": {
      "paginas": 72,
      "blancas": 4,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-17"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-oncologia-inmunoterapia-y-terapia-dirigida-parenteral",
    "slug": "vademecum-oncologia-inmunoterapia-y-terapia-dirigida-parenteral",
    "titulo": "Oncología de alto costo: inmunoterapia y terapia dirigida parenteral",
    "subtitulo": "Panorama del grupo y 14 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 12,
      "de": 14
    },
    "descripcion": "Volumen 12 del Vademécum Edvanta: el panorama del grupo terapéutico y 14 monografías (trastuzumab, pembrolizumab, nivolumab, atezolizumab, durvalumab, ipilimumab, trastuzumab deruxtecán, pertuzumab y 6 más). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 76 referencias en total, 2 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Medicamentos oncológicos de alto costo",
          "Trastuzumab",
          "Pembrolizumab",
          "Nivolumab",
          "Atezolizumab",
          "Durvalumab",
          "Ipilimumab",
          "Trastuzumab deruxtecán",
          "Pertuzumab",
          "Bevacizumab",
          "Cetuximab",
          "Rituximab",
          "Daratumumab",
          "Carfilzomib",
          "Bortezomib"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-oncologia-inmunoterapia-y-terapia-dirigida-parenteral.webp",
    "capitulos": 15,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 76,
    "monografias": 14,
    "tablas": 84,
    "paginas": 129,
    "imprenta": {
      "paginas": 132,
      "blancas": 3,
      "lomoMm": 7.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-oncologia-terapia-dirigida-oral-y-hormonoterapia",
    "slug": "vademecum-oncologia-terapia-dirigida-oral-y-hormonoterapia",
    "titulo": "Oncología de alto costo: terapia dirigida oral y hormonoterapia",
    "subtitulo": "Panorama del grupo y 23 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 13,
      "de": 14
    },
    "descripcion": "Volumen 13 del Vademécum Edvanta: el panorama del grupo terapéutico y 23 monografías (imatinib, tamoxifeno, letrozol, anastrozol, enzalutamida, abiraterona, nilotinib, dasatinib y 15 más). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 108 referencias en total, 2 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Medicamentos oncológicos de alto costo",
          "Imatinib",
          "Tamoxifeno",
          "Letrozol",
          "Anastrozol",
          "Enzalutamida",
          "Abiraterona",
          "Nilotinib",
          "Dasatinib",
          "Osimertinib",
          "Palbociclib",
          "Ribociclib",
          "Abemaciclib",
          "Lenalidomida",
          "Pomalidomida",
          "Ibrutinib",
          "Venetoclax",
          "Olaparib",
          "Ruxolitinib",
          "Everolimus",
          "Sunitinib",
          "Sorafenib",
          "Lenvatinib",
          "Cabozantinib"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-oncologia-terapia-dirigida-oral-y-hormonoterapia.webp",
    "capitulos": 24,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 108,
    "monografias": 23,
    "tablas": 141,
    "paginas": 203,
    "imprenta": {
      "paginas": 204,
      "blancas": 1,
      "lomoMm": 10.7,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "vademecum-oncologia-quimioterapia-y-soporte",
    "slug": "vademecum-oncologia-quimioterapia-y-soporte",
    "titulo": "Oncología de alto costo: quimioterapia y soporte",
    "subtitulo": "Panorama del grupo y 17 monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica",
    "publico": "profesionales",
    "edicion": "Vademécum profesional",
    "marca": "vademecum",
    "coleccion": "vademecum-edvanta",
    "area": "Farmacología clínica",
    "volumen": {
      "n": 14,
      "de": 14
    },
    "descripcion": "Volumen 14 del Vademécum Edvanta: el panorama del grupo terapéutico y 17 monografías (capecitabina, docetaxel, paclitaxel, carboplatino, cisplatino, doxorrubicina, ciclofosfamida, oxaliplatino y 9 más). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con 82 referencias en total, 1 imágenes de revistas científicas e índice de medicamentos y marcas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Medicamentos oncológicos de alto costo",
          "Capecitabina",
          "Docetaxel",
          "Paclitaxel",
          "Carboplatino",
          "Cisplatino",
          "Doxorrubicina",
          "Ciclofosfamida",
          "Oxaliplatino",
          "Azacitidina",
          "Gemcitabina",
          "Irinotecán",
          "Fluorouracilo",
          "Pemetrexed",
          "Temozolomida",
          "Hidroxicarbamida (hidroxiurea)",
          "Filgrastim",
          "Pegfilgrastim"
        ]
      }
    ],
    "portada": "/img/ebooks/vademecum-oncologia-quimioterapia-y-soporte.webp",
    "capitulos": 18,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 82,
    "monografias": 17,
    "tablas": 104,
    "paginas": 152,
    "imprenta": {
      "paginas": 156,
      "blancas": 4,
      "lomoMm": 8.3,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/vademecum",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-22"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "examenes-de-practica-nivel-intermedio",
    "slug": "examenes-de-practica-nivel-intermedio",
    "titulo": "Exámenes de práctica: nivel intermedio",
    "subtitulo": "8 exámenes con 80 preguntas de selección múltiple y solucionario razonado, con la fuente de cada respuesta",
    "publico": "universitarios",
    "edicion": "Exámenes de práctica",
    "marca": "examenes",
    "coleccion": "examenes-de-practica",
    "area": "Farmacología y farmacoterapia",
    "volumen": {
      "n": 1,
      "de": 2
    },
    "descripcion": "Volumen 1 de Exámenes de práctica: 8 exámenes de nivel intermedio para estudiantes de Química Farmacéutica y químicos farmacéuticos (farmacología general, hipertensión arterial, diabetes tipo 2, antibióticos y uso racional, atención farmacéutica, farmacovigilancia, insuficiencia cardíaca y asma y EPOC). 80 preguntas de selección múltiple con su solucionario razonado y la fuente de cada respuesta, 24 fuentes y 4 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Examen de farmacología general",
          "Examen de hipertensión arterial",
          "Examen de diabetes tipo 2",
          "Examen de antibióticos y uso racional",
          "Examen de atención farmacéutica",
          "Examen de farmacovigilancia",
          "Examen de insuficiencia cardíaca",
          "Examen de asma y EPOC"
        ]
      }
    ],
    "portada": "/img/ebooks/examenes-de-practica-nivel-intermedio.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 4,
    "referencias": 24,
    "preguntas": 80,
    "paginas": 48,
    "imprenta": {
      "paginas": 52,
      "blancas": 4,
      "lomoMm": 3.1,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/examenes",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "examenes-de-practica-nivel-avanzado",
    "slug": "examenes-de-practica-nivel-avanzado",
    "titulo": "Exámenes de práctica: nivel avanzado",
    "subtitulo": "13 exámenes con 130 preguntas de selección múltiple y solucionario razonado, con la fuente de cada respuesta",
    "publico": "universitarios",
    "edicion": "Exámenes de práctica",
    "marca": "examenes",
    "coleccion": "examenes-de-practica",
    "area": "Farmacología y farmacoterapia",
    "volumen": {
      "n": 2,
      "de": 2
    },
    "descripcion": "Volumen 2 de Exámenes de práctica: 13 exámenes de nivel avanzado para estudiantes de Química Farmacéutica y químicos farmacéuticos (farmacología cardiovascular, farmacología cardiovascular, farmacología oncológica, antibacterianos, diabetes mellitus, farmacología del asma, farmacología de la hemostasia, cardiología aguda, oncología de soporte, infecciones bacterianas, diabetes y comorbilidades, asma y EPOC y trombosis y anticoagulación). 130 preguntas de selección múltiple con su solucionario razonado y la fuente de cada respuesta, 40 fuentes y 9 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Examen de farmacología cardiovascular",
          "Examen avanzado de farmacología cardiovascular",
          "Examen avanzado de farmacología oncológica",
          "Examen avanzado de antibacterianos",
          "Examen avanzado de diabetes mellitus",
          "Examen avanzado de farmacología del asma",
          "Examen avanzado de farmacología de la hemostasia",
          "Examen avanzado de cardiología aguda",
          "Examen avanzado de oncología de soporte",
          "Examen avanzado de infecciones bacterianas",
          "Examen avanzado de diabetes y comorbilidades",
          "Examen avanzado de asma y EPOC",
          "Examen avanzado de trombosis y anticoagulación"
        ]
      }
    ],
    "portada": "/img/ebooks/examenes-de-practica-nivel-avanzado.webp",
    "capitulos": 13,
    "figuras": 0,
    "imagenes": 9,
    "referencias": 40,
    "preguntas": 130,
    "paginas": 77,
    "imprenta": {
      "paginas": 80,
      "blancas": 3,
      "lomoMm": 4.5,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/examenes",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "casos-clinicos-cardiovascular",
    "slug": "casos-clinicos-cardiovascular",
    "titulo": "Cardiovascular",
    "subtitulo": "11 casos resueltos con 110 preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "coleccion": "casos-clinicos-de-farmacoterapia",
    "area": "Farmacoterapia",
    "volumen": {
      "n": 1,
      "de": 7
    },
    "descripcion": "Volumen 1 de Casos clínicos de farmacoterapia (cardiovascular): 11 casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (hipertensión arterial, insuficiencia cardiaca con fracción de eyección reducida, fibrilación auricular, dislipidemia, crisis hipertensiva, preeclampsia, síndrome coronario crónico (angina estable), anticoagulación con warfarina, síndrome coronario agudo, trombosis venosa profunda y embolia pulmonar). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (63 en total); al final, el solucionario con las 110 respuestas razonadas y citadas, y 5 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Hipertensión arterial",
          "Insuficiencia cardiaca con fracción de eyección reducida",
          "Fibrilación auricular",
          "Dislipidemia",
          "Crisis hipertensiva",
          "Preeclampsia",
          "Síndrome coronario crónico (angina estable)",
          "Anticoagulación con warfarina",
          "Síndrome coronario agudo",
          "Trombosis venosa profunda",
          "Embolia pulmonar"
        ]
      }
    ],
    "portada": "/img/ebooks/casos-clinicos-cardiovascular.webp",
    "capitulos": 11,
    "figuras": 0,
    "imagenes": 5,
    "referencias": 63,
    "preguntas": 110,
    "paginas": 67,
    "imprenta": {
      "paginas": 68,
      "blancas": 1,
      "lomoMm": 3.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/casos-clinicos",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "casos-clinicos-endocrino",
    "slug": "casos-clinicos-endocrino",
    "titulo": "Endocrino y metabolismo",
    "subtitulo": "11 casos resueltos con 110 preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "coleccion": "casos-clinicos-de-farmacoterapia",
    "area": "Farmacoterapia",
    "volumen": {
      "n": 2,
      "de": 7
    },
    "descripcion": "Volumen 2 de Casos clínicos de farmacoterapia (endocrino y metabolismo): 11 casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (diabetes mellitus tipo 2, diabetes mellitus tipo 1, cetoacidosis diabética, hipoglucemia inducida por fármacos, hipotiroidismo, hipertiroidismo (enfermedad de Graves), obesidad, osteoporosis posmenopáusica, insuficiencia suprarrenal, diabetes gestacional y síndrome metabólico). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (49 en total); al final, el solucionario con las 110 respuestas razonadas y citadas, y 5 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Diabetes mellitus tipo 2",
          "Diabetes mellitus tipo 1",
          "Cetoacidosis diabética",
          "Hipoglucemia inducida por fármacos",
          "Hipotiroidismo",
          "Hipertiroidismo (enfermedad de Graves)",
          "Obesidad",
          "Osteoporosis posmenopáusica",
          "Insuficiencia suprarrenal",
          "Diabetes gestacional",
          "Síndrome metabólico"
        ]
      }
    ],
    "portada": "/img/ebooks/casos-clinicos-endocrino.webp",
    "capitulos": 11,
    "figuras": 0,
    "imagenes": 5,
    "referencias": 49,
    "preguntas": 110,
    "paginas": 66,
    "imprenta": {
      "paginas": 68,
      "blancas": 2,
      "lomoMm": 3.9,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/casos-clinicos",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "casos-clinicos-respiratorio",
    "slug": "casos-clinicos-respiratorio",
    "titulo": "Respiratorio y alergias",
    "subtitulo": "8 casos resueltos con 80 preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "coleccion": "casos-clinicos-de-farmacoterapia",
    "area": "Farmacoterapia",
    "volumen": {
      "n": 3,
      "de": 7
    },
    "descripcion": "Volumen 3 de Casos clínicos de farmacoterapia (respiratorio y alergias): 8 casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (asma, enfermedad pulmonar obstructiva crónica, neumonía adquirida en la comunidad, rinitis alérgica, tuberculosis pulmonar, sinusitis aguda, bronquiolitis y apnea obstructiva del sueño). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (35 en total); al final, el solucionario con las 80 respuestas razonadas y citadas, y 2 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Asma",
          "Enfermedad pulmonar obstructiva crónica",
          "Neumonía adquirida en la comunidad",
          "Rinitis alérgica",
          "Tuberculosis pulmonar",
          "Sinusitis aguda",
          "Bronquiolitis",
          "Apnea obstructiva del sueño"
        ]
      }
    ],
    "portada": "/img/ebooks/casos-clinicos-respiratorio.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 35,
    "preguntas": 80,
    "paginas": 48,
    "imprenta": {
      "paginas": 52,
      "blancas": 4,
      "lomoMm": 3.1,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/casos-clinicos",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "casos-clinicos-infecciosas",
    "slug": "casos-clinicos-infecciosas",
    "titulo": "Infecciosas y antimicrobianos",
    "subtitulo": "12 casos resueltos con 120 preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "coleccion": "casos-clinicos-de-farmacoterapia",
    "area": "Farmacoterapia",
    "volumen": {
      "n": 4,
      "de": 7
    },
    "descripcion": "Volumen 4 de Casos clínicos de farmacoterapia (infecciosas y antimicrobianos): 12 casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (cistitis aguda no complicada, pielonefritis aguda, faringoamigdalitis por estreptococo del grupo A, otitis media aguda, celulitis, vaginosis bacteriana, infección por Helicobacter pylori, herpes zóster, sepsis, meningitis bacteriana, hepatitis C y dengue). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (48 en total); al final, el solucionario con las 120 respuestas razonadas y citadas, y 2 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Cistitis aguda no complicada",
          "Pielonefritis aguda",
          "Faringoamigdalitis por estreptococo del grupo A",
          "Otitis media aguda",
          "Celulitis",
          "Vaginosis bacteriana",
          "Infección por Helicobacter pylori",
          "Herpes zóster",
          "Sepsis",
          "Meningitis bacteriana",
          "Hepatitis C",
          "Dengue"
        ]
      }
    ],
    "portada": "/img/ebooks/casos-clinicos-infecciosas.webp",
    "capitulos": 12,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 48,
    "preguntas": 120,
    "paginas": 67,
    "imprenta": {
      "paginas": 72,
      "blancas": 5,
      "lomoMm": 4.1,
      "encuadernacion": "rústica"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/casos-clinicos",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "casos-clinicos-neurologia",
    "slug": "casos-clinicos-neurologia",
    "titulo": "Sistema nervioso y salud mental",
    "subtitulo": "9 casos resueltos con 90 preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "coleccion": "casos-clinicos-de-farmacoterapia",
    "area": "Farmacoterapia",
    "volumen": {
      "n": 5,
      "de": 7
    },
    "descripcion": "Volumen 5 de Casos clínicos de farmacoterapia (sistema nervioso y salud mental): 9 casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (trastorno depresivo mayor, trastorno de ansiedad generalizada, epilepsia, migraña, enfermedad de Parkinson, insomnio crónico, neuropatía diabética dolorosa, esquizofrenia y aCV isquémico). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (42 en total); al final, el solucionario con las 90 respuestas razonadas y citadas, y 1 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Trastorno depresivo mayor",
          "Trastorno de ansiedad generalizada",
          "Epilepsia",
          "Migraña",
          "Enfermedad de Parkinson",
          "Insomnio crónico",
          "Neuropatía diabética dolorosa",
          "Esquizofrenia",
          "ACV isquémico"
        ]
      }
    ],
    "portada": "/img/ebooks/casos-clinicos-neurologia.webp",
    "capitulos": 9,
    "figuras": 0,
    "imagenes": 1,
    "referencias": 42,
    "preguntas": 90,
    "paginas": 53,
    "imprenta": {
      "paginas": 56,
      "blancas": 3,
      "lomoMm": 3.3,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/casos-clinicos",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "casos-clinicos-digestivo",
    "slug": "casos-clinicos-digestivo",
    "titulo": "Digestivo",
    "subtitulo": "7 casos resueltos con 70 preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "coleccion": "casos-clinicos-de-farmacoterapia",
    "area": "Farmacoterapia",
    "volumen": {
      "n": 6,
      "de": 7
    },
    "descripcion": "Volumen 6 de Casos clínicos de farmacoterapia (digestivo): 7 casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (enfermedad por reflujo gastroesofágico, diarrea aguda infecciosa, síndrome de intestino irritable, estreñimiento crónico, náuseas y vómito agudos, pancreatitis aguda y cirrosis). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (28 en total); al final, el solucionario con las 70 respuestas razonadas y citadas, y 3 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Enfermedad por reflujo gastroesofágico",
          "Diarrea aguda infecciosa",
          "Síndrome de intestino irritable",
          "Estreñimiento crónico",
          "Náuseas y vómito agudos",
          "Pancreatitis aguda",
          "Cirrosis"
        ]
      }
    ],
    "portada": "/img/ebooks/casos-clinicos-digestivo.webp",
    "capitulos": 7,
    "figuras": 0,
    "imagenes": 3,
    "referencias": 28,
    "preguntas": 70,
    "paginas": 44,
    "imprenta": {
      "paginas": 48,
      "blancas": 4,
      "lomoMm": 2.9,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/casos-clinicos",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "casos-clinicos-renal-y-otros",
    "slug": "casos-clinicos-renal-y-otros",
    "titulo": "Renal, reumatología y urgencias",
    "subtitulo": "8 casos resueltos con 80 preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado",
    "publico": "universitarios",
    "edicion": "Casos clínicos",
    "marca": "casos",
    "coleccion": "casos-clinicos-de-farmacoterapia",
    "area": "Farmacoterapia",
    "volumen": {
      "n": 7,
      "de": 7
    },
    "descripcion": "Volumen 7 de Casos clínicos de farmacoterapia (renal, reumatología y urgencias): 8 casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (enfermedad renal crónica, gota, artritis reumatoide, anemia por deficiencia de hierro, intoxicación por paracetamol (acetaminofén), anafilaxia, artrosis de rodilla y cálculos renales). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (32 en total); al final, el solucionario con las 80 respuestas razonadas y citadas, y 2 imágenes de revistas científicas.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Enfermedad renal crónica",
          "Gota",
          "Artritis reumatoide",
          "Anemia por deficiencia de hierro",
          "Intoxicación por paracetamol (acetaminofén)",
          "Anafilaxia",
          "Artrosis de rodilla",
          "Cálculos renales"
        ]
      }
    ],
    "portada": "/img/ebooks/casos-clinicos-renal-y-otros.webp",
    "capitulos": 8,
    "figuras": 0,
    "imagenes": 2,
    "referencias": 32,
    "preguntas": 80,
    "paginas": 48,
    "imprenta": {
      "paginas": 52,
      "blancas": 4,
      "lomoMm": 3.1,
      "encuadernacion": "grapado"
    },
    "cursoRelacionado": null,
    "consultaEnLinea": "/casos-clinicos",
    "guiaEnLinea": null,
    "revision": {
      "nombre": "Karla Hernández",
      "fecha": "2026-11-18"
    },
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-26"
  },
  {
    "id": "flashcards-de-farmacologia-para-profesionales",
    "slug": "flashcards-de-farmacologia-para-profesionales",
    "titulo": "Flashcards de farmacología para profesionales",
    "subtitulo": "10 medicamentos con mecanismo, molécula, uso crítico, interacciones y evidencia",
    "publico": "profesionales",
    "edicion": "Flashcards para profesionales",
    "marca": "edvanta",
    "coleccion": "flashcards-de-farmacologia",
    "area": "Farmacología clínica",
    "volumen": null,
    "descripcion": "Diez medicamentos de uso diario en 30 tarjetas de doble cara: losartán, levotiroxina, salbutamol, semaglutida, metformina, amlodipino, atorvastatina, omeprazol, acetaminofén y amoxicilina. Cada uno con su mecanismo ilustrado, la molécula y su farmacocinética, qué vigilar y cuándo no usarlo, qué hacer con cada interacción y lo que mostraron sus ensayos clave, con referencias Vancouver.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Losartán: antagonista del receptor AT1 (ARA-II)",
          "Levotiroxina: hormona tiroidea (T4)",
          "Salbutamol: agonista beta-2 de acción corta",
          "Semaglutida: agonista del receptor de GLP-1",
          "Metformina: biguanida",
          "Amlodipino: antagonista del calcio, dihidropiridina",
          "Atorvastatina: inhibidor de la HMG-CoA reductasa",
          "Omeprazol: inhibidor de la bomba de protones",
          "Acetaminofén: analgésico y antipirético",
          "Amoxicilina: penicilina de amplio espectro",
          "Abreviaturas y notas antes de llevarlas a la práctica"
        ]
      }
    ],
    "portada": "/img/ebooks/flashcards-de-farmacologia-para-profesionales.webp",
    "propio": true,
    "cifras": [
      [
        10,
        "medicamentos"
      ],
      [
        30,
        "tarjetas de doble cara"
      ],
      [
        10,
        "gráficos de ensayos clínicos"
      ],
      [
        33,
        "referencias"
      ]
    ],
    "paraQuien": "Químicos farmacéuticos y profesionales de la salud. Para repasar antes de un turno, una consulta o un examen: mira la escena, di el grupo y el mecanismo, y voltea para comprobar.",
    "nota": null,
    "creditos": "Contenido de Karla Hernández, química farmacéutica clínica de la Universidad del Atlántico y cofundadora de Edvanta. Los datos vienen de las fichas técnicas de la AEMPS y de ensayos localizados en PubMed, cada uno con su referencia; las ilustraciones están creadas con inteligencia artificial.",
    "formato": {
      "muestras": "Así se ven por dentro: formato de bolsillo de 10,8 × 14 cm, pensado para estudiar en el celular.",
      "imprimir": "Sí, para tu uso personal. Su formato de bolsillo (10,8 × 14 cm) se lee cómodo en el celular y se puede imprimir como tarjetas. No se permite revenderlo ni compartir el archivo."
    },
    "paginas": 64,
    "imprenta": null,
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 50000,
    "moneda": "COP",
    "generadoEl": "2026-12-27"
  },
  {
    "id": "fichas-de-medicamentos-para-pacientes",
    "slug": "fichas-de-medicamentos-para-pacientes",
    "titulo": "10 medicamentos explicados fácil",
    "subtitulo": "Fichas para pacientes y familias: para qué sirve cada uno, cómo tomarlo, con qué tener cuidado y cuándo buscar atención",
    "publico": "pacientes",
    "edicion": "Fichas para pacientes y familias",
    "marca": "contigo",
    "coleccion": "medicamentos-explicados-facil",
    "area": "Salud para pacientes y cuidadores",
    "volumen": null,
    "descripcion": "Diez fichas de doble cara, en lenguaje claro, sobre losartán, levotiroxina, salbutamol, semaglutida, metformina, amlodipino, atorvastatina, omeprazol, acetaminofén y amoxicilina: para qué sirve cada uno, cómo tomarlo, con qué tener cuidado y cuándo buscar atención. Para llevar a la consulta o a la farmacia.",
    "indice": [
      {
        "unidad": null,
        "capitulos": [
          "Losartán: baja la presión arterial",
          "Levotiroxina: reemplaza la hormona tiroidea",
          "Salbutamol: abre los bronquios en el asma",
          "Semaglutida: controla el azúcar en la diabetes tipo 2",
          "Metformina: controla el azúcar en la diabetes tipo 2",
          "Amlodipino: baja la presión arterial",
          "Atorvastatina: baja el colesterol",
          "Omeprazol: reduce el ácido del estómago",
          "Acetaminofén: alivia el dolor y baja la fiebre",
          "Amoxicilina: trata infecciones por bacterias",
          "Antes de cambiar algo, pregunta"
        ]
      }
    ],
    "portada": "/img/ebooks/fichas-de-medicamentos-para-pacientes.webp",
    "propio": true,
    "cifras": [
      [
        10,
        "medicamentos"
      ],
      [
        10,
        "fichas de doble cara"
      ],
      [
        10,
        "prospectos oficiales citados"
      ]
    ],
    "paraQuien": "Pacientes, familias y cuidadores. Cada ficha dice de frente para qué sirve el medicamento y, al reverso, cómo tomarlo, con qué tener cuidado y cuándo buscar atención.",
    "nota": "Es información educativa: no reemplaza la consulta. No empieces, suspendas ni cambies la dosis por tu cuenta; cualquier ajuste lo decide tu médico.",
    "creditos": "Contenido de Karla Hernández, química farmacéutica clínica de la Universidad del Atlántico y cofundadora de Edvanta. Se basa en los prospectos oficiales de la AEMPS, citados uno por uno; las ilustraciones están creadas con inteligencia artificial.",
    "formato": {
      "muestras": "Así se ven por dentro: formato de bolsillo de 10,8 × 14 cm, pensado para leer en el celular.",
      "imprimir": "Sí, para tu uso personal. Su formato de bolsillo (10,8 × 14 cm) se lee cómodo en el celular y se puede imprimir para llevar a la consulta. No se permite revenderlo ni compartir el archivo."
    },
    "paginas": 24,
    "imprenta": null,
    "cursoRelacionado": null,
    "consultaEnLinea": null,
    "guiaEnLinea": null,
    "revision": null,
    "aprobacion": {
      "nombre": "Karla Hernández",
      "fecha": "2026-12-26"
    },
    "estado": "aprobado",
    "pendienteDeRevision": null,
    "precio": 100000,
    "moneda": "COP",
    "generadoEl": "2026-12-27"
  }
];

/** Ebooks que ya se pueden vender: aprobados (o revisados) y con precio. */
export const seVende = (e) => Boolean(e && ['aprobado', 'revisado'].includes(e.estado) && e.precio);
export const ebooksALaVenta = () => EBOOKS.filter(seVende);
export const ebookPorSlug = (slug) => EBOOKS.find((e) => e.slug === slug) || null;
export const coleccionDe = (e) => COLECCIONES_EBOOKS.find((c) => c.slug === e?.coleccion) || null;

export const ebooksDeColeccion = (slug) => EBOOKS.filter((e) => e.coleccion === slug);
