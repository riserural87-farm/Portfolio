import { useState } from 'react'

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Serverless Data Processor',
      tags: ['AWS', 'LAMBDA', 'SQS', 'DYNAMODB'],
      description: [
        'Event-driven architecture processing 1M+ requests/day',
        'Reduced latency by 45% using Lambda layers and Provisioned Concurrency',
        'IaC managed via Terraform Cloud',
      ],
      metrics: { requests: '1M+', latency: '-45%', uptime: '99.9%' },
      emoji: '⚡',
      gradient: 'from-yellow-500/20 to-orange-500/20',
    },
    {
      id: 2,
      title: 'K8s Auto-Scaler Mesh',
      tags: ['EKS', 'ISTIO', 'HELM', 'PROMETHEUS'],
      description: [
        'Implemented Istio service mesh for traffic management',
        'Custom Horizontal Pod Autoscaler metrics via Prometheus Adapter',
        'Zero-downtime blue/green deployments via ArgoCD',
      ],
      metrics: { pods: '200+', downtime: '0min', scaling: 'Auto' },
      emoji: '🎯',
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      id: 3,
      title: 'Global CDN Distribution',
      tags: ['CLOUDFRONT', 'S3', 'ROUTE53'],
      description: [
        'Multi-region edge caching with CloudFront',
        'Automated invalidation pipelines via GitHub Actions',
        'WAF security rules against SQLi and XSS attacks',
      ],
      metrics: { regions: '12', cache: '95%', requests: '5M+' },
      emoji: '🌍',
      gradient: 'from-green-500/20 to-emerald-500/20',
    },
    {
      id: 4,
      title: 'Security Scanner Pipeline',
      tags: ['SONARQUBE', 'TRIVY', 'SNYK'],
      description: [
        'Shift-left security integration for GitLab CI',
        'Automated dependency vulnerability patching via Snyk',
        'Container image scanning with Trivy in Jenkins',
      ],
      metrics: { scans: '500+', vulns: '-80%', coverage: '98%' },
      emoji: '🔒',
      gradient: 'from-red-500/20 to-pink-500/20',
    },
  ]

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="mb-16">
        <div className="inline-block mb-6">
          <div className="glass-panel px-4 py-2 rounded-lg border border-primary/30">
            <span className="font-mono text-sm text-primary">~/projects</span>
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Cloud & CI/CD Engineering
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl">
          Visualizing robust infrastructure, high-availability architectures, and automated delivery pipelines built on{' '}
          <span className="text-orange-400 font-semibold">AWS</span>,{' '}
          <span className="text-blue-400 font-semibold">Azure</span>, and{' '}
          <span className="text-green-400 font-semibold">GCP</span>.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <div
            key={project.id}
            className="group relative animate-fade-in-up"
            style={{ animationDelay: `${idx * 0.1}s` }}
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            {/* Gradient background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-xl`}></div>
            
            <div className="relative glass-panel rounded-xl p-6 border border-white/10 group-hover:border-primary/30 transition-all duration-300 h-full">
              
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {project.emoji}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-primary text-xl cursor-pointer hover:scale-110 transition-transform">
                    open_in_new
                  </span>
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-md text-primary font-mono text-xs hover:bg-primary/20 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <div className="space-y-2.5 mb-5">
                {project.description.map((desc, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-gray-300 group/item hover:text-white transition-colors">
                    <span className="text-primary mt-1 text-xs">▹</span>
                    <p className="flex-1">{desc}</p>
                  </div>
                ))}
              </div>

              {/* Metrics Bar */}
              <div className="border-t border-white/10 pt-4 mt-auto">
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(project.metrics).map(([key, value], i) => (
                    <div key={i} className="text-center">
                      <div className="text-xs text-gray-500 uppercase mb-1 font-mono">
                        {key}
                      </div>
                      <div className="text-sm font-bold text-primary">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Terminal-style footer */}
              <div className={`mt-4 pt-3 border-t border-white/5 font-mono text-xs text-gray-600 transition-all duration-300 ${
                hoveredProject === project.id ? 'text-primary' : ''
              }`}>
                <div className="flex items-center gap-2">
                  <span>$</span>
                  <span>git status</span>
                  <span className="ml-auto">
                    {hoveredProject === project.id ? '● modified' : '✓ committed'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More CTA */}
      <div className="mt-12 text-center">
        <button className="group glass-panel px-8 py-4 rounded-lg border border-white/20 hover:border-primary/50 transition-all duration-300 hover:scale-105">
          <span className="flex items-center gap-3 font-mono">
            <span className="text-gray-400 group-hover:text-white transition-colors">
              View All Projects
            </span>
            <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </span>
        </button>
      </div>

      {/* GitHub Stats */}
      <div className="mt-16 glass-panel rounded-xl p-6 border border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-1">50+</div>
            <div className="text-sm text-gray-400 font-mono">Repositories</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-400 mb-1">2.5k+</div>
            <div className="text-sm text-gray-400 font-mono">Commits</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-400 mb-1">15+</div>
            <div className="text-sm text-gray-400 font-mono">Contributors</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-400 mb-1">100%</div>
            <div className="text-sm text-gray-400 font-mono">Automated</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
