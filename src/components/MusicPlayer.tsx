"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ─── Note frequencies ─────────────────────────────────────────────────────────
const N: Record<string, number> = {
  G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Db4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63,
  F4: 349.23, Gb4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00,
  Bb4: 466.16, B4: 493.88,
  C5: 523.25, Db5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25,
  F5: 698.46, Gb5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.00,
  Bb5: 932.33, B5: 987.77, C6: 1046.50,
};

const Q = 0.625; const E = 0.3125; const H = 1.25; const DQ = 0.9375;

// Romantic melody in Ab major
const MELODY: [number, number, number][] = [
  [N.Eb5,E,0*Q],[N.C5,E,0.5*Q],[N.Ab4,Q,1*Q],[N.Bb4,E,2*Q],[N.C5,Q,2.5*Q],[N.Ab4,H,3.5*Q],
  [N.Eb5,E,6*Q],[N.Eb5,E,6.5*Q],[N.C5,E,7*Q],[N.Bb4,E,7.5*Q],[N.Ab4,H,8*Q],
  [N.C5,E,10.5*Q],[N.Bb4,E,11*Q],[N.Ab4,E,11.5*Q],[N.G4,E,12*Q],[N.Ab4,Q,12.5*Q],[N.Bb4,E,13.5*Q],[N.C5,Q,14*Q],[N.Bb4,H,15*Q],
  [N.C5,E,17.5*Q],[N.Bb4,E,18*Q],[N.Ab4,E,18.5*Q],[N.G4,E,19*Q],[N.Ab4,Q,19.5*Q],[N.C5,Q,20.5*Q],[N.Eb5,H,21.5*Q],
  [N.Ab5,Q,24*Q],[N.G5,E,25*Q],[N.F5,E,25.5*Q],[N.Eb5,Q,26*Q],[N.Eb5,E,27*Q],[N.F5,E,27.5*Q],[N.Eb5,H,28*Q],
  [N.C5,Q,30.5*Q],[N.Bb4,E,31.5*Q],[N.C5,Q,32*Q],[N.Eb5,Q,33*Q],[N.F5,H,34*Q],
  [N.G5,E,36.5*Q],[N.Ab5,E,37*Q],[N.G5,E,37.5*Q],[N.F5,E,38*Q],[N.Eb5,Q,38.5*Q],[N.Eb5,E,39.5*Q],[N.F5,E,40*Q],[N.Eb5,H,40.5*Q],
  [N.C5,E,43*Q],[N.Bb4,E,43.5*Q],[N.C5,E,44*Q],[N.Eb5,E,44.5*Q],[N.F5,Q,45*Q],[N.Eb5,Q,46*Q],[N.Db5,H,47*Q],
  [N.C5,E,49.5*Q],[N.Bb4,E,50*Q],[N.Ab4,E,50.5*Q],[N.Bb4,E,51*Q],[N.C5,Q,51.5*Q],[N.Eb5,Q,52.5*Q],[N.F5,H,53.5*Q],
  [N.Ab5,Q,56*Q],[N.Ab5,E,57*Q],[N.G5,E,57.5*Q],[N.F5,Q,58*Q],[N.Eb5,Q,59*Q],[N.F5,Q,60*Q],[N.Eb5,H,61*Q],
  [N.C5,E,63.5*Q],[N.Eb5,E,64*Q],[N.F5,E,64.5*Q],[N.G5,E,65*Q],[N.Ab5,Q,65.5*Q],[N.G5,E,66.5*Q],[N.F5,E,67*Q],[N.Eb5,H,67.5*Q],
  [N.Db5,E,70*Q],[N.Eb5,E,70.5*Q],[N.F5,Q,71*Q],[N.Eb5,Q,72*Q],[N.C5,H,73*Q],
  [N.Ab5,DQ,75*Q],[N.G5,E,76.5*Q],[N.F5,Q,77*Q],[N.Eb5,Q,78*Q],[N.F5,Q,79*Q],[N.Eb5,H,80*Q],[N.C5,H,83*Q],
];

const LOOP_SECS = 54 * Q;

class MusicBox {
  ctx: AudioContext;
  master: GainNode;
  verb: ConvolverNode;
  dry: GainNode;
  wet: GainNode;

  constructor() {
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.ctx.destination);
    this.verb = this.ctx.createConvolver();
    this.verb.buffer = this.makeVerb(2.0);
    this.dry = this.ctx.createGain(); this.dry.gain.value = 0.68;
    this.wet = this.ctx.createGain(); this.wet.gain.value = 0.32;
    this.verb.connect(this.wet);
    this.dry.connect(this.master);
    this.wet.connect(this.master);
  }

  makeVerb(sec: number): AudioBuffer {
    const sr = this.ctx.sampleRate, len = sr * sec;
    const b = this.ctx.createBuffer(2, len, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < len; i++)
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8) * 0.5;
    }
    return b;
  }

  note(freq: number, when: number, dur: number, vel = 0.18) {
    const ctx = this.ctx;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, when);
    env.gain.linearRampToValueAtTime(vel, when + 0.009);
    env.gain.exponentialRampToValueAtTime(vel * 0.5, when + 0.15);
    env.gain.exponentialRampToValueAtTime(vel * 0.2, when + dur * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    const mk = (type: OscillatorType, f: number, g: number) => {
      const o = ctx.createOscillator(); const gn = ctx.createGain();
      o.type = type; o.frequency.value = f; gn.gain.value = g;
      o.connect(gn); gn.connect(env); o.start(when); o.stop(when + dur + 0.1);
    };
    mk("sine", freq, 1.0);
    mk("triangle", freq * 2.01, 0.09);
    mk("sine", freq * 3.0, 0.035);
    mk("sine", freq * 0.998, 0.07);
    env.connect(this.dry); env.connect(this.verb);
  }

  pad(freq: number, when: number, dur: number, vol = 0.030) {
    const ctx = this.ctx;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, when);
    env.gain.linearRampToValueAtTime(vol, when + 1.0);
    env.gain.setValueAtTime(vol, when + dur - 0.8);
    env.gain.linearRampToValueAtTime(0, when + dur);
    const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5.0;
    const lfg = ctx.createGain(); lfg.gain.value = 0.5;
    lfo.connect(lfg); lfg.connect(o.frequency);
    o.connect(env); env.connect(this.verb); env.connect(this.dry);
    o.start(when); o.stop(when + dur + 0.1);
    lfo.start(when); lfo.stop(when + dur + 0.1);
  }

  arp(freqs: number[], when: number, vel = 0.065) {
    freqs.forEach((f, i) => this.note(f, when + i * 0.1, 0.42, vel));
  }

  scheduleLoop() {
    const base = this.ctx.currentTime + 0.05;
    for (const [f, d, t] of MELODY) this.note(f, base + t, d);
    const chords = [
      [N.Ab3, N.C4, N.Eb4, N.Ab4],
      [N.F3,  N.Ab3, N.C4, N.F4],
      [N.Db3, N.F3,  N.Ab3, N.Db4],
      [N.Eb3, N.G3,  N.Bb3, N.Eb4],
    ];
    const barLen = 4 * Q;
    const totalBars = Math.ceil(LOOP_SECS / barLen);
    for (let bar = 0; bar < totalBars; bar++) {
      const ch = chords[bar % 4];
      ch.forEach(f => this.pad(f, base + bar * barLen, barLen - 0.05));
      this.arp(ch, base + bar * barLen, 0.06);
      this.arp(ch, base + bar * barLen + 2 * Q, 0.045);
      this.note(ch[0] * 0.5, base + bar * barLen, Q * 1.5, 0.09);
    }
  }

  fadeTo(vol: number, t = 1.4) {
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(vol, now + t);
  }
}

export default function MusicPlayer() {
  const boxRef    = useRef<MusicBox | null>(null);
  const loopRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume,  setVolume]  = useState(0.5);
  const [open,    setOpen]    = useState(false);
  const [started, setStarted] = useState(false); // has user interacted once

  const doPlay = useCallback(async (vol?: number) => {
    if (!boxRef.current) boxRef.current = new MusicBox();
    const m = boxRef.current;
    if (m.ctx.state === "suspended") await m.ctx.resume();
    m.fadeTo(vol ?? volume, 1.5);
    m.scheduleLoop();
    if (loopRef.current) clearInterval(loopRef.current);
    loopRef.current = setInterval(() => m.scheduleLoop(), LOOP_SECS * 1000);
    setPlaying(true);
    setStarted(true);
  }, [volume]);

  const doPause = useCallback(() => {
    boxRef.current?.fadeTo(0, 0.8);
    if (loopRef.current) clearInterval(loopRef.current);
    setPlaying(false);
  }, []);

  // Auto-start on FIRST user interaction anywhere on the page
  useEffect(() => {
    if (started) return;
    const events = ["touchstart", "touchend", "mousedown", "keydown", "scroll"];
    const handler = () => {
      doPlay();
      events.forEach(e => document.removeEventListener(e, handler));
    };
    events.forEach(e => document.addEventListener(e, handler, { once: true, passive: true }));
    return () => events.forEach(e => document.removeEventListener(e, handler));
  }, [started, doPlay]);

  // Volume change while playing
  useEffect(() => {
    if (boxRef.current && playing) boxRef.current.fadeTo(volume, 0.2);
  }, [volume, playing]);

  useEffect(() => () => {
    if (loopRef.current) clearInterval(loopRef.current);
    boxRef.current?.ctx.close();
  }, []);

  const musicNotes = ["♩", "♪", "♫", "♬"];

  return (
    <>
      {/* Player — fixed bottom-right, mobile-friendly tap target */}
      <div style={{
        position: "fixed",
        bottom: "env(safe-area-inset-bottom, 20px)",
        right: 16,
        zIndex: 160,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 8,
        // Extra bottom padding on iPhone notch devices
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}>

        {/* Expanded volume panel */}
        {open && (
          <div
            className="glass-rose rounded-2xl p-4"
            style={{
              border: "1px solid rgba(244,63,94,0.2)",
              minWidth: 200,
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              animation: "eIn 0.3s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">🎵</span>
              <p className="text-rose-200/80 text-xs tracking-wider uppercase font-inter">
                Love Music
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm">🔈</span>
              <input
                type="range" min={0} max={1} step={0.02}
                value={volume}
                onChange={e => setVolume(+e.target.value)}
                style={{
                  flex: 1, accentColor: "#f43f5e", cursor: "pointer",
                  // Bigger touch target on mobile
                  height: 20,
                }}
              />
              <span className="text-sm">🔊</span>
            </div>
            <p className="text-rose-400/40 text-xs text-center mt-2 font-inter">
              {playing ? "♫ Playing for Annesha ❤️" : "Tap ▶ to play"}
            </p>
          </div>
        )}

        {/* Button row */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* Settings */}
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Music settings"
            style={{
              width: 40, height: 40, borderRadius: "50%",
              background: "rgba(244,63,94,0.14)",
              border: "1px solid rgba(244,63,94,0.28)",
              color: "rgba(253,164,175,0.8)",
              cursor: "pointer", fontSize: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              transition: "all 0.2s",
              // Mobile: bigger tap area
              minWidth: 40, minHeight: 40,
            }}
          >
            {open ? "✕" : "⚙"}
          </button>

          {/* Play / Pause */}
          <button
            onClick={playing ? doPause : () => doPlay()}
            aria-label={playing ? "Pause music" : "Play music"}
            style={{
              width: 56, height: 56, borderRadius: "50%",
              background: playing
                ? "linear-gradient(135deg,#f43f5e,#e879f9)"
                : "linear-gradient(135deg,rgba(244,63,94,0.55),rgba(232,121,249,0.35))",
              border: "2px solid rgba(244,63,94,0.55)",
              color: "white", fontSize: 22, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: playing
                ? "0 0 28px rgba(244,63,94,0.65),0 0 56px rgba(244,63,94,0.2)"
                : "0 4px 20px rgba(244,63,94,0.25)",
              transition: "all 0.35s ease",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              position: "relative",
              minWidth: 56, minHeight: 56,
            }}
          >
            {playing ? "⏸" : "▶"}
            {playing && [0, 0.75, 1.5].map((d, i) => (
              <div key={i} style={{
                position: "absolute", inset: -8, borderRadius: "50%",
                border: "1.5px solid rgba(244,63,94,0.4)",
                animation: `pPulse 2.2s ease-out ${d}s infinite`,
                pointerEvents: "none",
              }} />
            ))}
          </button>
        </div>

        {/* Floating notes */}
        {playing && musicNotes.map((n, i) => (
          <div key={i} style={{
            position: "absolute",
            bottom: 60 + i * 2,
            right: 16 + (i % 3) * 5,
            fontSize: 12 + (i % 3) * 4,
            pointerEvents: "none",
            color: `hsl(${340 + i * 18},80%,72%)`,
            animation: `nRise ${2 + i * 0.45}s ease-out ${i * 0.55}s infinite`,
            fontFamily: "serif",
          }}>{n}</div>
        ))}
      </div>

      <style>{`
        @keyframes eIn    { from{opacity:0;transform:scale(0.9) translateY(8px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes pPulse { 0%{transform:scale(1);opacity:0.55} 100%{transform:scale(2.2);opacity:0} }
        @keyframes nRise  { 0%{opacity:0.9;transform:translateY(0) rotate(-8deg)} 100%{opacity:0;transform:translateY(-55px) rotate(18deg)} }
      `}</style>
    </>
  );
}
