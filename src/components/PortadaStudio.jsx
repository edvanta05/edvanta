import { portadaVisible } from '../data/portadas';
import { useEffect, useState } from 'react';
import { portadasPublicadas } from '../lib/contenidoStudio';

export default function PortadaStudio({ src, alt, onError, ...props }) {
  const guia = /^\/img\/portadas\/([a-z0-9-]+?)(?:-400)?\.webp$/.exec(src)?.[1];
  const ebook = /^\/img\/ebooks\/([a-z0-9-]+)\.webp$/.exec(src)?.[1];
  const clave = ebook ? '/ebooks/' + ebook : guia && !guia.startsWith('kit-') ? '/guia/' + guia : null;
  const [cambio, cambiar] = useState(null);
  useEffect(() => {
    if (!clave) return undefined;
    let activa = true;
    portadasPublicadas().then(mapa => {
      if (activa) cambiar({ clave, url: mapa.get(clave) });
    }).catch(() => {}); // La copia estática ya está visible.
    return () => { activa = false; };
  }, [clave]);
  const nueva = cambio?.clave === clave && cambio?.url;
  return <img {...props} alt={alt} src={nueva || portadaVisible(src)} onError={nueva ? () => cambiar(null) : onError} />;
}
