"use client";

import React, { useCallback, useState } from 'react'
import { AnimatePresence, LayoutGroup } from 'motion/react'
import { FaGithub } from 'react-icons/fa'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import SectionHeading from '../components/SectionHeading'
import { projectData } from '../utils/projectData'

const Projects = () => {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const openProject = projectData.find((p) => p.slug === openSlug);
  const closeModal = useCallback(() => setOpenSlug(null), []);

  return (
    <section id="projects" className="mx-auto mb-32 max-w-6xl px-4 md:px-8">
      <SectionHeading
        sheet={3}
        label="Selected work"
        title="Projects"
        description="Work for companies, schools, and research teams. Click a card for the details, or jump straight to the live site."
      />

      <LayoutGroup>
        <div className="grid grid-flow-dense grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projectData.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={!!project.featured}
              flagship={i === 0}
              onOpen={() => setOpenSlug(project.slug)}
            />
          ))}
        </div>

        <AnimatePresence>
          {openProject && <ProjectModal key={openProject.slug} project={openProject} onClose={closeModal} />}
        </AnimatePresence>
      </LayoutGroup>

      <div className="reveal mt-12 flex justify-center">
        <a
          href="https://github.com/Rikuron?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm text-muted transition hover:border-line-strong hover:text-fg"
        >
          <FaGithub /> More on GitHub
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>
    </section>
  )
}

export default Projects
