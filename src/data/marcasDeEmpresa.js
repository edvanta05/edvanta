/**
 * La marca de cada empresa cliente en su campus (30-dic-2026).
 *
 * Con marca, el equipo ve su logo en el menú, la barra y el saludo, y sus
 * cursos privados sin portada usan la de la empresa (también los de una
 * revisión futura del paquete). Sin marca, sale el nombre, como siempre.
 *
 * Para sumar una: el logo oficial (SVG, sin adornos de temporada) y una
 * portada de 1200×675 en public/img/empresas/. El repositorio es público:
 * aquí no va material de distribución restringida ni marcas de producto.
 */
const MARCAS = [
  {
    es: /^pharmarket\b/i,
    nombre: 'Pharmarket',
    logo: '/img/empresas/pharmarket.svg',
    ancho: 180,
    alto: 32,
    portada: '/img/empresas/pharmarket-capacitacion.webp',
  },
];

/** La marca de una empresa por su nombre («Pharmarket AI S.A.S.»), o null. */
export const marcaDeEmpresa = (nombre) => MARCAS.find((m) => m.es.test(String(nombre || '').trim())) || null;

/** La portada de la empresa para un curso privado suyo; undefined si no aplica. */
export const portadaDeEmpresa = (curso) => (curso?.kind === 'empresa' ? marcaDeEmpresa(curso.companyName)?.portada : undefined);
