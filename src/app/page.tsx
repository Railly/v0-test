"use client";

import { useEffect, useMemo, useState } from "react";

function Candle({ delay }: { delay: number }) {
  return (
    <div className="flex flex-col items-center" style={{ animationDelay: `${delay}s` }}>
      <div className="animate-glow">
        <div
          className="animate-flicker w-3 h-5 rounded-full bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200"
          style={{ animationDelay: `${delay * 0.1}s` }}
        />
      </div>
      <div className="w-1.5 h-8 bg-gradient-to-b from-pink-300 to-pink-500 rounded-b-sm" />
    </div>
  );
}

function Sparkle({ style }: { style: React.CSSProperties }) {
  return (
    <div className="absolute animate-sparkle text-yellow-300" style={style}>
      ✦
    </div>
  );
}

const CONFETTI_COLORS = ["#f43f5e", "#8b5cf6", "#06b6d4", "#f59e0b", "#10b981", "#ec4899", "#6366f1"];

function ConfettiPiece({ left, duration, delay, size, color }: {
  left: number;
  duration: number;
  delay: number;
  size: number;
  color: string;
}) {
  return (
    <div
      className="fixed animate-confetti pointer-events-none"
      style={{
        left: `${left}%`,
        top: -20,
        width: size,
        height: size * 0.6,
        backgroundColor: color,
        borderRadius: 2,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        animationIterationCount: "infinite",
      }}
    />
  );
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function BirthdayCake() {
  const [mounted, setMounted] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  const confettiPieces = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => ({
      left: seededRandom(i * 1) * 100,
      duration: 3 + seededRandom(i * 2) * 4,
      delay: seededRandom(i * 3) * 5,
      size: 6 + seededRandom(i * 4) * 8,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    }));
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {mounted &&
        confettiPieces.map((piece, i) => (
          <ConfettiPiece key={i} {...piece} />
        ))}

      <Sparkle style={{ top: "10%", left: "15%", animationDelay: "0s", fontSize: 20 }} />
      <Sparkle style={{ top: "20%", right: "10%", animationDelay: "0.5s", fontSize: 16 }} />
      <Sparkle style={{ top: "60%", left: "8%", animationDelay: "1s", fontSize: 24 }} />
      <Sparkle style={{ top: "30%", right: "20%", animationDelay: "1.5s", fontSize: 14 }} />
      <Sparkle style={{ bottom: "20%", left: "20%", animationDelay: "0.8s", fontSize: 18 }} />
      <Sparkle style={{ bottom: "30%", right: "15%", animationDelay: "1.2s", fontSize: 22 }} />

      <div className="animate-slide-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
        <p className="text-lg md:text-xl text-purple-300/80 tracking-[0.3em] uppercase font-mono mb-2 text-center">
          February 8, 2026
        </p>
      </div>

      <div className="animate-slide-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-2 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Happy Birthday
        </h1>
      </div>

      <div className="animate-slide-up" style={{ animationDelay: "0.6s", opacity: 0 }}>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-center mb-12 bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
          Javier Hernandez
        </h2>
      </div>

      <div
        className="animate-slide-up animate-float"
        style={{ animationDelay: "0.8s", opacity: 0 }}
        onClick={() => setCandlesLit(!candlesLit)}
      >
        <div className="relative cursor-pointer select-none">
          {candlesLit && (
            <div className="flex justify-center gap-5 mb-1 px-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Candle key={i} delay={i * 0.15} />
              ))}
            </div>
          )}

          <div className="relative">
            <div className="w-64 md:w-80 h-12 bg-gradient-to-b from-pink-300 to-pink-500 rounded-t-2xl border-t-4 border-pink-200 shadow-lg shadow-pink-500/20" />

            <div className="w-64 md:w-80 h-6 bg-gradient-to-b from-white/90 to-white/60 flex items-center justify-center">
              <div className="flex gap-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full animate-pulse-soft"
                    style={{
                      backgroundColor: i % 2 === 0 ? "#f43f5e" : "#8b5cf6",
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="w-64 md:w-80 h-14 bg-gradient-to-b from-purple-400 to-purple-600 shadow-lg shadow-purple-500/20" />

            <div className="w-64 md:w-80 h-6 bg-gradient-to-b from-white/90 to-white/60 flex items-center justify-center">
              <p className="text-xs font-mono text-purple-800 tracking-widest">
                ✦ HBD JAVIER ✦
              </p>
            </div>

            <div className="w-64 md:w-80 h-14 bg-gradient-to-b from-cyan-400 to-cyan-600 rounded-b-2xl shadow-lg shadow-cyan-500/20" />
          </div>

          <p className="text-center text-sm text-white/40 mt-4 font-mono">
            {candlesLit ? "tap the cake to blow out candles" : "tap to relight"}
          </p>
        </div>
      </div>

      <div className="animate-slide-up mt-12" style={{ animationDelay: "1.2s", opacity: 0 }}>
        <p className="text-center text-lg md:text-xl text-white/60 max-w-md font-light leading-relaxed">
          Wishing you an amazing year full of success, joy, and all the good things you deserve.
        </p>
      </div>

      <div className="animate-slide-up mt-6" style={{ animationDelay: "1.5s", opacity: 0 }}>
        <p className="text-center text-2xl">
          🎂 🎉 🎁 🥳 🎈
        </p>
      </div>
    </div>
  );
}
