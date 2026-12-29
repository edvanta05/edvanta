/** HTML de bloques de Studio ya armado y saneado por la API (api/lib/clase-publica.js), con sus estilos. */
import '../../styles/studio-documento.css';

export default function HtmlDeStudio({ html }) {
  // eslint-disable-next-line react/no-danger
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
