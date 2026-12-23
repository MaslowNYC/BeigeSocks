import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import FlipTiles, { SHAKE_EVENT } from '@/components/FlipTiles';

// The home page is an Etch A Sketch: move the mouse (or a finger) to draw
// sweatband stripes, hit Shake to erase. The two photos drift around on top.

const PHOTOS = [
  { src: '/Snail.JPG', alt: 'Snail wearing a sweatband' },
  {
    src: '/Pigeon.JPG',
    alt: 'Pigeon with a sweatband and a basketball',
    to: '/trips',
    label: 'Trips',
  },
];

const DRIFT = 28; // px per second

function photoSize() {
  // About 2 inches on a laptop screen, smaller on a phone.
  return window.innerWidth < 640 ? 128 : 192;
}

function useFloating(count) {
  const refs = useRef([]);
  const hovered = useRef([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let size = photoSize();
    const bodies = Array.from({ length: count }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      return {
        x: (window.innerWidth - size) * (i === 0 ? 0.2 : 0.65),
        y: (window.innerHeight - size) * (i === 0 ? 0.3 : 0.55),
        vx: Math.cos(angle) * DRIFT,
        vy: Math.sin(angle) * DRIFT,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const place = (t) => {
      bodies.forEach((b, i) => {
        const el = refs.current[i];
        if (!el) return;
        const bob = Math.sin(t / 900 + b.phase);
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.transform = `translate(${b.x}px, ${b.y + bob * 6}px) rotate(${bob * 3}deg)`;
      });
    };

    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const maxX = window.innerWidth - size;
      const maxY = window.innerHeight - size;
      bodies.forEach((b, i) => {
        if (hovered.current[i]) return; // hold still so it's easy to click
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.x < 0 || b.x > maxX) { b.vx *= -1; b.x = Math.min(Math.max(b.x, 0), maxX); }
        if (b.y < 0 || b.y > maxY) { b.vy *= -1; b.y = Math.min(Math.max(b.y, 0), maxY); }
      });
      place(now);
      raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      size = photoSize();
      place(performance.now());
    };

    place(last);
    if (!reduce) raf = requestAnimationFrame(tick);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [count]);

  const bind = (i) => ({
    ref: (el) => { refs.current[i] = el; },
    onPointerEnter: () => { hovered.current[i] = true; },
    onPointerLeave: () => { hovered.current[i] = false; },
  });

  return bind;
}

function HomePage() {
  const bind = useFloating(PHOTOS.length);
  const [shaking, setShaking] = useState(false);

  const shake = () => {
    window.dispatchEvent(new Event(SHAKE_EVENT));
    setShaking(true);
    setTimeout(() => setShaking(false), 600);
  };

  const card = 'absolute left-0 top-0 block overflow-hidden rounded-2xl border-2 border-[#FFFBF3] shadow-lg will-change-transform';

  return (
    <>
      <Helmet>
        <title>BeigeSocks</title>
        <meta name="description" content="A snail and a pigeon who plays ball." />
      </Helmet>

      <div className={`fixed inset-0 overflow-hidden touch-none ${shaking ? 'animate-etch-shake' : ''}`}>
        <FlipTiles etch />

        {PHOTOS.map((p, i) => {
          const img = <img src={p.src} alt={p.alt} draggable="false" className="h-full w-full object-cover" />;
          return p.to ? (
            <Link key={p.src} to={p.to} aria-label={p.label} className={`${card} z-10 group`} {...bind(i)}>
              {img}
              <span className="sweatband absolute inset-x-0 top-0 h-2" aria-hidden="true" />
              <span className="band-pill absolute bottom-2 left-1/2 -translate-x-1/2 !px-3 !py-1 text-xs">
                {p.label}
              </span>
            </Link>
          ) : (
            <div key={p.src} className={`${card} z-10`} {...bind(i)}>
              {img}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={shake}
        className="band-pill fixed bottom-4 left-1/2 z-20 -translate-x-1/2 hover:-translate-y-0.5 transition-transform"
      >
        Shake to erase
      </button>
    </>
  );
}

export default HomePage;
