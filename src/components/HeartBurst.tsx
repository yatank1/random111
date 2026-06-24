"use client";

import { useEffect, useRef } from "react";

interface Burst {
  id: number;
  x: number;
  y: number;
}

export default function HeartBurst() {
  const containerRef = useRef<HTMLDivElement>(null);
  const idRef        = useRef(0);

  useEffect(() => {
    const emojis = ["❤️","💕","✨","🌸","💖","💗","⭐","🌹"];

    const onClick = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const id = idRef.current++;
      const count = 8;

      for (let i = 0; i < count; i++) {
        const el   = document.createElement("span");
        const angle = (i / count) * 360;
        const dist  = Math.random() * 60 + 40;
        const dx    = Math.cos((angle * Math.PI) / 180) * dist;
        const dy    = Math.sin((angle * Math.PI) / 180) * dist;
        const size  = Math.random() * 12 + 10;

        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `
          position:fixed;
          left:${e.clientX}px;
          top:${e.clientY}px;
          font-size:${size}px;
          pointer-events:none;
          user-select:none;
          z-index:9997;
          transform:translate(-50%,-50%);
          --dx:${dx}px;
          --dy:${dy}px;
          animation: burst 0.7s ease-out forwards;
        `;
        containerRef.current.appendChild(el);
        setTimeout(() => el.remove(), 700);
      }

      // Central big heart
      const big = document.createElement("span");
      big.textContent = "❤️";
      big.style.cssText = `
        position:fixed;
        left:${e.clientX}px;
        top:${e.clientY}px;
        font-size:28px;
        pointer-events:none;
        user-select:none;
        z-index:9997;
        transform:translate(-50%,-50%);
        animation:bigHeart 0.6s ease-out forwards;
      `;
      containerRef.current.appendChild(big);
      setTimeout(() => big.remove(), 600);
    };

    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <div ref={containerRef} style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:9997, overflow:"hidden" }} />
      <style>{`
        @keyframes burst {
          0%   { opacity:1; transform:translate(-50%,-50%) scale(0.3); }
          60%  { opacity:0.9; transform:translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.1); }
          100% { opacity:0; transform:translate(calc(-50% + var(--dx) * 1.4), calc(-50% + var(--dy) * 1.4 - 20px)) scale(0.5); }
        }
        @keyframes bigHeart {
          0%   { opacity:1; transform:translate(-50%,-50%) scale(0.3); }
          50%  { opacity:1; transform:translate(-50%,-50%) scale(1.6); }
          100% { opacity:0; transform:translate(-50%,-60%) scale(1); }
        }
      `}</style>
    </>
  );
}
