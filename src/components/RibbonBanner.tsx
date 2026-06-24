"use client";

import { useRef, useEffect, useState } from "react";

export default function RibbonBanner({ text = "Annesha ❤️ My Cutie • Forever & Always 🌸" }: { text?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tick, setTick] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    const loop = () => { setTick(t => t + 1); rafRef.current = requestAnimationFrame(loop); };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width  = canvas.offsetWidth  || 340;
    const H = canvas.height = 70;
    ctx.clearRect(0, 0, W, H);

    const segs = 36;
    const amp  = 10;
    const freq = 0.16;
    const spd  = tick * 0.06;

    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const x0 = t0 * W, x1 = t1 * W;
      const y0t = H/2 - 14 + Math.sin(t0 * Math.PI * 2 * freq + spd) * amp;
      const y0b = H/2 + 14 + Math.sin(t0 * Math.PI * 2 * freq + spd) * amp * 0.7;
      const y1t = H/2 - 14 + Math.sin(t1 * Math.PI * 2 * freq + spd) * amp;
      const y1b = H/2 + 14 + Math.sin(t1 * Math.PI * 2 * freq + spd) * amp * 0.7;

      const hue = 340 + t0 * 40;
      const lit = 55 + Math.sin(t0 * Math.PI * 3 + spd) * 10;
      ctx.fillStyle = `hsl(${hue},78%,${lit}%)`;
      ctx.strokeStyle = `hsl(${hue},78%,${lit - 14}%)`;
      ctx.lineWidth = 0.4;

      ctx.beginPath();
      ctx.moveTo(x0, y0t); ctx.lineTo(x1, y1t);
      ctx.lineTo(x1, y1b); ctx.lineTo(x0, y0b);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = `rgba(255,255,255,${0.07 + Math.sin(t0 * Math.PI * 4 + spd) * 0.04})`;
      ctx.beginPath();
      ctx.moveTo(x0, y0t); ctx.lineTo(x1, y1t);
      ctx.lineTo(x1, (y1t + y1b) / 2); ctx.lineTo(x0, (y0t + y0b) / 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.save();
    ctx.font = `bold ${Math.min(14, W * 0.034)}px 'Dancing Script', cursive`;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowBlur = 5;
    ctx.shadowColor = "rgba(244,63,94,0.8)";
    ctx.fillText(text, W / 2, H / 2 + Math.sin(spd) * amp * 0.25);
    ctx.restore();
  }, [tick, text]);

  return (
    <div style={{ width: "100%", padding: "8px 0", overflow: "hidden" }}>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: 70, display: "block" }}
      />
    </div>
  );
}
