"use client";

import { useRef, useState, useEffect } from "react";

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number
) {
  const r = h / 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y,     x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x,     y + h, r);
  ctx.arcTo(x,     y + h, x,     y,     r);
  ctx.arcTo(x,     y,     x + w, y,     r);
  ctx.closePath();
}

export default function PeelBadge() {
  const wrapRef   = useRef<HTMLDivElement>(null);
  const sizerRef  = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone]     = useState(false);
  const [cursor, setCursor] = useState<"grab" | "grabbing">("grab");

  const peelR     = useRef(0);
  const targetR   = useRef(0);
  const peelAngle = useRef(Math.PI); // default: leftward drag
  const dragging  = useRef(false);
  const hoverOn   = useRef(false);
  const startMX   = useRef(0);
  const startMY   = useRef(0);
  const startPeel = useRef(0);
  const doneFlag  = useRef(false);
  const rafId     = useRef<number | undefined>(undefined);

  const draw = () => {
    const canvas = canvasRef.current;
    const sizer  = sizerRef.current;
    if (!canvas || !sizer) return;

    const W   = sizer.offsetWidth;
    const H   = sizer.offsetHeight;
    const dpr = window.devicePixelRatio || 1;

    if (canvas.width !== Math.round(W * dpr)) {
      canvas.width  = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width  = `${W}px`;
      canvas.style.height = `${H}px`;
    }

    const ctx = canvas.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const p   = peelR.current;
    const ang = peelAngle.current;

    // Drag direction unit vector
    const ddx =  Math.cos(ang);
    const ddy =  Math.sin(ang);
    // Perpendicular to drag
    const ppx = -ddy;
    const ppy =  ddx;

    const cx  = W / 2;
    const cy  = H / 2;
    const BIG = Math.max(W, H) * 6;

    // Badge half-span along drag axis and perpendicular axis
    const halfSpan = Math.abs(ddx) * W / 2 + Math.abs(ddy) * H / 2;
    const halfPerp = Math.abs(ppx) * W / 2 + Math.abs(ppy) * H / 2;
    const perpExtent = halfPerp * 2;

    // Fold line position:
    //   p=0 → fold at trailing edge (opposite to drag) → silver covers everything
    //   p=1 → fold at leading edge (in drag direction)  → silver covers nothing
    const foldPx = cx + ddx * halfSpan * (2 * p - 1);
    const foldPy = cy + ddy * halfSpan * (2 * p - 1);

    // Peel distance in pixels
    const peelW = 2 * halfSpan * p;

    /* ── silver sticker face ───────────────────────────────────
       Stuck region: points in +dragDir from the fold line.
       At p=0, fold is at trailing edge → entire badge is in +dragDir = fully stuck.
    ─────────────────────────────────────────────────────────── */
    ctx.save();
    ctx.beginPath();
    // Half-plane: fold line extended along perp, then pushed into +dragDir
    ctx.moveTo(foldPx + ppx * BIG,           foldPy + ppy * BIG);
    ctx.lineTo(foldPx - ppx * BIG,           foldPy - ppy * BIG);
    ctx.lineTo(foldPx - ppx * BIG + ddx * BIG, foldPy - ppy * BIG + ddy * BIG);
    ctx.lineTo(foldPx + ppx * BIG + ddx * BIG, foldPy + ppy * BIG + ddy * BIG);
    ctx.closePath();
    ctx.clip();

    // Silver metallic gradient
    const sg = ctx.createLinearGradient(0, 0, W, 0);
    sg.addColorStop(0,    "#F0F0F0");
    sg.addColorStop(0.18, "#C2C2C2");
    sg.addColorStop(0.40, "#F6F6F6");
    sg.addColorStop(0.63, "#B0B0B0");
    sg.addColorStop(0.83, "#DCDCDC");
    sg.addColorStop(1,    "#F0F0F0");
    drawPill(ctx, 0, 0, W, H);
    ctx.fillStyle = sg;
    ctx.fill();

    // Top-edge highlight
    const hl = ctx.createLinearGradient(0, 0, 0, H);
    hl.addColorStop(0,   "rgba(255,255,255,0.55)");
    hl.addColorStop(0.4, "rgba(255,255,255,0)");
    drawPill(ctx, 0, 0, W, H);
    ctx.fillStyle = hl;
    ctx.fill();

    // Sticker text
    ctx.font         = `600 13px Inter, system-ui, sans-serif`;
    ctx.fillStyle    = "#18182A";
    ctx.textBaseline = "middle";
    ctx.textAlign    = "center";
    ctx.fillText("Coming Soon 2026", W / 2, H / 2);

    ctx.restore();

    /* ── cylindrical curl ──────────────────────────────────── */
    if (p > 0.004) {
      const R = Math.max(5, Math.min(24, peelW * 0.28));
      const N = 30;

      // Shadow on the revealed side (-dragDir from fold)
      const shadowLen = Math.min(54, peelW + 6);
      const shadowGrad = ctx.createLinearGradient(
        foldPx, foldPy,
        foldPx - ddx * shadowLen, foldPy - ddy * shadowLen
      );
      shadowGrad.addColorStop(0,   "rgba(0,0,0,0.30)");
      shadowGrad.addColorStop(0.5, "rgba(0,0,0,0.10)");
      shadowGrad.addColorStop(1,   "rgba(0,0,0,0)");

      ctx.save();
      ctx.beginPath();
      // Clip shadow to revealed region (-dragDir side of fold)
      ctx.moveTo(foldPx + ppx * BIG,            foldPy + ppy * BIG);
      ctx.lineTo(foldPx - ppx * BIG,            foldPy - ppy * BIG);
      ctx.lineTo(foldPx - ppx * BIG - ddx * BIG, foldPy - ppy * BIG - ddy * BIG);
      ctx.lineTo(foldPx + ppx * BIG - ddx * BIG, foldPy + ppy * BIG - ddy * BIG);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = shadowGrad;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Curl strips — the peeled flap curls in +dragDir, lying on top of the stuck face
      for (let i = 0; i < N; i++) {
        const t0 = i       / N;
        const t1 = (i + 1) / N;

        const d0 = t0 * peelW;
        const d1 = t1 * peelW;

        // Wrap angle on imaginary cylinder
        const a0 = Math.min(d0 / R, Math.PI);
        const a1 = Math.min(d1 / R, Math.PI);

        // Screen offset along drag axis (fold → curl sweeps into +dragDir)
        const off0 = R * Math.sin(a0);
        const off1 = R * Math.sin(a1);

        const lx0 = foldPx + ddx * off0;
        const ly0 = foldPy + ddy * off0;
        const lx1 = foldPx + ddx * off1;
        const ly1 = foldPy + ddy * off1;

        // Height foreshortening
        const c0 = Math.cos(a0);
        const c1 = Math.cos(a1);
        const sh0 = perpExtent * Math.abs(c0);
        const sh1 = perpExtent * Math.abs(c1);

        // Front face (c>0): silver sheen; back face (c<0): dark adhesive
        let fill: string;
        if (c0 >= 0) {
          const vv = Math.min(248, Math.round(78 + c0 * 178));
          fill = `rgb(${vv},${vv},${vv})`;
        } else {
          const v = Math.round((-c0) * 32);
          fill = `rgb(${v},${v},${v})`;
        }

        const q0a = { x: lx0 + ppx * (-sh0 / 2), y: ly0 + ppy * (-sh0 / 2) };
        const q0b = { x: lx0 + ppx * ( sh0 / 2), y: ly0 + ppy * ( sh0 / 2) };
        const q1a = { x: lx1 + ppx * (-sh1 / 2), y: ly1 + ppy * (-sh1 / 2) };
        const q1b = { x: lx1 + ppx * ( sh1 / 2), y: ly1 + ppy * ( sh1 / 2) };

        ctx.beginPath();
        ctx.moveTo(q0a.x, q0a.y);
        ctx.lineTo(q1a.x, q1a.y);
        ctx.lineTo(q1b.x, q1b.y);
        ctx.lineTo(q0b.x, q0b.y);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
      }
    }
  };

  /* ── rAF loop ──────────────────────────────────────────────── */
  useEffect(() => {
    const tick = () => {
      if (!dragging.current) {
        peelR.current += (targetR.current - peelR.current) * 0.11;
        if (Math.abs(peelR.current - targetR.current) < 0.002) {
          peelR.current = targetR.current;
          if (targetR.current === 1 && !doneFlag.current) {
            doneFlag.current = true;
            setDone(true);
          }
        }
      }
      draw();
      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);
    return () => { if (rafId.current) cancelAnimationFrame(rafId.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── global pointer events ─────────────────────────────────── */
  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const curX = "touches" in e
        ? (e as TouchEvent).touches[0].clientX
        : (e as MouseEvent).clientX;
      const curY = "touches" in e
        ? (e as TouchEvent).touches[0].clientY
        : (e as MouseEvent).clientY;

      const ddx = curX - startMX.current;
      const ddy = curY - startMY.current;
      const dist = Math.sqrt(ddx * ddx + ddy * ddy);

      const sizer = sizerRef.current;
      const W = sizer?.offsetWidth  ?? 200;
      const H = sizer?.offsetHeight ?? 40;
      const diag = Math.sqrt(W * W + H * H);

      if (dist > 4) {
        peelAngle.current = Math.atan2(ddy, ddx);
      }

      peelR.current = Math.max(0, Math.min(1, startPeel.current + dist / diag));
    };

    const onUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      setCursor("grab");
      targetR.current = peelR.current >= 0.42 ? 1 : (hoverOn.current ? 0.08 : 0);
    };

    window.addEventListener("mousemove",  onMove);
    window.addEventListener("mouseup",    onUp);
    window.addEventListener("touchmove",  onMove as EventListener, { passive: true });
    window.addEventListener("touchend",   onUp);
    return () => {
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("mouseup",    onUp);
      window.removeEventListener("touchmove",  onMove as EventListener);
      window.removeEventListener("touchend",   onUp);
    };
  }, []);

  /* ── fully peeled ──────────────────────────────────────────── */
  if (done) {
    return (
      <div
        className="inline-flex items-center px-5 py-2 rounded-full border border-[#E6C97A30]"
        style={{
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          background: "rgba(255,255,255,0.06)",
        }}
      >
        <span className="text-[#E6C97A] text-sm font-medium tracking-wide whitespace-nowrap">
          Join Early Access
        </span>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className="relative inline-block select-none"
      style={{ cursor }}
      onMouseEnter={() => {
        hoverOn.current = true;
        if (!dragging.current && peelR.current < 0.12)
          targetR.current = 0.08;
      }}
      onMouseLeave={() => {
        hoverOn.current = false;
        if (!dragging.current && peelR.current < 0.2)
          targetR.current = 0;
      }}
      onMouseDown={e => {
        e.preventDefault();
        dragging.current  = true;
        setCursor("grabbing");
        startMX.current   = e.clientX;
        startMY.current   = e.clientY;
        startPeel.current = peelR.current;
      }}
      onTouchStart={e => {
        dragging.current  = true;
        startMX.current   = e.touches[0].clientX;
        startMY.current   = e.touches[0].clientY;
        startPeel.current = peelR.current;
      }}
    >
      {/* Hidden sizer — drives wrapper dimensions */}
      <div
        ref={sizerRef}
        aria-hidden
        className="inline-flex items-center px-5 py-2 rounded-full opacity-0 pointer-events-none"
      >
        <span className="text-sm font-semibold whitespace-nowrap">Coming Soon 2026</span>
      </div>

      {/* Frosted glass "Join Early Access" — revealed as silver peels away */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full border border-[#E6C97A30] flex items-center justify-center"
        style={{
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          background: "rgba(255,255,255,0.06)",
        }}
      >
        <span className="text-[#E6C97A] text-sm font-medium tracking-wide whitespace-nowrap select-none">
          Join Early Access
        </span>
      </div>

      {/* Canvas — silver sticker + curl, sits on top */}
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
