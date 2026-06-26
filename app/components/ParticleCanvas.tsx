"use client";

import { useEffect, useRef } from "react";

// Two-tone "constellation" particle field behind the content: a mix of accent
// (orange) and white dots, joined by lines when they drift close together.
export default function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let raf = 0;

    const ACCENT = "217, 78, 30"; // #d94e1e
    const WHITE = "220, 220, 220";
    const LINK_DIST = 140;

    type P = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      accent: boolean;
    };

    const count = Math.min(54, Math.floor((width * height) / 28000));
    const particles: P[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.6 + 0.8,
      accent: Math.random() < 0.45,
    }));

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      // connecting lines first (so dots sit on top)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DIST) {
            const f = 1 - dist / LINK_DIST;
            const bothAccent = a.accent && b.accent;
            const color = bothAccent ? ACCENT : WHITE;
            const alpha = (bothAccent ? 0.18 : 0.1) * f;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${color}, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // dots with a soft glow
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const color = p.accent ? ACCENT : WHITE;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(${color}, 0.6)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.accent ? 0.7 : 0.55})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      raf = requestAnimationFrame(draw);
    }

    function handleResize() {
      width = canvas!.width = window.innerWidth;
      height = canvas!.height = window.innerHeight;
    }

    window.addEventListener("resize", handleResize);

    if (reduceMotion) {
      draw(); // render a single static frame
      cancelAnimationFrame(raf);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
