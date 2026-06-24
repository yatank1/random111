"use client";

import { useRef, useState, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glowColor?: string;
}

/**
 * Card that tilts in 3D on mouse hover — like a holographic card.
 */
export default function TiltCard({ children, className = "", style = {}, glowColor = "#f43f5e" }: Props) {
  const ref   = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [shine, setShine] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px   = (e.clientX - rect.left) / rect.width;
    const py   = (e.clientY - rect.top)  / rect.height;
    setTilt({ x: (py - 0.5) * -22, y: (px - 0.5) * 22 });
    setShine({ x: px * 100, y: py * 100 });
  };

  const onLeave = () => {
    setTilt({ x: 0, y: 0 });
    setShine({ x: 50, y: 50 });
    setHovered(false);
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{
        ...style,
        transform: hovered
          ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.04) translateZ(10px)`
          : "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1) translateZ(0px)",
        transition: hovered ? "transform 0.08s linear" : "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
        transformStyle: "preserve-3d",
        willChange: "transform",
        position: "relative",
        overflow: "hidden",
        boxShadow: hovered
          ? `0 30px 60px rgba(0,0,0,0.4), 0 0 30px ${glowColor}40`
          : `0 10px 30px rgba(0,0,0,0.2)`,
      }}
    >
      {children}

      {/* Holographic shine overlay */}
      {hovered && (
        <div style={{
          position: "absolute", inset: 0,
          background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,0.12) 0%, transparent 60%)`,
          pointerEvents: "none",
          borderRadius: "inherit",
          mixBlendMode: "screen",
        }}/>
      )}

      {/* Edge highlight */}
      <div style={{
        position: "absolute", inset: 0,
        borderRadius: "inherit",
        background: `linear-gradient(${135 + tilt.y}deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)`,
        pointerEvents: "none",
        opacity: hovered ? 1 : 0,
        transition: "opacity 0.3s",
      }}/>
    </div>
  );
}
