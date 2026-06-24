"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import ParticleCanvas    from "./ParticleCanvas";
import FloatingHearts    from "./FloatingHearts";
import NavBar            from "./NavBar";
import HeroSection       from "./HeroSection";
import EyeSection        from "./EyeSection";
import GardenTimeline    from "./GardenTimeline";
import LoveLetterSection from "./LoveLetterSection";
import FinalSection      from "./FinalSection";
import LoveStats         from "./LoveStats";
import MarqueeBanner     from "./MarqueeBanner";
import ScrollProgress    from "./ScrollProgress";
import DaysCounter       from "./DaysCounter";
import BouquetSection    from "./BouquetSection";
import GardenBorder      from "./GardenBorder";

// Dynamic — browser-only (no SSR)
const CursorTrail       = dynamic(() => import("./CursorTrail"),       { ssr: false });
const HeartBurst        = dynamic(() => import("./HeartBurst"),        { ssr: false });
const MusicPlayer       = dynamic(() => import("./MusicPlayer"),       { ssr: false });
const Heart3D           = dynamic(() => import("./Heart3D"),           { ssr: false });
const RibbonBanner      = dynamic(() => import("./RibbonBanner"),      { ssr: false });
const FloatingPhotoOrb  = dynamic(() => import("./FloatingPhotoOrb"),  { ssr: false });

export interface ImageData {
  her:         string[];
  april18:     string[];
  april19:     string[];
  jan18:       string[];
  july23:      string[];
  december25:  string[];
  eyeUrl:      string;
  videos: {
    her:     string | null;
    april19: string | null;
    july23:  string | null;
  };
}

// ── Loading screen ──────────────────────────────────────────────────────────
function Loader() {
  const [dots, setDots] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    "Loading our story…",
    "Collecting memories…",
    "Wrapping it with love…",
    "Almost ready, Cutie ❤️",
  ];

  useEffect(() => {
    const t1 = setInterval(() => setDots((d) => (d + 1) % 4), 400);
    const t2 = setInterval(() => setPhase((p) => (p + 1) % phases.length), 1200);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[999]"
      style={{ background:"#06000f" }}>
      {/* Orbiting ring */}
      <div className="absolute w-48 h-48 rounded-full"
        style={{ border:"1px solid rgba(244,63,94,0.2)", animation:"loaderSpin 3s linear infinite" }} />
      <div className="absolute w-32 h-32 rounded-full"
        style={{ border:"1px solid rgba(245,158,11,0.15)", animation:"loaderSpin 2s linear infinite reverse" }} />

      <div className="relative text-center space-y-4 z-10">
        {/* Pulsing heart */}
        <div className="text-6xl" style={{ animation:"loaderHeart 1s ease-in-out infinite", display:"inline-block", filter:"drop-shadow(0 0 20px #f43f5e)" }}>
          ❤️
        </div>

        {/* Name */}
        <div style={{ fontFamily:"'Dancing Script',cursive", fontSize:"2.5rem", color:"rgba(253,164,175,0.9)" }}>
          Annesha
        </div>

        {/* Phase text */}
        <p className="font-inter text-xs tracking-widest text-rose-400/60 uppercase" style={{ minHeight:16 }}>
          {phases[phase]}{"·".repeat(dots)}
        </p>

        {/* Progress bar */}
        <div className="w-40 h-0.5 mx-auto rounded-full" style={{ background:"rgba(244,63,94,0.15)" }}>
          <div className="h-full rounded-full" style={{
            background:"linear-gradient(to right,#f43f5e,#f59e0b)",
            animation:"loaderBar 0.8s ease-in-out infinite alternate",
          }} />
        </div>
      </div>

      <style>{`
        @keyframes loaderSpin   { from{transform:rotate(0deg)}  to{transform:rotate(360deg)} }
        @keyframes loaderHeart  { 0%,100%{transform:scale(1)}   50%{transform:scale(1.25)} }
        @keyframes loaderBar    { from{width:20%} to{width:90%} }
      `}</style>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export default function LoveWebsiteClient({ imageData }: { imageData: ImageData }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1200);
    return () => clearTimeout(t);
  }, []);

  // Scroll reveal
  useEffect(() => {
    if (!loaded) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal,.reveal-left,.reveal-right")
      .forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loaded]);

  if (!loaded) return <Loader />;

  return (
    <main className="relative min-h-screen overflow-x-hidden" style={{ background:"#06000f" }}>
      {/* Ambient layers */}
      <ParticleCanvas />
      <FloatingHearts />
      <GardenBorder />
      <CursorTrail />
      <HeartBurst />
      <ScrollProgress />
      <NavBar />
      <MusicPlayer />

      {/* Page sections */}
      <div className="relative z-10">
        <HeroSection />

        <MarqueeBanner />

        <DaysCounter />

        <EyeSection eyeUrl={imageData.eyeUrl} />

        {/* Bouquet — all her photos fanned like flowers */}
        <BouquetSection
          images={[
            ...imageData.her,
            ...imageData.april18,
            ...imageData.april19,
            ...imageData.july23,
            ...imageData.december25,
            ...imageData.jan18,
          ].slice(0, 12)}
        />

        <LoveStats />

        <MarqueeBanner reverse />

        {/* 3D photo orb */}
        <FloatingPhotoOrb images={[
          ...imageData.her.slice(0,3),
          ...imageData.april18.slice(0,2),
          ...imageData.july23.slice(0,2),
          ...imageData.december25.slice(0,1),
        ]} />

        {/* 3D spinning heart between sections */}
        <Heart3D />

        {/* Waving ribbon banner */}
        <RibbonBanner text="Annesha ❤️ My Cutie • Forever & Always 🌸" />

        <GardenTimeline imageData={imageData} />

        <LoveLetterSection />

        <FinalSection />
      </div>
    </main>
  );
}
