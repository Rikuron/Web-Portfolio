"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { BiX } from 'react-icons/bi'
import { Project } from '../utils/projectData'
import { lockScroll } from '../utils/navigation'
import ProjectCover from './ProjectCover'
import TechIcon from './TechIcon'

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0.4 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0.4 }),
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = project.images.length;

  const paginate = useCallback((dir: number) => {
    if (count < 2) return;
    setSlide(([i]) => [(i + dir + count) % count, dir]);
  }, [count]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
      previouslyFocused?.focus();
    };
  }, [onClose, paginate]);

  const image = project.images[index];

  return (
    <motion.div className="fixed inset-0 z-[130] flex items-end justify-center p-0 md:items-center md:p-6">
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        layoutId={`project-${project.slug}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${project.slug}`}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-line bg-bg-elevated shadow-2xl md:rounded-3xl"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80 cursor-pointer"
          aria-label="Close project details"
        >
          <BiX size={22} />
        </button>

        {/* Gallery */}
        <motion.div layoutId={`project-media-${project.slug}`} className="relative aspect-video overflow-hidden bg-black">
          {image ? (
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: 'spring', stiffness: 300, damping: 34 }, opacity: { duration: 0.2 } }}
                drag={count > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) paginate(1);
                  else if (info.offset.x > 80) paginate(-1);
                }}
                className="absolute inset-0 cursor-grab active:cursor-grabbing"
              >
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 896px) 896px, 100vw" className="pointer-events-none object-contain" priority />
              </motion.div>
            </AnimatePresence>
          ) : (
            <ProjectCover project={project} />
          )}

          {count > 1 && (
            <>
              <button onClick={() => paginate(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black/80 cursor-pointer">
                <FaChevronLeft />
              </button>
              <button onClick={() => paginate(1)} aria-label="Next image" className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black/80 cursor-pointer">
                <FaChevronRight />
              </button>
              <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/50 px-3 py-2">
                {project.images.map((img, i) => (
                  <button
                    key={img.src}
                    onClick={() => setSlide([i, i > index ? 1 : -1])}
                    aria-label={`Show image ${i + 1}`}
                    className="relative h-1.5 w-1.5 rounded-full bg-white/40 cursor-pointer"
                  >
                    {i === index && (
                      <motion.span layoutId={`dot-${project.slug}`} className="absolute -inset-px rounded-full bg-white" />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </motion.div>

        {/* Details */}
        <motion.div
          className="p-6 md:p-10"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
        >
          {[
            <div key="meta" className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
              <span>{project.year}</span>
              <span className="h-1 w-1 rounded-full bg-muted" />
              <span>{project.role}</span>
            </div>,
            <h3 key="title" id={`modal-title-${project.slug}`} className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
              {project.name}
            </h3>,
            <p key="tagline" className="mt-2 text-lg text-gradient">{project.tagline}</p>,
            <p key="desc" className="mt-5 leading-relaxed text-fg/85">{project.description}</p>,
            <ul key="highlights" className="mt-6 grid gap-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>,
            <div key="stack" className="mt-8">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">Built with</p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <TechIcon key={tech.title} tech={tech} size="1x" showLabel />
                ))}
              </div>
            </div>,
            <div key="links" className="mt-8 flex flex-wrap gap-3">
              {project.hostedLink && (
                <a href={project.hostedLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110">
                  <FaExternalLinkAlt size={12} /> Visit live site
                </a>
              )}
              {project.githubLink && (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-fg transition hover:bg-card">
                  <FaGithub /> Source code
                </a>
              )}
              {project.extraLinks?.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-fg transition hover:bg-card">
                  <FaGithub /> {link.label}
                </a>
              ))}
            </div>,
          ].map((child) => (
            <motion.div
              key={child.key}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {child}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default ProjectModal;
