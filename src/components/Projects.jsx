import { motion } from 'motion/react'
import './Projects.css'
import projects from './projectsData'
import ProjectCard from './ProjectCard'
import { fadeUpItem, inViewOnce } from './motionPresets'

function Projects() {
  return (
    <section id="projects" className="content-section">
      <motion.p
        className="section-label"
        variants={fadeUpItem}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
      >
        02 / PROJECTS
      </motion.p>
      <motion.h2 variants={fadeUpItem} initial="hidden" whileInView="show" viewport={inViewOnce}>
        THINGS I'M TRYING TO MAKE WORK
      </motion.h2>
      <motion.p
        className="projects-intro"
        variants={fadeUpItem}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
      >
        Things I am building while learning. Some works, some mostly works.
      </motion.p>
      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Projects
