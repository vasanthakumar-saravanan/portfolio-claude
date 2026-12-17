import { useState, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Navigation from './components/Navigation'
import BackgroundEffects from './components/BackgroundEffects'
import ScrollProgress from './components/ScrollProgress'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        <BackgroundEffects />
        <ScrollProgress />
        <Navigation isScrolled={isScrolled} />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <footer className="relative border-t border-white/5 py-8 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 text-center text-zinc-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Vasanthakumar Saravanan. Built with React + Vite + Tailwind CSS</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
