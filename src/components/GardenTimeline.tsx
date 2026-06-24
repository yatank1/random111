"use client";

import { useRef, useEffect, useState } from "react";
import type { ImageData } from "./LoveWebsiteClient";

// ── Tiny SVG flower decoration ───────────────────────────────────────────────
function SvgFlower({
  x, y, r, color, rotate = 0, opacity = 1,
}: {
  x: number; y: number; r: number; color: string; rotate?: number; opacity?: number;
}) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate})`} opacity={opacity}>
      {[0, 60, 120, 180, 240, 300].map((a, i) => {
        const ar = (a * Math.PI) / 180;
        const px = Math.cos(ar) * r * 1.1;
        const py = Math.sin(ar) * r * 1.1;
        return (
          <ellipse
            key={i}
            cx={px / 2} cy={py / 2}
            rx={r * 0.75} ry={r * 0.42}
            fill={color}
            transform={`rotate(${a},${px / 2},${py / 2})`}
          />
        );
      })}
      <circle r={r * 0.42} fill="rgba(255,248,200,0.95)" />
    </g>
  );
}

// ── Flower border row ─────────────────────────────────────────────────────────
function FlowerBorder({ colors, flip = false }: { colors: string[]; flip?: boolean }) {
  const count = 14;
  return (
    <svg
      width="100%" height={44}
      viewBox="0 0 1000 44"
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", transform: flip ? "scaleY(-1)" : "none" }}
    >
      {/* vine */}
      <path
        d="M 0 22 Q 71 10 142 22 Q 213 34 284 22 Q 355 10 426 22 Q 497 34 568 22 Q 639 10 710 22 Q 781 34 852 22 Q 923 10 1000 22"
        fill="none" stroke="rgba(34,197,94,0.35)" strokeWidth={2}
      />
      {Array.from({ length: count }).map((_, i) => {
        const x = (i / (count - 1)) * 1000;
        const y = 22 + Math.sin((i / (count - 1)) * Math.PI * 2) * 6;
        const col = colors[i % colors.length];
        const r   = 5 + (i % 3) * 2;
        return (
          <g key={i}>
            {/* small leaf */}
            <ellipse
              cx={x} cy={y - r - 5}
              rx={5} ry={3}
              fill="rgba(34,197,94,0.4)"
              transform={`rotate(${i % 2 === 0 ? -30 : 30},${x},${y - r - 5})`}
            />
            <SvgFlower x={x} y={y} r={r} color={col} rotate={i * 25} />
          </g>
        );
      })}
    </svg>
  );
}

// ── Single chapter card ────────────────────────────────────────────────────────
interface Chapter {
  id: string;
  date: string;
  title: string;
  desc: string;
  emoji: string;
  color: string;
  images: string[];
  video?: string | null;
}

const FLOWER_COLORS = [
  "#f43f5e","#e879f9","#f59e0b","#fb7185",
  "#a855f7","#f97316","#fbbf24","#ec4899",
];

function GardenCard({ chapter, index, onImageClick }: {
  chapter: Chapter;
  index: number;
  onImageClick: (imgs: string[], i: number) => void;
}) {
  const cardRef    = useRef<HTMLDivElement>(null);
  const videoRef   = useRef<HTMLVideoElement>(null);
  const slideTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const [vis,          setVis]          = useState(false);
  const [active,       setActive]       = useState(0);
  const [showingVideo, setShowingVideo] = useState(false); // video visible in frame
  const isLeft = index % 2 === 0;

  // Start / stop the photo slideshow
  const startSlides = () => {
    if (slideTimer.current) clearInterval(slideTimer.current);
    if (chapter.images.length <= 1) return;
    slideTimer.current = setInterval(
      () => setActive(a => (a + 1) % chapter.images.length),
      2800
    );
  };
  const stopSlides = () => {
    if (slideTimer.current) { clearInterval(slideTimer.current); slideTimer.current = null; }
  };

  // IntersectionObserver — trigger on entry
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVis(true);
        if (chapter.video) {
          // Show video after card slides in (800ms)
          setTimeout(() => {
            setShowingVideo(true);
            stopSlides();
          }, 900);
        } else {
          startSlides();
        }
      } else {
        // Out of view — pause video, resume slides
        if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0; }
        setShowingVideo(false);
        startSlides();
      }
    }, { threshold: 0.4 });
    if (cardRef.current) obs.observe(cardRef.current);
    return () => { obs.disconnect(); stopSlides(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.video, chapter.images.length]);

  // When video becomes visible → auto-play (muted for browser policy)
  useEffect(() => {
    if (!showingVideo || !videoRef.current) return;
    const v = videoRef.current;
    v.muted = true;
    v.currentTime = 0;
    v.play().catch(() => {});
  }, [showingVideo]);

  // When video ends → go back to photos
  const handleVideoEnd = () => {
    setShowingVideo(false);
    setActive(0);
    startSlides();
  };

  if (chapter.images.length === 0) return null;
  const thumbs = chapter.images.slice(0, 6);

  return (
    <div
      ref={cardRef}
      className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 mb-20 md:mb-28 transition-all duration-1000 ${
        vis
          ? "opacity-100 translate-x-0 translate-y-0"
          : isLeft ? "opacity-0 -translate-x-16" : "opacity-0 translate-x-16"
      } ${!isLeft ? "md:flex-row-reverse" : ""}`}
    >
      {/* ── Timeline flower node (desktop) ── */}
      <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <svg width={80} height={80} viewBox="-40 -40 80 80">
          {/* outer ring */}
          <circle r={34} fill="none" stroke={chapter.color} strokeWidth={1} opacity={0.3}
            style={{ animation: `nodeRing 2.5s ease-out infinite` }} />
          {/* flower */}
          <SvgFlower x={0} y={0} r={16} color={chapter.color} />
          {/* date label */}
        </svg>
        <div className="text-center -mt-1">
          <span className="text-xs font-inter tracking-widest uppercase font-semibold"
            style={{ color: chapter.color }}>{chapter.date}</span>
        </div>
      </div>

      {/* ── Text side ── */}
      <div className={`flex-1 px-4 md:px-10 space-y-4 text-center md:text-left ${!isLeft ? "md:text-right" : ""}`}>
        {/* Mobile badge */}
        <div className="md:hidden flex items-center justify-center gap-2 mb-2">
          <svg width={36} height={36} viewBox="-18 -18 36 36">
            <SvgFlower x={0} y={0} r={12} color={chapter.color} />
          </svg>
          <span className="text-xs font-inter tracking-widest uppercase font-semibold"
            style={{ color: chapter.color }}>{chapter.date}</span>
        </div>

        <h3
          style={{ fontFamily: "'Playfair Display',serif", textShadow: `0 0 30px ${chapter.color}50` }}
          className="text-3xl md:text-4xl font-bold text-white"
        >
          {chapter.title}
        </h3>
        <p className="text-rose-200/60 leading-relaxed text-base md:text-lg max-w-sm mx-auto md:mx-0">
          {chapter.desc}
        </p>

        {/* ── Thumbnail strip — hide during video ── */}
        {!showingVideo && (
          <div className={`flex gap-2 flex-wrap mt-2 justify-center ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
            {thumbs.map((img, ti) => (
              <button
                key={ti}
                onClick={() => { setActive(ti); onImageClick(chapter.images, ti); }}
                className="relative overflow-hidden rounded-lg transition-all duration-300"
                style={{
                  width: 40, height: 40,
                  outline: active === ti ? `2px solid ${chapter.color}` : "none",
                  outlineOffset: 2,
                  opacity: active === ti ? 1 : 0.5,
                  transform: active === ti ? "scale(1.12)" : "scale(1)",
                  boxShadow: active === ti ? `0 0 12px ${chapter.color}60` : "none",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </button>
            ))}
          </div>
        )}

        {/* Video label while playing */}
        {showingVideo && (
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-rose-400"
              style={{ animation: "liveDot 1.2s ease-in-out infinite" }} />
            <span className="text-rose-300/60 text-xs font-inter tracking-wider">
              Playing video… photos return when done
            </span>
          </div>
        )}
      </div>

      {/* ── UNIFIED PHOTO + VIDEO FRAME ── */}
      <div className="flex-1 w-full px-4 md:px-10">
        <div className="relative" style={{ cursor: showingVideo ? "default" : "pointer" }}
          onClick={() => { if (!showingVideo) onImageClick(chapter.images, active); }}>

          {/* Stacked background cards */}
          <div className="absolute inset-0 rounded-2xl"
            style={{ background: `${chapter.color}10`, transform: "rotate(3deg) scale(0.97)", border: `1px solid ${chapter.color}18` }} />
          <div className="absolute inset-0 rounded-2xl"
            style={{ background: `${chapter.color}07`, transform: "rotate(-2deg) scale(0.985)", border: `1px solid ${chapter.color}10` }} />

          {/* Main frame */}
          <div className="relative overflow-hidden rounded-2xl group"
            style={{
              aspectRatio: "4/3",
              boxShadow: `0 20px 60px ${chapter.color}30, 0 0 0 1px ${chapter.color}20`,
              background: "#000",
            }}
          >
            {/* ── PHOTOS ── shown when no video */}
            {chapter.images.map((img, ii) => (
              <div key={ii}
                className="absolute inset-0 transition-all duration-700"
                style={{
                  opacity: !showingVideo && active === ii ? 1 : 0,
                  transform: !showingVideo && active === ii ? "scale(1)" : "scale(1.04)",
                }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt=""
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            ))}

            {/* ── VIDEO ── fills same frame */}
            {chapter.video && (
              <div className="absolute inset-0 transition-all duration-700"
                style={{ opacity: showingVideo ? 1 : 0, zIndex: showingVideo ? 10 : 0 }}>
                {/* Cute header bar */}
                <div className="absolute top-0 left-0 right-0 z-20 flex items-center gap-2 px-3 py-2"
                  style={{
                    background: `linear-gradient(to bottom,${chapter.color}60,transparent)`,
                    backdropFilter: "blur(4px)",
                  }}>
                  <div className="w-2 h-2 rounded-full bg-rose-400"
                    style={{ animation: showingVideo ? "liveDot 1.2s ease-in-out infinite" : "none" }} />
                  <span className="text-white/70 text-xs font-inter tracking-wider">
                    ❤️ {chapter.title}
                  </span>
                  <div className="ml-auto text-white/40 text-xs font-inter">video</div>
                </div>

                <video
                  ref={videoRef}
                  src={chapter.video}
                  muted
                  playsInline
                  controls
                  onEnded={handleVideoEnd}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                {/* Bottom glow */}
                <div className="absolute bottom-0 left-0 right-0 h-1 pointer-events-none"
                  style={{ background: `linear-gradient(to right,transparent,${chapter.color},transparent)` }} />
              </div>
            )}

            {/* Photo counter — only when showing photos */}
            {!showingVideo && (
              <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-inter backdrop-blur-md z-10"
                style={{ background: `${chapter.color}55`, color: "rgba(255,255,255,0.9)" }}>
                {active + 1} / {chapter.images.length}
              </div>
            )}

            {/* Hover overlay — only on photos */}
            {!showingVideo && (
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 glass rounded-full px-4 py-2 text-white text-sm font-inter transition-all">
                  View ↗
                </div>
              </div>
            )}
          </div>

          {/* Flower corner decorations */}
          {[
            { top: -10, left: -10 },
            { top: -10, right: -10 },
            { bottom: -10, left: -10 },
            { bottom: -10, right: -10 },
          ].map((pos, fi) => (
            <div key={fi} className="absolute pointer-events-none" style={{ ...pos, zIndex: 10 }}>
              <svg width={28} height={28} viewBox="-14 -14 28 28">
                <SvgFlower x={0} y={0} r={9} color={chapter.color} rotate={fi * 45} />
              </svg>
            </div>
          ))}

          {/* Side flowers */}
          {[
            { top: "50%", left: -14, transform: "translateY(-50%)" },
            { top: "50%", right: -14, transform: "translateY(-50%)" },
          ].map((pos, fi) => (
            <div key={fi} className="absolute pointer-events-none" style={{ ...pos as any, zIndex: 10 }}>
              <svg width={24} height={24} viewBox="-12 -12 24 24">
                <SvgFlower x={0} y={0} r={7} color={chapter.color} rotate={fi * 90} />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes nodeRing {
          0%  { r:34px; opacity:0.3; }
          100%{ r:46px; opacity:0;   }
        }
      `}</style>
    </div>
  );
}

// ── Ground grass + flower row at bottom ──────────────────────────────────────
function GardenGround({ color }: { color: string }) {
  return (
    <svg width="100%" height={80} viewBox="0 0 1200 80" preserveAspectRatio="xMidYMax slice"
      style={{ display: "block" }}>
      {/* Ground fill */}
      <path d="M 0 40 Q 150 25 300 40 Q 450 55 600 40 Q 750 25 900 40 Q 1050 55 1200 40 L 1200 80 L 0 80 Z"
        fill="rgba(34,197,94,0.06)" />
      {/* Grass blades */}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = (i / 29) * 1200;
        const h = 12 + (i % 4) * 6;
        return (
          <g key={i}>
            <path d={`M ${x} 40 Q ${x + 4} ${40 - h} ${x + 2} ${40 - h - 4}`}
              fill="none" stroke="rgba(34,197,94,0.35)" strokeWidth={1.5} strokeLinecap="round" />
            <path d={`M ${x + 6} 42 Q ${x + 10} ${40 - h * 0.7} ${x + 8} ${40 - h * 0.7 - 3}`}
              fill="none" stroke="rgba(34,197,94,0.25)" strokeWidth={1.2} strokeLinecap="round" />
          </g>
        );
      })}
      {/* Ground flowers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 50 + (i / 11) * 1100;
        return (
          <SvgFlower key={i} x={x} y={38}
            r={5 + (i % 3) * 2}
            color={FLOWER_COLORS[i % FLOWER_COLORS.length]}
            rotate={i * 30}
            opacity={0.7}
          />
        );
      })}
    </svg>
  );
}

// ── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ images, index, onClose }: { images: string[]; index: number; onClose: () => void }) {
  const [idx, setIdx] = useState(index);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIdx(i => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIdx(i => (i + 1) % images.length);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [images.length, onClose]);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-sm"
      onClick={onClose}>
      <button className="absolute top-5 right-5 text-white/60 hover:text-rose-400 text-3xl transition-colors z-10"
        onClick={onClose}>✕</button>
      <button className="absolute left-3 md:left-6 text-white/50 hover:text-rose-400 text-6xl z-10 px-2 py-4"
        onClick={e => { e.stopPropagation(); setIdx(i => (i - 1 + images.length) % images.length); }}>‹</button>
      <div className="px-16 max-w-4xl w-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={idx} src={images[idx]} alt=""
          style={{ maxHeight: "88vh", maxWidth: "100%", objectFit: "contain", borderRadius: 14,
            animation: "lbFade .25s ease-out", boxShadow: "0 0 60px rgba(244,63,94,0.3)" }} />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/40 text-sm font-inter">
          {idx + 1} / {images.length}
        </div>
      </div>
      <button className="absolute right-3 md:right-6 text-white/50 hover:text-rose-400 text-6xl z-10 px-2 py-4"
        onClick={e => { e.stopPropagation(); setIdx(i => (i + 1) % images.length); }}>›</button>
      <style>{`@keyframes lbFade{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export default function GardenTimeline({ imageData }: { imageData: ImageData }) {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const chapters: Chapter[] = [
    {
      id: "april18", date: "April 18", emoji: "🌸",
      title: "The Beginning",
      desc: "Some days stay in your heart forever. This was one of those days — golden, soft, and magical.",
      color: "#f43f5e", images: imageData.april18,
    },
    {
      id: "april19", date: "April 19", emoji: "🌷",
      title: "The Day After",
      desc: "One day with Annesha is never enough. Every moment felt like a continuation of something beautiful.",
      color: "#e879f9", images: imageData.april19, video: imageData.videos.april19,
    },
    {
      id: "her", date: "Always", emoji: "👸",
      title: "Annesha",
      desc: "Just her — effortlessly, beautifully, completely herself. These are the moments I fall for every day.",
      color: "#f59e0b", images: imageData.her, video: imageData.videos.her,
    },
    {
      id: "jan18", date: "January 18", emoji: "❄️",
      title: "Winter Warmth",
      desc: "Cold days are nothing when Annesha is around. She brings warmth into every room and every second.",
      color: "#60a5fa", images: imageData.jan18,
    },
    {
      id: "july23", date: "July 23", emoji: "☀️",
      title: "Remember This Trip",
      desc: "One of the best trips of my life — travelling more than 100 km that day, sharing endless laughs, creating beautiful memories, and spending every wonderful moment with you. Every mile was worth it because I got to experience it all with you. It's a day I'll always remember and a memory I'll always cherish. ❤️",
      color: "#f97316", images: imageData.july23, video: imageData.videos.july23,
    },
    {
      id: "dec25", date: "December 25", emoji: "🎄",
      title: "Christmas With Her",
      desc: "The best gift is always Annesha. On the most magical day of the year, she made it even more magical.",
      color: "#22c55e", images: imageData.december25,
    },
  ].filter(c => c.images.length > 0);

  const borderColors = ["#f43f5e","#e879f9","#f59e0b","#ec4899","#a855f7","#f97316","#fbbf24","#fb7185"];

  return (
    <section id="timeline" className="relative overflow-hidden" style={{ background: "transparent" }}>

      {/* ── TOP FLOWER BORDER ── */}
      <div className="relative z-10">
        <FlowerBorder colors={borderColors} />
      </div>

      {/* ── SECTION HEADER ── */}
      <div className="text-center py-16 px-4 reveal relative z-10">
        {/* decorative flowers around header */}
        <div className="flex items-center justify-center gap-3 mb-4">
          {["#f43f5e","#e879f9","#f59e0b"].map((c,i)=>(
            <svg key={i} width={24} height={24} viewBox="-12 -12 24 24">
              <SvgFlower x={0} y={0} r={8} color={c} rotate={i*30}/>
            </svg>
          ))}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-rose">
            <span className="text-rose-400/80 text-xs tracking-[0.35em] uppercase font-inter">Every chapter</span>
          </div>
          {["#f59e0b","#e879f9","#f43f5e"].map((c,i)=>(
            <svg key={i} width={24} height={24} viewBox="-12 -12 24 24">
              <SvgFlower x={0} y={0} r={8} color={c} rotate={i*40}/>
            </svg>
          ))}
        </div>

        <h2 style={{ fontFamily:"'Playfair Display',serif" }}
            className="text-4xl md:text-6xl font-bold text-white mb-3">
          Our <span className="gradient-text">Story</span>
        </h2>
        <p style={{ fontFamily:"'Cormorant Garamond',serif", fontStyle:"italic" }}
           className="text-xl md:text-2xl text-rose-200/65">
          Moments with my Cutie that made me fall deeper every time.
        </p>
      </div>

      {/* ── CHAPTERS ── */}
      <div className="relative max-w-6xl mx-auto px-2 md:px-4 z-10">
        {/* Centre vine line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 pointer-events-none"
          style={{ background: "linear-gradient(to bottom,transparent,rgba(34,197,94,0.3) 10%,rgba(244,63,94,0.25) 50%,rgba(34,197,94,0.3) 90%,transparent)" }} />

        {/* Tiny flowers along the vine */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 pointer-events-none" style={{ width: 1 }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{ position:"absolute", top:`${8+i*9}%`, left:"50%", transform:"translateX(-50%)" }}>
              <svg width={14} height={14} viewBox="-7 -7 14 14">
                <SvgFlower x={0} y={0} r={4.5} color={FLOWER_COLORS[i%FLOWER_COLORS.length]} rotate={i*36} opacity={0.5} />
              </svg>
            </div>
          ))}
        </div>

        {chapters.map((ch, i) => (
          <GardenCard
            key={ch.id}
            chapter={ch}
            index={i}
            onImageClick={(imgs, idx) => setLightbox({ images: imgs, index: idx })}
          />
        ))}
      </div>

      {/* ── GARDEN GROUND ── */}
      <div className="relative z-10 mt-8">
        <GardenGround color="#f43f5e" />
      </div>

      {/* ── BOTTOM FLOWER BORDER ── */}
      <div className="relative z-10">
        <FlowerBorder colors={borderColors.slice().reverse()} flip />
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
