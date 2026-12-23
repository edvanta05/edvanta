/**
 * Automáticos y campañas (/aula/admin/correos): los correos que salen solos,
 * con su interruptor, y las campañas que se escriben aquí. Nada sale sin que
 * alguien de administración lo encienda o lo confirme.
 */
import { useMemo, useState } from 'react';
import { Eye, Mail, MousePointerClick, Pause, Play, Plus, Send, Trash2, UserCheck } from 'lucide-react';
import { del, get, patch, post } from '../../api';
import { entero, pct } from '../../formato';
import { useAsync } from '../../hooks';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { ConfirmDialog, Modal } from '../../ui/Dialog';
import { Checkbox, Select, TextArea, TextInput, Toggle, errorsFrom } from '../../ui/Form';
import { Card, PageHeader, StatCard } from '../../ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../ui/States';
import { useToast } from '../../ui/Toast';

const personas = (n) => `${entero(n)} ${Number(n) === 1 ? 'persona' : 'personas'}`;
const fecha = (iso) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
const ESTADOS = { borrador: ['neutral', 'Borrador'], enviando: ['info', 'Enviándose'], pausada: ['warning', 'En pausa'], terminada: ['success', 'Terminada'] };
const VACIA = { asunto: '', resumen: '', titulo: '', texto: '', botonTexto: '', botonUrl: 'https://edvanta.co/', imagen: '', publicos: [] };

export default function Correos() {
  const datos = useAsync(({ signal }) => get('/admin/correos', { signal }), []);
  const [editar, setEditar] = useState(null);
  const [vista, setVista] = useState(null);
  const [confirmar, setConfirmar] = useState(null);
  const toast = useToast();
  const d = datos.data;

  // Una acción corta: hace, avisa y refresca.
  const hacer = async (accion, mensaje) => {
    try { await accion(); toast.success(mensaje); datos.reload(); } catch (err) { toast.error(err.message); }
  };
  const ver = async (ruta, cuerpo) => {
    try { setVista(cuerpo ? await post(ruta, cuerpo) : await get(ruta)); } catch (err) { toast.error(err.message); }
  };

  if (d && editar) return <Editor inicial={editar} d={d} onCerrar={() => { setEditar(null); datos.reload(); }} />;
  const enviados = d ? d.campanas.reduce((s, c) => s + c.cifras.enviados, 0) + d.automaticos.reduce((s, a) => s + a.enviados, 0) : 0;
  const clics = d ? d.campanas.reduce((s, c) => s + c.cifras.clics, 0) + d.automaticos.reduce((s, a) => s + a.clics, 0) : 0;

  return (
    <div>
      <PageHeader title="Automáticos y campañas" description="Pide calificaciones, escribe a tus contactos y mira qué pasó con cada correo. Nada sale hasta que lo enciendes o lo confirmas."
        actions={d && <Button icon={Plus} onClick={() => setEditar(VACIA)}>Nueva campaña</Button>} />
      {datos.error && <ErrorState error={datos.error} onRetry={datos.reload} />}
      {!d && datos.loading && <LoadingBlock rows={5} />}
      {d && (
        <div className="space-y-6">
          {!d.listo && <Alert tone="warning" title="El correo no está listo en el servidor">Falta el servicio de correo o la firma de las bajas. Puedes escribir borradores, pero no enviar.</Alert>}
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Aceptaron novedades" value={entero(d.audiencia.total)} icon={UserCheck} tone="primary" hint="A estas personas les puedes enviar campañas" to="/aula/admin/contactos" />
            <StatCard label="Correos enviados" value={entero(enviados)} icon={Mail} hint="Los de esta página, desde que existen" />
            <StatCard label="Hicieron clic" value={pct(enviados ? (clics / enviados) * 100 : null)} icon={MousePointerClick} hint={`${entero(clics)} de ${entero(enviados)}`} />
          </div>

          <Card title="Correos automáticos" description={`Salen solos de 8 de la mañana a 8 de la noche, por tandas. Cada persona puede dejar de recibirlos con un clic.`} bodyClassName="!p-0">
            <ul className="divide-y divide-[var(--aula-border)]">
              {d.automaticos.map((a) => (
                <li key={a.clave} className="p-5">
                  <Toggle label={a.nombre} description={a.aQuien} checked={a.encendido} disabled={a.delServidor || (!d.listo && !a.encendido)}
                    onChange={(si) => (si ? setConfirmar({ tipo: 'encender', a }) : hacer(() => patch(`/admin/correos/automaticos/${a.clave}`, { encendido: false }), 'Apagado. No saldrán más correos de este tipo.'))} />
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--aula-muted)]">
                    <span>Hoy le llegaría a <strong className="text-[var(--aula-text)]">{personas(a.personas)}</strong></span>
                    <span>Enviados: {entero(a.enviados)}</span>
                    <span>Clics: {entero(a.clics)}</span>
                    {a.simulando && <Badge tone="info">Solo cuenta, no envía</Badge>}
                    {a.delServidor && <Badge>Se controla desde el servidor</Badge>}
                  </div>
                  {a.hayEjemplo && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button size="sm" variant="secondary" icon={Eye} onClick={() => ver(`/admin/correos/automaticos/${a.clave}/vista`)}>Ver el correo</Button>
                      <Button size="sm" variant="ghost" icon={Send} disabled={!d.listo} onClick={() => hacer(() => post(`/admin/correos/automaticos/${a.clave}/prueba`), `Prueba enviada a ${d.correo}.`)}>Enviarme una prueba</Button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Campañas" description={`Hasta ${d.ritmo.porHora} correos por hora y ${d.ritmo.porDia} por día. Nadie recibe dos campañas en 48 horas. Si llegan quejas o muchos rebotes, la campaña se pausa sola.`} bodyClassName="!p-0">
            {!d.campanas.length
              ? <EmptyState icon={Send} title="Aún no hay campañas" description="Escribe la primera, envíate una prueba y confírmala cuando te guste." action={<Button icon={Plus} onClick={() => setEditar(VACIA)}>Nueva campaña</Button>} />
              : (
                <ul className="divide-y divide-[var(--aula-border)]">
                  {d.campanas.map((c) => (
                    <li key={c.id} className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="break-words font-bold">{c.asunto}</p>
                          <p className="mt-0.5 text-sm text-[var(--aula-muted)]">{c.publicos.length ? c.publicos.map((p) => d.publicos[p]).join(', ') : 'Todos los que aceptaron novedades'} · {fecha(c.confirmadaEl || c.creadaEl)}</p>
                        </div>
                        <Badge tone={ESTADOS[c.estado][0]}>{ESTADOS[c.estado][1]}</Badge>
                      </div>
                      {c.estado !== 'borrador' && (
                        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-6">
                          {[['Enviados', c.cifras.enviados], ['Faltan', c.faltan], ['Abiertos', c.cifras.abiertos], ['Clics', c.cifras.clics], ['Bajas', c.cifras.bajas], ['Quejas y rebotes', c.cifras.quejas + c.cifras.rebotes]].map(([k, v]) => (
                            <div key={k}><dt className="text-[var(--aula-muted)]">{k}</dt><dd className="text-lg font-bold tabular-nums">{entero(v)}</dd></div>
                          ))}
                        </dl>
                      )}
                      {c.cifras.freno && <Alert tone="warning" className="mt-4" title="No se puede seguir enviando">{c.cifras.freno === 'quejas' ? 'Dos o más personas la marcaron como correo no deseado.' : 'Muchas direcciones no existen.'} Revisa la lista antes de escribir otra.</Alert>}
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Button size="sm" variant="ghost" icon={Eye} onClick={() => ver('/admin/correos/campanas/vista', c)}>Ver</Button>
                        {c.estado === 'borrador' && <Button size="sm" variant="secondary" onClick={() => setEditar({ ...VACIA, ...c, resumen: c.resumen || '', imagen: c.imagen || '' })}>Editar</Button>}
                        {['borrador', 'pausada'].includes(c.estado) && <Button size="sm" variant="ghost" icon={Send} disabled={!d.listo} onClick={() => hacer(() => post(`/admin/correos/campanas/${c.id}/prueba`), `Prueba enviada a ${d.correo}.`)}>Enviarme una prueba</Button>}
                        {['borrador', 'pausada'].includes(c.estado) && !c.cifras.freno && <Button size="sm" icon={Play} disabled={!d.listo || !c.faltan} onClick={() => setConfirmar({ tipo: 'enviar', c })}>{c.estado === 'pausada' ? 'Reanudar' : 'Enviar'} a {personas(c.faltan)}</Button>}
                        {c.estado === 'enviando' && <Button size="sm" variant="secondary" icon={Pause} onClick={() => hacer(() => post(`/admin/correos/campanas/${c.id}/pausar`), 'Campaña en pausa.')}>Pausar</Button>}
                        {c.estado === 'borrador' && <Button size="sm" variant="ghost" icon={Trash2} onClick={() => setConfirmar({ tipo: 'borrar', c })}>Borrar</Button>}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
          </Card>
        </div>
      )}

      <Modal open={Boolean(vista)} onClose={() => setVista(null)} title={vista?.asunto || ''} description="Así llega el correo." size="lg">
        {vista && <Marco html={vista.html} />}
      </Modal>
      <ConfirmDialog open={confirmar?.tipo === 'encender'} onClose={() => setConfirmar(null)} title={`Encender «${confirmar?.a?.nombre || ''}»`} confirmLabel="Encender"
        description={confirmar?.a ? `Empieza a salir en la próxima hora, por tandas. Hoy le llegaría a ${personas(confirmar.a.personas)}, y después a quien vaya cumpliendo la condición.` : ''}
        onConfirm={async () => { await patch(`/admin/correos/automaticos/${confirmar.a.clave}`, { encendido: true }); toast.success('Encendido.'); datos.reload(); }} />
      <ConfirmDialog open={confirmar?.tipo === 'enviar'} onClose={() => setConfirmar(null)} title="Enviar la campaña" confirmLabel={`Enviar a ${personas(confirmar?.c?.faltan || 0)}`}
        description={confirmar?.c ? `«${confirmar.c.asunto}» empieza a salir en la próxima hora, por tandas. Después de confirmar no se puede cambiar el texto, pero sí pausar.` : ''}
        onConfirm={async () => { await post(`/admin/correos/campanas/${confirmar.c.id}/enviar`, { personas: confirmar.c.faltan }); toast.success('Campaña confirmada.'); datos.reload(); }} />
      <ConfirmDialog open={confirmar?.tipo === 'borrar'} onClose={() => setConfirmar(null)} title="Borrar el borrador" confirmLabel="Borrar" tone="danger"
        description={confirmar?.c ? `Se borra «${confirmar.c.asunto}». Nadie lo ha recibido.` : ''}
        onConfirm={async () => { await del(`/admin/correos/campanas/${confirmar.c.id}`); toast.success('Borrador borrado.'); datos.reload(); }} />
    </div>
  );
}

const Marco = ({ html }) => <iframe title="Vista del correo" sandbox="" srcDoc={html} className="h-[65vh] w-full rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white" />;

function Editor({ inicial, d, onCerrar }) {
  const [v, setV] = useState(inicial);
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState('');
  const [html, setHtml] = useState('');
  const toast = useToast();
  const { fields, general } = errorsFrom(error, Object.keys(VACIA));
  const campo = (k) => ({ value: v[k], error: fields[k], onChange: (e) => setV({ ...v, [k]: e.target.value }) });
  const cuerpo = () => Object.fromEntries(Object.keys(VACIA).map((k) => [k, v[k] === '' ? null : v[k]]));
  // Una persona puede estar en dos públicos: la suma es un máximo.
  const alcance = useMemo(() => (v.publicos.length ? Math.min(d.audiencia.total, v.publicos.reduce((s, p) => s + d.audiencia.porPublico[p], 0)) : d.audiencia.total), [v.publicos, d]);
  const correr = async (que, tarea) => {
    setOcupado(que); setError(null);
    try { await tarea(); } catch (err) { setError(err); } finally { setOcupado(''); }
  };
  const guardar = () => correr('guardar', async () => {
    if (v.id) await patch(`/admin/correos/campanas/${v.id}`, cuerpo()); else await post('/admin/correos/campanas', cuerpo());
    toast.success('Borrador guardado. Envíate una prueba antes de confirmarla.');
    onCerrar();
  });
  const publico = (p) => setV({ ...v, publicos: v.publicos.includes(p) ? v.publicos.filter((x) => x !== p) : [...v.publicos, p] });

  return (
    <div>
      <PageHeader title={v.id ? 'Editar campaña' : 'Nueva campaña'} description="Escribe como le hablarías a una sola persona. Una idea y un botón."
        actions={<><Button variant="ghost" onClick={onCerrar}>Cancelar</Button><Button loading={ocupado === 'guardar'} onClick={guardar}>Guardar borrador</Button></>} />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); guardar(); }}>
          {general && <Alert tone="danger">{general}</Alert>}
          <Card title="A quién" description={`Llega como máximo a ${personas(alcance)}. Solo aparecen quienes aceptaron novedades y no se han dado de baja.`}>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(d.publicos).map(([k, nombre]) => <Checkbox key={k} label={nombre} description={personas(d.audiencia.porPublico[k])} checked={v.publicos.includes(k)} onChange={() => publico(k)} />)}
            </div>
            <p className="mt-3 text-sm text-[var(--aula-muted)]">Sin marcar ninguno, llega a todos.</p>
          </Card>
          <Card title="El correo">
            <div className="space-y-4">
              <TextInput label="Asunto" required maxLength={120} hint={`${v.asunto.length} de 120. En el celular se ven unos 40.`} {...campo('asunto')} />
              <TextInput label="Resumen" maxLength={160} hint="La línea gris que aparece después del asunto." {...campo('resumen')} />
              <TextInput label="Título dentro del correo" required maxLength={120} {...campo('titulo')} />
              <TextArea label="Texto" required rows={9} maxLength={5000} hint="Deja una línea en blanco entre párrafos. El saludo con el nombre se agrega solo." {...campo('texto')} />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput label="Texto del botón" required maxLength={40} placeholder="Ver el curso" {...campo('botonTexto')} />
                <TextInput label="Dirección del botón" required type="url" maxLength={500} {...campo('botonUrl')} />
              </div>
              <Select label="Imagen" placeholder="Sin imagen" options={Object.entries(d.imagenes).map(([value, label]) => ({ value, label }))} {...campo('imagen')} />
            </div>
          </Card>
        </form>
        <Card title="Cómo se ve" actions={<Button size="sm" variant="secondary" icon={Eye} loading={ocupado === 'ver'} onClick={() => correr('ver', async () => setHtml((await post('/admin/correos/campanas/vista', cuerpo())).html))}>{html ? 'Actualizar' : 'Ver el correo'}</Button>} className="xl:sticky xl:top-24">
          {html ? <Marco html={html} /> : <EmptyState icon={Mail} title="Todavía no hay vista" description="Escribe el correo y toca «Ver el correo»." />}
        </Card>
      </div>
    </div>
  );
}
