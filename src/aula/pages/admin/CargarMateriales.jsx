import { useLayoutEffect, useRef, useState } from 'react';
import { CheckCircle2, FileText, FileUp, Trash2 } from 'lucide-react';
import { patch, post, uploadFile } from '../../api';
import { canalesDe, clasificarMaterial, extensionDe, mismoTitulo } from '../../clasificar-material';
import { PUBLICOS_MATERIAL, TIPOS_MATERIAL } from '../../empresas-piezas';
import { fmtBytes, plural } from '../../labels';
import { Button, IconButton } from '../../ui/Button';
import { Modal } from '../../ui/Dialog';
import { useUploadRules } from '../../ui/FileUploader';
import { Select, TextInput } from '../../ui/Form';
import { Alert } from '../../ui/States';
import { useToast } from '../../ui/Toast';

const opciones = (o) => Object.entries(o).map(([value, label]) => ({ value, label }));

/**
 * Subir varias piezas de campo de una vez. Cada archivo llega con una
 * clasificación sugerida por su nombre, que se revisa antes de guardar.
 * Si ya hay una pieza con ese título, se cambia su archivo y se conserva
 * todo lo demás. Se guardan una por una: si una falla, las otras quedan.
 */
export function CargarMaterialesModal({ open, onClose, empresa, materiales, onSaved }) {
  const toast = useToast();
  const { rules, error: errorReglas } = useUploadRules('material');
  const [filas, setFilas] = useState([]);
  const [producto, setProducto] = useState('');
  const [estado, setEstado] = useState('');
  const [aviso, setAviso] = useState('');
  const [encima, setEncima] = useState(false);
  const entrada = useRef(null);
  const cuenta = useRef(0);
  const busy = Boolean(estado);

  useLayoutEffect(() => {
    if (!open) return;
    setFilas([]);
    setProducto('');
    setEstado('');
    setAviso('');
  }, [open]);

  const existente = (f) => materiales.find((m) => mismoTitulo(m.title, f.title));
  const cambiar = (clave, cambio) => setFilas((prev) => prev.map((f) => (f.clave === clave ? { ...f, error: '', ...cambio } : f)));

  const problemaDe = (file) => {
    if (!file.size) return 'está vacío';
    if (!rules) return '';
    const ext = extensionDe(file.name);
    if (!rules.extensions.includes(ext)) return 'tiene un formato que el aula no recibe';
    return file.size > rules.maxBytes[ext] ? `pesa más de ${fmtBytes(rules.maxBytes[ext])}` : '';
  };

  const agregar = (lista) => {
    const nuevas = [];
    const fuera = [];
    for (const file of lista) {
      const problema = problemaDe(file);
      const repetido = [...filas, ...nuevas].some((f) => f.file.name === file.name && f.file.size === file.size);
      if (problema) fuera.push(`«${file.name}» ${problema}.`);
      else if (!repetido) {
        cuenta.current += 1;
        nuevas.push({ clave: cuenta.current, file, error: '', ...clasificarMaterial(file.name) });
      }
    }
    setFilas([...filas, ...nuevas]);
    setAviso(fuera.join(' '));
  };

  const guardar = async () => {
    // Dos filas con el mismo título se pisarían entre sí.
    const conError = filas.map((f, i) => {
      if (!f.title.trim()) return { ...f, error: 'Escribe el título.' };
      if (filas.some((g, j) => j < i && mismoTitulo(g.title, f.title))) return { ...f, error: 'Otra pieza de esta lista tiene el mismo título.' };
      return { ...f, error: '' };
    });
    setFilas(conError);
    setAviso('');
    if (conError.some((f) => f.error)) return;

    const quedan = [];
    for (const [i, f] of conError.entries()) {
      setEstado(`Subiendo ${i + 1} de ${conError.length}: ${f.title}`);
      let { fileId } = f;
      try {
        if (!fileId) fileId = (await uploadFile(f.file, { purpose: 'material' })).id;
        const ya = existente(f);
        if (ya) await patch(`/admin/empresarial/materiales/${ya.id}`, { fileId, externalUrl: null });
        else {
          await post(`/admin/empresarial/${empresa.id}/materiales`, {
            title: f.title.trim(), product: producto.trim() || null, kind: f.kind, audience: f.audience,
            status: f.audience === 'interno' ? f.status : 'borrador', code: f.code || null, fileId, canales: canalesDe(f.audience),
          });
        }
      } catch (err) {
        // El archivo ya subido se reutiliza al reintentar.
        quedan.push({ ...f, fileId, error: err.message || 'No se pudo guardar.' });
      }
    }
    setEstado('');
    const hechas = conError.length - quedan.length;
    if (hechas) { toast.success(`${plural(hechas, 'pieza')} en el aula.`); onSaved(); }
    if (quedan.length) {
      setFilas(quedan);
      setAviso(`${plural(quedan.length, 'pieza')} sin guardar. Revisa el motivo y vuelve a intentarlo.`);
    } else onClose();
  };

  return (
    <Modal
      open={open}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      size="lg"
      title="Subir varios materiales"
      description={`${empresa.name} · Revisa la clasificación sugerida antes de guardar.`}
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button icon={FileUp} onClick={guardar} loading={busy} disabled={!filas.length || busy}>
            {filas.length ? `Guardar ${plural(filas.length, 'pieza')}` : 'Guardar'}
          </Button>
        </>
      )}
    >
      <div className="flex flex-col gap-4">
        {errorReglas && <Alert tone="danger">{errorReglas.message}</Alert>}
        {aviso && <Alert tone="danger">{aviso}</Alert>}
        {estado && <Alert tone="info">{estado}</Alert>}

        <input ref={entrada} type="file" multiple className="sr-only" tabIndex={-1} aria-label="Archivos de material"
          accept={rules?.extensions.map((e) => `.${e}`).join(',')}
          onChange={(e) => { agregar([...e.target.files]); e.target.value = ''; }} />
        <div
          className={`flex flex-col items-center gap-3 rounded-[var(--aula-radius)] border-2 border-dashed p-6 text-center ${
            encima ? 'border-[var(--aula-primary)] bg-[var(--aula-neutral-soft)]' : 'border-[var(--aula-border)]'}`}
          onDragOver={(e) => { e.preventDefault(); setEncima(true); }}
          onDragLeave={() => setEncima(false)}
          onDrop={(e) => { e.preventDefault(); setEncima(false); if (!busy && rules) agregar([...e.dataTransfer.files]); }}
        >
          <p className="font-semibold">Arrastra aquí todos los archivos</p>
          <Button variant="secondary" icon={FileUp} onClick={() => entrada.current?.click()} disabled={busy || !rules} data-autofocus>
            {filas.length ? 'Agregar más' : 'Elegir archivos'}
          </Button>
        </div>

        {filas.length > 0 && (
          <>
            <TextInput label="Producto" hint="Se aplica a todas las piezas nuevas." value={producto} disabled={busy} maxLength={120}
              onChange={(e) => setProducto(e.target.value)} />
            <ul className="flex flex-col gap-3">
              {filas.map((f) => {
                const ya = existente(f);
                const Icono = f.fileId ? CheckCircle2 : FileText;
                return (
                  <li key={f.clave} className="flex flex-col gap-3 rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-4">
                    <div className="flex items-center gap-2 text-xs text-[var(--aula-muted)]">
                      <Icono className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="min-w-0 flex-1 truncate">{f.file.name} · {fmtBytes(f.file.size)}</span>
                      <IconButton icon={Trash2} label={`Quitar ${f.file.name}`} disabled={busy}
                        onClick={() => setFilas((prev) => prev.filter((x) => x.clave !== f.clave))} />
                    </div>
                    <TextInput label="Título" required value={f.title} error={f.error} disabled={busy} maxLength={160}
                      onChange={(e) => cambiar(f.clave, { title: e.target.value })} />
                    {ya ? (
                      <p className="text-sm">Ya existe: se reemplaza su archivo y sigue en estado <b>{ya.status}</b>.</p>
                    ) : (
                      <div className="grid gap-3 sm:grid-cols-3">
                        <Select label="Tipo" options={opciones(TIPOS_MATERIAL)} value={f.kind} disabled={busy}
                          onChange={(e) => cambiar(f.clave, { kind: e.target.value })} />
                        <Select label="Público" options={opciones(PUBLICOS_MATERIAL)} value={f.audience} disabled={busy}
                          onChange={(e) => cambiar(f.clave, { audience: e.target.value, status: 'borrador' })} />
                        <Select label="Estado" value={f.status} disabled={busy || f.audience !== 'interno'}
                          hint={f.audience === 'interno' ? undefined : 'Se publica al editarla, con su registro INVIMA.'}
                          options={[{ value: 'borrador', label: 'Borrador' }, { value: 'publicado', label: 'Publicado' }]}
                          onChange={(e) => cambiar(f.clave, { status: e.target.value })} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </Modal>
  );
}
