"use client";

import { useEffect, useRef, useState } from "react";

interface BouquetProps {
  images: string[];
}

const COLORS = [
  "#f43f5e","#e879f9","#f59e0b","#fb7185","#a855f7",
  "#f97316","#fbbf24","#ec4899","#34d399","#60a5fa","#ff6b9d",
];
const LABELS = [
  "My Cutie 🌸","Annesha ❤️","My Love 🌹","My World 💫","My Home 🏡",
  "My Star ✨","My Joy 💕","Forever 🌙","My Girl 👸","Precious 💎","Sunshine ☀️",
];

// Fan angles for each stem position (degrees from vertical, 0 = straight up)
const ANGLES_BY_COUNT: Record<number, number[]> = {
  1:  [0],
  2:  [-30,30],
  3:  [-45,0,45],
  4:  [-55,-18,18,55],
  5:  [-65,-32,0,32,65],
  6:  [-70,-42,-14,14,42,70],
  7:  [-75,-50,-25,0,25,50,75],
  8:  [-75,-54,-32,-11,11,32,54,75],
  9:  [-76,-57,-38,-19,0,19,38,57,76],
  10: [-76,-59,-42,-25,-8,8,25,42,59,76],
  11: [-77,-61,-46,-31,-16,0,16,31,46,61,77],
};

function SmallFlower({ x, y, r, color }: { x:number; y:number; r:number; color:string }) {
  return (
    <g>
      {[0,60,120,180,240,300].map((a,i) => {
        const rad = (a * Math.PI) / 180;
        const px = x + Math.cos(rad) * r * 1.1;
        const py = y + Math.sin(rad) * r * 1.1;
        return (
          <ellipse key={i}
            cx={(x+px)/2} cy={(y+py)/2}
            rx={r*0.72} ry={r*0.42}
            fill={color}
            transform={`rotate(${a},(${(x+px)/2}),(${(y+py)/2}))`}
          />
        );
      })}
      <circle cx={x} cy={y} r={r*0.38} fill="rgba(255,255,200,0.9)" />
    </g>
  );
}

export default function BouquetSection({ images }: BouquetProps) {
  const sectionRef  = useRef<HTMLElement>(null);
  const [bloomed,   setBloomed]   = useState(false);
  const [progress,  setProgress]  = useState(0);   // 0→1 (drives per-stem CSS delay)
  const [tick,      setTick]      = useState(0);   // for float animation
  const [active,    setActive]    = useState<number | null>(null);
  const [vw,        setVw]        = useState(800);
  const [vh,        setVh]        = useState(600);
  const rafRef      = useRef(0);
  const startRef    = useRef(0);
  const inViewRef   = useRef(false);

  const count  = Math.min(images.length, 11);
  const imgs   = images.slice(0, count);
  const angles = ANGLES_BY_COUNT[count] ?? ANGLES_BY_COUNT[11]!;

  // viewport size
  useEffect(() => {
    const upd = () => { setVw(window.innerWidth); setVh(window.innerHeight); };
    upd();
    window.addEventListener("resize", upd);
    return () => window.removeEventListener("resize", upd);
  }, []);

  // Float tick
  useEffect(() => {
    let id: number;
    const loop = () => { setTick(t => t + 1); id = requestAnimationFrame(loop); };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  // Bloom: runs a 0→1 animation over 2.8 s
  const bloom = () => {
    setBloomed(false);
    setProgress(0);
    startRef.current = 0;
    cancelAnimationFrame(rafRef.current);
    const run = (now: number) => {
      if (!startRef.current) startRef.current = now;
      const p = Math.min(1, (now - startRef.current) / 2800);
      setProgress(p);
      if (p < 1) rafRef.current = requestAnimationFrame(run);
      else setBloomed(true);
    };
    rafRef.current = requestAnimationFrame(run);
  };

  // IntersectionObserver — re-bloom every entry
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !inViewRef.current) {
        inViewRef.current = true;
        bloom();
      }
      if (!e.isIntersecting) inViewRef.current = false;
    }, { threshold: 0.35 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => { obs.disconnect(); cancelAnimationFrame(rafRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ease-out-expo
  const ease = (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * Math.max(0, Math.min(1, t)));

  // geometry
  const cx      = vw / 2;
  const baseY   = vh * 0.84;          // handle Y
  const stemLen = Math.min(baseY * 0.72, vw * 0.37, 340);
  const R       = Math.max(40, Math.min(vw * 0.078, 76)); // photo radius

  // float offsets
  const now   = tick;  // frame counter
  const globalFloat = Math.sin(now * 0.018) * 7;
  const sway        = Math.sin(now * 0.012) * 2.5; // degrees

  return (
    <section
      ref={sectionRef}
      style={{ position:"relative", width:"100%", height:"100vh", overflow:"hidden" }}
    >
      {/* Background glow */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        background:"radial-gradient(ellipse 70% 60% at 50% 80%, rgba(244,63,94,0.16) 0%, transparent 70%)",
      }}/>

      {/* Title — top centre, clear of all petals */}
      <div style={{
        position:"absolute", top:"3vh", left:0, right:0,
        textAlign:"center", zIndex:20, pointerEvents:"none",
        opacity: progress > 0.05 ? 1 : 0,
        transition:"opacity 0.8s",
      }}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-rose mb-2">
          <span className="text-rose-400/80 text-xs tracking-[0.35em] uppercase font-inter">
            A bouquet for you, Cutie
          </span>
        </div>
        <h2 style={{ fontFamily:"'Playfair Display',serif" }}
            className="text-2xl md:text-4xl font-bold text-white leading-tight">
          Every photo,{" "}
          <span className="gradient-text">a flower</span>
        </h2>
      </div>

      {/* Status — bottom, clear of petals */}
      <div style={{
        position:"absolute", bottom:"3vh", left:0, right:0,
        textAlign:"center", zIndex:20, pointerEvents:"none",
      }}>
        <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic" }}
           className="text-rose-200/50 text-sm md:text-base">
          {!bloomed
            ? "Blooming for you… 🌸"
            : "Tap any flower to see it ❤️"}
        </p>
      </div>

      {/* ── THE BOUQUET SVG ── */}
      <svg
        width={vw} height={vh}
        viewBox={`0 0 ${vw} ${vh}`}
        style={{ position:"absolute", top:0, left:0 }}
      >
        <defs>
          {imgs.map((_, i) => (
            <clipPath key={i} id={`clip-${i}`}>
              <circle cx="0" cy="0" r={R} />
            </clipPath>
          ))}
          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Whole bouquet group — float + sway */}
        <g transform={`
          translate(${cx}, ${baseY + globalFloat})
          rotate(${sway}, 0, 0)
          translate(${-cx}, ${-(baseY + globalFloat)})
        `}>

          {imgs.map((img, i) => {
            // stagger: centre first, edges last
            const mid   = (count - 1) / 2;
            const dist  = Math.abs(i - mid) / Math.max(1, mid);
            const delay = dist * 0.42;
            const p     = ease((progress - delay) / (1 - delay));
            if (p <= 0) return null;

            const angleDeg = angles[i] * p;
            const angleRad = (angleDeg * Math.PI) / 180;

            // stem tip
            const tx = cx + Math.sin(angleRad) * stemLen;
            const ty = baseY - Math.cos(angleRad) * stemLen;

            // bezier CP for curved stem
            const cpx = cx + Math.sin(angleRad * 0.5) * stemLen * 0.55;
            const cpy = baseY - Math.cos(angleRad * 0.5) * stemLen * 0.57;

            const col = COLORS[i % COLORS.length];

            // individual petal float
            const pFloat = bloomed ? Math.sin(now * 0.016 + i * 0.7) * 5 : 0;
            const finalTx = tx;
            const finalTy = ty + pFloat;

            // bezier point helper
            const bpt = (t: number) => ({
              x: (1-t)*(1-t)*cx + 2*(1-t)*t*cpx + t*t*finalTx,
              y: (1-t)*(1-t)*baseY + 2*(1-t)*t*cpy + t*t*finalTy,
            });

            const leafOpacity = Math.max(0, (p - 0.5) / 0.5);
            const decoOpacity = Math.max(0, (p - 0.6) / 0.4);
            const petalScale  = 0.05 + p * 0.95;

            return (
              <g key={i}>
                {/* ── STEM ── */}
                <path
                  d={`M ${cx} ${baseY} Q ${cpx} ${cpy} ${finalTx} ${finalTy}`}
                  fill="none" stroke={col}
                  strokeWidth={2.5} strokeLinecap="round"
                  opacity={Math.min(0.9, 0.2 + p * 0.7)}
                  filter="url(#glow)"
                />

                {/* ── LEAVES ── */}
                {leafOpacity > 0 && [0.32, 0.60].map((t, li) => {
                  const pt = bpt(t);
                  const la = angleDeg * t + (li === 0 ? -52 : 52);
                  return (
                    <g key={li} opacity={leafOpacity}>
                      <ellipse
                        cx={pt.x} cy={pt.y}
                        rx={11} ry={5.5}
                        fill={col} opacity={0.5}
                        transform={`rotate(${la},${pt.x},${pt.y})`}
                      />
                    </g>
                  );
                })}

                {/* ── SMALL DECORATIVE FLOWERS on stem ── */}
                {decoOpacity > 0 && [0.28, 0.52, 0.74].map((t, di) => {
                  const pt     = bpt(t);
                  const perp   = angleRad + Math.PI / 2;
                  const side   = di % 2 === 0 ? 1 : -1;
                  const offset = 16;
                  const fx = pt.x + Math.cos(perp) * side * offset;
                  const fy = pt.y + Math.sin(perp) * side * offset;
                  return (
                    <g key={di} opacity={decoOpacity * 0.8}>
                      <SmallFlower cx={fx} cy={fy} r={4 + di} color={col} />
                    </g>
                  );
                })}

                {/* ── PHOTO PETAL ── */}
                <g
                  transform={`translate(${finalTx},${finalTy}) scale(${petalScale})`}
                  style={{ cursor:"pointer" }}
                  onClick={() => setActive(active === i ? null : i)}
                >
                  {/* outer petal "flower" shape behind photo */}
                  {[0,45,90,135,180,225,270,315].map((a, pi) => {
                    const ar = (a * Math.PI) / 180;
                    const px = Math.cos(ar) * (R + 10);
                    const py = Math.sin(ar) * (R + 10);
                    return (
                      <ellipse key={pi}
                        cx={(0 + px) / 2} cy={(0 + py) / 2}
                        rx={R * 0.32} ry={R * 0.20}
                        fill={col} opacity={0.38}
                        transform={`rotate(${a},(${(0+px)/2}),(${(0+py)/2}))`}
                      />
                    );
                  })}

                  {/* glow bg */}
                  <circle r={R + 14} fill={col} opacity={active===i ? 0.22 : 0.10} />

                  {/* photo */}
                  <image
                    href={img}
                    x={-R} y={-R}
                    width={R*2} height={R*2}
                    clipPath={`url(#clip-${i})`}
                    preserveAspectRatio="xMidYMid slice"
                  />

                  {/* border */}
                  <circle r={R} fill="none"
                    stroke={col}
                    strokeWidth={active===i ? 3.5 : 2.5}
                    opacity={0.9}
                  />

                  {/* active pulse */}
                  {active === i && (
                    <circle r={R + 10} fill="none"
                      stroke={col} strokeWidth={2} opacity={0.5}
                      style={{ animation:"bPulse 1.8s ease-out infinite" }}
                    />
                  )}
                </g>
              </g>
            );
          })}

          {/* ── HANDLE ── */}
          {/* wrap paper cone */}
          <path
            d={`M ${cx-36} ${baseY-3} L ${cx-25} ${baseY+72} L ${cx+25} ${baseY+72} L ${cx+36} ${baseY-3} Z`}
            fill="rgba(244,63,94,0.14)"
            stroke="rgba(244,63,94,0.32)" strokeWidth={1.5}
          />
          {/* wrap texture */}
          {[-14,0,14].map((dx,i)=>(
            <line key={i}
              x1={cx+dx} y1={baseY+2}
              x2={cx+dx+(dx>0?3:dx<0?-3:0)} y2={baseY+68}
              stroke="rgba(244,63,94,0.15)" strokeWidth={1}
            />
          ))}
          {/* ribbon */}
          <ellipse cx={cx-19} cy={baseY-22} rx={18} ry={11}
            fill="rgba(244,63,94,0.12)" stroke="rgba(244,63,94,0.5)" strokeWidth={1.5}
            transform={`rotate(-22,${cx-19},${baseY-22})`}/>
          <ellipse cx={cx+19} cy={baseY-22} rx={18} ry={11}
            fill="rgba(244,63,94,0.12)" stroke="rgba(244,63,94,0.5)" strokeWidth={1.5}
            transform={`rotate(22,${cx+19},${baseY-22})`}/>
          <circle cx={cx} cy={baseY-20} r={10}
            fill="rgba(244,63,94,0.38)" stroke="rgba(244,63,94,0.7)" strokeWidth={1.5}/>
          <text x={cx} y={baseY-16} textAnchor="middle" fontSize={11}>❤️</text>

          {/* deco flowers at base */}
          {[-30,0,30].map((dx,i)=>(
            <g key={i} opacity={0.55}>
              <SmallFlower
                cx={cx+dx} cy={baseY+74}
                r={5} color={COLORS[(i*4)%COLORS.length]}
              />
            </g>
          ))}

          {/* floating sparkles — appear when bloom is 80%+ */}
          {progress > 0.8 && (
            <g opacity={(progress-0.8)/0.2}>
              {[
                { x:cx-stemLen*0.72, y:baseY-stemLen*0.58, e:"🌸" },
                { x:cx+stemLen*0.68, y:baseY-stemLen*0.54, e:"✨" },
                { x:cx-stemLen*0.20, y:baseY-stemLen*0.95, e:"💕" },
                { x:cx+stemLen*0.18, y:baseY-stemLen*0.98, e:"⭐" },
                { x:cx,              y:baseY-stemLen*1.05,  e:"🌷" },
              ].map((s,i)=>(
                <text key={i}
                  x={s.x + Math.sin(now*0.02 + i*1.2)*6}
                  y={s.y + Math.cos(now*0.018 + i*0.9)*5}
                  textAnchor="middle" fontSize={16}
                  opacity={0.55 + Math.sin(now*0.04+i)*0.25}
                  style={{ pointerEvents:"none" }}
                >{s.e}</text>
              ))}
            </g>
          )}
        </g>
      </svg>

      {/* ── PHOTO MODAL ── */}
      {active !== null && (
        <div
          style={{
            position:"fixed", inset:0, zIndex:300,
            background:"rgba(6,0,15,0.94)",
            backdropFilter:"blur(22px)",
            display:"flex", alignItems:"center", justifyContent:"center",
          }}
          onClick={()=>setActive(null)}
        >
          <div style={{
            position:"absolute", width:500, height:500, borderRadius:"50%",
            background:`radial-gradient(circle,${COLORS[active%COLORS.length]}30 0%,transparent 70%)`,
            filter:"blur(50px)", pointerEvents:"none",
          }}/>
          <button onClick={()=>setActive(null)} style={{
            position:"absolute", top:20, right:20, width:40, height:40,
            borderRadius:"50%", background:"rgba(255,255,255,0.07)",
            border:"1px solid rgba(255,255,255,0.12)",
            color:"rgba(255,255,255,0.6)", fontSize:16,
            cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
          }}>✕</button>
          <div
            onClick={e=>e.stopPropagation()}
            style={{ animation:"ppop 0.4s cubic-bezier(0.16,1,0.3,1)", position:"relative", textAlign:"center" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgs[active]} alt=""
              style={{
                maxWidth:"min(88vw,520px)", maxHeight:"76vh",
                objectFit:"contain", borderRadius:18, display:"block",
                boxShadow:`0 0 80px ${COLORS[active%COLORS.length]}55,0 30px 60px rgba(0,0,0,0.6)`,
                border:`2px solid ${COLORS[active%COLORS.length]}55`,
              }}/>
            <div style={{marginTop:14}}>
              <span className="px-5 py-2 rounded-full text-sm font-inter text-white"
                style={{background:`linear-gradient(135deg,${COLORS[active%COLORS.length]}cc,${COLORS[active%COLORS.length]}70)`}}>
                {LABELS[active%LABELS.length]}
              </span>
            </div>
            {active > 0 && (
              <button onClick={e=>{e.stopPropagation();setActive(a=>a!==null?a-1:0);}}
                style={{position:"absolute",left:-52,top:"38%",fontSize:44,color:"rgba(255,255,255,0.4)",background:"none",border:"none",cursor:"pointer"}}>‹</button>
            )}
            {active < imgs.length-1 && (
              <button onClick={e=>{e.stopPropagation();setActive(a=>a!==null?a+1:0);}}
                style={{position:"absolute",right:-52,top:"38%",fontSize:44,color:"rgba(255,255,255,0.4)",background:"none",border:"none",cursor:"pointer"}}>›</button>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes bPulse {
          0%   { r:${R+10}px; opacity:0.5; }
          100% { r:${R+28}px; opacity:0; }
        }
        @keyframes ppop {
          from { opacity:0; transform:scale(0.86) translateY(16px); }
          to   { opacity:1; transform:scale(1)    translateY(0); }
        }
      `}</style>
    </section>
  );
}
