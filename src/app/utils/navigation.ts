import React from 'react';

export const lockScroll = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? "hidden" : "";
};

export const scrollToId = (targetId: string) => {
  if (targetId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const targetElement = document.getElementById(targetId);
  if (!targetElement) return;

  // Leave room for the floating header
  const offset = -96;
  const topPosition = targetElement.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: topPosition, behavior: "smooth" });
};

export const handleNavClick = ( e: React.MouseEvent<HTMLAnchorElement> ) => {
  e.preventDefault();
  const href = e.currentTarget.href;
  scrollToId(href.substring(href.indexOf("#") + 1));
};
