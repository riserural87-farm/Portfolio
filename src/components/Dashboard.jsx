import { useState, useEffect } from 'react'

const Dashboard = () => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const stats = [
    { label: 'Active Deployments', value: '12', icon: '⚡', unit: '' },
    { label: 'Global Uptime', value: '99.98', icon: '📈', unit: '%' },
    { label: 'Cloud Resources', value: '142', icon: '☁️', unit: '' },
    { label: 'Traffic Load', value: '14.2', icon: '🌐', unit: 'k' },
  ]

  const activities = [
    { message: 'Merged PR #412: Migration to AWS Cognito', type: 'commit' },
    { message: 'Patch: Memory leak in worker nodes', type: 'fix' },
    { message: 'Docs: Updated infrastructure diagram', type: 'docs' },
  ]

  const clusters = [
    { name: 'AWS Cluster', status: 'Healthy', nodes: 8 },
    { name: 'Azure Stack', status: 'Healthy', nodes: 3 },
  ]

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      
      {/* Terminal-style Stats */}
      <div className="glass-panel rounded-xl p-6 mb-8 font-mono border border-primary/20">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-gray-400 text-sm ml-2">infrastructure-monitor.sh</span>
          </div>
          <div className="text-xs text-gray-500">
            {time.toLocaleTimeString()}
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-green-400">$</span>
            <span className="text-gray-400">./monitor</span>
            <span className="text-primary">--status</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pl-4 pt-2">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-gray-500 text-xs">{stat.label}</div>
                <div className="text-2xl font-bold flex items-baseline gap-1">
                  <span className="text-xl">{stat.icon}</span>
                  <span className="text-primary">{stat.value}</span>
                  <span className="text-sm text-gray-400">{stat.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Activity Log - Terminal Style */}
        <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
          {/* Terminal Header */}
          <div className="bg-terminal-bg px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-green-400 font-mono text-sm">●</span>
              <span className="text-gray-300 font-mono text-sm">Recent Activity</span>
            </div>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors"></div>
              <div className="w-3 h-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors"></div>
            </div>
          </div>

          {/* Terminal Content */}
          <div className="bg-terminal-bg p-4 font-mono text-sm">
            <div className="space-y-3">
              {activities.map((activity, idx) => (
                <div key={idx} className="group hover:bg-white/5 p-2 rounded transition-all">
                  <div className="flex items-start gap-3">
                    <span className={`mt-0.5 ${
                      activity.type === 'commit' ? 'text-green-400' : 
                      activity.type === 'fix' ? 'text-yellow-400' : 
                      'text-blue-400'
                    }`}>
                      {activity.type === 'commit' ? '✓' : 
                       activity.type === 'fix' ? '⚠' : 
                       '📄'}
                    </span>
                    <div className="flex-1">
                      <p className="text-gray-300 text-xs leading-relaxed group-hover:text-white transition-colors">
                        {activity.message}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Blinking cursor */}
              <div className="flex items-center gap-2 pt-2">
                <span className="text-primary">$</span>
                <div className="w-2 h-4 bg-primary animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Cluster Status - Card Style */}
        <div className="glass-panel rounded-xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <span className="text-2xl">🖥️</span>
              Cluster Health
            </h3>
            <div className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
              <span className="text-green-400 text-xs font-mono">All Systems Operational</span>
            </div>
          </div>

          <div className="space-y-4">
            {clusters.map((cluster, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></div>
                
                <div className="relative p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/30 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-white mb-1">{cluster.name}</h4>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-400 font-mono text-xs">{cluster.status}</span>
                        <span className="text-gray-600">•</span>
                        <span className="text-gray-400 text-xs">({cluster.nodes} nodes)</span>
                      </div>
                    </div>
                  </div>

                  {/* Simple progress indicator */}
                  <div className="flex gap-1 mt-3">
                    {Array.from({ length: cluster.nodes }).map((_, i) => (
                      <div 
                        key={i} 
                        className="flex-1 h-1 bg-green-500/30 rounded-full overflow-hidden"
                      >
                        <div className="h-full bg-green-500 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer info */}
          <div className="mt-6 pt-4 border-t border-white/10">
            <p className="text-xs text-gray-500 font-mono">
              Powering my infrastructure with{' '}
              <span className="text-primary">AWS</span>,{' '}
              <span className="text-blue-400">Azure</span>, and{' '}
              <span className="text-green-400">GCP</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="mt-6 glass-panel rounded-xl p-4 border border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-gray-400">System Status:</span>
            <span className="text-green-400">Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Last Deploy:</span>
            <span className="text-white">2h ago</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Next Backup:</span>
            <span className="text-white">In 4h</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Monitoring:</span>
            <span className="text-primary">Grafana + Prometheus</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
