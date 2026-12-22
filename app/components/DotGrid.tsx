"use client";

import { useEffect, useRef } from "react";

const TEAL: [number, number, number] = [77, 217, 201];   // #4DD9C9 — idle
const GOLD: [number, number, number] = [230, 201, 122];  // #E6C97A — hover

const SPACING   = 38;
const BASE_R    = 1.15;
const MAX_RADIUS = 240; // star tip reach in px

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Returns 0–1 proximity using a 4-pointed AuClair star shape.
 * Tips align with the cardinal axes (up/down/left/right).
 * k controls concavity: lower = sharper pinch at diagonals.
 */
function starProx(dx: number, dy: number, dist: number, radius: number): number {
  if (radius < 1 || dist === 0) return dist === 0 ? 1 : 0;
  const angle = Math.atan2(dy, dx);
  // |cos(2θ)|^k: 1 at 0°/90°, 0 at 45° diagonals (with a small floor)
  const starFactor = Math.max(0.10, Math.pow(Math.abs(Math.cos(2 * angle)), 0.36));
  const starRadius = radius * starFactor;
  return Math.max(0, 1 - dist / starRadius);
}

export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rawMx = 0, rawMy = 0;
    let mx = -9999, my = -9999;
    let isOver = false;
    let influence = 0;
    let raf: number;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = canvas.offsetWidth  * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    if (window.innerWidth < 768) {
      const drawStatic = () => {
        const W = canvas.offsetWidth;
        const H = canvas.offsetHeight;
        ctx.clearRect(0, 0, W, H);
        const cols = Math.ceil(W / SPACING) + 1;
        const rows = Math.ceil(H / SPACING) + 1;
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const x = col * SPACING;
            const y = row * SPACING;
            const phase = Math.sin(col * 6.7 + row * 3.9) * Math.PI;
            const w1 = Math.sin(col * 0.21 + row * 0.13 + phase * 0.15);
            const w2 = Math.sin(col * 0.14 - row * 0.09 + phase * 0.10 + 1.4);
            const wave = (w1 * 0.62 + w2 * 0.38) * 0.5 + 0.5;
            const alpha = 0.06 + wave * 0.22;
            ctx.beginPath();
            ctx.arc(x, y, BASE_R, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${TEAL[0]},${TEAL[1]},${TEAL[2]},${alpha})`;
            ctx.fill();
          }
        }
      };
      drawStatic();
      const onResizeMobile = () => { resize(); drawStatic(); };
      window.addEventListener("resize", onResizeMobile);
      return () => window.removeEventListener("resize", onResizeMobile);
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top  && e.clientY <= rect.bottom;

      if (inside) {
        rawMx = e.clientX - rect.left;
        rawMy = e.clientY - rect.top;
        if (!isOver) {
          if (influence < 0.05) { mx = rawMx; my = rawMy; }
          isOver = true;
        }
      } else {
        isOver = false;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);

    const draw = (now: number) => {
      const t = now / 1000;
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      // Influence: fast bloom on enter, slow organic dissolve on exit
      influence = isOver
        ? lerp(influence, 1,    0.055)
        : lerp(influence, 0,    0.028);

      if (isOver || influence > 0.01) {
        mx = lerp(mx, rawMx, 0.10);
        my = lerp(my, rawMy, 0.10);
      }

      const radius = MAX_RADIUS * influence;
      const cols = Math.ceil(W / SPACING) + 1;
      const rows = Math.ceil(H / SPACING) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * SPACING;
          const y = row * SPACING;

          // ── Idle wave (teal, always on) ───────────────────────────────────
          const phase = Math.sin(col * 6.7 + row * 3.9) * Math.PI;
          const w1 = Math.sin(t * 1.05 + col * 0.21 + row * 0.13 + phase * 0.15);
          const w2 = Math.sin(t * 0.52 + col * 0.14 - row * 0.09 + phase * 0.10 + 1.4);
          const wave = (w1 * 0.62 + w2 * 0.38) * 0.5 + 0.5;
          const idleAlpha = 0.06 + wave * 0.22;

          // ── Star-shaped hover influence ───────────────────────────────────
          const dx = x - mx, dy = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const prox  = starProx(dx, dy, dist, radius);
          const prox3 = prox * prox * prox; // cubic = tight elegant falloff

          // Slow calm breathing that ripples outward from cursor
          const breathe = Math.sin(t * Math.PI * 1.1 - dist * 0.012) * 0.5 + 0.5;
          const hoverIntensity = prox3 * (0.30 + breathe * 0.38) * influence;

          // ── Color: blend teal → gold as dot enters the star ──────────────
          const blend = Math.min(1, prox * influence * 1.6);
          const cr = Math.round(lerp(TEAL[0], GOLD[0], blend));
          const cg = Math.round(lerp(TEAL[1], GOLD[1], blend));
          const cb = Math.round(lerp(TEAL[2], GOLD[2], blend));

          const alpha = Math.min(1, idleAlpha + hoverIntensity);
          const dotR  = BASE_R + prox * 2.4 * influence;

          // Soft glow via canvas shadow — no hard circles
          const glowVal = prox3 * influence;
          if (glowVal > 0.05) {
            ctx.shadowColor = `rgba(${cr},${cg},${cb},${Math.min(0.9, glowVal * 0.8)})`;
            ctx.shadowBlur  = dotR * (8 + glowVal * 18);
          }

          // Core dot
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.5, dotR), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${alpha})`;
          ctx.fill();

          // Reset shadow so idle dots stay clean
          ctx.shadowColor = "transparent";
          ctx.shadowBlur  = 0;
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
