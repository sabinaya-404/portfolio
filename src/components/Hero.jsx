import "./Hero.css";
import { motion } from "motion/react";
import { staggerContainer, fadeUpItem } from "./motionPresets";

function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.span className="hero-label" variants={fadeUpItem}>
          YOO, I'M
        </motion.span>
        <motion.h1 variants={fadeUpItem}>SABINAYA</motion.h1>
        <motion.p className="hero-description" variants={fadeUpItem}>
          I poke at things until I understand why they work. Sometimes they stop
          working first＞﹏＜ I build across web, Android customization, desktop
          and systems — learning by making things, not just reading about them.
        </motion.p>
        <motion.div className="hero-actions" variants={fadeUpItem}>
          <a href="#projects" className="button button-dark">
            VIEW MY WORK{" "}
          </a>
          <a href="#contact" className="button button-pink">
            CONTACT ME
          </a>
        </motion.div>
      </motion.div>
      {/* Opacity only here: .visual-window is centred with a CSS translate,
          which a Motion y transform would overwrite. */}
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      >
        <div className="visual-circle"></div>
        <div className="visual-square"></div>
        <div className="visual-window">
          <span className="terminal-stamp" aria-hidden="true">
            STILL<br />LEARNING
          </span>
          <div className="window-bar">
            <div className="window-dots" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="window-title">sabinaya@dev-station:~</span>
          </div>
          <div className="window-content">
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="cmd">whoami</span>
            </div>
            <p className="output">&gt; developer, tinkerer, still learning</p>
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="cmd">cat focus.txt</span>
            </div>
            <p className="output">
              &gt; Web · Android modding · Desktop &amp; systems
            </p>
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="cmd">status --current</span>
            </div>
            <p className="output">&gt; probably fixing something I broke</p>
            <div className="terminal-line">
              <span className="prompt">$</span>
              <span className="cursor"></span>
            </div>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="hero-tag"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      >
        DEVELOPER · TINKERER · STILL LEARNING
      </motion.div>
    </section>
  );
}
export default Hero;