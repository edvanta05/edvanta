/**
 * La portada de un curso en las tarjetas del aula.
 *
 * Con portada (archivo subido o enlace), la imagen; un curso privado sin
 * portada usa la de su empresa (src/data/marcasDeEmpresa.js). Sin ella, o si no
 * carga, una portada de texto con el estilo de las editoriales
 * (public/img/cursos/portadas-2026/): fondo claro del color de su área,
 * «Curso de» pequeño y el nombre en negrilla. Antes salía la misma foto
 * de relleno en todos esos cursos y Mi aula mostraba tres tarjetas iguales.
 */
import { useState } from 'react';
import { fileUrl } from '../api';
import { portadaDeEmpresa } from '../../data/marcasDeEmpresa';
import { temaDePortada, textoDePortada } from '../../lib/portadaDeTexto';

export { temaDePortada, textoDePortada };

export default function PortadaDeCurso({ curso, diferida = true }) {
  const src = curso.coverFileId ? fileUrl(curso.coverFileId) : curso.coverUrl || portadaDeEmpresa(curso);
  const [falla, setFalla] = useState(null);
  if (src && falla !== src) {
    return <img src={src} onError={() => setFalla(src)} width="640" height="360" loading={diferida ? 'lazy' : undefined} alt="" />;
  }
  const [, Icono, a, b] = temaDePortada(curso.category);
  const { entrada, nombre, para } = textoDePortada(curso.title);
  return (
    <span className="pt" style={{ '--pt-a': a, '--pt-b': b }} aria-hidden="true">
      <Icono className="i pt-f" />
      <span className="pt-t">
        {entrada && <small><Icono className="i" />{entrada}</small>}
        <b>{nombre}</b>
        {para && <small className="pt-p">{para}</small>}
      </span>
    </span>
  );
}
