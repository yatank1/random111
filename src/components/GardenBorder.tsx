"use client";

import { useState, useEffect } from "react";

/**
 * Fixed full-screen garden border overlay.
 * Scales down gracefully on mobile — smaller flowers, lighter opacity.
 */
export default function GardenBorder() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scale = mobile ? 0.55 : 1;
  const op    = mobile ? 0.55 : 0.82;

  return (
    <div style={{
      position: "fixed", inset: 0,
      pointerEvents: "none",
      zIndex: 40,
      overflow: "hidden",
    }}>
      <svg
        width="100%" height="100%"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* TOP-LEFT */}
        <g opacity={op}>
          <path d="M 18 0 C 22 80 10 160 28 240 C 36 290 20 340 32 400"
            fill="none" stroke="#4a7c3f" strokeWidth={2} strokeLinecap="round"/>
          <path d="M 0 18 C 60 8 120 22 180 12 C 240 2 300 20 360 10 C 400 4 440 16 480 8"
            fill="none" stroke="#4a7c3f" strokeWidth={1.8} strokeLinecap="round"/>
          <Leaf x={60}  y={12} r={8}  rotate={-20}/>
          <Leaf x={130} y={18} r={7}  rotate={15}/>
          <Leaf x={200} y={9}  r={9}  rotate={-10}/>
          <Leaf x={290} y={15} r={7}  rotate={20}/>
          <Leaf x={20}  y={90} r={10} rotate={-40}/>
          <Leaf x={28}  y={160}r={9}  rotate={35}/>
          <Leaf x={22}  y={230}r={11} rotate={-50}/>
          <Lavender x={80}  y={6}  rotate={-5}/>
          <Lavender x={160} y={14} rotate={8}/>
          <Lavender x={330} y={8}  rotate={-3}/>
          <Daisy x={10}  y={380} r={18} petal="#fda4af" centre="#f59e0b" rotate={0}/>
          <Daisy x={40}  y={340} r={14} petal="#e9d5ff" centre="#f59e0b" rotate={20}/>
          <Daisy x={-4}  y={310} r={12} petal="#fecdd3" centre="#f59e0b" rotate={45}/>
          <Daisy x={60}  y={370} r={16} petal="#fda4af" centre="#fbbf24" rotate={15}/>
          <Daisy x={28}  y={290} r={10} petal="#ddd6fe" centre="#f59e0b" rotate={30}/>
          <Daisy x={14}  y={185} r={10} petal="#fecdd3" centre="#f59e0b" rotate={10}/>
          <Daisy x={260} y={16} r={9}  petal="#fecdd3" centre="#f59e0b" rotate={5}/>
          <Daisy x={410} y={10} r={8}  petal="#e9d5ff" centre="#f59e0b" rotate={35}/>
        </g>

        {/* TOP-RIGHT */}
        <g transform="translate(1440,0) scale(-1,1)" opacity={op * 0.88}>
          <path d="M 18 0 C 22 70 12 150 26 220 C 34 265 18 310 30 370"
            fill="none" stroke="#4a7c3f" strokeWidth={1.8} strokeLinecap="round"/>
          <path d="M 0 16 C 50 6 110 20 170 10 C 220 2 270 18 320 8 C 360 2 400 14 440 6"
            fill="none" stroke="#4a7c3f" strokeWidth={1.6} strokeLinecap="round"/>
          <Leaf x={55}  y={10} r={7}  rotate={20}/>
          <Leaf x={130} y={16} r={8}  rotate={-15}/>
          <Leaf x={20}  y={85} r={9}  rotate={-35}/>
          <Leaf x={26}  y={155}r={8}  rotate={30}/>
          <Lavender x={90}  y={8}  rotate={5}/>
          <Lavender x={175} y={13} rotate={-6}/>
          <Daisy x={10}  y={350} r={16} petal="#fda4af" centre="#f59e0b" rotate={10}/>
          <Daisy x={36}  y={315} r={12} petal="#ddd6fe" centre="#f59e0b" rotate={30}/>
          <Daisy x={260} y={14} r={8}  petal="#fda4af" centre="#fbbf24" rotate={20}/>
          <Daisy x={390} y={8}  r={7}  petal="#e9d5ff" centre="#f59e0b" rotate={35}/>
        </g>

        {/* BOTTOM-LEFT */}
        <g transform="translate(0,900) scale(1,-1)" opacity={op * 0.72}>
          <path d="M 18 0 C 24 70 10 150 28 220 C 36 268 20 320 32 380"
            fill="none" stroke="#4a7c3f" strokeWidth={1.8} strokeLinecap="round"/>
          <path d="M 0 18 C 55 8 115 22 175 12 C 235 2 295 20 355 10 C 400 4 450 16 500 8"
            fill="none" stroke="#4a7c3f" strokeWidth={1.6} strokeLinecap="round"/>
          <Leaf x={65}  y={12} r={8}  rotate={-18}/>
          <Leaf x={22}  y={90} r={10} rotate={-42}/>
          <Leaf x={28}  y={165}r={9}  rotate={33}/>
          <Lavender x={85}  y={6}  rotate={-6}/>
          <Lavender x={340} y={8}  rotate={-4}/>
          <Daisy x={10}  y={360} r={17} petal="#fda4af" centre="#f59e0b" rotate={5}/>
          <Daisy x={42}  y={325} r={13} petal="#e9d5ff" centre="#f59e0b" rotate={22}/>
          <Daisy x={270} y={15} r={9}  petal="#fda4af" centre="#fbbf24" rotate={8}/>
        </g>

        {/* BOTTOM-RIGHT */}
        <g transform="translate(1440,900) scale(-1,-1)" opacity={op * 0.6}>
          <path d="M 18 0 C 22 65 12 140 26 210 C 34 255 18 305 30 360"
            fill="none" stroke="#4a7c3f" strokeWidth={1.6} strokeLinecap="round"/>
          <path d="M 0 16 C 50 6 110 20 170 10 C 225 2 280 18 335 8"
            fill="none" stroke="#4a7c3f" strokeWidth={1.4} strokeLinecap="round"/>
          <Leaf x={55}  y={10} r={7}  rotate={22}/>
          <Leaf x={22}  y={82} r={9}  rotate={-38}/>
          <Lavender x={95}  y={8}  rotate={6}/>
          <Daisy x={10}  y={342} r={15} petal="#fda4af" centre="#f59e0b" rotate={12}/>
          <Daisy x={255} y={13} r={8}  petal="#fda4af" centre="#fbbf24" rotate={22}/>
        </g>

        {/* LEFT EDGE mid — only on desktop */}
        {!mobile && (
          <g opacity={0.38}>
            <path d="M 8 430 C 18 490 6 560 16 630 C 22 670 8 720 18 770"
              fill="none" stroke="#4a7c3f" strokeWidth={1.4} strokeLinecap="round"/>
            <Leaf x={12} y={470} r={8} rotate={35}/>
            <Leaf x={14} y={620} r={8} rotate={42}/>
            <Daisy x={4}  y={510} r={9}  petal="#fecdd3" centre="#f59e0b" rotate={20}/>
            <Daisy x={6}  y={700} r={10} petal="#fda4af" centre="#fbbf24" rotate={10}/>
          </g>
        )}

        {/* RIGHT EDGE mid — only on desktop */}
        {!mobile && (
          <g transform="translate(1440,0) scale(-1,1)" opacity={0.32}>
            <path d="M 8 430 C 18 490 6 560 16 630 C 22 670 8 720 18 770"
              fill="none" stroke="#4a7c3f" strokeWidth={1.4} strokeLinecap="round"/>
            <Leaf x={12} y={470} r={8} rotate={35}/>
            <Leaf x={14} y={620} r={8} rotate={42}/>
            <Daisy x={4}  y={510} r={9}  petal="#fecdd3" centre="#f59e0b" rotate={20}/>
            <Daisy x={6}  y={700} r={10} petal="#fda4af" centre="#fbbf24" rotate={10}/>
          </g>
        )}
      </svg>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function Leaf({ x, y, r, rotate }: { x: number; y: number; r: number; rotate: number }) {
  return (
    <ellipse cx={x} cy={y} rx={r} ry={r * 0.44}
      fill="#4a7c3f" opacity={0.52}
      transform={`rotate(${rotate},${x},${y})`}
    />
  );
}

function Lavender({ x, y, rotate }: { x: number; y: number; rotate: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate})`} opacity={0.68}>
      <path d="M 0 0 L 0 -22" stroke="#7c6fa0" strokeWidth={1.4} strokeLinecap="round"/>
      {[-15,-11,-7,-3,0].map((dy, i) => (
        <g key={i}>
          <ellipse cx={-2.5} cy={dy}   rx={2.2} ry={1.4} fill="#a78bda" opacity={0.8}/>
          <ellipse cx={2.5}  cy={dy-2} rx={2.2} ry={1.4} fill="#c4b5fd" opacity={0.8}/>
        </g>
      ))}
    </g>
  );
}

function Daisy({ x, y, r, petal, centre, rotate }: {
  x: number; y: number; r: number; petal: string; centre: string; rotate: number;
}) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate})`}>
      {Array.from({ length: 10 }).map((_, i) => {
        const a  = ((i * 360) / 10 * Math.PI) / 180;
        const px = Math.cos(a) * r * 0.84;
        const py = Math.sin(a) * r * 0.84;
        return (
          <ellipse key={i} cx={px} cy={py}
            rx={r * 0.37} ry={r * 0.21}
            fill={petal} opacity={0.86}
            transform={`rotate(${(i * 360) / 10},${px},${py})`}
          />
        );
      })}
      <circle r={r * 0.30} fill={centre} opacity={0.95}/>
      <circle r={r * 0.16} fill="#fef3c7" opacity={0.75}/>
    </g>
  );
}
