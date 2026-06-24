"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 100, suffix: "%",  label: "My heart",            emoji: "❤️" },
  { value: 365, suffix: "+",  label: "Days loving you",      emoji: "📅" },
  { value: 999, suffix: "+",  label: "Reasons you're perfect", emoji: "✨" },
  { value: 1,   suffix: "",   label: "Person I choose",      emoji: "👸" },
];

function CountUp({ to, duration = 1600 }: { to: number; duration?: number }) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          setVal(Math.floor(eased * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{val}</span>;
}

export default function LoveStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative overflow-hidden" style={{ padding: "40px 16px" }}>
      <div className="absolute top-0 inset-x-0 h-px" style={{ background:"linear-gradient(to right,transparent,rgba(244,63,94,0.2),transparent)" }}/>
      <div className="absolute bottom-0 inset-x-0 h-px" style={{ background:"linear-gradient(to right,transparent,rgba(244,63,94,0.2),transparent)" }}/>

      <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto">
        {stats.map((s, i) => (
          <div key={i} className="flex flex-col items-center gap-2 rounded-2xl text-center" style={{
            padding: "clamp(16px,4vw,28px) clamp(12px,3vw,20px)",
            background: "linear-gradient(135deg,rgba(244,63,94,0.07),rgba(255,255,255,0.03))",
            border: "1px solid rgba(244,63,94,0.12)",
            backdropFilter: "blur(12px)",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.92)",
            transition: `opacity 0.7s ease ${i*0.12}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i*0.12}s`,
          }}>
            <span style={{ fontSize: "clamp(1.6rem,6vw,2.2rem)", display:"inline-block", animation:`sFloat ${2.5+i*0.4}s ease-in-out ${i*0.2}s infinite` }}>
              {s.emoji}
            </span>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,8vw,3rem)", fontWeight:700, lineHeight:1 }}
                 className="gradient-text">
              <CountUp to={s.value} duration={1400+i*200}/>{s.suffix}
            </div>
            <p className="text-rose-200/50 font-inter tracking-wider uppercase" style={{ fontSize:"clamp(0.6rem,2vw,0.75rem)" }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
      <style>{`@keyframes sFloat{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-7px) rotate(5deg)}}`}</style>
    </div>
  );
}
