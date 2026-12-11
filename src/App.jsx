import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Lab from './components/Lab'
import Skills from './components/Skills'
function App() {
  return (
    <>
    {/*Navbar section*/}
      <Navbar />
      {/*Hero section*/}
      <Hero />
      {/* About section */}
      <About />
      {/* Projects section */}
      <Projects />
      {/*Skills section*/}
      <Skills />
      {/*Lab section*/}
      <Lab />
      {/* Contact section */}
      <Contact />
      {/*Footer */}
      <Footer />
    </>
  )
}
export default App