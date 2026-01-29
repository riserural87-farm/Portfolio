import { useState, useEffect } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [terminalOutput, setTerminalOutput] = useState([
    { type: 'system', text: '[SYSTEM] Initializing secure communication tunnel...' },
    { type: 'success', text: '[OK] SSL/TLS handshake complete' },
    { type: 'success', text: '[OK] Connection established on port 443' },
    { type: 'info', text: '[INFO] Ready to receive transmission' },
  ])
  const [isTyping, setIsTyping] = useState(false)
  const [charCount, setCharCount] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const totalChars = formData.name.length + formData.email.length + formData.message.length
    setCharCount(totalChars)
  }, [formData])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setIsTyping(true)
    setTimeout(() => setIsTyping(false), 500)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const submissionLog = [
      { type: 'command', text: `$ send_message --from="${formData.name}" --to="contact@portfolio"` },
      { type: 'info', text: '[INFO] Validating form inputs...' },
      { type: 'success', text: '[OK] Name validated ✓' },
      { type: 'success', text: '[OK] Email format verified ✓' },
      { type: 'success', text: '[OK] Message sanitized ✓' },
      { type: 'info', text: '[INFO] Encrypting payload with AES-256...' },
      { type: 'success', text: '[OK] Encryption complete' },
      { type: 'info', text: '[INFO] Sending to message queue...' },
      { type: 'success', text: '[OK] Message queued successfully' },
      { type: 'success', text: '[SUCCESS] 🎉 Message sent! I\'ll respond within 24 hours.' },
    ]

    // Animate terminal output
    submissionLog.forEach((log, idx) => {
      setTimeout(() => {
        setTerminalOutput((prev) => [...prev, log])
        if (idx === submissionLog.length - 1) {
          setTimeout(() => {
            setFormData({ name: '', email: '', message: '' })
            setIsSubmitting(false)
          }, 2000)
        }
      }, idx * 300)
    })
  }

  const socialLinks = [
    { 
      name: 'GitHub', 
      icon: '🐙', 
      handle: '@yourusername', 
      link: 'https://github.com/yourusername', 
      color: 'hover:border-purple-500/50 hover:bg-purple-500/10',
      stat: '50+ repos'
    },
    { 
      name: 'LinkedIn', 
      icon: '💼', 
      handle: '/in/yourprofile', 
      link: 'https://linkedin.com/in/yourprofile', 
      color: 'hover:border-blue-500/50 hover:bg-blue-500/10',
      stat: '500+ connections'
    },
    { 
      name: 'Twitter', 
      icon: '🐦', 
      handle: '@yourhandle', 
      link: 'https://twitter.com/yourhandle', 
      color: 'hover:border-cyan-500/50 hover:bg-cyan-500/10',
      stat: '1k+ followers'
    },
    { 
      name: 'Email', 
      icon: '📧', 
      handle: 'hello@domain.com', 
      link: 'mailto:hello@domain.com', 
      color: 'hover:border-green-500/50 hover:bg-green-500/10',
      stat: 'Inbox open'
    },
  ]

  const quickStats = [
    { label: 'Response Time', value: '< 24h', icon: '⚡', color: 'text-yellow-400' },
    { label: 'Availability', value: '90%', icon: '📅', color: 'text-green-400' },
    { label: 'Location', value: 'Pune, IN', icon: '📍', color: 'text-blue-400' },
  ]

  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-block mb-6 animate-fade-in">
          <div className="glass-panel px-4 py-2 rounded-lg border border-primary/30">
            <span className="font-mono text-sm text-primary">ssh contact@portfolio.dev</span>
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Have a project in mind or want to discuss cloud infrastructure? Let's connect and build something amazing together.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {quickStats.map((stat, idx) => (
          <div
            key={idx}
            className="glass-panel px-6 py-3 rounded-lg border border-white/10 hover:border-primary/30 transition-all duration-300 group cursor-default"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl group-hover:scale-110 transition-transform">{stat.icon}</span>
              <div>
                <div className={`text-sm font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 font-mono">{stat.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Contact Form - 2 columns */}
        <div className="lg:col-span-2">
          <div className="glass-panel rounded-xl overflow-hidden border border-white/10 hover:border-primary/20 transition-all duration-300">
            
            {/* Terminal Header */}
            <div className="bg-terminal-bg px-4 py-3 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer"></div>
                  </div>
                  <span className="text-gray-400 font-mono text-sm">contact-form.sh</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full transition-colors ${
                      isTyping ? 'bg-green-500 animate-pulse' : 'bg-gray-600'
                    }`}></div>
                    <span className="text-xs text-gray-500 font-mono">
                      {isTyping ? 'typing...' : 'idle'}
                    </span>
                  </div>
                  <span className="text-xs text-gray-600 font-mono">
                    {charCount} chars
                  </span>
                </div>
              </div>
            </div>

            {/* Terminal Output */}
            <div className="bg-terminal-bg p-4 font-mono text-xs border-b border-white/10 max-h-40 overflow-y-auto custom-scrollbar">
              <div className="space-y-1">
                {terminalOutput.map((line, idx) => (
                  <div key={idx} className="animate-fade-in">
                    {line.type === 'command' && (
                      <span className="text-primary">{line.text}</span>
                    )}
                    {line.type === 'system' && (
                      <span className="text-gray-500">{line.text}</span>
                    )}
                    {line.type === 'info' && (
                      <span className="text-blue-400">{line.text}</span>
                    )}
                    {line.type === 'success' && (
                      <span className="text-green-400">{line.text}</span>
                    )}
                    {line.type === 'error' && (
                      <span className="text-red-400">{line.text}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-terminal-bg p-6 space-y-5">
              
              {/* Name Field */}
              <div className="group">
                <label className="block text-sm font-mono text-gray-400 mb-2 flex items-center gap-2 group-focus-within:text-primary transition-colors">
                  <span className="text-primary">→</span>
                  <span>const name =</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-mono placeholder:text-gray-600"
                  placeholder='"Your Name"'
                  required
                  disabled={isSubmitting}
                />
              </div>

              {/* Email Field */}
              <div className="group">
                <label className="block text-sm font-mono text-gray-400 mb-2 flex items-center gap-2 group-focus-within:text-primary transition-colors">
                  <span className="text-primary">→</span>
                  <span>const email =</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-mono placeholder:text-gray-600"
                  placeholder='"you@example.com"'
                  required
                  disabled={isSubmitting}
                />
              </div>

              {/* Message Field */}
              <div className="group">
                <label className="block text-sm font-mono text-gray-400 mb-2 flex items-center gap-2 group-focus-within:text-primary transition-colors">
                  <span className="text-primary">→</span>
                  <span>const message =</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-mono resize-none placeholder:text-gray-600 custom-scrollbar"
                  rows="6"
                  placeholder='"Your message here..."'
                  required
                  disabled={isSubmitting}
                ></textarea>
                <div className="mt-2 flex items-center justify-between text-xs text-gray-600 font-mono">
                  <span>Markdown supported</span>
                  <span>{formData.message.length} / 1000</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full bg-gradient-to-r from-primary to-blue-500 hover:from-blue-500 hover:to-primary text-white font-mono py-4 rounded-lg transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>$ sendMessage()</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Terminal Footer */}
            <div className="bg-terminal-bg px-4 py-2 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-3 text-gray-500">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span>Encrypted</span>
                </div>
                <span>•</span>
                <span>TLS 1.3</span>
              </div>
              <div className="text-gray-600">
                UTF-8 | Ln {formData.message.split('\n').length}, Col 1
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          
          {/* Social Links */}
          <div className="glass-panel rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">🔗</span>
              Connect With Me
            </h3>
            <div className="space-y-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10 transition-all duration-300 group ${social.color}`}
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform">
                    {social.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm group-hover:text-primary transition-colors">
                      {social.name}
                    </div>
                    <div className="text-xs text-gray-500 font-mono truncate">
                      {social.handle}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{social.stat}</div>
                  </div>
                  <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity text-primary">
                    north_east
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Fun Fact */}
          <div className="glass-panel rounded-xl p-6 border border-white/10 border-l-4 border-l-primary">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl">💡</span>
              <div>
                <h3 className="font-semibold mb-2">Did You Know?</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  I'm currently working on migrating legacy systems to cloud-native architectures and love discussing DevOps best practices!
                </p>
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="glass-panel rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">📡</span>
              Current Status
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <span className="text-gray-400">Available for</span>
                <span className="text-green-400 font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Freelance
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <span className="text-gray-400">Timezone</span>
                <span className="text-blue-400 font-mono font-semibold">IST (UTC+5:30)</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                <span className="text-gray-400">Preferred</span>
                <span className="text-purple-400 font-semibold">Remote Work</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 text-center">
        <div className="glass-panel rounded-xl p-8 border border-white/10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10">
            <p className="text-gray-400 font-mono text-sm mb-3">
              "Let's build something incredible together"
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="font-mono text-xs text-primary">Ready for collaboration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
