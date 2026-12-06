'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type Captura = { src: string; titulo: string; url: string; vertical?: boolean };

export default function Galeria({ capturas, nombre }: { capturas: Captura[]; nombre: string }) {
  const [i, setI] = useState(0);
  const [abierta, setAbierta] = useState(false);
  const c = capturas[i];
  const [pausa, setPausa] = useState(false);
  const [visible, setVisible] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (capturas.length < 2 || abierta || pausa || !visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % capturas.length), 3500);
    return () => clearTimeout(t);
  }, [i, abierta, pausa, visible, capturas.length]);

  useEffect(() => {
    if (!abierta) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierta(false);
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % capturas.length);
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + capturas.length) % capturas.length);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [abierta, capturas.length]);

  return (
    <div className="marco-wrap" ref={raiz} onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)} onTouchStart={() => setPausa(true)} onTouchEnd={() => setTimeout(() => setPausa(false), 6000)}>
      <div className="marco marco-galeria">
        <button type="button" className="marco-boton" onClick={() => setAbierta(true)} aria-label={`Ampliar captura: ${c.titulo}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={c.src} src={c.src} alt={`${nombre}: ${c.titulo}`} className={c.vertical ? "marco-img cambia vertical" : "marco-img cambia"} loading="lazy" />
          <span className="lupa" aria-hidden="true">Tocar para ampliar</span>
        </button>
      </div>

      {capturas.length > 1 && (
        <div className="pestanas" role="tablist" aria-label="Pantallas del sistema">
          {capturas.map((x, n) => (
            <button
              key={x.src}
              type="button"
              role="tab"
              aria-selected={n === i}
              className={n === i ? 'pestana activa' : 'pestana'}
              onClick={() => setI(n)}
            >
              {x.titulo}
            </button>
          ))}
        </div>
      )}

      {abierta && createPortal(
        <div className="visor" role="dialog" aria-modal="true" aria-label={c.titulo} onClick={() => setAbierta(false)}>
          <div className="visor-barra" onClick={(e) => e.stopPropagation()}>
            <span>{c.titulo}</span>
            <button type="button" onClick={() => setAbierta(false)}>Cerrar</button>
          </div>
          <div className="visor-scroll" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.src} alt={`${nombre}: ${c.titulo}`} />
          </div>
          {capturas.length > 1 && (
            <div className="visor-nav" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => setI((x) => (x - 1 + capturas.length) % capturas.length)}>Anterior</button>
              <button type="button" onClick={() => setI((x) => (x + 1) % capturas.length)}>Siguiente</button>
            </div>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}
