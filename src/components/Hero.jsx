import { useState, useEffect } from 'react'

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const fullText = 'Cloud & DevOps Engineer'
  
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
        // Remove cursor after typing is done
        setTimeout(() => setShowCursor(false), 500)
      }
    }, 80)
    
    return () => clearInterval(timer)
  }, [])

  // Floating particles animation data
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 10 + Math.random() * 10,
    x: Math.random() * 100,
    y: Math.random() * 100,
  }))

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slower"></div>

      <div className="max-w-6xl w-full relative z-10">
        <div className="glass-panel rounded-2xl p-8 md:p-12 border-2 border-white/10 hover:border-primary/30 transition-all duration-500 group">
          {/* Status Badge with Animation */}
          <div className="flex items-center gap-3 mb-8 animate-fade-in">
            <div className="relative">
              <div className="w-3 h-3 bg-green-500 rounded-full status-pulse"></div>
              <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
            </div>
            <span className="text-sm text-gray-400 font-mono">
              Status: <span className="text-green-400">Socket Active</span>
            </span>
            <div className="flex gap-1 ml-auto">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>

          {/* Main Heading with Gradient Text */}
          <div className="mb-8 animate-slide-up">
            <div className="mb-4 font-mono text-sm text-primary">
              <span className="text-gray-500">~/portfolio $</span> whoami
            </div>
            <h1 className="pb-2 text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-primary bg-clip-text text-transparent leading-tight">
              {displayedText}
              {showCursor && (
                <span className="inline-block w-1 md:w-1.5 h-12 md:h-20 bg-primary ml-2 animate-blink"></span>
              )}
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 max-w-3xl leading-relaxed">
              Specializing in{' '}
              <span className="text-primary font-semibold hover:text-blue-400 transition-colors cursor-default">
                high-availability infrastructure
              </span>
              ,{' '}
              <span className="text-primary font-semibold hover:text-blue-400 transition-colors cursor-default">
                Kubernetes orchestration
              </span>
              , and{' '}
              <span className="text-primary font-semibold hover:text-blue-400 transition-colors cursor-default">
                seamless delivery pipelines
              </span>
              .
            </p>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-3 mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            {['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'Azure'].map((tech, idx) => (
              <span
                key={tech}
                className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-primary font-mono text-sm hover:bg-primary/20 hover:scale-110 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <button className="group/btn relative bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined text-xl">terminal</span>
                View Projects
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            <button className="group/btn relative glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 border border-white/20 hover:border-primary/50 overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined text-xl">download</span>
                Download Resume
              </span>
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button className="group/btn relative glass-panel hover:bg-white/10 text-white px-8 py-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 border border-white/20 hover:border-primary/50">
              <span className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined text-xl">link</span>
                GitHub
              </span>
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
