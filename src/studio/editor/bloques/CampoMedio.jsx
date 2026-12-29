/** Campo de archivo: de la biblioteca (medio:<clave>) o una ruta que ya existe en el sitio. */
import { useEffect, useId, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { medioSeguro } from '../../../../api/lib/estudio/documento.js';
import { Button } from '../../../aula/ui/Button';
import { urlDeMedioPublico } from '../../api';
import ElegirMedio from './ElegirMedio';

// Lo elegido en esta sesión: para mostrar su nombre y avisar si es privado.
const conocidos = new Map();

export default function CampoMedio({ etiqueta, valor, clase, onChange, onMedio, soloBiblioteca = false, error, obligatorio, soloLectura }) {
  const id = useId();
  const [abierto, setAbierto] = useState(false);
  const [ruta, setRuta] = useState(null);
  const [rota, setRota] = useState(false);
  useEffect(() => setRota(false), [valor]);
  const m = conocidos.get(valor);
  const deBiblioteca = /^medio:/.test(valor || '');
  const elegir = (x) => { conocidos.set(x.ref, x); setAbierto(false); setRuta(null); if (onMedio) onMedio(x); else onChange(x.ref); };
  const url = urlDeMedioPublico(valor);
  const mal = error || (ruta && !medioSeguro(ruta) ? 'Usa una ruta del sitio que empiece por / (por ejemplo /img/foto.webp).' : null);
  return (
    <div className="ed-campo">
      <div className="ed-etiqueta"><span id={id}>{etiqueta}{obligatorio && <span aria-hidden="true" className="text-[var(--aula-danger)]"> *</span>}</span></div>
      {valor && (
        <div className="overflow-hidden rounded-xl border border-[var(--aula-border)] bg-[var(--aula-surface-muted)]">
          {clase === 'imagen' && !rota && <img src={url} alt="" onError={() => setRota(true)} className="mx-auto max-h-64 w-auto max-w-full object-contain" />}
          {clase === 'audio' && <audio controls preload="none" src={url} className="w-full p-2" />}
          <p className="flex flex-wrap items-center gap-2 px-3 py-2 text-xs text-[var(--aula-muted)]">
            {rota && <ImageOff className="h-4 w-4" aria-hidden="true" />}
            <span className="min-w-0 flex-1 truncate">{m?.titulo || (deBiblioteca ? 'Archivo de la biblioteca' : valor)}</span>
            {(rota || m?.publico === false) && <span className="font-semibold text-[var(--aula-warning)]">{deBiblioteca ? 'No es público: márcalo como público en Biblioteca multimedia antes de publicar.' : 'No se encuentra esa imagen en el sitio.'}</span>}
          </p>
        </div>
      )}
      {!soloLectura && (
        <div role="group" aria-labelledby={id} className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="secondary" onClick={() => setAbierto(true)}>{soloBiblioteca ? 'Cambiar portada' : valor ? 'Cambiar' : 'Elegir o subir'}</Button>
          {valor && !soloBiblioteca && <Button size="sm" variant="ghost" onClick={() => onChange('')}>Quitar</Button>}
          {soloBiblioteca ? null : ruta === null ? <Button size="sm" variant="ghost" onClick={() => setRuta(deBiblioteca ? '' : valor || '')}>Usar una ruta del sitio</Button>
            : <input aria-label="Ruta del archivo en el sitio" autoFocus value={ruta} placeholder="/img/…" onChange={(e) => { const v = e.target.value; setRuta(v); if (medioSeguro(v)) onChange(medioSeguro(v)); }} className="h-10 min-w-0 flex-1 rounded-xl border border-[var(--aula-border-strong)] px-3 text-sm" />}
        </div>
      )}
      {mal && <p role="alert" className="ed-error">{mal}</p>}
      {abierto && <ElegirMedio clase={clase} onElegir={elegir} onCerrar={() => setAbierto(false)} />}
    </div>
  );
}
