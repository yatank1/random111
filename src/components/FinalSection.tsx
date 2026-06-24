"use client";

import { useRef, useEffect, useState } from "react";

export default function FinalSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const fade = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.9s ease ${delay}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ padding: "64px 16px 100px" }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(244,63,94,0.11) 0%, transparent 70%)",
      }}/>

      <div className="relative z-10 w-full max-w-xl mx-auto text-center">

        {/* Infinity */}
        <div style={fade(0)}>
          <div style={{
            fontSize: "clamp(3.5rem,15vw,5.5rem)", display:"inline-block",
            filter: "drop-shadow(0 0 24px #f43f5e)",
            animation: "floatSlow 5s ease-in-out infinite",
            marginBottom: 16,
          }}>♾️</div>
        </div>

        {/* Title */}
        <div style={fade(0.15)}>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,8vw,4.5rem)" }}
              className="font-bold gradient-text mb-2">
            Forever &amp; Always
          </h2>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:"clamp(1rem,4vw,1.6rem)" }}
             className="text-rose-200/65 mb-1">
            In every life, I would choose you again.
          </p>
          <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:"clamp(1rem,3.5vw,1.3rem)" }}
             className="text-rose-400/55">
            — Always yours, Cutie 🌹
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl mt-8" style={{
          ...fade(0.3),
          padding: "clamp(20px,5vw,44px) clamp(16px,4vw,40px)",
          background: "linear-gradient(135deg,rgba(244,63,94,0.08),rgba(255,255,255,0.03),rgba(245,158,11,0.06))",
          border: "1px solid rgba(244,63,94,0.14)",
          backdropFilter: "blur(16px)",
        }}>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1rem,3.8vw,1.3rem)", lineHeight:1.85 }}
             className="text-rose-100/85 mb-5">
            Every photo on this page is a piece of my heart. Every memory with Annesha — a reason I fall deeper. You are not just my girlfriend, Cutie. You are my home, my peace, my favourite place to be.
          </p>
          <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:"clamp(1.4rem,5.5vw,2rem)" }}
             className="text-rose-400">
            I love you more than this website can hold. ❤️
          </p>
        </div>

        {/* Name */}
        <div style={{ ...fade(0.45), marginTop: 28 }}>
          <p style={{
            fontFamily:"'Dancing Script',cursive",
            fontWeight: 700,
            fontSize: "clamp(2.5rem,11vw,4.5rem)",
            background: "linear-gradient(135deg,#fff 0%,#fda4af 35%,#f43f5e 65%,#f59e0b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 16px rgba(244,63,94,0.35))",
            lineHeight: 1.2,
          }}>
            Annesha ❤️
          </p>
        </div>

        {/* Emojis */}
        <div className="flex justify-center gap-4 flex-wrap mt-6" style={fade(0.55)}>
          {["❤️","🌹","✨","🌙","💫","🌸"].map((emoji,i) => (
            <span key={i} className="inline-block" style={{
              fontSize: "clamp(1.4rem,5vw,2rem)",
              animation: `eFloat ${3.5+i*0.3}s ease-in-out ${i*0.25}s infinite`,
            }}>{emoji}</span>
          ))}
        </div>

        <p className="text-rose-600/40 font-inter tracking-widest uppercase mt-8" style={{ fontSize:"clamp(0.55rem,2vw,0.7rem)", ...fade(0.65) }}>
          Made with love · Just for Annesha · My Cutie ✨
        </p>
      </div>

      <style>{`
        @keyframes floatSlow { 0%,100%{transform:translateY(0) rotate(-4deg)} 50%{transform:translateY(-16px) rotate(4deg)} }
        @keyframes eFloat    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
      `}</style>
    </section>
  );
}
