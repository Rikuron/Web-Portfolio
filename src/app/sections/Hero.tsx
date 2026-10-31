"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { FaArrowDown, FaArrowRight, FaDownload } from 'react-icons/fa';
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

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center px-4 pt-28 pb-16 md:px-8">
      <div className="hero-parallax mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.25fr_1fr]">
        {/* Copy */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 font-mono text-xs text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Software Engineer at Dara Consulting · Pampanga, PH
          </motion.div>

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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease }}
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.25, ease }}
            className="mx-auto mt-5 max-w-xl leading-relaxed text-muted md:mx-0 md:text-lg"
          >
            I&apos;m a full-stack developer and Magna Cum Laude BS IT graduate of MSU-IIT who builds fast,
            polished web apps and websites for companies, schools, and local government. I care about clean architecture,
            thoughtful UI, and shipping things real people use.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4, ease }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start"
          >
            <Magnetic>
              <a
                href="#projects"
                onClick={handleNavClick}
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white shadow-[0_10px_40px_-10px_var(--accent)] transition hover:brightness-110"
              >
                View my work
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-6 py-3 font-medium text-fg transition hover:border-accent-2"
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

          <motion.dl
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 1.6 } } }}
            className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                className="flex flex-col"
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              >
                <dt className="order-2 text-xs text-muted md:text-sm">{stat.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-fg md:text-4xl">{stat.value}</dd>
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
          <div className="relative h-60 w-60 sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]">
            <div className="conic-ring absolute -inset-1.5 rounded-full opacity-90 blur-xl" />
            <div className="conic-ring absolute -inset-1 rounded-full" />
            <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-bg bg-bg">
              <Image
                src="https://res.cloudinary.com/dgwcnkzdg/image/upload/v1752419203/hero_image_rounded_tx7o4x.jpg"
                alt="Portrait of Josh Eugenio"
                fill
                priority
                sizes="(min-width: 1024px) 352px, 288px"
                className="object-cover"
              />
            </div>

            {floatingBadges.map((badge) => (
              <motion.div
                key={badge.icon}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { delay: 1 + badge.delay * 0.2 },
                  scale: { delay: 1 + badge.delay * 0.2, type: "spring" },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: badge.delay },
                }}
                className={`absolute grid h-12 w-12 place-items-center rounded-2xl border border-line bg-bg-elevated/80 shadow-lg lg:h-14 lg:w-14 ${badge.className}`}
              >
                <i className={`ci ci-${badge.icon} ci-2x`} aria-hidden />
              </motion.div>
            ))}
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
