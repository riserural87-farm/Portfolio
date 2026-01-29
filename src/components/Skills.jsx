import { useState } from 'react'

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null)

  const mainSkills = [
    { 
      name: 'Kubernetes', 
      icon: '☸️',
      description: 'Cluster orchestration & scaling', 
      proficiency: 95, 
      id: 'SKL_001',
      experience: '3+ years',
      projects: 12,
    },
    { 
      name: 'Jenkins', 
      icon: '🔧',
      description: 'Automation & Pipeline-as-Code', 
      proficiency: 90, 
      id: 'SKL_002',
      experience: '4+ years',
      projects: 25,
    },
    { 
      name: 'Docker', 
      icon: '🐳',
      description: 'Containerization & Microservices', 
      proficiency: 92, 
      id: 'SKL_003',
      experience: '4+ years',
      projects: 30,
    },
    { 
      name: 'Azure', 
      icon: '☁️',
      description: 'Enterprise Cloud Solutions', 
      proficiency: 85, 
      id: 'SKL_004',
      experience: '2+ years',
      projects: 8,
    },
  ]

  const additionalSkills = [
    { name: 'Terraform', icon: '🏗️', category: 'IaC' },
    { name: 'Vault', icon: '🔐', category: 'Security' },
    { name: 'Grafana', icon: '📊', category: 'Monitoring' },
    { name: 'Bash', icon: '⌨️', category: 'Scripting' },
    { name: 'Ansible', icon: '🤖', category: 'Automation' },
    { name: 'Prometheus', icon: '🔥', category: 'Metrics' },
    { name: 'GitHub Actions', icon: '⚙️', category: 'CI/CD' },
    { name: 'ArgoCD', icon: '🔄', category: 'GitOps' },
  ]

  const cloudProviders = [
    { name: 'AWS', icon: '🟠', services: 15, color: 'orange' },
    { name: 'Azure', icon: '🔵', services: 10, color: 'blue' },
    { name: 'GCP', icon: '🟢', services: 8, color: 'green' },
  ]

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="mb-16 text-center">
        <div className="inline-block mb-6">
          <div className="glass-panel px-4 py-2 rounded-lg border border-primary/30">
            <span className="font-mono text-sm text-primary">cat skills.json</span>
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          System Capabilities
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          High-performance cloud architecture and automated CI/CD lifecycle management. Ready for deployment at scale.
        </p>
      </div>

      {/* Main Skills Grid */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">🎯</span>
          <h3 className="text-2xl font-semibold">Core Competencies</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mainSkills.map((skill, idx) => (
            <div
              key={skill.id}
              className="group relative glass-panel rounded-xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300 cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
              onMouseEnter={() => setActiveSkill(skill.id)}
              onMouseLeave={() => setActiveSkill(null)}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl blur-xl"></div>

              <div className="relative">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                      {skill.icon}
                    </span>
                    <div>
                      <h4 className="text-xl font-bold group-hover:text-primary transition-colors">
                        {skill.name}
                      </h4>
                      <p className="text-sm text-gray-500 font-mono">ID: {skill.id}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                    activeSkill === skill.id 
                      ? 'bg-primary/20 text-primary border border-primary/30' 
                      : 'bg-white/5 text-gray-500 border border-white/10'
                  }`}>
                    {skill.proficiency}%
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-400 mb-4">{skill.description}</p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-primary to-blue-400 h-2 rounded-full transition-all duration-1000 ease-out relative"
                      style={{ 
                        width: activeSkill === skill.id ? `${skill.proficiency}%` : '0%'
                      }}
                    >
                      <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="flex items-center gap-4 text-xs">
                    <div>
                      <span className="text-gray-500">Experience:</span>{' '}
                      <span className="text-white font-mono">{skill.experience}</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                    <div>
                      <span className="text-gray-500">Projects:</span>{' '}
                      <span className="text-primary font-mono">{skill.projects}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cloud Providers */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">☁️</span>
          <h3 className="text-2xl font-semibold">Cloud Platforms</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cloudProviders.map((provider, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl group-hover:scale-110 transition-transform">
                    {provider.icon}
                  </span>
                  <h4 className="text-xl font-bold">{provider.name}</h4>
                </div>
                <div className={`w-2 h-2 rounded-full ${
                  provider.color === 'orange' ? 'bg-orange-500' :
                  provider.color === 'blue' ? 'bg-blue-500' :
                  'bg-green-500'
                } animate-pulse`}></div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-400">Services Used:</span>
                <span className="text-primary font-mono font-bold">{provider.services}+</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Skills */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">🛠️</span>
          <h3 className="text-2xl font-semibold">Tech Stack</h3>
        </div>

        <div className="glass-panel rounded-xl p-6 border border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {additionalSkills.map((skill, idx) => (
              <div
                key={idx}
                className="group flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-primary/10 border border-white/10 hover:border-primary/30 transition-all duration-300 cursor-pointer"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">
                  {skill.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm group-hover:text-primary transition-colors truncate">
                    {skill.name}
                  </div>
                  <div className="text-xs text-gray-500 font-mono">{skill.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
        <div className="bg-terminal-bg px-4 py-3 border-b border-white/10 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-400 font-mono text-sm">skill-summary.sh</span>
        </div>
        
        <div className="bg-terminal-bg p-6 font-mono text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-green-400">$</span>
              <span className="text-gray-400">./analyze-skills</span>
              <span className="text-primary">--verbose</span>
            </div>
            <div className="pl-4 space-y-1 text-gray-400">
              <div>
                <span className="text-primary">→</span> Total Technologies: <span className="text-white">20+</span>
              </div>
              <div>
                <span className="text-primary">→</span> Cloud Platforms: <span className="text-white">3</span>
              </div>
              <div>
                <span className="text-primary">→</span> CI/CD Tools: <span className="text-white">5+</span>
              </div>
              <div>
                <span className="text-primary">→</span> Container Orchestration: <span className="text-white">Expert Level</span>
              </div>
              <div>
                <span className="text-green-400">✓</span> Analysis complete
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <span className="text-green-400">$</span>
              <div className="w-2 h-4 bg-primary animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
