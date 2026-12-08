import type React from "react";

// Feeds the pointer position into a .spotlight element's --mx / --my, so its glow follows the cursor
export const trackSpotlight = (e: React.PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
};
