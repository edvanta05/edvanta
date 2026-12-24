/**
 * Subrayar y tomar notas sobre un artículo. Se guarda solo en este
 * navegador (localStorage): es una comodidad, no un dato de la persona.
 */
import { useCallback, useRef, useState } from 'react';
import { Highlighter, X } from 'lucide-react';

export default function StudyTools({ slug }) {
  const [highlights, setHighlights] = useState(() => {
    try { return JSON.parse(localStorage.getItem(`hl_${slug}`) || '[]'); } catch { return []; }
  });
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem(`notes_${slug}`) || '[]'); } catch { return []; }
  });
  const [aviso, setAviso] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [showHighlights, setShowHighlights] = useState(false);
  const campoNota = useRef(null);

  const toggleHighlight = useCallback(() => {
    const sel = window.getSelection();
    const text = sel && !sel.isCollapsed ? sel.toString().trim() : '';
    // Sin texto elegido el botón no puede quedarse callado: muestra cómo se usa.
    if (!text) { setAviso(true); setShowHighlights(true); return; }
    setAviso(false);
    const exists = highlights.find(h => h.text === text);
    let updated;
    if (exists) {
      updated = highlights.filter(h => h.text !== text);
    } else {
      updated = [...highlights, { text, date: new Date().toISOString() }];
    }
    setHighlights(updated);
    localStorage.setItem(`hl_${slug}`, JSON.stringify(updated));
    sel.removeAllRanges();
  }, [highlights, slug]);

  const addNote = () => {
    if (!noteText.trim()) { campoNota.current?.focus(); return; }
    const updated = [...notes, { text: noteText.trim(), date: new Date().toISOString() }];
    setNotes(updated);
    localStorage.setItem(`notes_${slug}`, JSON.stringify(updated));
    setNoteText('');
  };

  const removeNote = (i) => {
    const updated = notes.filter((_, idx) => idx !== i);
    setNotes(updated);
    localStorage.setItem(`notes_${slug}`, JSON.stringify(updated));
  };

  const removeHighlight = (i) => {
    const updated = highlights.filter((_, idx) => idx !== i);
    setHighlights(updated);
    localStorage.setItem(`hl_${slug}`, JSON.stringify(updated));
  };

  return (
    <div className="bp-est2">
      <div className="flex flex-wrap items-center gap-2.5">
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={toggleHighlight} className="bp-bot">
          <Highlighter className="h-4 w-4" aria-hidden="true" />
          Subrayar selección
        </button>
        <button type="button" aria-expanded={showHighlights} onClick={() => setShowHighlights(!showHighlights)} className="bp-bot">
          Subrayado ({highlights.length})
        </button>
        <button type="button" aria-expanded={showNotes} onClick={() => setShowNotes(!showNotes)} className="bp-bot">
          Notas ({notes.length})
        </button>
      </div>

      {showHighlights && (
        <div className="mt-6">
          <h3>Tus subrayados</h3>
          {(aviso || highlights.length === 0) && <p role="status">Selecciona un texto del artículo y toca «Subrayar selección».</p>}
          {highlights.length > 0 && (
            <ul>
              {highlights.map((h, i) => (
                <li key={h.date + h.text}>
                  <span>«{h.text.substring(0, 150)}{h.text.length > 150 ? '…' : ''}»</span>
                  <button type="button" onClick={() => removeHighlight(i)} aria-label={`Quitar el subrayado ${i + 1}`}><X aria-hidden="true" /></button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {showNotes && (
        <div className="mt-6">
          <h3>Tus notas de estudio</h3>
          <div className="flex flex-wrap gap-2.5">
            <input
              ref={campoNota}
              aria-label="Escribe una nota"
              value={noteText}
              onChange={e => setNoteText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addNote()}
              placeholder="Escribe una nota"
            />
            <button type="button" onClick={addNote} className="bp-bot bp-bot--p">Guardar</button>
          </div>
          {notes.length === 0 ? (
            <p>Tus apuntes aparecerán aquí. Se guardan en este navegador.</p>
          ) : (
            <ul>
              {notes.map((n, i) => (
                <li key={n.date + n.text}>
                  <span>{n.text}<small>{new Date(n.date).toLocaleString('es-CO')}</small></span>
                  <button type="button" onClick={() => removeNote(i)} aria-label={`Borrar la nota ${i + 1}`}><X aria-hidden="true" /></button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
