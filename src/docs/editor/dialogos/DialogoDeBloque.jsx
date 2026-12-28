/**
 * Editar un bloque de la clase: los mismos formularios del editor clásico
 * del Aula (BlockForm), con su validación. El HTML propio tiene su propio
 * editor de código con vista previa al lado.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Code2, Eye } from 'lucide-react';
import { BlockForm, validateBlock } from '../../../aula/blocks/BlockForm';
import { HtmlPropio } from '../../../aula/blocks/BlockView';
import { ALTO_MAX, ALTO_MIN, HTML_MAX } from '../../../aula/blocks/htmlPropio';
import { BLOCK_META } from '../../../aula/blocks/meta';
import { Button } from '../../../aula/ui/Button';
import { Modal } from '../../../aula/ui/Dialog';
import { TextInput } from '../../../aula/ui/Form';
import { Alert } from '../../../aula/ui/States';
import { Segmented } from '../../../aula/ui/Tabs';
import { buscarPorClave } from '../esquema/identidad';
import { TIPO_POR_NODO } from '../esquema/nodos';
import { actualizarPorClave } from '../acciones';

function useDiferido(valor, ms = 400) {
  const [v, setV] = useState(valor);
  useEffect(() => {
    const t = setTimeout(() => setV(valor), ms);
    return () => clearTimeout(t);
  }, [valor, ms]);
  return v;
}

/** Editor de código sencillo: Tab sangra, Mayús+Tab quita la sangría, números de línea. */
function EditorDeCodigo({ value, onChange, readOnly, etiqueta, error }) {
  const ref = useRef(null);
  const numeros = useRef(null);
  const lineas = Math.max(1, String(value || '').split('\n').length);
  const onKeyDown = (e) => {
    if (e.key !== 'Tab' || readOnly) return;
    e.preventDefault();
    const el = e.currentTarget;
    const { selectionStart: ini, selectionEnd: fin } = el;
    const texto = el.value;
    if (e.shiftKey) {
      const inicioLinea = texto.lastIndexOf('\n', ini - 1) + 1;
      if (texto.slice(inicioLinea, inicioLinea + 2) === '  ') {
        onChange(texto.slice(0, inicioLinea) + texto.slice(inicioLinea + 2));
        requestAnimationFrame(() => { el.selectionStart = Math.max(inicioLinea, ini - 2); el.selectionEnd = Math.max(inicioLinea, fin - 2); });
      }
      return;
    }
    onChange(`${texto.slice(0, ini)}  ${texto.slice(fin)}`);
    requestAnimationFrame(() => { el.selectionStart = ini + 2; el.selectionEnd = ini + 2; });
  };
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-1">
      <label htmlFor="ed-codigo-html" className="text-sm font-semibold">{etiqueta}</label>
      <div className={`ed-codigo ${error ? 'is-error' : ''}`}>
        <pre ref={numeros} className="ed-codigo-numeros" aria-hidden="true">
          {Array.from({ length: lineas }, (_, i) => i + 1).join('\n')}
        </pre>
        <textarea
          id="ed-codigo-html"
          ref={ref}
          value={value}
          readOnly={readOnly}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          wrap="off"
          onScroll={(e) => { if (numeros.current) numeros.current.scrollTop = e.currentTarget.scrollTop; }}
          onKeyDown={onKeyDown}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'ed-codigo-error' : 'ed-codigo-ayuda'}
          data-autofocus
        />
      </div>
      {error
        ? <p id="ed-codigo-error" role="alert" className="text-xs font-medium text-[var(--aula-danger)]">{error}</p>
        : <p id="ed-codigo-ayuda" className="text-xs text-[var(--aula-muted)]">Puede llevar estilos y scripts. Tab sangra el código. {String(value || '').length.toLocaleString('es-CO')} de {HTML_MAX.toLocaleString('es-CO')} caracteres.</p>}
    </div>
  );
}

function FormularioHtml({ value, onChange, errors, puedeEditar }) {
  const automatico = value.height === null || value.height === undefined || value.height === '';
  const html = useDiferido(value.html || '');
  const alto = useDiferido(value.height);
  const vista = useMemo(() => ({ ...value, html, height: automatico ? null : Number(alto) || null }), [html, alto, automatico]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="flex flex-col gap-4">
      {!puedeEditar && <Alert tone="info">Puedes ver este HTML, pero tu cuenta no puede cambiarlo.</Alert>}
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <TextInput label="Título (recomendado)" value={value.title || ''} onChange={(e) => onChange({ ...value, title: e.target.value })} error={errors.title} maxLength={200}
          hint="Lo lee el lector de pantalla al llegar a la actividad." disabled={!puedeEditar} />
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">Alto</span>
          <Segmented label="Alto del bloque" value={automatico ? 'auto' : 'fijo'}
            options={[{ value: 'auto', label: 'Automático' }, { value: 'fijo', label: 'Fijo' }]}
            onChange={(v) => puedeEditar && onChange({ ...value, height: v === 'auto' ? null : 480 })} />
        </div>
        {!automatico && (
          <TextInput label="Píxeles" type="number" min={ALTO_MIN} max={ALTO_MAX} value={value.height ?? ''} error={errors.height} className="w-28"
            onChange={(e) => onChange({ ...value, height: e.target.value === '' ? '' : Number(e.target.value) })} disabled={!puedeEditar} />
        )}
      </div>
      <div className="grid min-h-[420px] gap-4 lg:grid-cols-2">
        <div className="flex min-h-[320px] flex-col">
          <EditorDeCodigo value={value.html || ''} onChange={(html) => onChange({ ...value, html })} readOnly={!puedeEditar}
            etiqueta={<span className="inline-flex items-center gap-1.5"><Code2 className="h-4 w-4" aria-hidden="true" />Código HTML</span>} error={errors.html} />
        </div>
        <div className="flex min-h-[320px] flex-col gap-1">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold"><Eye className="h-4 w-4" aria-hidden="true" />Vista previa (como en el Aula)</p>
          <div className="ed-html-vista">
            {vista.html.trim()
              ? <HtmlPropio data={vista} />
              : <p className="p-6 text-center text-sm text-[var(--aula-muted)]">Escribe o pega el código a la izquierda.</p>}
          </div>
          <p className="text-xs text-[var(--aula-muted)]">Se muestra aislado: no ve la sesión de quien estudia ni el resto de la página.</p>
        </div>
      </div>
    </div>
  );
}

export default function DialogoDeBloque({ editor, clave, onClose, archivos, agregarArchivos, problemas = [], permisos = {} }) {
  const inicial = useMemo(() => buscarPorClave(editor.state.doc, clave), [editor, clave]);
  const tipo = inicial ? TIPO_POR_NODO[inicial.node.type.name] : null;
  const [datos, setDatos] = useState(() => inicial?.node.attrs.datos || {});
  const [descarga, setDescarga] = useState(() => Boolean(inicial?.node.attrs.descarga));
  const [intento, setIntento] = useState(false);

  if (!inicial || !tipo) return null;
  const meta = BLOCK_META[tipo] || {};
  const errores = validateBlock(tipo, datos) || {};
  const delServidor = Object.fromEntries(problemas.filter((p) => p.field).map((p) => [p.field.split('.')[0], p.message]));
  const visibles = intento ? { ...delServidor, ...errores } : delServidor;
  const hayErrores = Object.keys(errores).length > 0;
  const puedeEditarHtml = tipo !== 'html' || permisos.html !== false;

  const aplicar = (aunAsi = false) => {
    if (hayErrores && !aunAsi) { setIntento(true); return; }
    actualizarPorClave(editor, clave, { datos, descarga });
    onClose();
    editor.commands.focus();
  };

  return (
    <Modal
      open
      onClose={onClose}
      size={tipo === 'html' ? 'xl' : 'lg'}
      title={`${inicial.node.attrs.blockId ? 'Editar' : 'Configurar'}: ${meta.label || 'bloque'}`}
      description={meta.description}
      footer={(
        <>
          {intento && hayErrores && puedeEditarHtml && (
            <Button variant="ghost" onClick={() => aplicar(true)}>Dejarlo así por ahora</Button>
          )}
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          {puedeEditarHtml && <Button onClick={() => aplicar(false)}>Aplicar</Button>}
        </>
      )}
    >
      {intento && hayErrores && (
        <Alert tone="warning" className="mb-4">
          Falta completar algo. Si lo dejas así, el bloque se guarda en Docs pero no pasa a la plataforma hasta que lo corrijas.
        </Alert>
      )}
      {tipo === 'html' ? (
        <FormularioHtml value={datos} onChange={setDatos} errors={visibles} puedeEditar={puedeEditarHtml} />
      ) : (
        <BlockForm
          type={tipo}
          value={datos}
          onChange={setDatos}
          errors={visibles}
          files={archivos}
          onFile={(f) => agregarArchivos?.({ [f.id]: f })}
          allowDownload={descarga}
          onAllowDownload={setDescarga}
        />
      )}
    </Modal>
  );
}
