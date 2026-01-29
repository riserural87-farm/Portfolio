import { useState } from 'react'

const Experience = () => {
  const [activeExp, setActiveExp] = useState(0)

  const experiences = [
    {
      role: 'Senior DevOps Engineer',
      company: 'Tech Innovations Inc.',
      period: '2023 - Present',
      location: 'Remote',
      type: 'Full-time',
      description: 'Leading the migration of monolith services to AWS EKS. Designed a unified CI/CD platform reducing deployment time by 60%.',
      achievements: [
        'Migrated 50+ microservices to Kubernetes with zero downtime',
        'Reduced deployment time from 2 hours to 20 minutes',
        'Implemented GitOps workflow using ArgoCD',
        'Cut cloud costs by 35% through resource optimization',
      ],
      tech: ['AWS', 'Kubernetes', 'Terraform', 'ArgoCD', 'Jenkins'],
      icon: '🚀',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      role: 'Cloud Infrastructure Engineer',
      company: 'Cloud Systems Corp',
      period: '2021 - 2023',
      location: 'Hybrid',
      type: 'Full-time',
      description: 'Managed multi-cloud environments (AWS/Azure). Implemented infrastructure as code using Terraform and Ansible for automated provisioning.',
      achievements: [
        'Built IaC templates for 100+ cloud resources',
        'Achieved 99.98% uptime across all services',
        'Automated backup and disaster recovery processes',
        'Led a team of 4 junior DevOps engineers',
      ],
      tech: ['Azure', 'AWS', 'Terraform', 'Ansible', 'Docker'],
      icon: '☁️',
      color: 'from-purple-500 to-pink-500',
    },
    {
      role: 'DevOps Engineer',
      company: 'StartupXYZ',
      period: '2020 - 2021',
      location: 'On-site',
      type: 'Full-time',
      description: 'Set up CI/CD pipelines from scratch. Containerized legacy applications and established monitoring infrastructure.',
      achievements: [
        'Built complete CI/CD pipeline using Jenkins',
        'Containerized 20+ legacy applications',
        'Set up monitoring with Prometheus and Grafana',
        'Reduced bug detection time by 50%',
      ],
      tech: ['Jenkins', 'Docker', 'Linux', 'Grafana', 'Git'],
      icon: '🔧',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="mb-16">
        <div className="inline-block mb-6">
          <div className="glass-panel px-4 py-2 rounded-lg border border-primary/30">
            <span className="font-mono text-sm text-primary">git log --reverse</span>
          </div>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">📜</span>
          <h2 className="text-4xl md:text-5xl font-bold">Work History</h2>
        </div>
        <p className="text-gray-400 text-lg">
          My journey through cloud infrastructure and DevOps automation
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-blue-500 to-transparent"></div>

        {/* Experience Cards */}
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`relative animate-fade-in-up ${
                idx % 2 === 0 ? 'md:pr-[50%]' : 'md:pl-[50%] md:text-right'
              }`}
              style={{ animationDelay: `${idx * 0.2}s` }}
              onMouseEnter={() => setActiveExp(idx)}
            >
              {/* Timeline Dot */}
              <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2 z-10">
                <div className={`relative w-6 h-6 rounded-full bg-gradient-to-br ${exp.color} border-4 border-background-dark ${
                  activeExp === idx ? 'scale-125' : ''
                } transition-transform duration-300`}>
                  <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
                </div>
              </div>

              {/* Card */}
              <div className={`glass-panel rounded-xl p-6 md:p-8 border border-white/10 hover:border-primary/30 transition-all duration-300 group ${
                activeExp === idx ? 'bg-white/5' : ''
              }`}>
                
                {/* Header */}
                <div className={`flex ${idx % 2 === 0 ? 'flex-row' : 'md:flex-row-reverse'} items-start justify-between gap-4 mb-4`}>
                  <div className={`flex ${idx % 2 === 0 ? 'flex-row' : 'md:flex-row-reverse'} items-start gap-4`}>
                    <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                      {exp.icon}
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold group-hover:text-primary transition-colors mb-1">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                        <span>{exp.company}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">calendar_today</span>
                          <span className="font-mono">{exp.period}</span>
                        </div>
                        <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">location_on</span>
                          <span>{exp.location}</span>
                        </div>
                        <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                        <div className="px-2 py-0.5 bg-primary/10 border border-primary/30 rounded text-primary text-xs font-mono">
                          {exp.type}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="mb-5">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3 flex items-center gap-2">
                    <span>🎯</span>
                    Key Achievements
                  </h4>
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-gray-300 group/item hover:text-white transition-colors">
                        <span className="text-primary mt-1">▸</span>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/5 border border-white/20 rounded-full text-xs font-mono text-gray-400 hover:text-primary hover:border-primary/30 transition-colors cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-16 glass-panel rounded-xl p-8 border border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold bg-gradient-to-br from-primary to-blue-400 bg-clip-text text-transparent mb-2">
              4+
            </div>
            <div className="text-sm text-gray-400 font-mono">Years Experience</div>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-br from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
              100+
            </div>
            <div className="text-sm text-gray-400 font-mono">Projects Deployed</div>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-br from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              15+
            </div>
            <div className="text-sm text-gray-400 font-mono">Technologies</div>
          </div>
          <div>
            <div className="text-4xl font-bold bg-gradient-to-br from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">
              99.9%
            </div>
            <div className="text-sm text-gray-400 font-mono">Uptime Achieved</div>
          </div>
        </div>
      </div>

      {/* Download Resume CTA */}
      <div className="mt-12 text-center">
        <button className="group glass-panel px-8 py-4 rounded-lg border border-white/20 hover:border-primary/50 transition-all duration-300 hover:scale-105">
          <span className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
              download
            </span>
            <span className="font-mono text-gray-400 group-hover:text-white transition-colors">
              Download Full Resume
            </span>
            <span className="text-primary">→</span>
          </span>
        </button>
      </div>
    </section>
  )
}

export default Experience
