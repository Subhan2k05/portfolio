"use client";

import { useEffect, useState } from "react";
import { profile } from "@/app/data/content";

// Deterministic pseudo-random so server and client render identically (no hydration mismatch).
function rand(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const PARTICLES = Array.from({ length: 32 }, (_, i) => ({
  left: rand(i) * 100,
  top: rand(i + 100) * 100,
  size: 2 + rand(i + 200) * 3,
  delay: rand(i + 300) * 4,
  duration: 6 + rand(i + 400) * 3,
  opacity: 0.3 + rand(i + 500) * 0.6,
}));

export default function LoadingScreen() {
  // `mounted` gates the particles so they only render on the client. Their
  // high-precision sizes/positions get rounded by the browser in the DOM
  // attribute, which would otherwise cause a server/client hydration mismatch.
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fade = setTimeout(() => setHidden(true), 1400);
    const remove = setTimeout(() => setRemoved(true), 2000);
    return () => {
      clearTimeout(fade);
      clearTimeout(remove);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-base transition-opacity duration-500 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* floating particles (client-only — see note above) */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted &&
          PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: `${p.left}%`,
              top: `${p.top}%`,
              background:
                "radial-gradient(circle, #d94e1e 45%, transparent 80%)",
              boxShadow: `0 0 ${p.size * 3}px rgba(217, 78, 30, 0.25)`,
              animation: `particle-float ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* center */}
      <div className="relative z-10 text-center">
        <div className="font-mono text-4xl font-extrabold tracking-tighter text-text">
          {profile.firstName.charAt(0)}
          {profile.lastName.charAt(0)}
          <span className="text-accent">.</span>
        </div>
        <div className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-accent/70">
          Loading...
        </div>
      </div>

      {/* loading bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden bg-accent/10">
        <div
          className="h-full bg-accent"
          style={{ animation: "loading-bar 2s ease-in-out infinite" }}
        />
      </div>
    </div>
  );
}
