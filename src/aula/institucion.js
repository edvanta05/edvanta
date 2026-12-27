/**
 * ¿Esta cuenta pertenece a una institución? El equipo de una institución
 * (participante con empresa) y quien la administra (rol «empresa») tienen su
 * capacitación pagada por ella: no ven lo que es del profesional por su
 * cuenta, como el programa de afiliados (docs/aula/PROFESIONALES-E-INSTITUCIONES.md).
 */
export const esDeInstitucion = (user) => Boolean(user?.companyId) || user?.role === 'empresa';
