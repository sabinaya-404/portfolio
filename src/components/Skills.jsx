import { motion } from 'motion/react'
import './Skills.css'
import skillsPanels from './skillsData'
import { staggerContainer, fadeUpItem, inViewOnce } from './motionPresets'

function Skills() {
  return (
    <motion.section
      id="skills"
      className="content-section"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      <motion.p className="section-label" variants={fadeUpItem}>
        03 / SKILLS
      </motion.p>
      <motion.h2 variants={fadeUpItem}>STACK &amp; TOOLS</motion.h2>
      <motion.p className="skills-intro" variants={fadeUpItem}>
        Highlighted chips are what I use every day. Plain chips are what I am
        still learning.
      </motion.p>

      <motion.div className="skills-grid" variants={staggerContainer}>
        {skillsPanels.map((panel) => (
          <motion.article
            key={panel.id}
            className="skills-panel"
            variants={fadeUpItem}
          >
            <h3>{panel.title}</h3>
            <div className="skills-chips">
              {panel.chips.map((chip) => (
                <span
                  key={chip.label}
                  className={chip.active ? 'chip chip-active' : 'chip'}
                >
                  {chip.label}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Skills
