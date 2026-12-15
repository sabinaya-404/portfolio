import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import './Navbar.css'

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System', title: 'Follow system' },
]

function Navbar() {
  // scaleX is a transform, so scroll progress stays on the compositor.
  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
    if (theme === 'system') {
      delete document.documentElement.dataset.theme
    } else {
      document.documentElement.dataset.theme = theme
    }
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'projects', 'skills', 'lab', 'contact']

      for (const id of sections) {
        const el = document.getElementById(id)

        if (el) {
          const rect = el.getBoundingClientRect()

          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(id)
            return
          }
        }
      }

      setActiveSection('')
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollProgress }}
        aria-hidden="true"
      />
    <header className="site-header">
    <nav>
      <a href="/" className="nav-brand">SABINAYA</a>

      <div className="nav-right">
        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <a
            href="#projects"
            className={activeSection === 'projects' ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Projects
          </a>

          <a
            href="#about"
            className={activeSection === 'about' ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </a>

          <a
            href="#contact"
            className={activeSection === 'contact' ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </a>
        </div>

        <div className="theme-switch" role="radiogroup" aria-label="Colour theme">
          {THEME_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={theme === option.value}
              aria-label={option.title || option.label}
              title={option.title || option.label}
              className={theme === option.value ? 'active' : ''}
              onClick={() => setTheme(option.value)}
            >
              {theme === option.value && (
                <motion.span
                  className="theme-pill"
                  layoutId="theme-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="theme-label">{option.label}</span>
            </button>
          ))}
        </div>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>
    </nav>
    </header>
    </>
  )
}

export default Navbar