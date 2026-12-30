/**
 * El índice «En esta clase» y las actividades de una experiencia, a partir
 * de lo que la clase trae. Sin React ni estilos: lo usan la página pública
 * y el aula antes de cargar la experiencia completa.
 */
import { sinCitas } from '../../../api/lib/citas-vancouver.js';

const NUMEROS = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
export const enLetras = (n) => NUMEROS[n] || String(n);
const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const limpio = (t) => sinCitas(String(t || '')).replaceAll('**', '').trim();

/** Ancla de la sección i de la lectura; la primera conserva «-lectura». */
export const anclaDeLectura = (idBase, i) => `${idBase}-lectura${i ? `-${i + 1}` : ''}`;

export function indiceDeExperiencia(d, idBase) {
  if (!d?.gancho) return [];
  const a = (id, nombre) => ({ id: `${idBase}-${id}`, nombre });
  const pasos = d.proceso?.pasos?.length;
  const nueva = Boolean(d.bienvenida);
  const antes = d.activacion?.length > 0 && a('antes', nueva ? 'Lo que ya sabes' : 'Antes de empezar');
  return [
    ...(nueva
      ? [a('bienvenida', 'Bienvenida'), a('objetivos', 'Objetivo'), a('situacion', 'Empecemos'), antes]
      : [a('situacion', 'La situación'), antes, d.objetivos?.length > 0 && a('objetivos', 'Al terminar podrás')]),
    d.conceptos?.length > 0 && a('conceptos', 'Conceptos clave'),
    !nueva && d.mapa && a('mapa', 'Mapa de ideas'),
    ...(d.secciones || []).map((s, i) => ({ id: anclaDeLectura(idBase, i), nombre: limpio(s.titulo) })),
    d.ejemploResuelto && a('ejemplo', 'Ejemplo resuelto'),
    d.practica && a('practica', 'Práctica'),
    pasos > 0 && a('proceso', `${mayuscula(enLetras(pasos))} pasos`),
    d.recursos?.length > 0 && a('recursos', 'Formatos para tu trabajo'),
    d.caso && a('caso', 'Caso para decidir'),
    d.errores?.length > 0 && a('errores', 'Errores frecuentes'),
    d.comprueba?.length > 0 && a('repaso', 'Repaso'),
    nueva && d.mapa && a('mapa', 'Mapa de ideas'),
    d.resumen?.length > 0 && a('resumen', 'Resumen'),
  ].filter(Boolean);
}

/** Lo que se hace en la clase y cuánto va: pestaña «Actividades». */
export function actividadesDeExperiencia(d, idBase, avance) {
  if (!d?.gancho) return [];
  const v = avance || {};
  const no = d.objetivos?.length || 0;
  const nt = d.comprueba?.length || 0;
  const o = v.objetivos || 0;
  const t = v.tarjetas || 0;
  return [
    no > 0 && { id: `${idBase}-objetivos`, titulo: 'Marca tus objetivos', hecha: o === no, estado: o === no ? 'Listo' : `${o} de ${no} marcados` },
    d.practica && { id: `${idBase}-practica`, titulo: 'Resuelve la práctica', hecha: Boolean(v.practica), estado: v.practica ? 'Listo' : 'Por resolver' },
    d.proceso?.pasos?.length > 2 && { id: `${idBase}-proceso`, titulo: 'Practica el orden de los pasos', hecha: Boolean(v.orden), estado: v.orden ? 'Listo' : 'Por practicar' },
    d.caso && { id: `${idBase}-caso`, titulo: 'Resuelve el caso', hecha: Boolean(v.caso), estado: v.caso ? 'Resuelto' : 'Por resolver' },
    nt > 0 && { id: `${idBase}-repaso`, titulo: nt === 1 ? 'Repasa la tarjeta' : `Repasa las ${enLetras(nt)} tarjetas`, hecha: t === nt, estado: t === nt ? 'Listo' : `${t} de ${nt} volteadas` },
  ].filter(Boolean);
}
