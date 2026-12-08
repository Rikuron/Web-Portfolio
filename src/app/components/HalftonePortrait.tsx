"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PORTRAIT_GRID as N, portraitLuma } from "../utils/portraitHalftone";

const PHOTO = "https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752419203/hero_image_rounded_tx7o4x.jpg";

// Brand gradient stops per theme (same colours as --grad-brand)
const STOPS = {
  dark: ["#3b82f6", "#93c5fd", "#fde047"],
  light: ["#60a5fa", "#1d4ed8", "#0b1020"],
} as const;

// Per-cell data computed once: luminance, distance from centre (0..1) and the rim fade
const cells = Array.from({ length: N * N }, (_, i) => {
  const x = i % N, y = Math.floor(i / N);
  const dist = Math.hypot(x + 0.5 - N / 2, y + 0.5 - N / 2) / (N / 2);
  return {
    // Alternate rows shift by half a cell between them: an offset halftone screen
    u: (x + 0.5 + (y % 2 ? 0.25 : -0.25)) / N,
    v: (y + 0.5) / N,
    luma: parseInt(portraitLuma[i], 36) / 35,
    dist,
    fade: 1 - Math.min(1, Math.max(0, (dist - 0.62) / 0.38)) ** 1.5,
  };
});

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

// Halftone portrait in the brand gradient. Dots ripple in from the centre, breathe gently, and swell
// away from the cursor. Clicking develops the original photo. Reduced motion draws one still frame.
const HalftonePortrait = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let size = 0, dpr = 1, frame = 0, visible = true;
    let theme: "dark" | "light" = root.dataset.theme === "light" ? "light" : "dark";
    const pointer = { x: 0, y: 0, inside: false };
    let influence = 0;
    const start = performance.now();

    const draw = (now: number) => {
      if (!size) return;
      const time = (now - start) / 1000;
      const intro = reduceMotion ? 1 : clamp01(time / 1.6);
      influence += ((pointer.inside ? 1 : 0) - influence) * 0.12;

      const cell = size / N;
      const maxR = (cell / 2) * 1.08;
      const reach = size * 0.22;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const grad = ctx.createLinearGradient(0, 0, size, size);
      STOPS[theme].forEach((c, i) => grad.addColorStop(i / 2, c));
      ctx.fillStyle = grad;
      ctx.beginPath();

      for (const c of cells) {
        // Dark theme: dots are light; light theme: dots are ink
        const tone = (theme === "dark" ? c.luma : 1 - c.luma) * c.fade;
        if (tone < 0.01) continue;
        let cx = c.u * size, cy = c.v * size;
        let r = maxR * Math.pow(tone, 0.6);

        r *= smooth(clamp01((intro * 1.5 - c.dist) / 0.5));
        if (!reduceMotion) r *= 1 + 0.08 * Math.sin(time * 1.4 - c.dist * 9);

        if (influence > 0.002) {
          const dx = cx - pointer.x, dy = cy - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          const k = Math.max(0, 1 - d / reach) ** 2 * influence;
          r *= 1 + 0.9 * k;
          cx += (dx / d) * k * cell * 1.4;
          cy += (dy / d) * k * cell * 1.4;
        }

        if (r < 0.15) continue;
        ctx.moveTo(cx + r, cy);
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const loop = (now: number) => {
      draw(now);
      frame = visible && !reduceMotion ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (reduceMotion) draw(performance.now());
      else if (!frame && visible) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      size = canvas.clientWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      kick();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Pause while scrolled out of view
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);

    // Redraw in the other palette when the theme flips
    const mo = new MutationObserver(() => {
      theme = root.dataset.theme === "light" ? "light" : "dark";
      kick();
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
    };
    const leave = () => { pointer.inside = false; };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => setShowPhoto((v) => !v)}
      aria-pressed={showPhoto}
      aria-label={showPhoto ? "Show halftone portrait" : "Show photo of Josh Eugenio"}
      className="group relative block h-60 w-60 cursor-pointer rounded-full sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]"
    >
      <canvas ref={canvasRef} aria-hidden className="h-full w-full rounded-full" />
      <span
        aria-hidden
        className={`absolute inset-0 overflow-hidden rounded-full transition-[opacity,scale] duration-500 ${showPhoto ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}`}
      >
        <Image src={PHOTO} alt="" fill sizes="(min-width: 1024px) 352px, 288px" className="object-cover" />
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-bg-elevated/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {showPhoto ? "Click for halftone" : "Click to develop"}
      </span>
    </button>
  );
};

export default HalftonePortrait;
