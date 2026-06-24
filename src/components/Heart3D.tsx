"use client";

import { useEffect, useRef, useState } from "react";

export default function Heart3D() {
  const [tick,  setTick]  = useState(0);
  const [hover, setHover] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const loop = () => { setTick(t => t + 1); rafRef.current = requestAnimationFrame(loop); };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const rotY   = tick * (hover ? 1.4 : 0.5);
  const bounceY = Math.sin(tick * 0.04) * 6;
  const scale  = 1 + Math.sin(tick * 0.055) * 0.055;

  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      flexWrap: "wrap", gap: 16,
      padding: "24px 16px",
    }}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onTouchStart={() => setHover(true)}
        onTouchEnd={() => setHover(false)}
        style={{ perspective: 500, cursor: "pointer", userSelect: "none" }}
      >
        <div style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${rotY}deg) translateY(${bounceY}px) scale(${scale})`,
          width: "clamp(80px,22vw,110px)",
          height: "clamp(80px,22vw,110px)",
          position: "relative",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {[0,12,24,36,48].map((rz, i) => {
            const depth = i * 5;
            const alpha = 1 - i * 0.14;
            const sz    = 72 - i * 7;
            return (
              <div key={i} style={{
                position: "absolute",
                transform: `translateZ(${-depth}px)`,
                fontSize: sz,
                lineHeight: 1,
                opacity: alpha,
                filter: `drop-shadow(0 0 ${6-i}px rgba(244,63,94,${0.7-i*0.1}))`,
              }}>❤️</div>
            );
          })}

          {/* Sparkle ring */}
          {[0,45,90,135,180,225,270,315].map((a, i) => {
            const rr  = 54 + Math.sin(tick * 0.05 + i) * 4;
            const ar  = (a * Math.PI) / 180;
            const x   = Math.cos(ar) * rr;
            const y   = Math.sin(ar) * rr;
            const sp  = ["✨","💫","⭐","🌸","💕"];
            return (
              <div key={i} style={{
                position: "absolute",
                fontSize: 8 + (i % 3) * 3,
                transform: `translate(${x}px,${y}px) translateZ(14px)`,
                opacity: 0.35 + Math.sin(tick * 0.04 + i * 0.8) * 0.25,
                pointerEvents: "none",
              }}>{sp[i % sp.length]}</div>
            );
          })}
        </div>
      </div>

      <p style={{
        fontFamily: "'Dancing Script',cursive",
        fontSize: "clamp(1.1rem,4.5vw,1.6rem)",
        color: "rgba(253,164,175,0.7)",
        transform: `translateY(${bounceY * 0.3}px)`,
        textAlign: "center",
      }}>
        You &amp; Me ❤️
      </p>
    </div>
  );
}
