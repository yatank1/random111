"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Home",        href: "#hero"     },
  { label: "Her Eyes",    href: "#eyes"     },
  { label: "Our Story",   href: "#timeline" },
  { label: "Love Letter", href: "#letter"   },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0,
        zIndex: 50,
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(6,0,15,0.75)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(244,63,94,0.1)" : "none",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div style={{
        maxWidth: 900, margin: "0 auto",
        padding: scrolled ? "10px 16px" : "18px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "padding 0.4s ease",
      }}>
        {/* Logo */}
        <button onClick={() => go("#hero")} style={{
          background: "none", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6,
          padding: "4px 0",
        }}>
          <span style={{ fontSize: 16, animation: "hbSmall 2s ease-in-out infinite", display: "inline-block" }}>❤️</span>
          <span style={{ fontFamily: "'Dancing Script',cursive", fontSize: "clamp(1.1rem,4vw,1.35rem)", color: "rgba(253,164,175,0.9)" }}>
            Annesha
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <button key={l.href} onClick={() => go(l.href)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: "0.7rem", letterSpacing: "0.2em",
              color: "rgba(253,164,175,0.55)",
              textTransform: "uppercase", fontFamily: "Inter,sans-serif",
              padding: "4px 0", position: "relative",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "rgba(253,164,175,0.9)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(253,164,175,0.55)")}
            >{l.label}</button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
          style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", gap: 5,
            padding: "8px",
          }}
          className="md:hidden"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: "block", width: 22, height: 2,
              background: "rgba(253,164,175,0.8)",
              borderRadius: 2,
              transition: "all 0.3s ease",
              transform: open
                ? i === 0 ? "rotate(45deg) translate(5px,5px)"
                : i === 1 ? "scaleX(0)"
                : "rotate(-45deg) translate(5px,-5px)"
                : "none",
              opacity: open && i === 1 ? 0 : 1,
            }}/>
          ))}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div style={{
        maxHeight: open ? 280 : 0,
        overflow: "hidden",
        transition: "max-height 0.35s ease",
      }}>
        <div style={{
          margin: "0 12px 12px",
          borderRadius: 16,
          padding: "8px 4px",
          background: "rgba(6,0,15,0.92)",
          border: "1px solid rgba(244,63,94,0.12)",
          backdropFilter: "blur(20px)",
        }}>
          {links.map(l => (
            <button key={l.href} onClick={() => go(l.href)} style={{
              display: "block", width: "100%",
              padding: "14px 20px",
              background: "none", border: "none", cursor: "pointer",
              textAlign: "left",
              fontSize: "0.8rem", letterSpacing: "0.2em",
              color: "rgba(253,164,175,0.7)",
              textTransform: "uppercase", fontFamily: "Inter,sans-serif",
              borderBottom: "1px solid rgba(244,63,94,0.06)",
            }}>{l.label}</button>
          ))}
        </div>
      </div>

      <style>{`@keyframes hbSmall{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}`}</style>
    </nav>
  );
}
