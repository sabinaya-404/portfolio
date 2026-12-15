import { motion } from 'motion/react'
import './Lab.css'
import labExperiments from './labData'
import { staggerContainer, fadeUpItem, inViewOnce } from './motionPresets'

function Lab() {
  return (
    <motion.section
      id="lab"
      className="content-section lab-section"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      <motion.p className="section-label" variants={fadeUpItem}>
        04 / LAB
      </motion.p>

      <motion.p className="section-intro" variants={fadeUpItem}>
        Things I break, investigate, modify, and occasionally fix. Mostly by figuring out what went wrong.
      </motion.p>

      <motion.div className="lab-grid" variants={staggerContainer}>
        {labExperiments.map((lab) => (
          <motion.article
            key={lab.id}
            className={`lab-card ${lab.colorClass}`}
            variants={fadeUpItem}
          >
            <p className="lab-number">{lab.id}</p>
            <h3>{lab.title}</h3>
            <p>{lab.description}</p>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default Lab
