import { useState, useEffect } from 'react'
import Hero from './components/Hero'
import Dashboard from './components/Dashboard'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="dark min-h-screen bg-background-dark text-white font-display">
      {/* Grid Background */}
      <div className="fixed inset-0 grid-bg opacity-50 pointer-events-none"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <Hero />
        <Dashboard />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </div>
    </div>
  )
}

export default App
