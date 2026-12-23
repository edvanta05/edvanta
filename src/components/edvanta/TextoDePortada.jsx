/**
 * TextoDePortada.jsx — El texto editorial de una portada
 * (src/data/edvanta/textosDePortada.js), encima del pie de página.
 *
 * Veintiuna portadas llegaban a Google con menos de cincuenta palabras.
 * Este componente pinta en la página lo mismo que el prerender escribe
 * en el HTML, de modo que las dos versiones digan lo mismo. Si la ruta
 * no tiene texto, no pinta nada.
 */
import { Link, useLocation } from 'react-router-dom';
import { textoDePortada } from '../../data/edvanta/textosDePortada';

export default function TextoDePortada() {
  const { pathname } = useLocation();
  const texto = textoDePortada(pathname);
  if (!texto) return null;
  return (
    <section className="border-t border-edvanta-border bg-white">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight text-edvanta-deep">{texto.titulo}</h2>
        {(texto.parrafos || []).map((p) => (
          <p key={p.slice(0, 40)} className="mt-3 text-[16px] leading-7 text-edvanta-ink">{p}</p>
        ))}
        {texto.lista?.length > 0 && (
          <ul className="mt-4 list-disc space-y-2 pl-6 text-[16px] leading-7 text-edvanta-ink">
            {texto.lista.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
        {texto.preguntas?.length > 0 && (
          <div className="mt-8 space-y-5">
            <h3 className="text-lg font-semibold text-edvanta-deep">{texto.tituloPreguntas || 'Preguntas frecuentes'}</h3>
            {texto.preguntas.map(({ p: pregunta, r }) => (
              <div key={pregunta}>
                <h4 className="text-[16px] font-semibold text-edvanta-deep">{pregunta}</h4>
                <p className="mt-1 text-[16px] leading-7 text-edvanta-ink">{r}</p>
              </div>
            ))}
          </div>
        )}
        {texto.enlaces?.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {texto.enlaces.map(([t, u]) => (
              <li key={u}><Link to={u} className="font-medium text-edvanta-blue underline-offset-4 hover:underline">{t}</Link></li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
