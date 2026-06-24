"use client";

import { useEffect, useState } from "react";

interface Piece {
  id: number;
  x: number;
  size: number;
  dur: number;
  delay: number;
  emoji: string;
  drift: number; // horizontal sway amount
  rotate: number;
}

export default function FloatingHearts() {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    const emojis = ["❤️","💕","🌸","✨","💖","🌹","💫","🌷","💗","⭐"];
    setPieces(
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 18 + 10,
        dur: Math.random() * 10 + 8,
        delay: Math.random() * 14,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        drift: (Math.random() - 0.5) * 120,
        rotate: (Math.random() - 0.5) * 60,
      }))
    );
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            position: "absolute",
            bottom: "-80px",
            left: `${p.x}%`,
            fontSize: p.size,
            opacity: 0,
            animation: `rise ${p.dur}s ease-in ${p.delay}s infinite`,
            "--drift": `${p.drift}px`,
            "--rot": `${p.rotate}deg`,
          } as React.CSSProperties}
        >
          {p.emoji}
        </span>
      ))}
      <style>{`
        @keyframes rise {
          0%   { transform: translateX(0)            translateY(0)      rotate(0deg)         scale(0.4); opacity: 0;   }
          10%  { opacity: 0.5; }
          50%  { transform: translateX(calc(var(--drift) * 0.5)) translateY(-50vh) rotate(calc(var(--rot) * 0.5)) scale(1); opacity: 0.3; }
          100% { transform: translateX(var(--drift))  translateY(-108vh)  rotate(var(--rot))    scale(0.6); opacity: 0;   }
        }
      `}</style>
    </div>
  );
}
