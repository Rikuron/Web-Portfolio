"use client";

import React from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { Project } from '../utils/projectData'
import ProjectCover from './ProjectCover'
import TechIcon from './TechIcon'

type ProjectCardProps = {
  project: Project
  featured: boolean
  flagship?: boolean
  onOpen: () => void
}

const ProjectCard = ({ project, featured, flagship = false, onOpen }: ProjectCardProps) => {
  const reduceMotion = useReducedMotion();

  // Pointer-driven 3D tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springX = useSpring(px, { stiffness: 200, damping: 20 });
  const springY = useSpring(py, { stiffness: 200, damping: 20 });
  const tilt = featured ? 3 : 6;
  const rotateX = useTransform(springY, [0, 1], [tilt, -tilt]);
  const rotateY = useTransform(springX, [0, 1], [-tilt, tilt]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    if (!reduceMotion && e.pointerType === 'mouse') {
      px.set(x / rect.width);
      py.set(y / rect.height);
    }
  };

  const handlePointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const cover = project.images[0];
  const visibleStack = project.techStack.filter((t) => t.name).slice(0, featured ? 7 : 5);
  const hiddenCount = project.techStack.length - visibleStack.length;

  return (
    <motion.article
      layout
      layoutId={`project-${project.slug}`}
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      className={`${flagship ? 'md:col-span-2 lg:col-span-3' : featured ? 'md:col-span-2' : ''} [perspective:1200px]`}
    >
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`spotlight group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors duration-300 hover:border-line-strong ${featured ? 'md:flex-row' : ''}`}
        onClick={onOpen}
      >
        {/* Media */}
        <motion.div
          layoutId={`project-media-${project.slug}`}
          className={`relative overflow-hidden ${featured ? `aspect-video md:aspect-auto md:w-[56%] ${flagship ? 'md:min-h-[420px]' : 'md:min-h-[320px]'}` : 'aspect-video'}`}
        >
          {cover ? (
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes={featured ? '(min-width: 768px) 60vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
              className={`object-cover ${featured && !flagship ? 'object-left-top' : 'object-top'} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
            />
          ) : (
            <ProjectCover project={project} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {project.images.length > 1 && (
            <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white">
              {project.images.length} shots
            </span>
          )}
          {featured && (
            <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 font-mono text-[11px] ${flagship ? 'bg-accent-2 text-black' : 'bg-accent text-white'}`}>
              {flagship ? '★ Flagship project' : 'Featured'}
            </span>
          )}
        </motion.div>

        {/* Content */}
        <div className={`flex flex-1 flex-col p-5 md:p-6 ${featured ? 'md:justify-center' : ''}`} style={{ transform: 'translateZ(30px)' }}>
          <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
            <span>{project.year}</span>
            <span className="h-1 w-1 rounded-full bg-muted" />
            <span>{project.role}</span>
          </div>

          <h3 className={`font-semibold tracking-tight text-fg ${flagship ? 'text-3xl md:text-4xl' : featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
          {featured && (
            <p className={`mt-3 hidden text-sm leading-relaxed text-fg/80 ${flagship ? 'md:line-clamp-5 md:text-base' : 'md:line-clamp-3'}`}>{project.description}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {visibleStack.map((tech) => (
              <TechIcon key={tech.title} tech={tech} size="1x" />
            ))}
            {hiddenCount > 0 && (
              <span className="font-mono text-[11px] text-muted">+{hiddenCount}</span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between pt-5">
            <div className="flex items-center gap-1">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  title="GitHub Repository"
                  aria-label={`${project.name} GitHub repository`}
                  className="grid h-9 w-9 place-items-center rounded-full text-lg text-muted transition-colors hover:bg-card hover:text-fg"
                >
                  <FaGithub />
                </a>
              )}
              {project.hostedLink && (
                <a
                  href={project.hostedLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  title="Live Site"
                  aria-label={`${project.name} live site`}
                  className="grid h-9 w-9 place-items-center rounded-full text-sm text-muted transition-colors hover:bg-card hover:text-fg"
                >
                  <FaExternalLinkAlt />
                </a>
              )}
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); onOpen(); }}
              className="flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-xs text-fg transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white cursor-pointer"
              aria-label={`Open details for ${project.name}`}
            >
              Details
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  )
}

export default ProjectCard;
