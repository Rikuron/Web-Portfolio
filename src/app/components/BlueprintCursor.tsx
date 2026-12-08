"use client";

import React, { useEffect, useRef } from "react";

const CELL = 24; // matches the .blueprint minor grid

// Drafting crosshair for the hero's blueprint sheet: snaps to grid intersections and shows
// the cell coordinates. Mouse/pen only, skipped for reduced motion. Updates via refs + rAF,
// so moving the pointer never re-renders React.
const BlueprintCursor = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const xLine = useRef<HTMLDivElement>(null);
  const yLine = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = root?.parentElement;
    if (!root || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = host.getBoundingClientRect();
        const col = Math.round((e.clientX - rect.left) / CELL);
        const row = Math.round((e.clientY - rect.top) / CELL);
        const x = col * CELL, y = row * CELL;
        xLine.current!.style.transform = `translateX(${x}px)`;
        yLine.current!.style.transform = `translateY(${y}px)`;
        label.current!.style.transform = `translate(${x + 8}px, ${y + 6}px)`;
        label.current!.textContent = `X ${String(col).padStart(2, "0")} · Y ${String(row).padStart(2, "0")}`;
        root.style.opacity = "1";
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      root.style.opacity = "0";
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  const snap = "transition-transform duration-100 ease-out will-change-transform";

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300">
      <div ref={xLine} className={`absolute inset-y-0 left-0 w-px bg-[var(--bp-ink)] opacity-75 ${snap}`} />
      <div ref={yLine} className={`absolute inset-x-0 top-0 h-px bg-[var(--bp-ink)] opacity-75 ${snap}`} />
      <span ref={label} className={`absolute top-0 left-0 font-mono text-[10px] tracking-[0.15em] text-[var(--bp-ink)] ${snap}`} />
    </div>
  );
};

export default BlueprintCursor;
