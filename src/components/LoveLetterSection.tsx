"use client";

import { useRef, useEffect, useState } from "react";
import TiltCard from "./TiltCard";

const reasons = [
  "The way Annesha's eyes light up when she laughs 🌟",
  "How she makes every ordinary moment feel magical ✨",
  "Her voice — my absolute favourite sound in the world 🎵",
  "The way my Cutie cares — deeply, genuinely, beautifully 💕",
  "How she's the first person I want to share good news with 📞",
  "The warmth of just being near her 🌸",
  "Her smile that erases everything bad about any day 😊",
  "How she makes me want to be a better person every day 🌱",
  "Every little thing she does without even knowing it 💫",
  "Simply Annesha — my Cutie, my whole world. 🌍❤️",
];

export default function LoveLetterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const full = reasons[idx];
    setTyped(""); setTyping(true);
    const t = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(t); setTyping(false);
        setTimeout(() => setIdx(r => (r + 1) % reasons.length), 2400);
      }
    }, 38);
    return () => clearInterval(t);
  }, [idx, visible]);

  const fade = (delay = 0) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.9s ease ${delay}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section id="letter" ref={sectionRef} className="relative overflow-hidden" style={{ padding: "64px 16px" }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(244,63,94,0.05) 0%, transparent 70%)",
      }}/>

      <div className="relative z-10 w-full max-w-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10" style={fade(0)}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-rose mb-4">
            <span className="text-rose-400/70 text-xs tracking-widest uppercase font-inter">From my heart</span>
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,7vw,3.5rem)" }}
              className="font-bold text-white mb-2">
            A Love <span className="gradient-text">Letter</span>
          </h2>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:"clamp(1rem,3.5vw,1.3rem)" }}
             className="text-rose-200/60">
            Some feelings are too big for words, but I&apos;ll try anyway.
          </p>
        </div>

        {/* Letter card */}
        <TiltCard glowColor="#f43f5e" style={{ borderRadius: 20, marginBottom: 24 }}>
          <div style={fade(0.2)}>
            <div className="relative rounded-2xl" style={{
              padding: "clamp(20px,5vw,48px) clamp(16px,4vw,44px)",
              background: "linear-gradient(135deg,rgba(244,63,94,0.07),rgba(255,255,255,0.03),rgba(245,158,11,0.05))",
              border: "1px solid rgba(244,63,94,0.14)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 30px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}>
              {/* Corner stars */}
              {["top-3 left-3","top-3 right-3","bottom-3 left-3","bottom-3 right-3"].map((pos,i) => (
                <span key={i} className={`absolute ${pos} text-rose-500/20 select-none`} style={{ fontSize:14 }}>✦</span>
              ))}

              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-5" style={{ borderBottom:"1px solid rgba(244,63,94,0.12)" }}>
                <div className="rounded-full flex items-center justify-center flex-shrink-0" style={{
                  width:44, height:44, fontSize:22,
                  background:"rgba(244,63,94,0.12)", border:"1px solid rgba(244,63,94,0.2)",
                }}>💌</div>
                <div>
                  <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:"clamp(1.3rem,5vw,1.9rem)" }} className="text-rose-300">
                    My Dearest Cutie,
                  </p>
                  <p className="text-rose-400/40 text-xs tracking-wider uppercase mt-0.5 font-inter">
                    Written with every bit of love I have
                  </p>
                </div>
              </div>

              {/* Body */}
              <div className="space-y-4" style={{
                fontFamily: "'Cormorant Garamond',serif",
                fontSize: "clamp(1rem,3.5vw,1.25rem)",
                lineHeight: 1.85,
                color: "rgba(255,220,230,0.88)",
              }}>
                <p>
                  I don&apos;t know how to write something that feels worthy of you, Annesha. Every word
                  seems too small, every sentence too short. But I&apos;m still here, trying — because
                  my Cutie deserves to know exactly how deeply I feel.
                </p>
                <p>
                  You walked into my life and quietly{" "}
                  <em style={{ color:"#fda4af" }}>changed everything</em>, in the most beautiful way.
                  The world feels lighter with you in it. My days are brighter, my nights are warmer,
                  and even silence feels meaningful when it&apos;s with you.
                </p>
                <p>
                  I&apos;ve gone through every photo of us, again and again — and every time, I fall for
                  you all over. Not just for how incredibly beautiful you are (and God, Annesha, you
                  truly are), but for your heart, your soul, and{" "}
                  <em style={{ color:"#fda4af" }}>everything that makes you you.</em>
                </p>
                <p>
                  I built this whole website just to tell you one simple truth:{" "}
                  <span className="gradient-text font-semibold" style={{ fontFamily:"'Playfair Display',serif" }}>
                    you, my Cutie, are the best thing that has ever happened to me.
                  </span>
                </p>
                <div className="pt-4 space-y-1">
                  <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:"clamp(0.95rem,3.2vw,1.1rem)" }}
                     className="text-rose-200/65">
                    With all the love I have, and more than I can ever put into words,
                  </p>
                  <p style={{ fontFamily:"'Dancing Script',cursive", fontSize:"clamp(1.4rem,5vw,1.9rem)" }} className="text-rose-300">
                    Always yours ❤️
                  </p>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>

        {/* Typewriter reasons */}
        <div className="text-center" style={fade(0.3)}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-rose mb-6">
            <span className="text-rose-400/70 text-xs tracking-widest uppercase font-inter">Reasons I love my Cutie</span>
          </div>

          <div className="relative rounded-2xl mx-auto" style={{
            padding: "clamp(20px,5vw,36px) clamp(16px,4vw,36px)",
            maxWidth: "100%",
            background: "linear-gradient(135deg,rgba(244,63,94,0.06),rgba(255,255,255,0.03))",
            border: "1px solid rgba(244,63,94,0.12)",
            backdropFilter: "blur(12px)",
            minHeight: 90,
          }}>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-inter text-rose-300"
              style={{ background:"rgba(244,63,94,0.2)", border:"1px solid rgba(244,63,94,0.3)" }}>
              {idx + 1} of {reasons.length}
            </div>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:"clamp(1rem,3.8vw,1.3rem)" }}
               className="text-rose-100">
              {typed}
              <span className="inline-block w-0.5 h-5 bg-rose-400 ml-1 align-middle"
                style={{ animation: typing ? "none" : "blink 1s step-end infinite", opacity: typing ? 1 : undefined }}/>
            </p>
            <div className="flex justify-center gap-1.5 mt-4">
              {reasons.map((_,i) => (
                <div key={i} className="rounded-full transition-all duration-300" style={{
                  height: 4,
                  width: i === idx ? 18 : 4,
                  background: i === idx ? "#f43f5e" : "rgba(244,63,94,0.22)",
                }}/>
              ))}
            </div>
          </div>
        </div>

        {/* Floating emoji cards */}
        <div className="flex justify-center gap-3 flex-wrap mt-12" style={fade(0.5)}>
          {[{e:"❤️",l:"Love"},{e:"🥰",l:"Adore"},{e:"💍",l:"Forever"},{e:"🌹",l:"Beauty"},{e:"✨",l:"Magic"}].map((item,i) => (
            <div key={i} className="glass-rose rounded-2xl flex flex-col items-center gap-1"
              style={{ padding:"clamp(12px,3vw,18px) clamp(14px,3.5vw,22px)", animation:`floatCard ${3+i*0.4}s ease-in-out ${i*0.2}s infinite` }}>
              <span style={{ fontSize:"clamp(1.5rem,5vw,2rem)" }}>{item.e}</span>
              <span className="text-rose-400/55 font-inter tracking-widest uppercase" style={{ fontSize:"clamp(0.55rem,1.8vw,0.7rem)" }}>{item.l}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes floatCard { 0%,100%{transform:translateY(0) rotate(-1deg)} 50%{transform:translateY(-10px) rotate(1deg)} }
      `}</style>
    </section>
  );
}
