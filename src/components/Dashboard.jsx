import { useState, useEffect } from 'react'

const Dashboard = () => {
  const [time, setTime] = useState(new Date())
  const [activeTab, setActiveTab] = useState('overview')
  const [liveMetrics, setLiveMetrics] = useState({
    cpu: 67,
    memory: 54,
    network: 82,
  })

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Simulate live metric updates
  useEffect(() => {
    const metricTimer = setInterval(() => {
      setLiveMetrics({
        cpu: 60 + Math.random() * 20,
        memory: 50 + Math.random() * 20,
        network: 75 + Math.random() * 15,
      })
    }, 3000)
    return () => clearInterval(metricTimer)
  }, [])

  const stats = [
    { 
      label: 'Active Deployments', 
      value: '12', 
      change: '+3',
      trend: 'up',
      icon: '🚀',
      gradient: 'from-blue-500 to-cyan-500',
      sparkline: [45, 52, 48, 65, 58, 72, 68],
    },
    { 
      label: 'Global Uptime', 
      value: '99.98', 
      unit: '%',
      change: '+0.02%',
      trend: 'up',
      icon: '📈',
      gradient: 'from-green-500 to-emerald-500',
      sparkline: [95, 96, 98, 97, 99, 99.5, 99.98],
    },
    { 
      label: 'Cloud Resources', 
      value: '142', 
      change: '+8',
      trend: 'up',
      icon: '☁️',
      gradient: 'from-purple-500 to-pink-500',
      sparkline: [120, 125, 130, 135, 138, 140, 142],
    },
    { 
      label: 'Traffic Load', 
      value: '14.2', 
      unit: 'k',
      change: '+2.1k',
      trend: 'up',
      icon: '🌐',
      gradient: 'from-orange-500 to-red-500',
      sparkline: [10, 11, 12, 12.5, 13, 13.8, 14.2],
    },
  ]

  const activities = [
    { message: 'Merged PR #412: Migration to AWS Cognito', type: 'commit', time: '2h ago', user: 'you' },
    { message: 'Patch: Memory leak in worker nodes', type: 'fix', time: '5h ago', user: 'devops-bot' },
    { message: 'Docs: Updated infrastructure diagram', type: 'docs', time: '1d ago', user: 'you' },
    { message: 'Deployed v2.4.1 to production', type: 'deploy', time: '2d ago', user: 'ci-pipeline' },
  ]

  const clusters = [
    { name: 'AWS Cluster', status: 'Healthy', nodes: 8, region: 'us-east-1', cpu: 67, memory: 54 },
    { name: 'Azure Stack', status: 'Healthy', nodes: 3, region: 'eastus', cpu: 45, memory: 38 },
    { name: 'GCP Instance', status: 'Warning', nodes: 5, region: 'us-central1', cpu: 89, memory: 76 },
  ]

  const tabs = ['overview', 'metrics', 'logs']

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      
      {/* Header with Live Indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="relative">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
              </div>
              <span className="font-mono text-sm text-green-400">LIVE</span>
              <span className="text-gray-600">•</span>
              <span className="font-mono text-sm text-gray-400">
                {time.toLocaleTimeString('en-US', { hour12: false })}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Infrastructure Dashboard
            </h2>
          </div>

          {/* Tab Switcher */}
          <div className="glass-panel rounded-lg p-1 border border-white/10 flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-md font-mono text-sm transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid with Sparklines */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="group relative glass-panel rounded-xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300 overflow-hidden animate-fade-in-up"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {/* Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
            
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </span>
                <div className={`flex items-center gap-1 text-xs font-mono ${
                  stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  <span className="material-symbols-outlined text-sm">
                    {stat.trend === 'up' ? 'trending_up' : 'trending_down'}
                  </span>
                  <span>{stat.change}</span>
                </div>
              </div>

              {/* Value */}
              <div className="mb-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold bg-gradient-to-br from-white to-gray-300 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                  {stat.unit && <span className="text-xl text-gray-400">{stat.unit}</span>}
                </div>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>

              {/* Mini Sparkline */}
              <div className="flex items-end gap-1 h-8">
                {stat.sparkline.map((value, i) => (
                  <div
                    key={i}
                    className={`flex-1 bg-gradient-to-t ${stat.gradient} rounded-sm transition-all duration-500 hover:opacity-75`}
                    style={{ 
                      height: `${(value / Math.max(...stat.sparkline)) * 100}%`,
                      transitionDelay: `${i * 50}ms`
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Cluster Status - 2 columns */}
        <div className="lg:col-span-2 glass-panel rounded-xl border border-white/10 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary/10 to-transparent px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🖥️</span>
              <h3 className="text-xl font-semibold">Cluster Health Monitor</h3>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-xs font-mono">All Systems Go</span>
            </div>
          </div>

          {/* Cluster Cards */}
          <div className="p-6 space-y-4">
            {clusters.map((cluster, idx) => (
              <div
                key={idx}
                className="group relative p-5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
              >
                {/* Status Border */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-lg ${
                  cluster.status === 'Healthy' ? 'bg-green-500' :
                  cluster.status === 'Warning' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}></div>

                <div className="pl-3">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-lg group-hover:text-primary transition-colors mb-1">
                        {cluster.name}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">location_on</span>
                          <span className="font-mono">{cluster.region}</span>
                        </div>
                        <span>•</span>
                        <span className="font-mono">{cluster.nodes} nodes</span>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-mono ${
                      cluster.status === 'Healthy' ? 'bg-green-500/10 text-green-400 border border-green-500/30' :
                      cluster.status === 'Warning' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30' :
                      'bg-red-500/10 text-red-400 border border-red-500/30'
                    }`}>
                      {cluster.status}
                    </div>
                  </div>

                  {/* Resource Meters */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* CPU */}
                    <div>
                      <div className="flex items-center justify-between mb-2 text-xs">
                        <span className="text-gray-400 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">memory</span>
                          CPU
                        </span>
                        <span className={`font-mono font-bold ${
                          cluster.cpu > 80 ? 'text-red-400' : cluster.cpu > 60 ? 'text-yellow-400' : 'text-green-400'
                        }`}>
                          {cluster.cpu.toFixed(0)}%
                        </span>
                      </div>
                      <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ${
                            cluster.cpu > 80 ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                            cluster.cpu > 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                            'bg-gradient-to-r from-green-500 to-emerald-500'
                          }`}
                          style={{ width: `${cluster.cpu}%` }}
                        >
                          <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                        </div>
                      </div>
                    </div>

                    {/* Memory */}
                    <div>
                      <div className="flex items-center justify-between mb-2 text-xs">
                        <span className="text-gray-400 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">storage</span>
                          Memory
                        </span>
                        <span className={`font-mono font-bold ${
                          cluster.memory > 80 ? 'text-red-400' : cluster.memory > 60 ? 'text-yellow-400' : 'text-blue-400'
                        }`}>
                          {cluster.memory.toFixed(0)}%
                        </span>
                      </div>
                      <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ${
                            cluster.memory > 80 ? 'bg-gradient-to-r from-red-500 to-orange-500' :
                            cluster.memory > 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                            'bg-gradient-to-r from-blue-500 to-cyan-500'
                          }`}
                          style={{ width: `${cluster.memory}%` }}
                        >
                          <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed - 1 column */}
        <div className="glass-panel rounded-xl border border-white/10 overflow-hidden">
          {/* Terminal Header */}
          <div className="bg-terminal-bg px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-gray-400 font-mono text-sm">activity.log</span>
            </div>
          </div>

          {/* Activity List */}
          <div className="bg-terminal-bg p-4 max-h-96 overflow-y-auto">
            <div className="space-y-3 font-mono text-xs">
              {activities.map((activity, idx) => (
                <div
                  key={idx}
                  className="group p-3 rounded-lg hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/10"
                >
                  <div className="flex items-start gap-3">
                    <span className={`mt-0.5 text-lg ${
                      activity.type === 'commit' ? 'text-green-400' :
                      activity.type === 'fix' ? 'text-yellow-400' :
                      activity.type === 'deploy' ? 'text-blue-400' :
                      'text-purple-400'
                    }`}>
                      {activity.type === 'commit' ? '✓' :
                       activity.type === 'fix' ? '⚠' :
                       activity.type === 'deploy' ? '🚀' :
                       '📄'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                        {activity.message}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-gray-600">
                        <span>{activity.user}</span>
                        <span>•</span>
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Blinking Cursor */}
              <div className="flex items-center gap-2 pt-2">
                <span className="text-green-400">$</span>
                <div className="w-2 h-4 bg-green-400 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Status Bar */}
      <div className="glass-panel rounded-xl p-5 border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">speed</span>
              System Load
            </span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-1000"
                  style={{ width: `${liveMetrics.cpu}%` }}
                ></div>
              </div>
              <span className="text-white font-mono text-sm font-bold w-12 text-right">
                {liveMetrics.cpu.toFixed(0)}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">database</span>
              Memory
            </span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-1000"
                  style={{ width: `${liveMetrics.memory}%` }}
                ></div>
              </div>
              <span className="text-white font-mono text-sm font-bold w-12 text-right">
                {liveMetrics.memory.toFixed(0)}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">wifi</span>
              Network
            </span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-1000"
                  style={{ width: `${liveMetrics.network}%` }}
                ></div>
              </div>
              <span className="text-white font-mono text-sm font-bold w-12 text-right">
                {liveMetrics.network.toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
