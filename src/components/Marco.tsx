import Galeria from './Galeria';
import Pantalla from './Pantalla';

type Captura = { src: string; titulo: string; url: string };

export default function Marco({ id, nombre, href, capturas }: { id: string; nombre: string; href: string; capturas: Captura[] }) {
  if (capturas.length > 0) return <Galeria capturas={capturas} nombre={nombre} />;
  return (
    <div className="marco-wrap">
      <a href={href} target="_blank" rel="noopener noreferrer" className="marco" aria-label={`Abrir ${nombre}`}>
        <span className="marco-barra" aria-hidden="true">
          <i /><i /><i />
          <em>{href.replace('https://', '')}</em>
        </span>
        <span className="marco-vacio">Captura pendiente</span>
      </a>
      <Pantalla tipo={id} />
    </div>
  );
}
