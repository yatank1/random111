"use client";

import { useEffect, useRef } from "react";

interface Trail {
  x: number;
  y: number;
  life: number;
  size: number;
  color: string;
  emoji?: string;
}

const COLORS = ["#f43f5e","#fb7185","#fda4af","#f59e0b","#fbbf24","#e879f9"];
const EMOJIS = ["❤️","✨","🌸","💕","⭐","💫"];

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const trails = useRef<Trail[]>([]);
  const mouse  = useRef({ x: 0, y: 0 });
  const frame  = useRef<number>(0);
  const ticker = useRef(0);
  // emoji particles (DOM based for emoji rendering)
  const emojiContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on non-touch
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      ticker.current++;

      // Add dot trail
      trails.current.push({
        x: e.clientX + (Math.random() - 0.5) * 8,
        y: e.clientY + (Math.random() - 0.5) * 8,
        life: 1,
        size: Math.random() * 4 + 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });

      // Every 8th move, spawn an emoji particle in DOM
      if (ticker.current % 8 === 0 && emojiContainer.current) {
        const el = document.createElement("span");
        el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
        el.style.cssText = `
          position:fixed;
          left:${e.clientX}px;
          top:${e.clientY}px;
          font-size:${Math.random()*10+12}px;
          pointer-events:none;
          user-select:none;
          z-index:9999;
          transform:translate(-50%,-50%);
          animation:trailEmoji 0.9s ease-out forwards;
        `;
        emojiContainer.current.appendChild(el);
        setTimeout(() => el.remove(), 900);
      }
    };
    window.addEventListener("mousemove", onMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = trails.current.length - 1; i >= 0; i--) {
        const t = trails.current[i];
        t.life -= 0.045;
        if (t.life <= 0) { trails.current.splice(i, 1); continue; }

        ctx.globalAlpha = t.life * 0.7;
        ctx.fillStyle   = t.color;
        ctx.shadowBlur  = 6;
        ctx.shadowColor = t.color;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size * t.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;

      frame.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:9998 }}
      />
      <div ref={emojiContainer} style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:9999, overflow:"hidden" }} />
      <style>{`
        @keyframes trailEmoji {
          0%   { opacity:1; transform:translate(-50%,-50%) scale(1) rotate(0deg); }
          100% { opacity:0; transform:translate(calc(-50% + ${Math.random()>0.5?"+":"-"}30px), calc(-50% - 50px)) scale(0.3) rotate(40deg); }
        }
      `}</style>
    </>
  );
}
