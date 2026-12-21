import { useId, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { MONOGRAFIAS, grupoDe } from '../../data/vademecum';
import { buscarMedicamento } from '../../lib/vademecum/buscar.js';

/** Buscador de medicamentos con lista de sugerencias manejable con teclado. */
export default function BuscadorVademecum() {
  const id = useId();
  const ir = useNavigate();
  const [texto, setTexto] = useState('');
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(0);
  const lista = useMemo(() => buscarMedicamento(MONOGRAFIAS, texto, (m) => grupoDe(m)?.nombre), [texto]);
  const visible = abierto && texto.trim().length >= 2;

  const elegir = (m) => { setTexto(''); setAbierto(false); ir(`/vademecum/${m.slug}`); };
  const tecla = (e) => {
    if (e.key === 'Escape') setAbierto(false);
    else if (!visible || !lista.length) return;
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActivo((a) => (a + 1) % lista.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActivo((a) => (a - 1 + lista.length) % lista.length); }
    else if (e.key === 'Enter') { e.preventDefault(); elegir(lista[activo]); }
  };

  return (
    <div className="es-buscar" role="search">
      <label htmlFor={id}>Buscar un medicamento</label>
      <div className="es-buscar__caja">
        <Search size={20} aria-hidden="true" />
        <input
          id={id}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-expanded={visible}
          aria-controls={`${id}-lista`}
          aria-autocomplete="list"
          aria-activedescendant={visible && lista.length ? `${id}-${activo}` : undefined}
          placeholder="Nombre, marca, clase o código ATC"
          value={texto}
          onChange={(e) => { setTexto(e.target.value); setActivo(0); setAbierto(true); }}
          onFocus={() => setAbierto(true)}
          onBlur={() => setAbierto(false)}
          onKeyDown={tecla}
        />
      </div>
      {visible && (
        <ul className="es-buscar__lista" id={`${id}-lista`} role="listbox" aria-label="Medicamentos">
          {lista.map((m, i) => (
            <li key={m.slug} id={`${id}-${i}`} role="option" aria-selected={i === activo} onMouseEnter={() => setActivo(i)} onMouseDown={(e) => { e.preventDefault(); elegir(m); }}>
              {m.nombre}<small>{m.clase}</small>
            </li>
          ))}
          {!lista.length && <li className="es-buscar__nada" role="option" aria-selected="false" aria-disabled="true">No encontramos ese medicamento. Prueba con el nombre genérico.</li>}
        </ul>
      )}
    </div>
  );
}
