import { motion } from "motion/react";
import "./About.css";
import { staggerContainer, fadeUpItem, inViewOnce } from "./motionPresets";

function About() {
  return (
    <motion.section
      id="about"
      className="content-section"
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
    >
      <motion.p className="section-label" variants={fadeUpItem}>
        01 / ABOUT
      </motion.p>
      <motion.h2 variants={fadeUpItem}>WHY I LIKE BUILDING THINGS</motion.h2>
      <motion.p className="about-text" variants={fadeUpItem}>
        I'm a developer who learns by building things, breaking them, and
        figuring out why they broke instead of just memorizing how they work.
        I work across web development, Android customization, desktop apps,
        and systems tinkering.
      </motion.p>
      <motion.p className="about-text" variants={fadeUpItem}>
        Most of my projects start as "I wonder how that works" — an LSPosed
        module, a local music server, a Linux system monitor in C. To be honest, I'm
        still learning a lot of this as I go, and I don't pretend otherwise.
        The projects below are exactly that: things I'm trying to make work,
        tested as I build them.
      </motion.p>
      <motion.div className="about-tags" variants={staggerContainer}>
        <motion.span variants={fadeUpItem}>WEB DEVELOPMENT</motion.span>
        <motion.span variants={fadeUpItem}>ANDROID CUSTOMIZATION</motion.span>
        <motion.span variants={fadeUpItem}>DESKTOP &amp; SYSTEMS</motion.span>
        <motion.span variants={fadeUpItem}>PYTHON &amp; SCRIPTING</motion.span>
      </motion.div>
      <motion.dl className="about-facts" variants={fadeUpItem}>
        <div className="about-fact">
          <dt>FOCUS</dt>
          <dd>Web · Android customization · Desktop &amp; systems</dd>
        </div>
        <div className="about-fact">
          <dt>CURRENTLY LEARNING</dt>
          <dd>Java · C</dd>
        </div>
        <div className="about-fact">
          <dt>GITHUB</dt>
          <dd>
            <a
              href="https://github.com/sabinaya-404"
              target="_blank"
              rel="noopener noreferrer"
            >
              @sabinaya-404 ↗
            </a>
          </dd>
        </div>
      </motion.dl>
    </motion.section>
  );
}
export default About;
