/**
 * ============================================================
 *  Solicitudes.jsx — Lo que la gente pide por la web
 *
 *  Registros de interés (curso en vivo, rutas para pacientes,
 *  escuelas en desarrollo), solicitudes de propuesta de instituciones
 *  y mensajes de contacto. Lo nuevo va primero.
 *
 *  Cada solicitud se puede mover a «en conversación» o «cerrada» y
 *  llevar una nota interna. No se borra: queda el registro de qué se
 *  pidió y cuándo se atendió, y cada cambio va a la bitácora.
 * ============================================================
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Download, Flame, Handshake, Mail, MessageCircle } from 'lucide-react';
import { downloadFrom, get, post } from '../../api';
import { PageHeader } from '../../ui/Page';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Dialog';
import { TextInput } from '../../ui/Form';
import { useToast } from '../../ui/Toast';
import { useAsync } from '../../hooks';

const FILTROS = [
  { id: 'nueva', label: 'Nuevas' },
  { id: 'en_conversacion', label: 'En conversación' },
  { id: 'cerrada', label: 'Cerradas' },
  { id: '', label: 'Todas' },
];

const TIPOS = {
  interes: 'Registro de interés',
  propuesta: 'Propuesta institucional',
  contacto: 'Contacto',
};

const ESTADOS = {
  nueva: 'Nueva',
  en_conversacion: 'En conversación',
  cerrada: 'Cerrada',
};

const fecha = (iso) => {
  try {
    return new Date(iso).toLocaleString('es-CO', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  } catch { return ''; }
};

const soloDigitos = (t) => String(t || '').replace(/[^\d]/g, '');

/** Temperatura del CRM: qué tan cerca está de comprar (lo calcula el servidor). */
const TEMPERATURAS = {
  caliente: { label: 'Caliente', clase: 'bg-[#FEF3F2] text-[#B42318]' },
  tibio: { label: 'Tibio', clase: 'bg-[#FFFAEB] text-[#B54708]' },
  frio: { label: 'Frío', clase: 'bg-[#E8EEFB] text-[#082E86]' },
};
const PUBLICOS = { '': 'Todo público', profesional: 'Profesionales', institucion: 'Instituciones', paciente: 'Pacientes' };
const INTERESES = { '': 'Todo interés', curso: 'Cursos', guia: 'Guías', asesoria: 'Asesorías', propuesta: 'Propuestas', general: 'General' };

/** Convierte la solicitud en una venta en seguimiento. */
function AlEmbudo({ s, onClose, onCambio }) {
  const [servicio, setServicio] = useState((s.referencia || TIPOS[s.tipo] || '').slice(0, 160));
  const [valor, setValor] = useState('');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);
  const toast = useToast();
  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setError('');
    try {
      await post(`/admin/oportunidades/desde-solicitud/${s.id}`, { servicio, valor: valor === '' ? null : Number(valor) });
      toast.success('Quedó en el embudo de ventas.');
      onClose();
      onCambio();
    } catch (err) { setError(err.message); setGuardando(false); }
  };
  return (
    <Modal open onClose={onClose} title={`Pasar a ventas: ${s.nombre}`} description="Se copian sus datos y su mensaje. La solicitud queda «en conversación»." size="sm"
      footer={<><Button variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" form={`embudo-${s.id}`} loading={guardando}>Pasar al embudo</Button></>}>
      <form id={`embudo-${s.id}`} onSubmit={guardar} className="space-y-4">
        <TextInput label="Qué se le va a vender" required minLength={2} maxLength={160} value={servicio} onChange={(e) => setServicio(e.target.value)} />
        <TextInput label="Valor aproximado (COP)" type="number" min={0} hint="Si aún no lo sabes, déjalo vacío." value={valor} onChange={(e) => setValor(e.target.value)} />
        {error && <p role="alert" className="text-sm text-[var(--aula-danger)]">{error}</p>}
      </form>
    </Modal>
  );
}

function Fila({ s, onCambio }) {
  const [alEmbudo, setAlEmbudo] = useState(false);
  const [nota, setNota] = useState(s.notaInterna || '');
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState('');

  const guardar = async (cambios) => {
    setOcupado(true);
    setError('');
    try {
      await post(`/admin/solicitudes/${s.id}`, cambios);
      onCambio();
    } catch (err) {
      setError(err.message);
    } finally {
      setOcupado(false);
    }
  };

  const datos = [
    ['Qué pidió', s.referencia],
    ['Profesión', s.profesion || s.rolTexto],
    ['Llegó desde', [s.utm?.source, s.utm?.campaign].filter(Boolean).join(' · ')],
    ['Institución', [s.institucion, s.tipoInstitucionTexto].filter(Boolean).join(' · ')],
    ['Cargo', s.cargo],
    ['Áreas de interés', (s.areas || []).join(', ')],
    ['Perfiles', (s.perfiles || []).join(', ')],
    ['Participantes', s.participantes],
    ['Modalidad', s.modalidadTexto],
    ['Ubicación', [s.ciudad, s.pais].filter(Boolean).join(', ')],
    ['Fecha tentativa', s.fechaTentativa],
    ['Página', s.origen],
    ['Novedades', s.aceptaNovedades ? 'Aceptó recibir novedades' : 'Solo para responder esta solicitud'],
  ].filter(([, v]) => v);

  return (
    <li className="rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-4">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-[var(--aula-neutral-soft)] px-2.5 py-1 font-bold text-[var(--aula-muted)]">{TIPOS[s.tipo]}</span>
        <span className={`rounded-full px-2.5 py-1 font-bold ${s.estado === 'nueva' ? 'bg-amber-50 text-amber-800' : s.estado === 'cerrada' ? 'bg-[var(--aula-neutral-soft)] text-[var(--aula-muted)]' : 'bg-sky-50 text-sky-800'}`}>
          {ESTADOS[s.estado]}
        </span>
        {s.temperatura && (
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-bold ${TEMPERATURAS[s.temperatura]?.clase || ''}`}>
            {s.temperatura === 'caliente' && <Flame className="h-3.5 w-3.5" aria-hidden="true" />}
            {TEMPERATURAS[s.temperatura]?.label} · {s.puntaje}
          </span>
        )}
        <span className="text-[var(--aula-muted)]">{fecha(s.fecha)}</span>
      </div>
      {s.segmento && <p className="mt-2 text-xs font-bold uppercase tracking-wide text-[var(--aula-secondary)]">{s.segmento}</p>}

      <p className="mt-2 text-base font-bold text-[var(--aula-text)]">{s.nombre}</p>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <a href={`mailto:${s.correo}`} className="inline-flex items-center gap-1 font-semibold text-[var(--aula-primary)] hover:underline">
          <Mail className="h-4 w-4" aria-hidden="true" />{s.correo}
        </a>
        {s.whatsapp && (
          <a href={`https://wa.me/${soloDigitos(s.whatsapp)}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[var(--aula-primary)] hover:underline">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />{s.whatsapp}
          </a>
        )}
      </div>

      {s.siguienteAccion && s.estado !== 'cerrada' && (
        <p className="mt-3 flex items-start gap-2 rounded-[var(--aula-radius-sm)] bg-[#F0FAF9] p-2.5 text-sm font-semibold text-[#0F7480]">
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {s.siguienteAccion}
        </p>
      )}

      <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
        {datos.map(([k, v]) => (
          <div key={k}>
            <dt className="inline font-semibold text-[var(--aula-text)]">{k}: </dt>
            <dd className="inline text-[var(--aula-muted)]">{v}</dd>
          </div>
        ))}
      </dl>

      {s.resultadoEsperado && (
        <div className="mt-3 rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-3">
          <p className="text-xs font-bold text-[var(--aula-muted)]">Necesidad o resultado esperado</p>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[var(--aula-text)]">{s.resultadoEsperado}</p>
        </div>
      )}

      {s.mensaje && (
        <p className="mt-3 whitespace-pre-wrap rounded-[var(--aula-radius-sm)] bg-[var(--aula-neutral-soft)] p-3 text-sm leading-6 text-[var(--aula-text)]">
          {s.mensaje}
        </p>
      )}

      <label htmlFor={`nota-${s.id}`} className="mt-3 block text-xs font-bold text-[var(--aula-muted)]">Nota interna</label>
      <textarea
        id={`nota-${s.id}`}
        value={nota}
        onChange={(e) => setNota(e.target.value)}
        rows={2}
        maxLength={2000}
        placeholder="Qué se habló, qué falta…"
        className="mt-1 w-full resize-y rounded-[var(--aula-radius)] border border-[var(--aula-border)] p-2.5 text-sm outline-none focus:border-[var(--aula-secondary)]"
      />

      {alEmbudo && <AlEmbudo s={s} onClose={() => setAlEmbudo(false)} onCambio={onCambio} />}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {s.estado !== 'cerrada' && (
          <Button size="sm" icon={Handshake} disabled={ocupado} onClick={() => setAlEmbudo(true)}>Pasar al embudo</Button>
        )}
        {s.estado !== 'en_conversacion' && (
          <Button size="sm" variant="secondary" disabled={ocupado} onClick={() => guardar({ estado: 'en_conversacion', notaInterna: nota })}>
            En conversación
          </Button>
        )}
        {s.estado !== 'cerrada' && (
          <Button size="sm" variant="secondary" disabled={ocupado} onClick={() => guardar({ estado: 'cerrada', notaInterna: nota })}>
            Cerrar
          </Button>
        )}
        {s.estado === 'cerrada' && (
          <Button size="sm" variant="ghost" disabled={ocupado} onClick={() => guardar({ estado: 'nueva', notaInterna: nota })}>
            Volver a abrir
          </Button>
        )}
        {nota !== (s.notaInterna || '') && (
          <Button size="sm" variant="ghost" disabled={ocupado} onClick={() => guardar({ notaInterna: nota })}>
            Guardar nota
          </Button>
        )}
        {error && <span role="alert" className="text-xs font-semibold text-[var(--aula-danger)]">{error}</span>}
      </div>
    </li>
  );
}

export default function Solicitudes() {
  const [estado, setEstado] = useState('nueva');
  const [pagina, setPagina] = useState(1);
  const [version, setVersion] = useState(0);
  const [temperatura, setTemperatura] = useState('');
  const [publico, setPublico] = useState('');
  const [interes, setInteres] = useState('');
  const [descargando, setDescargando] = useState(false);

  const cargar = useCallback(
    ({ signal }) => get(`/admin/solicitudes?${new URLSearchParams({ estado, pagina, temperatura, publico, interes })}`, { signal }),
    // `version` fuerza la recarga después de cada cambio.
    [estado, pagina, temperatura, publico, interes, version],
  );
  const lista = useAsync(cargar, [cargar]);

  useEffect(() => { setPagina(1); }, [estado, temperatura, publico, interes]);
  const descargar = async () => {
    setDescargando(true);
    try { await downloadFrom('/admin/solicitudes.csv', 'crm-edvanta.csv'); } finally { setDescargando(false); }
  };

  const recargar = () => setVersion((v) => v + 1);
  const datos = lista.data;

  return (
    <>
      <PageHeader
        title="Solicitudes de la web"
        description="Cada registro llega clasificado: público, interés, temperatura y la siguiente acción. Atiende primero lo caliente."
        actions={<Button variant="secondary" icon={Download} disabled={descargando} onClick={descargar}>Descargar CRM (CSV)</Button>}
      />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {[['', 'Todas las temperaturas'], ['caliente', 'Calientes'], ['tibio', 'Tibias'], ['frio', 'Frías']].map(([id, label]) => (
          <button key={id || 'todas'} type="button" onClick={() => setTemperatura(id)} aria-pressed={temperatura === id}
            className={`min-h-9 rounded-full px-3.5 text-sm font-bold transition ${temperatura === id ? 'bg-[var(--aula-text)] text-white' : 'bg-white text-[var(--aula-muted)] ring-1 ring-[var(--aula-border)] hover:text-[var(--aula-text)]'}`}>
            {label}{id && datos?.porTemperatura?.[id] > 0 && <span className="ml-1.5 opacity-80">{datos.porTemperatura[id]}</span>}
          </button>
        ))}
        <select value={publico} onChange={(e) => setPublico(e.target.value)} aria-label="Público" className="min-h-9 rounded-full border border-[var(--aula-border)] bg-white px-3 text-sm font-semibold text-[var(--aula-text)]">
          {Object.entries(PUBLICOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={interes} onChange={(e) => setInteres(e.target.value)} aria-label="Interés" className="min-h-9 rounded-full border border-[var(--aula-border)] bg-white px-3 text-sm font-semibold text-[var(--aula-text)]">
          {Object.entries(INTERESES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {FILTROS.map((f) => (
          <button
            key={f.id || 'todas'}
            type="button"
            onClick={() => setEstado(f.id)}
            aria-pressed={estado === f.id}
            className={`min-h-10 rounded-[var(--aula-radius)] px-4 text-sm font-bold transition ${
              estado === f.id
                ? 'bg-[var(--aula-primary)] text-white'
                : 'bg-[var(--aula-neutral-soft)] text-[var(--aula-muted)] hover:text-[var(--aula-text)]'
            }`}
          >
            {f.label}
            {f.id && datos?.porEstado?.[f.id] > 0 && (
              <span className={`ml-2 rounded-full px-1.5 text-xs ${f.id === 'nueva' ? 'bg-amber-400 text-amber-950' : 'bg-white/70 text-[var(--aula-text)]'}`}>
                {datos.porEstado[f.id]}
              </span>
            )}
          </button>
        ))}
      </div>

      {lista.loading && !datos && <p className="mt-8 text-sm text-[var(--aula-muted)]">Cargando solicitudes…</p>}
      {lista.error && (
        <p role="alert" className="mt-8 rounded-[var(--aula-radius)] bg-red-50 p-4 text-sm font-semibold text-red-700">
          {lista.error.message}{' '}
          <button type="button" onClick={recargar} className="underline">Reintentar</button>
        </p>
      )}

      {datos && !datos.solicitudes.length && (
        <p className="mt-8 rounded-[var(--aula-radius)] bg-[var(--aula-neutral-soft)] p-6 text-sm text-[var(--aula-muted)]">
          {estado === 'nueva'
            ? 'No hay solicitudes nuevas. Cuando alguien registre su interés o pida una propuesta, aparecerá aquí.'
            : 'No hay solicitudes con este filtro.'}
        </p>
      )}

      {datos?.solicitudes.length > 0 && (
        <>
          <ul className="mt-6 flex flex-col gap-4">
            {datos.solicitudes.map((s) => <Fila key={`${s.id}-${s.actualizada}`} s={s} onCambio={recargar} />)}
          </ul>
          <div className="mt-6 flex items-center gap-3">
            {pagina > 1 && <Button size="sm" variant="secondary" onClick={() => setPagina((p) => p - 1)}>Anteriores</Button>}
            {datos.hayMas && <Button size="sm" variant="secondary" onClick={() => setPagina((p) => p + 1)}>Siguientes</Button>}
          </div>
        </>
      )}
    </>
  );
}
