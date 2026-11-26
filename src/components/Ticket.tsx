import { contacto } from '@/data';

const lista = [
  { t: 'Sistemas de gestión', h: '#proyectos' },
  { t: 'Aplicaciones web', h: '#proyectos' },
  { t: 'Automatización de tareas', h: '#proyectos' },
  { t: 'Integraciones y APIs', h: '#proyectos' },
  { t: 'Paneles y reportes', h: '#proyectos' },
];

export default function Ticket() {
  return (
    <div className="mx-auto w-full max-w-[21rem] lg:mx-0 lg:ml-auto">
      <div className="nota">
        <span className="cinta" aria-hidden="true" />
        <p className="nota-titulo">Lo que puedo armarte:</p>
        <ul>
          {lista.map((x) => (
            <li key={x.t}>
              <a href={x.h}>
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d="M3 13c3 2 5 5 6 8 3-7 7-13 12-17" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {x.t}
              </a>
            </li>
          ))}
        </ul>
        <p className="nota-pie">
          Contame qué necesitás y lo vemos.
          <br />
          WhatsApp {contacto.telefono}
        </p>
      </div>
    </div>
  );
}
