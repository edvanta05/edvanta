/**
 * Artículos propios de la campaña de comunidad y webinars (nov-2026).
 * El texto vive en /public/articulos/articulos_edvanta/comunidad-farmaceutica/.
 * No son contenido clínico: son guías de práctica profesional, carrera y
 * formación. Por eso van como marca 'edvanta' y público profesional.
 */
const BASE = '/articulos/articulos_edvanta/comunidad-farmaceutica';

const articulo = (datos) => ({
  marca: 'edvanta',
  publico: 'profesionales',
  autor: 'Equipo editorial de Edvanta',
  date: '2026-11-25',
  updated: '2026-11-25',
  image: '/img/og-edvanta.png',
  imageAlt: 'Portada de Edvanta para la guía de comunidad y formación farmacéutica',
  mdPath: `${BASE}/${datos.slug}.md`,
  ...datos,
});

export const ARTICULOS_COMUNIDAD_WEBINARS = [
  articulo({
    slug: 'comunidad-de-quimicos-farmaceuticos-como-elegir',
    category: 'Comunidad farmacéutica',
    title: 'Comunidad de químicos farmacéuticos: cómo elegir una que aporte a tu carrera',
    seoTitle: 'Comunidad de químicos farmacéuticos: cómo elegir',
    description: 'Cómo elegir una comunidad de químicos farmacéuticos: señales de que es sana, qué no publicar de un paciente y cuándo te conviene más tomar un curso.',
    seoDescription: 'Cómo elegir una comunidad de químicos farmacéuticos: señales de que es sana, qué no publicar de un paciente y cuándo te conviene más tomar un curso.',
    readingTime: '8 min',
  }),
  articulo({
    slug: 'red-profesional-farmaceutica-networking',
    category: 'Comunidad farmacéutica',
    title: 'Red profesional farmacéutica: cómo construir contactos con criterio',
    seoTitle: 'Red profesional farmacéutica: networking',
    description: 'Networking para químicos farmacéuticos: cómo escribir el primer mensaje, hacer seguimiento y crear una red profesional útil sin empezar pidiendo favores.',
    seoDescription: 'Networking para químicos farmacéuticos: cómo escribir el primer mensaje, hacer seguimiento y crear una red profesional útil sin empezar pidiendo favores.',
    readingTime: '7 min',
  }),
  articulo({
    slug: 'comunidad-farmaceutica-para-estudiantes',
    category: 'Comunidad farmacéutica',
    title: 'Comunidad farmacéutica para estudiantes: qué buscar y cómo participar',
    seoTitle: 'Comunidad farmacéutica para estudiantes',
    description: 'Cómo elegir una comunidad mientras estudias, qué preguntar sin miedo y cómo transformar la participación en prácticas y empleo.',
    seoDescription: 'Qué buscar en una comunidad farmacéutica para estudiantes y cómo participar para aprender, conectar y encontrar oportunidades.',
    readingTime: '7 min',
  }),
  articulo({
    slug: 'mentoria-farmaceutica',
    category: 'Comunidad farmacéutica',
    title: 'Mentoría farmacéutica: cómo pedirla, aprovecharla y devolverla',
    seoTitle: 'Mentoría farmacéutica: guía práctica',
    description: 'Mentoría para químicos farmacéuticos y regentes: cómo pedirla con un objetivo claro, llevar las reuniones, respetar el tiempo del mentor y ver avances.',
    seoDescription: 'Mentoría para químicos farmacéuticos y regentes: cómo pedirla con un objetivo claro, llevar las reuniones, respetar el tiempo del mentor y ver avances.',
    readingTime: '8 min',
  }),
  articulo({
    slug: 'webinars-para-quimicos-farmaceuticos',
    category: 'Webinars y formación',
    title: 'Webinars para químicos farmacéuticos: cómo elegir y aprovechar cada sesión',
    seoTitle: 'Webinars para químicos farmacéuticos: cómo elegirlos',
    description: 'Webinars para químicos farmacéuticos: cómo reconocer uno serio, preparar una buena pregunta, aplicar lo aprendido y saber cuándo te conviene un curso.',
    seoDescription: 'Webinars para químicos farmacéuticos: cómo reconocer uno serio, preparar una buena pregunta, aplicar lo aprendido y saber cuándo te conviene un curso.',
    readingTime: '8 min',
  }),
  articulo({
    slug: 'curso-webinar-o-diplomado',
    category: 'Webinars y formación',
    title: 'Curso, webinar o diplomado: qué elegir según tu objetivo profesional',
    seoTitle: 'Curso, webinar o diplomado: diferencias y cuál elegir',
    description: 'Diferencias entre curso, webinar y diplomado en Colombia: qué valor legal tiene cada uno, qué certificado recibes y cómo elegir según tu objetivo.',
    seoDescription: 'Diferencias entre curso, webinar y diplomado en Colombia: qué valor legal tiene cada uno, qué certificado recibes y cómo elegir según tu objetivo.',
    readingTime: '9 min',
  }),
  articulo({
    slug: 'educacion-continua-farmaceutica',
    category: 'Webinars y formación',
    title: 'Educación continua farmacéutica: cómo sostenerla sin dejar tu trabajo',
    seoTitle: 'Educación continua y cursos para químicos farmacéuticos',
    description: 'Plan de doce semanas para sostener tu educación continua farmacéutica con turnos: qué exige la norma en Colombia y qué cursos responden a cada brecha.',
    seoDescription: 'Plan de doce semanas para sostener tu educación continua farmacéutica con turnos: qué exige la norma en Colombia y qué cursos responden a cada brecha.',
    readingTime: '8 min',
  }),
  articulo({
    slug: 'capacitacion-farmaceutica-para-instituciones',
    category: 'Instituciones',
    title: 'Capacitación farmacéutica para instituciones: cómo diseñar un plan que se aplique',
    seoTitle: 'Capacitaciones para farmacia, IPS y laboratorios: el plan',
    description: 'Qué capacitaciones exige la norma a IPS, droguerías y laboratorios en Colombia, y cómo armar un plan de tres brechas con responsable e indicador.',
    seoDescription: 'Qué capacitaciones exige la norma a IPS, droguerías y laboratorios en Colombia, y cómo armar un plan de tres brechas con responsable e indicador.',
    readingTime: '10 min',
  }),
  articulo({
    slug: 'medir-impacto-capacitacion-servicio-farmaceutico',
    category: 'Instituciones',
    title: 'Cómo medir el impacto de una capacitación en el servicio farmacéutico',
    seoTitle: 'Cómo medir el impacto de una capacitación en farmacia',
    description: 'Mide una capacitación con línea base, indicador y seguimiento a 90 días. Ficha de indicador, tamaño de muestra y un ejemplo en farmacovigilancia.',
    seoDescription: 'Mide una capacitación con línea base, indicador y seguimiento a 90 días. Ficha de indicador, tamaño de muestra y un ejemplo en farmacovigilancia.',
    readingTime: '9 min',
  }),
  articulo({
    slug: 'webinar-corporativo-sector-salud',
    category: 'Instituciones',
    title: 'Webinar corporativo para el sector salud: cuándo conviene y cómo pedirlo',
    seoTitle: 'Webinar corporativo: capacitación empresarial en salud',
    description: 'Cuándo un webinar corporativo sirve como capacitación empresarial en salud, qué debe quedar documentado y una plantilla lista para pedir la propuesta.',
    seoDescription: 'Cuándo un webinar corporativo sirve como capacitación empresarial en salud, qué debe quedar documentado y una plantilla lista para pedir la propuesta.',
    readingTime: '8 min',
  }),
];
