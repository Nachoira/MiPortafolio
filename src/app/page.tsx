import fs from 'node:fs';
import path from 'node:path';
import Icono from '@/components/Icono';
import Marco from '@/components/Marco';
import Tecnologias from '@/components/Tecnologias';
import Ticket from '@/components/Ticket';
import { contacto, pasos, proyectos } from '@/data';

function Flecha() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Externo() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3h7v7M13 3 4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function WhatsApp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.9.9-3-.2-.31a8.2 8.2 0 1 1 6.88 3.74Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.66.3-.23.25-.87.85-.87 2.07s.9 2.4 1.01 2.57c.12.16 1.76 2.7 4.27 3.78 1.58.68 2.2.74 2.99.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

const trayectoria = [
  { cuando: '2026 - presente', donde: 'Desarrollador web freelance', que: 'Software a medida para empresas de Concepción, Tucumán.' },
  { cuando: 'Egreso previsto 2027', donde: 'Universidad Santo Tomás de Aquino', que: 'Tecnicatura en Desarrollo y Calidad de Software. Estudiante avanzado, 3 materias restantes.' },
  { cuando: 'Título obtenido', donde: 'Maestro Mayor de Obras', que: 'Formación técnica previa.' },
];

function buscarFoto(): string | null {
  for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
    if (fs.existsSync(path.join(process.cwd(), 'public', `foto.${ext}`))) return `/foto.${ext}`;
  }
  return null;
}

export default function Home() {
  const foto = buscarFoto();
  return (
    <main>
      {/* ---------- Barra ---------- */}
      <div className="contenedor">
        <nav className="barra" aria-label="Principal">
          <a href="#inicio" className="barra-logo">Ignacio Iramain</a>
          <ul>
            <li><a href="#proyectos">Proyectos</a></li>
            <li className="hidden sm:block"><a href="#tecnologias">Tecnologías</a></li>
            <li className="hidden sm:block"><a href="#proceso">Proceso</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </nav>
      </div>

      {/* ---------- Portada partida en dos ---------- */}
      <header id="inicio" className="contenedor pt-3">
        <div className="portada-grid">
          <section className="panel panel-azul">
            <p className="sello">Concepción, Tucumán</p>
            <h1 className="h1">
              Software a medida para tu empresa
            </h1>
            <p className="mt-5 max-w-md text-lg text-white/85">
              Desarrollo el software que tu empresa necesita, sea del rubro que sea: sistemas internos, aplicaciones web, automatizaciones e integraciones. Lo adapto a cómo trabaja tu equipo, no al revés.
            </p>
            <ul className="servicios">
              <li>Sistemas de gestión</li>
              <li>Aplicaciones web</li>
              <li>Automatización</li>
              <li>Integraciones y APIs</li>
              <li>Paneles y reportes</li>
            </ul>
          </section>

          <section className="panel panel-blanco">
            <h2 className="h2">Mirá mis proyectos, contame qué necesitás y te lo presupuesto sin costo.</h2>
            <p className="mt-4 text-[#3d4f78]">
              Primero charlamos, después ves una primera versión funcionando. Sin compromiso.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#proyectos" className="btn btn-azul">
                Ver proyectos <Flecha />
              </a>
              <a href={contacto.whatsapp} className="btn btn-wsp">
                <WhatsApp /> Contame qué necesitás
              </a>
            </div>
            <ul className="mini-links">
              <li><a href={contacto.cvPrincipal} target="_blank" rel="noopener noreferrer">CV</a></li>
              <li><a href={contacto.cvTecnico} target="_blank" rel="noopener noreferrer">CV técnico</a></li>
              <li><a href={contacto.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </section>
        </div>
      </header>

      {/* ---------- Proyectos ---------- */}
      <section id="proyectos" className="contenedor seccion scroll-mt-4">
        <h2 className="h2-seccion">Proyectos funcionando</h2>
        <p className="sub-seccion">
          Proyectos que desarrollé para clientes reales, desde el relevamiento hasta dejarlos online. Podés ver la web pública de cada uno; los paneles de administración que aparecen en las capturas son privados de cada cliente.
        </p>

        <div className="mt-10 space-y-8">
          {proyectos.map((p) => (
            <article key={p.id} id={p.id} className="ficha-proyecto scroll-mt-6">
              <div>
                <p className="etiqueta-cliente">{p.etiqueta}</p>
                <h3 className="ficha-titulo">{p.nombre}</h3>
                <p className="mt-1 text-[#3d4f78]">{p.tipo}</p>

                <h4 className="ficha-sub">El problema</h4>
                <p>{p.problema}</p>
                <h4 className="ficha-sub">Qué resuelve</h4>
                <p>{p.solucion}</p>

                <ul className="mt-4 space-y-2">
                  {p.puntos.map((punto) => (
                    <li key={punto} className="flex gap-3">
                      <span className="mt-[0.65rem] h-2 w-2 shrink-0 rounded-full bg-[#1f4fd8]" aria-hidden="true" />
                      <span>{punto}</span>
                    </li>
                  ))}
                </ul>

                <ul className="chips" aria-label="Tecnologías">
                  {p.stack.map((t) => (
                    <li key={t}>
                      <Icono nombre={t} />
                      {t}
                    </li>
                  ))}
                </ul>

                {p.link && (
                  <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-azul mt-7">
                    {p.link.texto} <Externo />
                  </a>
                )}
              </div>
              <Marco id={p.id} nombre={p.nombre} href={p.link?.href ?? '#'} capturas={p.capturas} />
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Tecnologías ---------- */}
      <section id="tecnologias" className="contenedor seccion scroll-mt-4">
        <div className="panel panel-blanco !p-6 sm:!p-10">
          <h2 className="h2-seccion">Con qué trabajo</h2>
          <p className="sub-seccion">Las herramientas que uso en los proyectos de arriba.</p>
          <div className="mt-8">
            <Tecnologias />
          </div>
        </div>
      </section>

      {/* ---------- Proceso ---------- */}
      <section id="proceso" className="contenedor seccion scroll-mt-4">
        <h2 className="h2-seccion">Cómo trabajo</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map((paso, i) => (
            <li key={paso.titulo} className="paso">
              <span className="paso-num">{i + 1}</span>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Trayectoria ---------- */}
      <section id="trayectoria" className="contenedor seccion scroll-mt-4">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="h2-seccion">Trayectoria</h2>
            <div className="mt-8 space-y-4">
              {trayectoria.map((e) => (
                <div key={e.donde} className="tarjeta-fila">
                  <span className="tarjeta-fecha">{e.cuando}</span>
                  <div>
                    <h3>{e.donde}</h3>
                    <p>{e.que}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {foto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={foto} alt="Ignacio Iramain" className="foto" />
          )}
        </div>
      </section>

      {/* ---------- Contacto ---------- */}
      <section id="contacto" className="contenedor seccion pb-16 scroll-mt-4">
        <div className="panel panel-azul grid items-center gap-10 lg:grid-cols-[1.2fr_auto]">
          <div>
            <h2 className="h2 max-w-xl">¿Tu empresa necesita software?</h2>
            <p className="mt-4 max-w-lg text-lg text-white/85">
              Contame qué proceso querés ordenar, automatizar o crear, y vemos cómo resolverlo. El presupuesto no tiene costo.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={contacto.whatsapp} className="btn btn-wsp">
                <WhatsApp /> Escribime por WhatsApp
              </a>
              <a href={`mailto:${contacto.email}`} className="btn btn-claro">Enviar un email</a>
            </div>
            <p className="mt-8 text-sm text-white/65">
              {contacto.nombre}. Concepción, Tucumán, Argentina. {contacto.email}
            </p>
          </div>
          <Ticket />
        </div>
      </section>
    </main>
  );
}
