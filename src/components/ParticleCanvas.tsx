"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  size: number;
  color: string;
  type: "star" | "dot" | "heart" | "sparkle";
  life: number; maxLife: number;
  twinkleSpeed: number;
}

const COLORS = [
  "#f43f5e", "#fb7185", "#fda4af",
  "#f59e0b", "#fbbf24",
  "#e879f9", "#d946ef",
  "#ffffff",
];

export default function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    const particles: Particle[] = [];

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.15 + 0.05),
      size: Math.random() * 2.5 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      type: (["star","star","star","dot","dot","sparkle","heart"] as const)[Math.floor(Math.random() * 7)],
      life: 0,
      maxLife: Math.random() * 400 + 200,
      twinkleSpeed: Math.random() * 0.04 + 0.01,
    });

    // Init
    for (let i = 0; i < 140; i++) {
      const p = spawn();
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    const drawStar = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const a2 = a + Math.PI / 4;
        i === 0 ? ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)) : ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
        ctx.lineTo(x + r * 0.4 * Math.cos(a2), y + r * 0.4 * Math.sin(a2));
      }
      ctx.closePath();
      ctx.fill();
    };

    const drawHeart = (x: number, y: number, s: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(s * 0.6, -s * 0.3, s * 1.2, s * 0.1, 0, s * 1.1);
      ctx.bezierCurveTo(-s * 1.2, s * 0.1, -s * 0.6, -s * 0.3, 0, s * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const frac   = p.life / p.maxLife;
        const twink  = 0.5 + 0.5 * Math.sin(p.life * p.twinkleSpeed * Math.PI * 2);
        const alpha  = Math.sin(frac * Math.PI) * 0.6 * twink;

        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;

        if (p.type === "star" || p.type === "sparkle") {
          drawStar(p.x, p.y, p.size * 2);
        } else if (p.type === "heart") {
          drawHeart(p.x, p.y, p.size * 1.5);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Add soft glow for stars
        if (p.type === "sparkle") {
          ctx.globalAlpha = alpha * 0.3;
          ctx.shadowBlur  = 8;
          ctx.shadowColor = p.color;
          drawStar(p.x, p.y, p.size * 3.5);
          ctx.shadowBlur = 0;
        }

        ctx.globalAlpha = 1;

        if (p.life >= p.maxLife || p.y < -20 || p.x < -20 || p.x > canvas.width + 20) {
          particles[i] = spawn();
        }
      }

      raf = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: "fixed", inset: 0,
        width: "100%", height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
