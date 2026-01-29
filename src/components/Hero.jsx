import { useState, useEffect } from 'react'

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('')
  const [currentRole, setCurrentRole] = useState(0)
  const [matrixRain, setMatrixRain] = useState([])
  
  const roles = [
    'Cloud Architect',
    'DevOps Engineer', 
    'Infrastructure Specialist',
    'CI/CD Expert'
  ]

  // Typewriter effect for roles
  useEffect(() => {
    let charIndex = 0
    const currentText = roles[currentRole]
    
    const typeTimer = setInterval(() => {
      if (charIndex <= currentText.length) {
        setDisplayedText(currentText.slice(0, charIndex))
        charIndex++
      } else {
        clearInterval(typeTimer)
        // Switch to next role after delay
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }, 2000)
      }
    }, 100)
    
    return () => clearInterval(typeTimer)
  }, [currentRole])

  // Matrix rain effect
  useEffect(() => {
    const columns = 20
    const drops = Array.from({ length: columns }, (_, i) => ({
      id: i,
      x: (i * 100) / columns,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
    }))
    setMatrixRain(drops)
  }, [])

  const metrics = [
    { value: '99.9%', label: 'Uptime', icon: '📈' },
    { value: '50+', label: 'Projects', icon: '🚀' },
    { value: '24/7', label: 'Monitoring', icon: '👁️' },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      
      {/* Animated Matrix-style Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {matrixRain.map((drop) => (
          <div
            key={drop.id}
            className="absolute top-0 text-primary font-mono text-xs animate-matrix-fall"
            style={{
              left: `${drop.x}%`,
              animationDelay: `${drop.delay}s`,
              animationDuration: `${drop.duration}s`,
            }}
          >
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i}>{String.fromCharCode(33 + Math.random() * 94)}</div>
            ))}
          </div>
        ))}
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float-slow"></div>
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl animate-float-slower"></div>

      <div className="max-w-7xl w-full relative z-10">
        
        {/* Main Content */}
        <div className="text-center mb-12">
          
          {/* Terminal Header */}
          <div className="inline-block mb-8 animate-fade-in">
            <div className="glass-panel rounded-lg border border-primary/30 overflow-hidden">
              <div className="bg-terminal-bg px-4 py-2 flex items-center gap-3 border-b border-white/10">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-gray-400 font-mono text-sm">terminal</span>
              </div>
              <div className="bg-terminal-bg px-6 py-4 font-mono text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <span className="text-green-400">→</span>
                  <span>whoami</span>
                </div>
                <div className="mt-1 text-primary">
                  root@portfolio:~#
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Role Title */}
          <div className="mb-6">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 relative inline-block">
              <span className="bg-gradient-to-r from-white via-primary to-blue-400 bg-clip-text text-transparent">
                {displayedText}
              </span>
              <span className="inline-block w-1 md:w-2 h-16 md:h-24 bg-primary ml-2 animate-blink align-middle"></span>
              
              {/* Glitch effect overlay */}
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent opacity-20 blur-sm">
                {displayedText}
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Building <span className="text-primary font-bold">high-availability infrastructure</span> and{' '}
            <span className="text-blue-400 font-bold">automated CI/CD pipelines</span> that scale.{' '}
            Specializing in <span className="text-green-400 font-bold">Kubernetes orchestration</span> and{' '}
            <span className="text-purple-400 font-bold">cloud-native solutions</span>.
          </p>

          {/* Metrics Bar */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            {metrics.map((metric, idx) => (
              <div key={idx} className="glass-panel px-6 py-3 rounded-lg border border-white/20 hover:border-primary/50 transition-all duration-300 group cursor-default">
                <div className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform">{metric.icon}</span>
                  <div>
                    <div className="text-2xl font-bold text-primary">{metric.value}</div>
                    <div className="text-xs text-gray-400 font-mono">{metric.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <button className="group relative px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 flex items-center gap-2 text-white">
                <span className="material-symbols-outlined">code</span>
                Explore Projects
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </button>
            
            <button className="group relative px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 border-2 border-primary/50 hover:border-primary overflow-hidden">
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors"></div>
              <span className="relative z-10 flex items-center gap-2 text-white">
                <span className="material-symbols-outlined">download</span>
                Resume
              </span>
            </button>

            <button className="group relative px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-105 border-2 border-white/20 hover:border-white/50">
              <span className="relative z-10 flex items-center gap-2 text-white">
                <span className="material-symbols-outlined">mail</span>
                Get in Touch
              </span>
            </button>
          </div>

          {/* Tech Stack Marquee */}
          <div className="relative overflow-hidden py-6 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
            <div className="flex gap-6 animate-scroll-left">
              {['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'Azure', 'ArgoCD', 'Grafana', 'Prometheus', 'Ansible', 'AWS', 'Kubernetes', 'Docker'].map((tech, idx) => (
                <div key={idx} className="flex-shrink-0 glass-panel px-5 py-2 rounded-lg border border-primary/20 hover:border-primary/50 transition-all group cursor-default">
                  <span className="text-sm font-mono text-gray-400 group-hover:text-primary transition-colors whitespace-nowrap">
                    {tech}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </section>
  )
}

export default Hero
