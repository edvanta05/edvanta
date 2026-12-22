/**
 * Piezas compartidas de /comunidad/temas y /webinars/:slug.
 * La foto del héroe sale del área, para reconocer la misma familia de
 * contenido en el índice, el área y la guía.
 */
import { PUBLICOS, rutaTema, rutaWebinar } from '../../data/edvanta/comunidadWebinars';
import { fechaDeSesion } from '../../lib/agendaWebinars';
import { Boton } from './instituciones';
import { Cierre } from './carrera';

const FOTOS = {
  'farmacia-clinica': { foto: 'area-farmacologia', ancho: 920, alto: 815, alt: 'Una farmacéutica explica un medicamento a un paciente en el mostrador' },
  'calidad-farmaceutica': { foto: 'area-calidad', ancho: 820, alto: 815, alt: 'Un profesional de laboratorio con gafas y guantes revisa un frasco a contraluz' },
  'asuntos-regulatorios': { foto: 'regulacion', ancho: 860, alto: 815, alt: 'Una profesional revisa documentos en su escritorio' },
  'carrera-farmaceutica': { foto: 'hoja-de-vida', ancho: 960, alto: 768, alt: 'Un profesional sonriente trabaja en su portátil frente a una ventana' },
  'habilidades-blandas': { foto: 'area-habilidades', ancho: 880, alto: 815, alt: 'Un profesional con bata conversa con dos colegas en una sala de trabajo' },
  'marketing-farmaceutica': { foto: 'tipo-guias', ancho: 960, alto: 768, alt: 'Una profesional sonriente escribe en su portátil junto a una ventana' },
  instituciones: { foto: 'vitrina-de-talento', ancho: 850, alto: 676, alt: 'Un profesional con bata y corbata en la sala de una institución' },
  'comunidad-profesional': { foto: 'investigacion', ancho: 960, alto: 768, alt: 'Una profesional con bata y una tableta en la mano conversa en una biblioteca' },
  'webinars-y-formacion': { foto: 'tipo-plantillas', ancho: 845, alto: 815, alt: 'Un profesional con bata toma notas en un cuaderno' },
  'educacion-para-pacientes': { foto: 'caso-presion', ancho: 1280, alto: 714, alt: 'Una profesional de salud le toma la presión a un paciente sentado a la mesa' },
};

/** Las propiedades de foto para <HeroeMarco>. */
export const fotoDeCluster = (cluster) => ({ carpeta: '/img/recursos', ...(FOTOS[cluster?.slug] || FOTOS['comunidad-profesional']) });

export const publicoCorto = (publico) => (PUBLICOS[publico] || PUBLICOS.profesional).corto;

/** Una guía como fila de <Filas>. */
export const filaDeTema = (t) => ({
  id: t.slug,
  to: rutaTema(t),
  titulo: t.titulo,
  desc: t.descripcion,
  meta: `${publicoCorto(t.publico)} · ${t.nivel} · ${t.minutos} min`,
});

/** Un webinar como fila de <Filas>. */
export const filaDeWebinar = (w) => ({
  id: w.slug,
  to: rutaWebinar(w),
  titulo: w.titulo,
  desc: w.descripcion,
  meta: `${fechaDeSesion(w.fecha).texto} · ${w.duracion} · ${w.nivel}`,
});

const CIERRES = {
  institucion: {
    titulo: 'Lleva estos temas a tu equipo',
    texto: 'Diseñamos una sesión cerrada o un plan de formación según las brechas de tu servicio.',
    principal: { to: '/unete/instituciones', label: 'Solicitar una propuesta' },
    secundario: { to: '/instituciones', label: 'Ver soluciones' },
  },
  paciente: {
    titulo: 'Aprende a cuidarte con información clara',
    texto: 'Guías, comunidad y recursos para pacientes y cuidadores. Educación que no reemplaza a tu equipo de salud.',
    principal: { to: '/contigo', label: 'Entrar a Edvanta Contigo' },
    secundario: { to: '/comunidades', label: 'Ver comunidades de apoyo' },
  },
  profesional: {
    titulo: 'Practica con un curso',
    texto: 'En la comunidad resuelves dudas y en los cursos practicas con casos.',
    principal: { to: '/cursos', label: 'Ver los cursos' },
    secundario: { to: '/comunidad', label: 'Unirme a la comunidad' },
  },
};

export function CierreDePublico({ publico = 'profesional', origen = 'comunidad' }) {
  const c = CIERRES[publico] || CIERRES.profesional;
  return (
    <Cierre titulo={c.titulo} desc={c.texto}>
      <Boton to={c.principal.to} data-origen={origen}>{c.principal.label}</Boton>
      <Boton tono="s" to={c.secundario.to}>{c.secundario.label}</Boton>
    </Cierre>
  );
}
