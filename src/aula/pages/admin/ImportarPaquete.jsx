import { useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from '../../navegacion';
import { CheckCircle2, FileText, FileUp, PackageOpen } from 'lucide-react';
import { post, uploadFile } from '../../api';
import { plural } from '../../labels';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Dialog';
import { Select } from '../../ui/Form';
import { Alert } from '../../ui/States';
import { useToast } from '../../ui/Toast';
import { useCompanyOptions } from './forms';

const NUEVA = 'nueva';
const norm = (s) => String(s || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
// Sin los « (1)», « (2)» que el navegador o el sistema añaden al descargar dos veces.
const sinCopia = (s) => norm(s).replace(/(\s*\(\d+\))+(?=\.[^.]+$|$)/, '');
const extension = (s) => (norm(s).match(/\.([^.]+)$/) || [])[1] || '';

/**
 * Importar un curso desde un paquete (docs/aula/IMPORTAR-PAQUETE.md):
 * un JSON con las unidades, clases, bloques y recursos, más los archivos
 * que nombra. Los archivos salen del computador de quien importa y se
 * suben al aula como contenido; nada pasa por el repositorio.
 */
export function ImportarPaqueteModal({ open, onClose }) {
  const navigate = useNavigate();
  const toast = useToast();
  const companies = useCompanyOptions();
  const [paquete, setPaquete] = useState(null);
  const [revision, setRevision] = useState(null);
  const [archivos, setArchivos] = useState({});
  const [empresa, setEmpresa] = useState('');
  const [estado, setEstado] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const jsonRef = useRef(null);
  const filesRef = useRef(null);
  const unoRef = useRef(null);
  const [paraClave, setParaClave] = useState(null);

  useLayoutEffect(() => {
    if (!open) return;
    setPaquete(null);
    setRevision(null);
    setArchivos({});
    setEmpresa('');
    setEstado('');
    setBusy(false);
    setError(null);
  }, [open]);

  const activas = (companies.data || []).filter((c) => c.status !== 'inactiva');

  const leerJson = async (file) => {
    setError(null);
    setRevision(null);
    setArchivos({});
    if (!file) return;
    let datos;
    try {
      datos = JSON.parse(await file.text());
    } catch {
      setError({ message: 'Ese archivo no es un JSON válido.' });
      return;
    }
    setBusy(true);
    try {
      const r = await post('/admin/courses/importar/revisar', { paquete: datos });
      setPaquete(datos);
      setRevision(r);
      const igual = activas.find((c) => norm(c.label) === norm(r.empresa));
      setEmpresa(r.tipo === 'empresa' ? (igual ? String(igual.value) : NUEVA) : '');
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  // Empareja por nombre de archivo: primero el nombre exacto y después sin
  // los sufijos de copia (« (1)»). Lo que no coincide se ignora.
  const elegirArchivos = (lista) => {
    if (!revision) return;
    const libres = [...lista];
    const tomar = (igual) => {
      const i = libres.findIndex(igual);
      return i < 0 ? null : libres.splice(i, 1)[0];
    };
    const siguiente = { ...archivos };
    const pendientes = [];
    for (const a of revision.archivos) {
      const f = tomar((x) => norm(x.name) === norm(a.nombre));
      if (f) siguiente[a.clave] = f; else pendientes.push(a);
    }
    for (const a of pendientes) {
      const f = tomar((x) => sinCopia(x.name) === sinCopia(a.nombre));
      if (f) siguiente[a.clave] = f;
    }
    setArchivos(siguiente);
  };

  // Elegir a mano el archivo de una fila, con cualquier nombre pero la misma extensión.
  const elegirUno = (file) => {
    const a = revision?.archivos.find((x) => x.clave === paraClave);
    setParaClave(null);
    if (!a || !file) return;
    if (extension(file.name) !== extension(a.nombre)) {
      setError({ message: `«${file.name}» no sirve para «${a.nombre}»: debe ser un archivo .${extension(a.nombre)}.` });
      return;
    }
    setError(null);
    setArchivos((prev) => ({ ...prev, [a.clave]: file }));
  };

  const faltan = (revision?.archivos || []).filter((a) => a.usado && !a.opcional && !archivos[a.clave]);
  const sinOpcionales = (revision?.archivos || []).filter((a) => a.usado && a.opcional && !archivos[a.clave]);

  const importar = async () => {
    if (!revision || faltan.length) return;
    setBusy(true);
    setError(null);
    try {
      const ids = {};
      const elegidos = revision.archivos.filter((a) => archivos[a.clave]);
      for (const [i, a] of elegidos.entries()) {
        setEstado(`Subiendo ${i + 1} de ${elegidos.length}: ${a.nombre}`);
        const subido = await uploadFile(archivos[a.clave], { purpose: 'contenido' });
        ids[a.clave] = subido.id;
      }
      setEstado('Creando el curso…');
      const out = await post('/admin/courses/importar', {
        paquete,
        archivos: ids,
        companyId: empresa && empresa !== NUEVA ? Number(empresa) : null,
      });
      const r = out.resumen;
      toast.success(`Curso «${out.course.title}» importado en borrador: ${plural(r.unidades, 'unidad', 'unidades')}, ${plural(r.clases, 'clase')}`
        + `${r.omitidos ? `; ${plural(r.omitidos, 'bloque')} sin su archivo opcional` : ''}.`);
      onClose();
      navigate(`/aula/admin/cursos/${out.course.id}`);
    } catch (err) {
      setError(err);
      setEstado('');
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      size="lg"
      title="Importar un paquete de curso"
      description="Elige el paquete (.json) y los archivos que pide. El curso queda en borrador para que lo revises antes de publicarlo."
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button icon={PackageOpen} onClick={importar} loading={busy && Boolean(estado)}
            disabled={!revision || faltan.length > 0 || busy}>
            Importar curso
          </Button>
        </>
      )}
    >
      <div className="flex flex-col gap-4">
        {error && <Alert tone="danger">{error.message || 'Algo salió mal.'}</Alert>}
        {estado && <Alert tone="info">{estado}</Alert>}

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold">1. Paquete del curso</span>
          <input ref={jsonRef} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1}
            onChange={(e) => { leerJson(e.target.files?.[0]); e.target.value = ''; }} />
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary" icon={FileUp} onClick={() => jsonRef.current?.click()} disabled={busy} data-autofocus>
              {revision ? 'Elegir otro paquete' : 'Elegir paquete'}
            </Button>
            {revision && (
              <span className="text-sm">
                <strong>{revision.titulo}</strong>
                <span className="text-[var(--aula-muted)]"> · {revision.tipo === 'empresa' ? 'Capacitación privada' : 'Curso propio de Edvanta'}</span>
              </span>
            )}
          </div>
        </div>

        {revision?.tipo === 'empresa' && (
          <Select label="2. Empresa" required value={empresa} onChange={(e) => setEmpresa(e.target.value)}
            hint={empresa === NUEVA ? `Se creará la empresa «${revision.empresa}».` : 'Solo sus personas y grupos podrán tener este curso.'}
            options={[
              ...(revision.empresa ? [{ value: NUEVA, label: `Crear «${revision.empresa}»` }] : []),
              ...activas.map((c) => ({ value: String(c.value), label: c.label })),
            ]} />
        )}

        {revision && revision.archivos.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold">{revision.tipo === 'empresa' ? '3' : '2'}. Archivos del curso</span>
            <p className="text-xs text-[var(--aula-muted)]">
              Selecciónalos todos a la vez desde tu computador: se emparejan por nombre. Si alguno tiene otro nombre, elígelo en su fila. Se suben al aula como contenido privado del curso.
            </p>
            <input ref={filesRef} type="file" multiple className="sr-only" tabIndex={-1}
              onChange={(e) => { elegirArchivos(e.target.files || []); e.target.value = ''; }} />
            <input ref={unoRef} type="file" className="sr-only" tabIndex={-1}
              onChange={(e) => { elegirUno(e.target.files?.[0]); e.target.value = ''; }} />
            <div>
              <Button variant="secondary" icon={FileUp} onClick={() => filesRef.current?.click()} disabled={busy}>Elegir archivos</Button>
            </div>
            <ul className="divide-y divide-[var(--aula-border)] rounded-[var(--aula-radius-sm)] border border-[var(--aula-border)]">
              {revision.archivos.map((a) => {
                const listo = Boolean(archivos[a.clave]);
                const Icon = listo ? CheckCircle2 : FileText;
                return (
                  <li key={a.clave} className="flex items-center gap-3 px-3 py-2 text-sm">
                    <Icon className={`h-4 w-4 shrink-0 ${listo ? 'text-[var(--aula-success)]' : 'text-[var(--aula-muted)]'}`} aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate" title={listo && archivos[a.clave].name !== a.nombre ? `Se subirá «${archivos[a.clave].name}»` : undefined}>{a.nombre}</span>
                    <span className="text-xs text-[var(--aula-muted)]">
                      {listo ? 'Listo para subir' : a.usado && !a.opcional ? 'Falta' : 'Opcional'}
                    </span>
                    <Button size="sm" variant="ghost" disabled={busy}
                      aria-label={`Elegir el archivo para ${a.nombre}`}
                      onClick={() => { setParaClave(a.clave); unoRef.current?.click(); }}>
                      {listo ? 'Cambiar' : 'Elegir'}
                    </Button>
                  </li>
                );
              })}
            </ul>
            {faltan.length > 0 && (
              <p className="text-xs text-[var(--aula-muted)]">{faltan.length === 1 ? 'Falta 1 archivo' : `Faltan ${faltan.length} archivos`} para poder importar.</p>
            )}
            {faltan.length === 0 && sinOpcionales.length > 0 && (
              <p className="text-xs text-[var(--aula-muted)]">
                {sinOpcionales.length === 1 ? '1 archivo opcional no se eligió' : `${sinOpcionales.length} archivos opcionales no se eligieron`}: sus bloques no se crean. Puedes agregarlos después en el editor o volver a importar.
              </p>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
