"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { BiMenu, BiX } from "react-icons/bi";
import ThemeToggle from "../components/ThemeToggle";
import { handleNavClick, lockScroll } from "../utils/navigation";
import { socialMedia } from "../utils/socmed";
import { useActiveSection } from "../hooks/useActiveSection";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

const sectionIds = navigationItems.map((item) => item.href.slice(1));
const headerSocials = socialMedia.filter((s) => ["GitHub", "LinkedIn"].includes(s.name));

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    lockScroll(isOpen);
  }, [isOpen]);

  const onNav = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    handleNavClick(e);
  };

  return (
    <>
      {/* Scroll progress (CSS scroll-driven animation) */}
      <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[110] h-[2px] bg-[image:var(--grad-brand)]" />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4"
      >
        <div
          className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border px-4 py-2 transition-all duration-500 md:px-5 ${
            scrolled
              ? 'border-line bg-bg/70 shadow-[0_8px_30px_rgb(0_0_0/0.12)] backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#home" onClick={onNav} className="font-zen-dots text-lg md:text-xl text-gradient">
            Josh Eugenio
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 rounded-full border border-line bg-card p-1">
            {navigationItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onNav}
                  className={`relative isolate rounded-full px-4 py-1.5 text-sm transition-colors ${isActive ? 'text-white' : 'text-muted hover:text-fg'}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1">
              {headerSocials.map((item) => {
                const Icon = item.logo;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Josh's ${item.name}`}
                    title={`Visit Josh's ${item.name}`}
                    className="grid h-9 w-9 place-items-center rounded-full text-lg text-muted transition-colors hover:text-fg"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-fg md:hidden"
              aria-label="Open navigation menu"
            >
              <BiMenu size={18} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[120] flex flex-col bg-bg/95 px-6 pt-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-zen-dots text-lg text-gradient">Josh Eugenio</span>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  onClick={() => setIsOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-fg"
                  aria-label="Close navigation menu"
                >
                  <BiX size={18} />
                </button>
              </div>
            </div>

            <nav className="mt-16 flex flex-col gap-2">
              {navigationItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={onNav}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-baseline gap-4 border-b border-line py-4 text-4xl font-medium"
                >
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <span className={active === item.href.slice(1) ? 'text-gradient' : 'text-fg'}>{item.label}</span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto mb-10 flex gap-5 text-2xl text-muted"
            >
              {socialMedia.filter((s) => s.href).map((item) => {
                const Icon = item.logo;
                return (
                  <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit Josh's ${item.name}`}>
                    <Icon />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
};

export default Header;
