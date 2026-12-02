import { useState, useEffect } from 'react'
import Navigation from '@/resume/components/Navigation'
import Profile from '@/resume/components/Profile'
import About from '@/resume/components/About'
import Skills from '@/resume/components/Skills'
import Experience from '@/resume/components/Experience'
import Education from '@/resume/components/Education'
import Projects from '@/resume/components/Projects'
import Footer from '@/resume/components/Footer'
import './App.css'

function ResumeApp({ onNavigateToPortfolio }) {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'experience', 'education', 'projects']
      const scrollPosition = window.scrollY + 160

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

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="App">
      <Navigation activeSection={activeSection} onNavigateToPortfolio={onNavigateToPortfolio} />
      <div className="resume-container">
        <main className="resume-main">
          <Profile />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default ResumeApp
