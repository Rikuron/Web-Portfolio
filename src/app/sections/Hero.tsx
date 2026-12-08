"use client";

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'motion/react';
import { FaArrowDown, FaArrowRight, FaDownload } from 'react-icons/fa';
import HalftonePortrait from '../components/HalftonePortrait';
import BlueprintCursor from '../components/BlueprintCursor';
import Magnetic from '../components/Magnetic';
import { handleNavClick } from '../utils/navigation';
import { projectData } from '../utils/projectData';
import { resumeHref } from '../utils/socmed';

const name = "Josh Eugenio";
const roles = ["company websites", "registration systems", "interactive storybooks", "research tools"];

const stats = [
  { value: projectData.length, label: "Featured projects" },
  { value: projectData.filter((p) => p.hostedLink).length, label: "Live sites" },
  { value: 1, label: "Published research paper" },
];

const floatingBadges = [
  { icon: "react", className: "-left-6 top-10", delay: 0 },
  { icon: "tensorflow", className: "-right-4 top-1/3", delay: 1.2 },
  { icon: "firebase", className: "left-4 -bottom-2", delay: 0.6 },
  { icon: "typescript", className: "right-6 -top-4", delay: 1.8 },
];

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

// Counts from 0 up to the value once, after the hero has settled
const CountUp = ({ value, delay }: { value: number; delay: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !ref.current) return;
    const el = ref.current;
    el.textContent = "0";
    const controls = animate(0, value, {
      duration: 1.2,
      delay,
      ease: "easeOut",
      onUpdate: (v) => { el.textContent = String(Math.round(v)); },
    });
    return () => controls.stop();
  }, [value, delay, reduceMotion]);

  return <span ref={ref}>{value}</span>;
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative isolate mb-16 flex min-h-[100svh] items-center overflow-hidden border-b border-[var(--bp-major)] px-4 pt-28 pb-16 md:px-8">
      {/* Blueprint sheet fading out at the bottom, with drifting brand glows over it */}
      <div aria-hidden className="blueprint absolute inset-0 -z-10 [mask-image:linear-gradient(#000_70%,transparent)]" />
      <div aria-hidden className="ambient pointer-events-none absolute -inset-[10%] -z-10" />
      <BlueprintCursor />
      <div aria-hidden className="bp-ruler-y absolute inset-y-0 left-0 -z-10 hidden w-3 md:block" />
      <div aria-hidden className="bp-ruler-x absolute inset-x-0 bottom-0 -z-10 hidden h-3 rotate-180 md:block" />
      <motion.dl
        aria-hidden
        {...fadeUp(1.8)}
        className="absolute right-4 bottom-6 hidden border border-[var(--bp-ink)] bg-bg/80 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--bp-ink)] backdrop-blur-sm md:right-8 md:grid md:grid-cols-[auto_auto]"
      >
        <dt className="border-r border-b border-[var(--bp-ink)] px-2 py-1">Drawn by</dt>
        <dd className="border-b border-[var(--bp-ink)] px-2 py-1">C.J. Eugenio</dd>
        <dt className="border-r border-b border-[var(--bp-ink)] px-2 py-1">Sheet</dt>
        <dd className="border-b border-[var(--bp-ink)] px-2 py-1">01 / 04 — Home</dd>
        <dt className="border-r border-[var(--bp-ink)] px-2 py-1">Rev.</dt>
        <dd className="px-2 py-1">{new Date().getFullYear()}</dd>
      </motion.dl>

      <div className="hero-parallax mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.25fr_1fr]">
        {/* Copy */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p
            {...fadeUp(0.2)}
            className="mb-6 flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted md:justify-start"
          >
            <span aria-hidden className="h-px w-8 bg-accent-2" />
            Software Engineer at Dara Consulting · Pampanga, PH
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-2 text-lg text-muted md:text-xl"
          >
            Hi, I&apos;m
          </motion.p>

          <h1 aria-label={name} className="font-zen-dots text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            {name.split(" ").map((word, w) => (
              <span key={word} className="inline-block whitespace-nowrap">
                {word.split("").map((char, c) => (
                  <motion.span
                    key={c}
                    aria-hidden
                    initial={{ opacity: 0, y: "0.6em", filter: "blur(12px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.4 + (w * 5 + c) * 0.045, ease }}
                    className="text-gradient inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
                {w === 0 && <span className="inline-block w-[0.3em]" />}
              </span>
            ))}
          </h1>

          <motion.div
            {...fadeUp(1.1)}
            className="mt-6 flex flex-wrap items-baseline justify-center gap-x-2 text-xl md:justify-start md:text-2xl"
          >
            <span className="text-muted">I build</span>
            <span className="relative inline-flex h-[1.4em] min-w-[12ch] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="whitespace-nowrap font-medium text-fg"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            {...fadeUp(1.25)}
            className="mx-auto mt-5 max-w-xl leading-relaxed text-muted md:mx-0 md:text-lg"
          >
            I&apos;m a full-stack developer and Magna Cum Laude BS IT graduate of MSU-IIT who builds fast,
            polished web apps and websites for companies, schools, and local government. I care about clean architecture,
            thoughtful UI, and shipping things real people use.
          </motion.p>

          <motion.div
            {...fadeUp(1.4)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <Magnetic>
              <a
                href="#projects"
                onClick={handleNavClick}
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-on-accent shadow-[0_10px_40px_-10px_var(--accent)] transition hover:brightness-110"
              >
                View my work
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-6 py-3 font-medium text-fg backdrop-blur-sm transition hover:border-accent-2"
              >
                Get in touch
              </a>
            </Magnetic>
            <a
              href={resumeHref}
              download="Josh_Eugenio_Resume.pdf"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm text-muted transition hover:text-fg"
            >
              <FaDownload size={12} /> Resume
            </a>
          </motion.div>

          {/* Stats, laid out like dimension callouts */}
          <motion.dl
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 1.6 } } }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-dashed border-[var(--bp-ink)] pt-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex flex-col"
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              >
                <dt className="order-2 text-xs text-muted md:text-sm">{stat.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">
                  <CountUp value={stat.value} delay={1.7 + i * 0.1} />
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="order-1 mx-auto md:order-2"
        >
          <div className="relative">
            {/* Brand ring glow, then a slow-turning dashed construction circle */}
            <div aria-hidden className="conic-ring absolute -inset-2 rounded-full opacity-40 blur-2xl" />
            <div aria-hidden className="spin-slow absolute -inset-3 rounded-full border border-dashed border-[var(--bp-ink)]" />
            {/* Centre marks */}
            <span aria-hidden className="absolute top-1/2 -left-6 h-px w-4 bg-[var(--bp-ink)]" />
            <span aria-hidden className="absolute top-1/2 -right-6 h-px w-4 bg-[var(--bp-ink)]" />
            <span aria-hidden className="absolute -top-6 left-1/2 h-4 w-px bg-[var(--bp-ink)]" />
            <HalftonePortrait />

            {floatingBadges.map((badge) => (
              <motion.div
                key={badge.icon}
                aria-hidden
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { delay: 1 + badge.delay * 0.2 },
                  scale: { delay: 1 + badge.delay * 0.2, type: "spring" },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: badge.delay },
                }}
                className={`pointer-events-none absolute grid h-12 w-12 place-items-center rounded-2xl border border-line bg-bg-elevated/80 shadow-lg backdrop-blur-sm lg:h-14 lg:w-14 ${badge.className}`}
              >
                <i className={`ci ci-${badge.icon} ci-2x`} />
              </motion.div>
            ))}

            {/* Dimension line */}
            <div aria-hidden className="absolute inset-x-0 -bottom-10 flex items-center gap-2 font-mono text-[10px] text-[var(--bp-ink)]">
              <span className="h-2.5 w-px bg-current" />
              <span className="h-px flex-1 bg-current" />
              <span>
                ⌀ <span className="sm:hidden">240</span><span className="hidden sm:inline lg:hidden">288</span><span className="hidden lg:inline">352</span>
              </span>
              <span className="h-px flex-1 bg-current" />
              <span className="h-2.5 w-px bg-current" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#skills"
        onClick={handleNavClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-label="Scroll to skills"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <FaArrowDown />
        </motion.span>
      </motion.a>
    </section>
  )
}

export default Hero;
