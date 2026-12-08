"use client";

import React from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import TechIcon from '../components/TechIcon';
import { trackSpotlight } from '../utils/spotlight';
import { useTheme } from '../components/ThemeProvider';
import { techGroups, marqueeRow1, marqueeRow2, iconContrastClass } from '../utils/techStack';

const Marquee = ({ icons, reverse = false, duration }: { icons: string[]; reverse?: boolean; duration: string }) => {
  const { theme } = useTheme();
  // Track is duplicated so translating by -50% loops seamlessly
  const doubled = [...icons, ...icons];

  return (
    <div className="marquee overflow-hidden py-3" data-reverse={reverse} style={{ '--duration': duration } as React.CSSProperties}>
      <div className="marquee-track gap-10 pr-10">
        {doubled.map((icon, i) => (
          <i
            key={`${icon}-${i}`}
            aria-hidden
            className={`ci ci-${icon}${theme === 'dark' ? '-light' : ''} ci-3x ${iconContrastClass(icon)} shrink-0 opacity-70 transition duration-300 hover:scale-125 hover:opacity-100`}
          />
        ))}
      </div>
    </div>
  );
};

const Tech = () => {
  return (
    <section id="skills" onPointerMove={trackSpotlight} className="relative isolate mb-32 pt-8">
      {/* Square-dot grid; the accent layer lights up around the cursor */}
      <div aria-hidden className="dot-grid absolute inset-x-0 -top-16 bottom-0 -z-10" />
      <div aria-hidden className="dot-grid-hot absolute inset-x-0 -top-16 bottom-0 -z-10" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          sheet={2}
          label="Toolbox"
          title="Skills & Stack"
          description="The languages, frameworks, and tools I reach for, from the first wireframe to a deployed ML endpoint."
        />
      </div>

      <div className="reveal relative border-y border-line bg-card py-4">
        <Marquee icons={marqueeRow1} duration="55s" />
        <Marquee icons={marqueeRow2} duration="65s" reverse />
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-5 px-4 md:grid-cols-2 md:px-8 lg:grid-cols-3">
        {techGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onPointerMove={trackSpotlight}
            className={`spotlight rounded-xl border border-line bg-card p-6 transition-colors hover:border-line-strong ${group.span ?? ''}`}
          >
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <p className="mb-5 text-sm text-muted">{group.blurb}</p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((tech) => (
                <TechIcon key={tech.title} tech={tech} size="1x" showLabel />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Tech;
