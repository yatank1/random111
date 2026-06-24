"use client";

import { useEffect, useRef, useState } from "react";

interface Props { images: string[]; }

const orbColors = ["#f43f5e","#e879f9","#f59e0b","#fb7185","#a855f7","#f97316","#fbbf24","#ec4899"];

export default function FloatingPhotoOrb({ images }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [tick,    setTick]    = useState(0);
  const [visible, setVisible] = useState(false);
  const [vw,      setVw]      = useState(400);
  const rafRef = useRef(0);

  useEffect(() => {
    const upd = () => setVw(window.innerWidth);
    upd();
    window.addEventListener("resize", upd);
    return () => window.removeEventListener("resize", upd);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const loop = () => { setTick(t => t + 1); rafRef.current = requestAnimationFrame(loop); };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [visible]);

  const count  = Math.min(images.length, 7);
  const imgs   = images.slice(0, count);
  // Scale everything down on mobile
  const size   = Math.min(vw * 0.75, 300);
  const radius = size * 0.42;
  const petal  = Math.max(44, size * 0.22);
  const core   = size * 0.22;

  return (
    <div ref={sectionRef} style={{
      position: "relative", width: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 0", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", width: size * 1.2, height: size * 1.2,
        borderRadius: "50%",
        background: "radial-gradient(circle,rgba(244,63,94,0.12) 0%,transparent 70%)",
        animation: "orbGlow 4s ease-in-out infinite",
        pointerEvents: "none",
      }}/>

      <div style={{ width: size, height: size, perspective: 800 }}>
        <div style={{
          width: "100%", height: "100%", position: "relative",
          transformStyle: "preserve-3d",
          transform: `rotateY(${tick * 0.45}deg) rotateX(-8deg)`,
          transition: "transform 0.1s linear",
        }}>
          {/* Core sphere */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%) translateZ(0px)",
            width: core, height: core, borderRadius: "50%",
            background: "radial-gradient(circle at 35% 35%,rgba(255,180,200,0.45),rgba(244,63,94,0.2) 55%,transparent 80%)",
            border: "1px solid rgba(244,63,94,0.4)",
            boxShadow: "0 0 30px rgba(244,63,94,0.4),0 0 60px rgba(244,63,94,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: core * 0.38,
          }}>
            <span style={{ filter: "drop-shadow(0 0 6px #f43f5e)" }}>❤️</span>
          </div>

          {/* Orbiting photos */}
          {imgs.map((img, i) => {
            const angle = (i / count) * 360;
            const rad   = (angle * Math.PI) / 180;
            const tx    = Math.cos(rad) * radius;
            const tz    = Math.sin(rad) * radius;
            return (
              <div key={i} style={{
                position: "absolute", top: "50%", left: "50%",
                transform: `translate(-50%,-50%) translateX(${tx}px) translateZ(${tz}px)`,
                transformStyle: "preserve-3d",
              }}>
                <div style={{
                  width: petal, height: petal, borderRadius: "50%",
                  overflow: "hidden",
                  border: `2px solid ${orbColors[i % orbColors.length]}`,
                  boxShadow: `0 0 12px ${orbColors[i%orbColors.length]}70`,
                  background: "#000",
                  position: "relative",
                }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                  <div style={{
                    position:"absolute", inset:0, borderRadius:"50%",
                    background: "linear-gradient(135deg,rgba(255,255,255,0.12) 0%,transparent 55%)",
                  }}/>
                </div>
              </div>
            );
          })}

          {/* Outer ring */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%,-50%) translateZ(-15px)",
            width: size * 0.88, height: size * 0.88, borderRadius: "50%",
            border: "1px solid rgba(244,63,94,0.12)",
          }}/>
        </div>
      </div>

      <style>{`@keyframes orbGlow{0%,100%{transform:scale(1);opacity:0.8}50%{transform:scale(1.12);opacity:1}}`}</style>
    </div>
  );
}
