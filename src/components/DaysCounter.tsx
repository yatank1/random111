"use client";

import { useEffect, useState } from "react";

const START = new Date("2024-12-21T00:00:00");

function pad(n: number) { return String(n).padStart(2, "0"); }

export default function DaysCounter() {
  const [totalDays, setTotalDays] = useState(0);
  const [hms, setHms] = useState({ h: 0, m: 0, s: 0 });
  const [visible, setVisible] = useState(false);
  const [flip, setFlip] = useState(false);
  const [prevS, setPrevS] = useState(-1);

  useEffect(() => {
    const calc = () => {
      const diff = Date.now() - START.getTime();
      const days = Math.floor(diff / 86400000);
      const h    = Math.floor((diff % 86400000) / 3600000);
      const m    = Math.floor((diff % 3600000) / 60000);
      const s    = Math.floor((diff % 60000) / 1000);
      setTotalDays(days);
      setHms({ h, m, s });
      if (s !== prevS) {
        setPrevS(s);
        setFlip(true);
        setTimeout(() => setFlip(false), 350);
      }
    };
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, [prevS]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    const el = document.getElementById("days-counter");
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const tiles = [
    { val: hms.h, label: "Hours"   },
    { val: hms.m, label: "Minutes" },
    { val: hms.s, label: "Seconds" },
  ];

  return (
    <section id="days-counter" className="relative py-16 overflow-hidden" style={{ padding: "64px 16px" }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(244,63,94,0.08) 0%, transparent 70%)",
      }}/>

      <div className="relative z-10 max-w-lg mx-auto text-center w-full">

        {/* Header */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all 0.9s ease" }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-rose mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" style={{ animation:"liveDot 1.2s ease-in-out infinite" }}/>
            <span className="text-rose-400/80 text-xs tracking-widest uppercase font-inter">Live counter</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" style={{ animation:"liveDot 1.2s ease-in-out 0.4s infinite" }}/>
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,7vw,3.5rem)" }}
              className="font-bold text-white mb-2">
            Us, Since <span className="gradient-text">21 December</span>
          </h2>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic", fontSize:"clamp(1rem,3.5vw,1.4rem)" }}
             className="text-rose-200/60">
            Every second with you counts, Cutie.
          </p>
        </div>

        {/* Big days number */}
        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1)" : "scale(0.85)",
          transition: "all 0.9s ease 0.2s",
          margin: "32px 0 24px",
        }}>
          <div className="relative inline-block">
            {[0,1].map(i => (
              <div key={i} className="absolute rounded-full pointer-events-none" style={{
                inset: -(14 + i*12),
                border: "1px solid rgba(244,63,94,0.2)",
                animation: `cRing ${2.5+i}s ease-out ${i*0.8}s infinite`,
              }}/>
            ))}
            <div className="relative rounded-2xl" style={{
              padding: "clamp(20px,5vw,40px) clamp(24px,6vw,60px)",
              background: "linear-gradient(135deg,rgba(244,63,94,0.12),rgba(232,121,249,0.06),rgba(245,158,11,0.08))",
              border: "1px solid rgba(244,63,94,0.25)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 0 50px rgba(244,63,94,0.12), 0 20px 50px rgba(0,0,0,0.4)",
            }}>
              <div style={{
                fontFamily: "'Playfair Display',serif",
                fontWeight: 900,
                fontSize: "clamp(3.5rem,20vw,8rem)",
                lineHeight: 1,
                background: "linear-gradient(135deg,#fff 0%,#fda4af 30%,#f43f5e 60%,#f59e0b 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                {totalDays}
              </div>
              <p className="text-rose-200/60 tracking-widest uppercase text-xs font-inter mt-1">
                Days of Us ❤️
              </p>
            </div>
          </div>
        </div>

        {/* HH MM SS tiles */}
        <div className="flex items-center justify-center gap-2 flex-wrap"
          style={{ opacity: visible ? 1 : 0, transition: "all 0.9s ease 0.4s" }}>
          {tiles.map((t, i) => (
            <div key={t.label} className="flex flex-col items-center gap-1">
              <div className="relative rounded-xl overflow-hidden flex items-center justify-center" style={{
                width: "clamp(62px,17vw,88px)",
                height: "clamp(62px,17vw,88px)",
                background: "linear-gradient(135deg,rgba(244,63,94,0.1),rgba(255,255,255,0.03))",
                border: "1px solid rgba(244,63,94,0.18)",
                backdropFilter: "blur(12px)",
                animation: t.label === "Seconds" && flip ? "flipTile 0.35s ease" : "none",
              }}>
                <span style={{
                  fontFamily: "'Playfair Display',serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.4rem,4.5vw,2.2rem)",
                  background: "linear-gradient(135deg,#fff,#fda4af,#f43f5e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  {pad(t.val)}
                </span>
                <div className="absolute inset-x-0 top-1/2 h-px" style={{ background:"rgba(244,63,94,0.1)" }}/>
              </div>
              <p className="text-rose-400/50 text-xs tracking-wider uppercase font-inter">{t.label}</p>
            </div>
          ))}
        </div>

        {/* Message */}
        <p style={{
          fontFamily: "'Dancing Script',cursive",
          fontSize: "clamp(1.1rem,4vw,1.6rem)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.9s ease 0.6s",
          marginTop: 20,
        }} className="text-rose-300/75">
          {totalDays > 1
            ? `${totalDays} days, every one worth it. ❤️`
            : "Today is the day it all began 🌹"}
        </p>
      </div>

      <style>{`
        @keyframes liveDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.3;transform:scale(0.5)} }
        @keyframes cRing   { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.4);opacity:0} }
        @keyframes flipTile{ 0%{transform:rotateX(0)} 50%{transform:rotateX(90deg)} 100%{transform:rotateX(0)} }
      `}</style>
    </section>
  );
}
