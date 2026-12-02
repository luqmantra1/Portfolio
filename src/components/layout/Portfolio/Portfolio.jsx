import { useState, useEffect } from 'react'
import Nav from '../Nav'
import Hero from '../../../sections/Hero'
import About from '../../../sections/About'
import Experience from '../../../sections/Experience'
import Education from '../../../sections/Education'
import Projects from '../../../sections/Projects'
import Skills from '../../../sections/Skills'
import ServicesPricing from '../../../sections/ServicesPricing'
import Volunteering from '../../../sections/Volunteering'
import Contact from '../../../sections/Contact'
import Footer from '../Footer'
import './Portfolio.css'

const Portfolio = ({ onNavigateToResume }) => {
  const [activeSection, setActiveSection] = useState('home')
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'home', 
        'about', 
        'experience', 
        'education', 
        'projects', 
        'skills', 
        'pricing', 
        'volunteering', 
        'contact'
      ]
      const scrollPosition = window.scrollY + 220

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="portfolio-container">
      {/* Interactive Cursor Spotlight Glow */}
      <div 
        className="cursor-glow" 
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`
        }}
      />

      {/* Navigation Bar */}
      <Nav 
        activeSection={activeSection} 
        onNavigateToResume={onNavigateToResume} 
      />

      {/* Page Sections */}
      <main className="portfolio-main-content">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <ServicesPricing />
        <Volunteering />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Portfolio
