'use client';

import { useEffect, useRef, useState } from 'react';

/* Pantallitas de ejemplo: muestran qué hace cada sistema. Los datos son ilustrativos. */

function useVisible() {
  const ref = useRef<HTMLDivElement>(null);
  const [vivo, setVivo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVivo(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVivo(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, vivo };
}

function Chat() {
  const msgs: { de: 'c' | 'b'; t: string }[] = [
    { de: 'c', t: '¿Tienen cargador tipo C?' },
    { de: 'b', t: 'Sí, hay 3 modelos. Te paso precios y fotos.' },
    { de: 'c', t: 'Dale, el de 20W' },
    { de: 'b', t: 'Listo, anotado. ¿Retirás hoy o te lo mandamos?' },
  ];
  return (
    <div className="pant-chat" aria-label="Ejemplo de conversación con el bot">
      {msgs.map((m, i) => (
        <p
          key={i}
          className={m.de === 'c' ? 'burbuja cliente' : 'burbuja bot'}
          style={{ ['--i' as string]: i }}
        >
          {m.t}
        </p>
      ))}
    </div>
  );
}

function Turnos() {
  const [sel, setSel] = useState('11:00');
  const horas = [
    { h: '09:00', e: 'ocupado' },
    { h: '10:30', e: 'libre' },
    { h: '11:00', e: 'libre' },
    { h: '15:00', e: 'libre' },
    { h: '16:30', e: 'ocupado' },
    { h: '17:00', e: 'libre' },
  ];
  return (
    <div className="pant-turnos" aria-label="Ejemplo de selección de turno">
      <p className="pant-titulo">Jueves, elegí tu horario</p>
      <div className="horas">
        {horas.map((x) =>
          x.e === 'ocupado' ? (
            <span key={x.h} className="hora ocupado">{x.h}</span>
          ) : (
            <button
              key={x.h}
              type="button"
              aria-pressed={sel === x.h}
              onClick={() => setSel(x.h)}
              className={`hora libre ${sel === x.h ? 'elegido' : ''}`}
            >
              {x.h}
            </button>
          ),
        )}
      </div>
      <p className="confirma">Pediste las {sel}. El taller lo confirma y te avisa.</p>
    </div>
  );
}

function Pedidos() {
  const nombres = ['Pendiente', 'En camino', 'Entregado'];
  const [est, setEst] = useState<Record<string, number>>({ '#112': 0, '#111': 1, '#109': 1, '#110': 2 });
  const avanzar = (id: string) =>
    setEst((e) => ({ ...e, [id]: (e[id] + 1) % 3 }));
  return (
    <div className="pant-pedidos" aria-label="Ejemplo de panel de pedidos">
      {nombres.map((n, c) => (
        <div key={n} className="col">
          <p className="pant-titulo">{n}</p>
          {Object.keys(est)
            .filter((id) => est[id] === c)
            .map((id) => (
              <button key={id} type="button" className="pedido" onClick={() => avanzar(id)} title="Cambiar de estado">
                {id}
              </button>
            ))}
        </div>
      ))}
    </div>
  );
}

export default function Pantalla({ tipo }: { tipo: string }) {
  const { ref, vivo } = useVisible();
  return (
    <div ref={ref} className={`pantalla ${vivo ? 'vivo' : ''}`}>
      {tipo === 'concepcion' && <Chat />}
      {tipo === 'eloso' && <Turnos />}
      {tipo === 'pedidos' && <Pedidos />}
      <p className="pant-nota">Ejemplo ilustrativo: tocalo.</p>
    </div>
  );
}
