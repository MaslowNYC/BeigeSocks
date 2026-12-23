import React, { useEffect, useRef } from 'react';

// A field of small tiles behind the home page photos. In etch mode (the home
// page) a tile flipped by the pointer stays flipped, like an Etch A Sketch,
// until something dispatches the "beigesocks:shake" event. Otherwise, when the
// pointer (or a finger) passes over a tile, it flips over to show the sweatband stripe, then
// flips back a moment later. A few tiles also flip on their own now and then,
// so phones see it without touching. Turned off for "reduce motion".

const TILE = 17; // px, including the gap
const GAP = 2;
const HOLD_MS = 360; // how long a tile stays flipped
const SPEED = 7; // flip-open speed, radians per second
const CLOSE_SPEED = SPEED / 0.4; // flipping back takes 60% less time

const SOCK = '#EEE4D2';
const CREAM = '#FFFBF3';
const RED = '#D8401F';

function drawTile(ctx, x, y, size, angle) {
  // angle 0 = front (sock), PI = back (stripe). Flip around the vertical axis.
  const scale = Math.abs(Math.cos(angle));
  const w = Math.max(size * scale, 0.5);
  const left = x + (size - w) / 2;
  const showBack = angle > Math.PI / 2;
  const r = Math.min(2.5, w / 2);

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(left, y, w, size, r);
  ctx.clip();
  if (showBack) {
    ctx.fillStyle = CREAM;
    ctx.fillRect(left, y, w, size);
    ctx.fillStyle = RED;
    ctx.fillRect(left, y + size * 0.22, w, size * 0.16);
    ctx.fillRect(left, y + size * 0.62, w, size * 0.16);
  } else {
    ctx.fillStyle = SOCK;
    ctx.fillRect(left, y, w, size);
  }
  ctx.restore();
}

export const SHAKE_EVENT = 'beigesocks:shake';

function FlipTiles({ etch = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cols = 0;
    let rows = 0;
    let tiles = [];
    let raf = 0;
    let last = performance.now();
    let nextIdle = last + 1200;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / TILE) + 1;
      rows = Math.ceil(h / TILE) + 1;
      tiles = Array.from({ length: cols * rows }, () => ({ angle: 0, target: 0, until: 0 }));
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          drawTile(ctx, c * TILE + GAP / 2, r * TILE + GAP / 2, TILE - GAP, tiles[r * cols + c].angle);
        }
      }
    };

    // Flip only the tile under the pointer. Fast moves skip over tiles, so
    // walk the line from the last position and flip every tile along it.
    let lastX = null;
    let lastY = null;

    const flipOne = (px, py, now) => {
      const c = Math.floor(px / TILE);
      const r = Math.floor(py / TILE);
      if (c < 0 || r < 0 || c >= cols || r >= rows) return;
      const t = tiles[r * cols + c];
      t.target = Math.PI;
      t.until = etch ? Infinity : now + HOLD_MS;
    };

    const flipAt = (px, py, now, isDown) => {
      if (lastX === null || isDown) {
        flipOne(px, py, now);
      } else {
        const steps = Math.max(1, Math.ceil(Math.hypot(px - lastX, py - lastY) / (TILE / 2)));
        for (let i = 1; i <= steps; i += 1) {
          flipOne(lastX + ((px - lastX) * i) / steps, lastY + ((py - lastY) * i) / steps, now);
        }
      }
      lastX = px;
      lastY = py;
      start();
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!etch && now > nextIdle && tiles.length) {
        const t = tiles[Math.floor(Math.random() * tiles.length)];
        t.target = Math.PI;
        t.until = now + HOLD_MS;
        nextIdle = now + 600 + Math.random() * 1400;
      }

      for (const t of tiles) {
        if (t.target === Math.PI && now > t.until) t.target = 0;
        if (t.angle !== t.target) {
          t.angle = t.angle < t.target
            ? Math.min(t.target, t.angle + SPEED * dt)
            : Math.max(t.target, t.angle - CLOSE_SPEED * dt);
        }
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onShake = () => {
      for (const t of tiles) {
        t.target = 0;
        t.until = 0;
      }
      lastX = null;
      lastY = null;
      start();
    };

    const onMove = (e) => flipAt(e.clientX, e.clientY, performance.now(), e.type === 'pointerdown');
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        start();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onMove, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      window.addEventListener(SHAKE_EVENT, onShake);
      start();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener(SHAKE_EVENT, onShake);
    };
  }, [etch]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}

export default FlipTiles;
