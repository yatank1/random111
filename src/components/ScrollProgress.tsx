"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const h = () => {
      const el  = document.documentElement;
      const pct = el.scrollTop / (el.scrollHeight - el.clientHeight);
      setProgress(Math.min(1, Math.max(0, pct)));
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div style={{ position:"fixed", top:0, left:0, right:0, height:3, zIndex:200, background:"rgba(255,255,255,0.04)" }}>
      <div
        style={{
          height: "100%",
          width: `${progress * 100}%`,
          background: "linear-gradient(to right, #f43f5e, #e879f9, #f59e0b)",
          transition: "width 0.1s linear",
          boxShadow: "0 0 10px rgba(244,63,94,0.8), 0 0 20px rgba(244,63,94,0.4)",
        }}
      />
      {/* Glowing tip */}
      <div
        style={{
          position:"absolute",
          top:"50%",
          left:`${progress * 100}%`,
          transform:"translate(-50%,-50%)",
          width:8, height:8,
          borderRadius:"50%",
          background:"#fff",
          boxShadow:"0 0 8px #f43f5e, 0 0 16px #f43f5e",
          opacity: progress > 0.01 && progress < 0.99 ? 1 : 0,
          transition:"opacity 0.3s",
        }}
      />
    </div>
  );
}
