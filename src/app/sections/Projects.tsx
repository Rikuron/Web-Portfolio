import React from 'react'
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import { projectData } from '../utils/projectData'

type SectionProps = {
  theme: "light" | "dark"
}

const Projects = ({ theme }: SectionProps) => {
  const groupedProjects = []
  for (let i = 0; i < projectData.length; i += 3) {
    groupedProjects.push(projectData.slice(i, i + 3))
  }

  const rowVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0
    }
  }

  return (
    <div id="projects" className="mx-auto mb-30 px-6 md:px-12 overflow-hidden md:overflow-auto">
      <h2 className={`text-2xl md:text-4xl bg-gradient-to-r ${theme === 'dark'? 'from-blue-500 to-yellow-300' : 'from-blue-500 via-blue-700 to-black'} bg-clip-text text-transparent font-zen-dots text-center mb-8`}>
        Projects
      </h2>
      <div className="projects-container flex flex-col items-center mx-auto space-y-8 w-full">
        {groupedProjects.map((row, rowIndex) => (
          <motion.div
            key={`row-${rowIndex}`}
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {row.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                theme={theme}
                index={index}
              />
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Projects