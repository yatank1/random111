"use client";

const items = [
  "Annesha ❤️",
  "My Cutie ✨",
  "Forever Yours 🌹",
  "My Favourite Person 💕",
  "You & Me 🌙",
  "Always 💫",
  "My Everything 🌸",
];

export default function MarqueeBanner({ reverse = false }: { reverse?: boolean }) {
  const doubled = [...items, ...items, ...items];

  return (
    <div className="relative py-4 overflow-hidden" style={{ borderTop:"1px solid rgba(244,63,94,0.08)", borderBottom:"1px solid rgba(244,63,94,0.08)" }}>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background:"linear-gradient(to right, #06000f, transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background:"linear-gradient(to left, #06000f, transparent)" }} />

      <div
        className="flex gap-8 whitespace-nowrap w-max"
        style={{ animation: `marquee${reverse ? "Rev" : ""} ${reverse ? 28 : 22}s linear infinite` }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-sm font-inter tracking-[0.25em] uppercase"
            style={{
              color: i % 3 === 0 ? "#f43f5e" : i % 3 === 1 ? "#f59e0b80" : "rgba(253,164,175,0.5)",
              fontWeight: i % items.length === 0 ? 600 : 400,
            }}
          >
            {item}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee    { from{transform:translateX(0)} to{transform:translateX(calc(-100% / 3))} }
        @keyframes marqueeRev { from{transform:translateX(calc(-100% / 3))} to{transform:translateX(0)} }
      `}</style>
    </div>
  );
}
