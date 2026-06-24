"use client";

import { useEffect, useState } from "react";

const NAME = ["A","n","n","e","s","h","a"];

export default function HeroSection() {
  const [showName, setShowName] = useState(false);
  const [showSub,  setShowSub]  = useState(false);

  useEffect(() => {
    setTimeout(() => setShowName(true), 500);
    setTimeout(() => setShowSub(true),  1600);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ padding: "80px 16px 40px" }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(244,63,94,0.13) 0%, transparent 70%)",
        }}/>
      </div>

      {/* Orbiting rings — contained to viewport */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {[
          { s: "min(400px,80vw)",  d: "22s",  op: 0.14 },
          { s: "min(560px,105vw)", d: "38s",  op: 0.08 },
          { s: "min(720px,130vw)", d: "60s",  op: 0.04 },
        ].map((r, i) => (
          <div key={i} className="absolute rounded-full flex-shrink-0" style={{
            width: r.s, height: r.s,
            border: `1px solid rgba(244,63,94,${r.op})`,
            animation: `heroSpin ${r.d} linear infinite ${i%2===1?"reverse":""}`,
          }}/>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full" style={{ gap: "clamp(12px,3vw,24px)", maxWidth: "100%" }}>

        {/* Pill badge */}
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-full glass-rose"
          style={{ opacity: showSub ? 1 : 0, transition: "opacity 0.8s ease 0.2s" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" style={{ animation:"dot 1.5s ease-in-out infinite" }} />
          <span className="text-rose-300/80 text-xs tracking-widest uppercase font-inter">For my Cutie</span>
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" style={{ animation:"dot 1.5s ease-in-out 0.5s infinite" }} />
        </div>

        {/* Heart */}
        <div style={{
          fontSize: "clamp(3rem,12vw,5rem)",
          animation: "hb 2s ease-in-out infinite",
          filter: "drop-shadow(0 0 20px #f43f5e)",
          display: "inline-block",
          lineHeight: 1,
        }}>❤️</div>

        {/* NAME letters */}
        <div className="flex items-center justify-center flex-wrap" style={{ gap: "clamp(2px,1vw,8px)", maxWidth: "100%" }}>
          {NAME.map((l, i) => (
            <span key={i} style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              fontSize: "clamp(2.8rem,10vw,7rem)",
              lineHeight: 1,
              background: `linear-gradient(160deg,hsl(${340+i*8}deg 90% 82%) 0%,hsl(${350+i*6}deg 85% 65%) 50%,hsl(${30+i*5}deg 90% 65%) 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              display: "inline-block",
              opacity: showName ? 1 : 0,
              transform: showName ? "translateY(0) scale(1)" : "translateY(40px) scale(0.7)",
              transition: `opacity 0.7s ease ${0.1+i*0.07}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${0.1+i*0.07}s`,
              filter: "drop-shadow(0 2px 12px rgba(244,63,94,0.3))",
            }}>{l}</span>
          ))}
        </div>

        {/* Subtitle */}
        <div style={{ opacity: showSub ? 1 : 0, transition: "opacity 1s ease 0.8s", width: "100%", padding: "0 8px" }}>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:"clamp(1.1rem,4vw,2rem)" }}
            className="text-rose-100/80 font-light text-center">
            My favourite person in the whole world.
          </p>
          <p className="text-rose-400/50 text-xs tracking-widest uppercase font-inter text-center mt-2">
            A love story — made just for you, Cutie ✨
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 mt-4"
          style={{ opacity: showSub ? 1 : 0, transition: "opacity 1s ease 1.4s" }}>
          <p className="text-rose-400/35 text-xs tracking-widest uppercase">Scroll to explore</p>
          <div className="w-5 h-8 rounded-full border border-rose-500/25 flex justify-center pt-1.5">
            <div className="w-1 h-1.5 rounded-full bg-rose-500" style={{ animation:"scrollDot 1.6s ease-in-out infinite" }} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroSpin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes hb { 0%,100%{transform:scale(1)} 14%{transform:scale(1.2)} 42%{transform:scale(1.12)} }
        @keyframes dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.3;transform:scale(0.6)} }
        @keyframes scrollDot { 0%,100%{transform:translateY(0);opacity:1} 50%{transform:translateY(6px);opacity:0.4} }
      `}</style>
    </section>
  );
}
