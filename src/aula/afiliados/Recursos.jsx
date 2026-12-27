/** Recursos: el texto para cada red y la imagen con QR de uno de tus enlaces. */
import { useEffect, useMemo, useState } from 'react';
import { Link } from '../navegacion';
import { useSearchParams } from 'react-router-dom';
import { Copy, Download, ImageDown, Link2, Plus } from 'lucide-react';
import { apiUrl } from '../../config/api';
import { ESCUELAS } from '../../data/edvanta/escuelas';
import { get } from '../api';
import { useAsync } from '../hooks';
import { Button } from '../ui/Button';
import { Select, TextArea } from '../ui/Form';
import { Card } from '../ui/Page';
import { EmptyState, ErrorState, LoadingBlock } from '../ui/States';
import { Segmented } from '../ui/Tabs';
import { useToast } from '../ui/Toast';
import { CANALES, SITIOS, deEscuela, nombreCanal, respaldoGrande, textoPara } from './datos';
import { traerProductos } from './productos';

const CON_TEXTO = CANALES.filter((c) => c.value !== 'otro');
const ETIQUETA = { curso: 'Curso de Edvanta', ebook: 'Ebook de Edvanta', guia: 'Guía de Edvanta' };
const APOYO = { curso: 'La primera unidad es gratis. Escanea el código.', ebook: 'Mira unas páginas de muestra. Escanea el código.', guia: 'Mira qué incluye. Escanea el código.' };

export function Recursos() {
  const consulta = useAsync(({ signal }) => Promise.all([get('/afiliados/enlaces', { signal }), traerProductos()]).then(([e, p]) => ({ enlaces: e.enlaces.filter((x) => !x.archivado), productos: p })), []);
  const [params, setParams] = useSearchParams();
  const d = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!d) return <LoadingBlock rows={5} label="Preparando tus recursos" />;
  if (!d.enlaces.length) return <EmptyState icon={Link2} title="Primero crea un enlace" description="Aquí tendrás el texto para cada red y una imagen con código QR, listos para publicar con tu enlace." action={<Button to="/aula/afiliados/crear" icon={Plus}>Crear enlace</Button>} />;
  const enlace = d.enlaces.find((e) => String(e.id) === params.get('enlace')) || d.enlaces[0];
  const producto = [...d.productos, ...SITIOS, ...ESCUELAS.map(deEscuela)].find((p) => p.destino === enlace.destino.split(/[?#]/)[0]);
  return (
    <div className="space-y-6">
      <Select label="Enlace" value={String(enlace.id)} onChange={(e) => setParams({ enlace: e.target.value }, { replace: true })} className="max-w-xl"
        options={d.enlaces.map((e) => ({ value: String(e.id), label: `${e.nombre}${nombreCanal(e.canal) ? ` · ${nombreCanal(e.canal)}` : ''}` }))} />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Textos key={`t${enlace.id}`} enlace={{ ...enlace, producto: producto?.nombre, tipo: producto?.tipo }} />
        <Imagen key={`i${enlace.id}`} enlace={enlace} producto={producto} />
      </div>
      <Card title="Para vender más">
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>Crea un enlace para cada red. En <Link className="font-semibold text-[var(--aula-primary)] underline" to="/aula/afiliados/enlaces">Mis enlaces</Link> verás cuál trae más clics y ventas.</li>
          <li>Muestra algo concreto: una clase gratis que te sirvió, una página de muestra o un caso clínico resuelto.</li>
          <li>Di para quién es y qué problema resuelve. No prometas empleo, homologaciones ni resultados de salud.</li>
          <li>Conserva siempre el aviso de afiliado.</li>
        </ul>
      </Card>
    </div>
  );
}

function Textos({ enlace }) {
  const [canal, setCanal] = useState(CON_TEXTO.some((c) => c.value === enlace.canal) ? enlace.canal : 'whatsapp');
  const [editado, setEditado] = useState({});
  const toast = useToast();
  const texto = editado[canal] ?? textoPara(enlace, canal);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); toast.success('Texto copiado.'); } catch { toast.error('El navegador no dejó copiar. Selecciona el texto y cópialo.'); }
  };
  return (
    <Card title="Texto para publicar" description="Ajústalo con tus palabras antes de compartirlo.">
      <div className="flex flex-col gap-4">
        <Select label="Red" value={canal} onChange={(e) => setCanal(e.target.value)} options={CON_TEXTO} />
        <TextArea label={canal === 'web' ? 'Código para tu sitio web' : 'Texto'} rows={11} value={texto} onChange={(e) => setEditado({ ...editado, [canal]: e.target.value })}
          hint={['instagram', 'tiktok'].includes(canal) ? 'En las publicaciones de esta red los enlaces no se abren: pon el tuyo en tu perfil.' : undefined} />
        <div><Button icon={Copy} onClick={copiar}>Copiar texto</Button></div>
      </div>
    </Card>
  );
}

function Imagen({ enlace, producto }) {
  const [formato, setFormato] = useState('publicacion');
  const [pieza, setPieza] = useState(null);
  const [creando, setCreando] = useState(false);
  const toast = useToast();
  useEffect(() => () => { if (pieza) URL.revokeObjectURL(pieza.src); }, [pieza]);
  const datos = useMemo(() => {
    const p = producto || { tipo: 'sitio' };
    const foto = p.portada?.startsWith('/api/') ? apiUrl(p.portada) : p.portada;
    return {
      url: enlace.url, titulo: producto && enlace.destino !== '/' ? producto.nombre : 'Educación farmacéutica con Edvanta', etiqueta: ETIQUETA[p.tipo] || 'Edvanta',
      apoyo: APOYO[p.tipo] || 'Escanea el código para conocerla.', fotos: [foto, respaldoGrande(p)], entera: ['ebook', 'guia'].includes(p.tipo),
    };
  }, [enlace, producto]);
  const crear = async (f = formato) => {
    setCreando(true);
    try {
      const { dibujarPieza } = await import('./pieza');
      setPieza({ formato: f, src: URL.createObjectURL(await dibujarPieza({ ...datos, formato: f })) });
    } catch { toast.error('No pudimos crear la imagen. Intenta de nuevo.'); } finally { setCreando(false); }
  };
  return (
    <Card title="Imagen con tu código QR" description="Lista para publicar, imprimir o proyectar en una charla.">
      <div className="flex flex-col items-start gap-4">
        <Segmented label="Formato" value={formato} onChange={(f) => { setFormato(f); if (pieza) crear(f); }} options={[{ value: 'publicacion', label: 'Publicación' }, { value: 'historia', label: 'Historia' }]} />
        {pieza && <img src={pieza.src} alt={`Imagen para publicar: ${datos.titulo}, con el código QR de tu enlace`} className="w-full max-w-[300px] rounded-[var(--aula-radius)] border border-[var(--aula-border)]" />}
        {pieza ? <Button icon={Download} href={pieza.src} download={`edvanta-${enlace.codigo}-${pieza.formato}.png`}>Descargar imagen</Button> : <Button icon={ImageDown} loading={creando} onClick={() => crear()}>Crear imagen</Button>}
      </div>
    </Card>
  );
}
