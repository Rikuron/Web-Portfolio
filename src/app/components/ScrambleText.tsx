"use client";

import React, { useEffect, useRef } from "react";

const GLYPHS = "#%&@$*+=<>/\\[]{}?!01";
const DURATION = 900;

// ASCII decode: when the text scrolls into view, each character cycles through glyphs and settles
// left to right. Screen readers get a static copy of the text; reduced motion skips the effect.
const ScrambleText = ({ text, className = "" }: { text: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / DURATION);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          const settleAt = 0.25 + (i / text.length) * 0.75;
          out += ch === " " || p >= settleAt ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        el.textContent = out;
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        run();
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden>{text}</span>
    </span>
  );
};

export default ScrambleText;
