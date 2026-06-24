"use client";

import { useRef, useEffect, useState } from "react";

export default function EyeSection({ eyeUrl }: { eyeUrl: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.25 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="eyes"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ padding: "64px 16px" }}
    >
      {/* BG glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(244,63,94,0.11) 0%, transparent 70%)",
      }}/>

      <div className="relative z-10 w-full max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10" style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "all 1s ease",
        }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-rose mb-4">
            <span className="text-rose-400/80 text-xs tracking-widest uppercase font-inter">The way I see you</span>
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,7vw,3.5rem)" }}
              className="font-bold text-white mb-2">
            You&apos;re in my <span className="gradient-text">Eyes</span>
          </h2>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:"clamp(1rem,3.5vw,1.4rem)" }}
             className="text-rose-200/65">
            Every time I look, I only see my Cutie.
          </p>
        </div>

        {/* Eye image */}
        <div className="flex justify-center" style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1)" : "scale(0.88)",
          transition: "all 1.1s ease 0.3s",
        }}>
          <div className="relative">
            {/* Pulse rings */}
            {[0,1].map(i => (
              <div key={i} className="absolute pointer-events-none" style={{
                inset: -16,
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                border: "1px solid rgba(244,63,94,0.22)",
                animation: `eyePulse 3s ease-out ${i*1.2}s infinite`,
              }}/>
            ))}

            {/* Eye-shaped frame */}
            <div className="relative overflow-hidden" style={{
              borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
              width: "min(380px, 88vw)",
              height: "min(240px, 55vw)",
              boxShadow: "0 0 60px rgba(244,63,94,0.4), 0 0 120px rgba(244,63,94,0.15)",
              border: "2px solid rgba(244,63,94,0.4)",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={eyeUrl} alt="Cutie in my eyes" style={{
                width: "100%", height: "100%",
                objectFit: "cover", display: "block",
              }}/>
              <div className="absolute inset-0 pointer-events-none" style={{
                background: "linear-gradient(135deg,rgba(232,121,249,0.06) 0%,rgba(244,63,94,0.1) 100%)",
              }}/>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="text-center mt-10" style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "all 1s ease 0.5s",
        }}>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(1rem,3.8vw,1.4rem)", fontStyle:"italic" }}
             className="text-rose-100/85 max-w-md mx-auto leading-relaxed">
            &ldquo;I edited you into my eyes, Cutie — because that&apos;s{" "}
            <span className="text-rose-400">where you&apos;ve always been.</span>&rdquo;
          </p>
          <div className="flex justify-center gap-3 mt-4">
            {["✨","👁️","❤️","👁️","✨"].map((e,i) => (
              <span key={i} className="inline-block" style={{
                fontSize: "clamp(1rem,4vw,1.4rem)",
                animation: `twinkle ${1.6+i*0.3}s ease-in-out ${i*0.2}s infinite`,
              }}>{e}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes eyePulse { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.5);opacity:0} }
        @keyframes twinkle  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.2;transform:scale(0.65)} }
      `}</style>
    </section>
  );
}
