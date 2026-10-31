"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { BsSun, BsMoon } from "react-icons/bs";
import { useTheme } from "./ThemeProvider";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <button
      onClick={handleClick}
      className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-line bg-card text-fg transition-colors hover:border-line-strong cursor-pointer"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -20, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: 20, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={theme === 'dark' ? 'text-accent-2' : 'text-accent'}
        >
          {theme === 'dark' ? <BsSun size={16} /> : <BsMoon size={15} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export default ThemeToggle;
