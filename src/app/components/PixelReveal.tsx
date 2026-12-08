"use client";

import React, { useEffect, useRef, useState } from "react";

const STEPS = [40, 20, 10, 5, 2.5]; // block size in CSS px, coarse to fine
const STEP_MS = 140;

type PixelRevealProps = {
  src: string;
  // Matches the image's object-position, so the mosaic lines up with the sharp image underneath
  align: "top" | "left-top";
};

// Pixel mosaic over a screenshot: it sits blocky until the card scrolls into view, then sharpens step
// by step and fades away to reveal the real <Image> underneath. Reduced motion renders nothing.
const PixelReveal = ({ src, align }: PixelRevealProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }

    const ctx = canvas.getContext("2d")!;
    const small = document.createElement("canvas");
    const sctx = small.getContext("2d")!;
    const img = new Image();
    let loaded = false, inView = false, started = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const draw = (block: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      // object-fit: cover crop of the source
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const sw = w / scale, sh = h / scale;
      const sx = align === "left-top" ? 0 : (img.naturalWidth - sw) / 2;

      small.width = Math.max(1, Math.ceil(w / block));
      small.height = Math.max(1, Math.ceil(h / block));
      sctx.drawImage(img, sx, 0, sw, sh, 0, 0, small.width, small.height);

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, small.width, small.height, 0, 0, small.width * block * dpr, small.height * block * dpr);
    };

    const start = () => {
      if (started || !loaded || !inView) return;
      started = true;
      let i = 0;
      const next = () => {
        i++;
        if (i < STEPS.length) {
          draw(STEPS[i]);
          timer = setTimeout(next, STEP_MS);
        } else {
          setDone(true);
        }
      };
      timer = setTimeout(next, STEP_MS);
    };

    img.onload = () => {
      loaded = true;
      draw(STEPS[0]);
      start();
    };
    img.src = src;

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        inView = true;
        start();
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(canvas);

    return () => {
      io.disconnect();
      clearTimeout(timer);
      img.onload = null;
    };
  }, [src, align]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full bg-bg-elevated transition-opacity duration-500 ${done ? "opacity-0" : "opacity-100"}`}
    />
  );
};

export default PixelReveal;
