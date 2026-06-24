"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import type { ImageData } from "./LoveWebsiteClient";

interface Chapter {
  id: string;
  date: string;
  title: string;
  description: string;
  emoji: string;
  color: string;
  images: string[];
  videoUrl?: string | null;
}

function buildChapters(imageData: ImageData): Chapter[] {
  return [
    {
      id: "april18",
      date: "April 18",
      title: "The Beginning",
      description:
        "Some days stay in your heart forever. This was one of those days — everything felt soft and golden, and I knew Annesha was someone truly special.",
      emoji: "🌸",
      color: "#f43f5e",
      images: imageData.april18,
    },
    {
      id: "april19",
      date: "April 19",
      title: "The Day After",
      description:
        "One day with Annesha is never enough. Every moment felt like a continuation of something beautiful — and I never wanted it to end.",
      emoji: "🌷",
      color: "#e879f9",
      images: imageData.april19,
      videoUrl: imageData.videos.april19,
    },
    {
      id: "her",
      date: "Always",
      title: "Annesha",
      description:
        "Just her. The way she laughs, the way she looks, the way she exists — effortlessly, beautifully, completely herself. These moments remind me every day why I fell.",
      emoji: "👸",
      color: "#f59e0b",
      images: imageData.her,
      videoUrl: imageData.videos.her,
    },
    {
      id: "jan18",
      date: "January 18",
      title: "Winter Warmth",
      description:
        "Cold days are nothing when Annesha is around. She brings warmth into every room, every second, every version of my life.",
      emoji: "❄️",
      color: "#60a5fa",
      images: imageData.jan18,
    },
    {
      id: "july23",
      date: "July 23",
      title: "Summer Magic",
      description:
        "Summer with Annesha is a different kind of warmth — the kind that stays in your chest long after the day ends. Every photo holds a little piece of magic.",
      emoji: "☀️",
      color: "#f97316",
      images: imageData.july23,
      videoUrl: imageData.videos.july23,
    },
    {
      id: "december25",
      date: "December 25",
      title: "Christmas With Her",
      description:
        "The best gift is always Annesha. On the most magical day of the year, she made everything even more magical just by being there.",
      emoji: "🎄",
      color: "#22c55e",
      images: imageData.december25,
    },
  ].filter((c) => c.images.length > 0);
}

// ─── Inline Video Player ────────────────────────────────────────────────────
function VideoModal({
  src,
  color,
  onClose,
}: {
  src: string;
  color: string;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Auto-play when opened
    videoRef.current?.play().catch(() => {});
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.96)", backdropFilter: "blur(12px)" }}
      onClick={onClose}
    >
      {/* Glow behind video */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: `radial-gradient(circle, ${color}30 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      {/* Close button */}
      <button
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
        style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
        onClick={onClose}
      >
        ✕
      </button>

      {/* Video container */}
      <div
        className="relative w-full max-w-3xl mx-4"
        onClick={(e) => e.stopPropagation()}
        style={{
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: `0 0 80px ${color}50, 0 0 160px ${color}20, 0 30px 80px rgba(0,0,0,0.8)`,
          border: `1px solid ${color}30`,
          animation: "videoIn 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Top bar */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ background: `linear-gradient(135deg, ${color}20, rgba(0,0,0,0.4))` }}
        >
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
          <span className="ml-3 text-white/40 text-xs font-inter tracking-widest uppercase">
            ❤️ Annesha
          </span>
        </div>

        <video
          ref={videoRef}
          src={src}
          controls
          playsInline
          className="w-full"
          style={{
            display: "block",
            maxHeight: "75vh",
            background: "#000",
          }}
        />

        {/* Bottom glow bar */}
        <div
          style={{
            height: 3,
            background: `linear-gradient(to right, transparent, ${color}, transparent)`,
          }}
        />
      </div>

      <style>{`
        @keyframes videoIn {
          from { opacity: 0; transform: scale(0.88) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

// ─── Lightbox ───────────────────────────────────────────────────────────────
function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: string[];
  startIndex: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIndex);
  const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        className="absolute top-5 right-5 text-white/60 hover:text-rose-400 text-3xl transition-colors z-10"
        onClick={onClose}
      >✕</button>
      <button
        className="absolute left-2 md:left-6 text-white/50 hover:text-rose-400 text-6xl transition-colors z-10 px-2 py-4 select-none"
        onClick={(e) => { e.stopPropagation(); prev(); }}
      >‹</button>
      <div
        className="relative px-16 max-w-4xl w-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={idx}
          src={images[idx]}
          alt={`Photo ${idx + 1}`}
          style={{
            maxHeight: "88vh",
            maxWidth: "100%",
            objectFit: "contain",
            borderRadius: 14,
            animation: "lbFade 0.25s ease-out",
            boxShadow: "0 0 60px rgba(244,63,94,0.3)",
          }}
        />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/40 text-sm font-inter">
          {idx + 1} / {images.length}
        </div>
      </div>
      <button
        className="absolute right-2 md:right-6 text-white/50 hover:text-rose-400 text-6xl transition-colors z-10 px-2 py-4 select-none"
        onClick={(e) => { e.stopPropagation(); next(); }}
      >›</button>
      <style>{`
        @keyframes lbFade { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
      `}</style>
    </div>
  );
}

// ─── Chapter card ────────────────────────────────────────────────────────────
function ChapterCard({ chapter, index }: { chapter: Chapter; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || chapter.images.length <= 1) return;
    const t = setInterval(() => setActiveImg((i) => (i + 1) % chapter.images.length), 2600);
    return () => clearInterval(t);
  }, [visible, chapter.images.length]);

  if (chapter.images.length === 0) return null;

  const thumbs = chapter.images.slice(0, 7);

  return (
    <>
      <div
        ref={cardRef}
        className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0 mb-24 md:mb-36 transition-all duration-1000 ease-out ${
          visible
            ? "opacity-100 translate-x-0"
            : isLeft ? "opacity-0 -translate-x-20" : "opacity-0 translate-x-20"
        } ${!isLeft ? "md:flex-row-reverse" : ""}`}
      >
        {/* Timeline node (desktop) */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center z-20 gap-2">
          <div
            className="relative w-16 h-16 rounded-full flex items-center justify-center text-2xl"
            style={{
              background: `radial-gradient(circle, ${chapter.color}35, ${chapter.color}10)`,
              border: `2px solid ${chapter.color}55`,
              boxShadow: `0 0 24px ${chapter.color}40, 0 0 60px ${chapter.color}20`,
            }}
          >
            {chapter.emoji}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{ border: `1px solid ${chapter.color}40`, animation: "nodeRing 2.2s ease-out infinite" }}
            />
          </div>
          <span className="text-xs font-inter tracking-widest uppercase font-semibold" style={{ color: chapter.color }}>
            {chapter.date}
          </span>
        </div>

        {/* Text side */}
        <div className={`flex-1 px-4 md:px-10 space-y-4 text-center md:text-left ${!isLeft ? "md:text-right" : ""}`}>
          {/* Mobile badge */}
          <div className="md:hidden flex items-center justify-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
              style={{ background: `${chapter.color}20`, border: `1px solid ${chapter.color}50` }}>
              {chapter.emoji}
            </div>
            <span className="text-sm font-inter tracking-widest uppercase font-semibold" style={{ color: chapter.color }}>
              {chapter.date}
            </span>
          </div>

          <h3
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
            style={{ textShadow: `0 0 40px ${chapter.color}40` }}
          >
            {chapter.title}
          </h3>
          <p className="text-rose-200/65 leading-relaxed text-base md:text-lg max-w-sm mx-auto md:mx-0">
            {chapter.description}
          </p>

          {/* Thumbnails */}
          <div className={`flex gap-2 flex-wrap mt-2 justify-center ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
            {thumbs.map((img, i) => (
              <button
                key={i}
                onClick={() => { setActiveImg(i); setLightboxIndex(i); }}
                className="relative overflow-hidden rounded-lg transition-all duration-300 flex-shrink-0"
                style={{
                  width: 42,
                  height: 42,
                  outline: activeImg === i ? `2px solid ${chapter.color}` : "none",
                  outlineOffset: 2,
                  opacity: activeImg === i ? 1 : 0.5,
                  transform: activeImg === i ? "scale(1.14)" : "scale(1)",
                  boxShadow: activeImg === i ? `0 0 14px ${chapter.color}70` : "none",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </button>
            ))}
          </div>

          {/* ▶ Play video button */}
          {chapter.videoUrl && (
            <button
              onClick={() => setVideoOpen(true)}
              className={`group inline-flex items-center gap-3 px-5 py-3 rounded-full text-sm font-inter text-white transition-all duration-300 hover:scale-105 active:scale-95 ${!isLeft ? "md:self-end" : ""}`}
              style={{
                background: `linear-gradient(135deg, ${chapter.color}cc, ${chapter.color}60)`,
                boxShadow: `0 4px 24px ${chapter.color}40`,
                border: `1px solid ${chapter.color}40`,
              }}
            >
              {/* Animated play icon */}
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                <span className="text-sm pl-0.5">▶</span>
              </span>
              <span>Watch Video</span>
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: "white",
                  animation: "playPulse 1.5s ease-in-out infinite",
                  boxShadow: "0 0 6px white",
                }}
              />
            </button>
          )}
        </div>

        {/* Photo side */}
        <div className="flex-1 w-full px-4 md:px-10">
          <div className="relative group cursor-pointer" onClick={() => setLightboxIndex(activeImg)}>
            {/* Stacked cards */}
            <div className="absolute inset-0 rounded-2xl md:rounded-3xl"
              style={{ background: `${chapter.color}12`, transform: "rotate(4deg) scale(0.96)", border: `1px solid ${chapter.color}18` }} />
            <div className="absolute inset-0 rounded-2xl md:rounded-3xl"
              style={{ background: `${chapter.color}08`, transform: "rotate(-2.5deg) scale(0.98)", border: `1px solid ${chapter.color}10` }} />

            {/* Main photo */}
            <div
              className="relative overflow-hidden rounded-2xl md:rounded-3xl"
              style={{
                aspectRatio: "4/3",
                boxShadow: `0 25px 70px ${chapter.color}35, 0 0 0 1px ${chapter.color}20`,
              }}
            >
              {chapter.images.map((img, i) => (
                <div
                  key={i}
                  className="absolute inset-0 transition-all duration-700"
                  style={{
                    opacity: activeImg === i ? 1 : 0,
                    transform: activeImg === i ? "scale(1)" : "scale(1.04)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${chapter.title} ${i + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
              ))}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 glass rounded-full px-5 py-2 text-white text-sm font-inter">
                  View Full ↗
                </div>
              </div>

              {/* Counter */}
              <div
                className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-inter backdrop-blur-md"
                style={{ background: `${chapter.color}55`, color: "rgba(255,255,255,0.9)" }}
              >
                {activeImg + 1} / {chapter.images.length}
              </div>

              {/* Video indicator overlay on main photo */}
              {chapter.videoUrl && (
                <button
                  onClick={(e) => { e.stopPropagation(); setVideoOpen(true); }}
                  className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md text-white text-xs font-inter transition-all hover:scale-105"
                  style={{ background: `${chapter.color}60`, border: `1px solid ${chapter.color}40` }}
                >
                  <span>▶</span> Video
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox images={chapter.images} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}

      {/* Video modal */}
      {videoOpen && chapter.videoUrl && (
        <VideoModal src={chapter.videoUrl} color={chapter.color} onClose={() => setVideoOpen(false)} />
      )}

      <style>{`
        @keyframes nodeRing {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        @keyframes playPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.6); }
        }
      `}</style>
    </>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────
export default function TimelineSection({ imageData }: { imageData: ImageData }) {
  const chapters = buildChapters(imageData);

  return (
    <section id="timeline" className="relative py-24 px-2 md:px-4 overflow-hidden">
      <div className="text-center mb-20 reveal">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-rose mb-6">
          <span className="text-rose-400/70 text-xs tracking-[0.35em] uppercase">Every chapter</span>
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif" }}
          className="text-4xl md:text-6xl font-bold text-white mb-3">
          Our <span className="gradient-text">Story</span>
        </h2>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
          className="text-xl md:text-2xl text-rose-200/65">
          Moments with my Cutie that made me fall deeper every time.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Center line */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(244,63,94,0.4) 15%, rgba(245,158,11,0.3) 50%, rgba(244,63,94,0.4) 85%, transparent 100%)",
          }}
        />

        {chapters.map((chapter, i) => (
          <ChapterCard key={chapter.id} chapter={chapter} index={i} />
        ))}
      </div>
    </section>
  );
}
