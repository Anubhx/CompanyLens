"use client";

import { useEffect, useRef } from "react";

export function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const draw = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        if (!reduced) raf = requestAnimationFrame(draw);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Subtle organic bioluminescent ribbons echoing Loopstack's dark botanical backdrop
      const strands = 18;
      for (let i = 0; i < strands; i++) {
        ctx.beginPath();
        const phase = time * 0.00028 + i * 0.24;
        const baseY = h * 0.62 + Math.sin(i * 0.45) * 44;
        for (let x = 0; x <= w; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.0032 + phase) * (58 + i * 2.2) +
            Math.cos(x * 0.0018 - phase * 0.7) * 26;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = i % 5 === 0 ? 0.14 : 0.045;
        ctx.strokeStyle = i % 5 === 0 ? `rgba(57, 255, 20, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = i % 5 === 0 ? 1.25 : 0.9;
        ctx.stroke();
      }

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[92%] overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
      {/* Top radial fade into #000000, matching Loopstack's black gradient bleed */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(85% 60% at 50% 0%, #000000 0%, rgba(0,0,0,0.86) 44%, rgba(0,0,0,0.35) 78%, rgba(0,0,0,0.92) 100%)",
        }}
      />
    </div>
  );
}
