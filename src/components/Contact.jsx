import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [terminalOutput, setTerminalOutput] = useState([
    { type: 'info', text: 'Initializing secure communication tunnel...' },
    { type: 'success', text: 'Connection established [OK]' },
    { type: 'info', text: 'Ready to receive transmission...' },
  ])
  const [isTyping, setIsTyping] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setIsTyping(true)
    setTimeout(() => setIsTyping(false), 500)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    setTerminalOutput([
      ...terminalOutput,
      { type: 'command', text: `$ send_message --from="${formData.name}"` },
      { type: 'info', text: 'Validating credentials...' },
      { type: 'success', text: 'Email verified ✓' },
      { type: 'info', text: 'Encrypting message payload...' },
      { type: 'success', text: 'Message queued for delivery' },
      { type: 'success', text: 'Transmission complete! I\'ll respond within 24h.' },
    ])

    // Reset form
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
    }, 2000)
  }

  const socialLinks = [
    { name: 'GitHub', icon: '🐙', handle: '@yourusername', link: '#', color: 'hover:text-purple-400' },
    { name: 'LinkedIn', icon: '💼', handle: '/in/yourprofile', link: '#', color: 'hover:text-blue-400' },
    { name: 'Twitter', icon: '🐦', handle: '@yourhandle', link: '#', color: 'hover:text-cyan-400' },
    { name: 'Email', icon: '📧', handle: 'hello@domain.com', link: '#', color: 'hover:text-green-400' },
  ]

  const availability = [
    { label: 'Response Time', value: '< 24h', icon: '⚡' },
    { label: 'Timezone', value: 'IST (UTC+5:30)', icon: '🌍' },
    { label: 'Status', value: 'Available', icon: '✅', pulse: true },
  ]

  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="mb-16 text-center">
        <div className="inline-block mb-6">
          <div className="glass-panel px-4 py-2 rounded-lg border border-primary/30">
            <span className="font-mono text-sm text-primary">ssh contact@portfolio</span>
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Let's Connect
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Have a project in mind or just want to chat about cloud infrastructure? Drop me a message!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Contact Form - Takes 2 columns */}
        <div className="lg:col-span-2">
          <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
            
            {/* Terminal Header */}
            <div className="bg-terminal-bg px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-gray-400 font-mono text-sm">contact-form.sh</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`}></div>
                <span className="text-xs text-gray-500 font-mono">
                  {isTyping ? 'typing...' : 'idle'}
                </span>
              </div>
            </div>

            {/* Terminal Output */}
            <div className="bg-terminal-bg p-4 font-mono text-sm border-b border-white/10 max-h-32 overflow-y-auto">
              {terminalOutput.map((line, idx) => (
                <div key={idx} className="mb-1">
                  {line.type === 'command' && (
                    <span className="text-primary">{line.text}</span>
                  )}
                  {line.type === 'info' && (
                    <span className="text-gray-400">→ {line.text}</span>
                  )}
                  {line.type === 'success' && (
                    <span className="text-green-400">✓ {line.text}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-terminal-bg p-6 space-y-5">
              
              {/* Name Field */}
              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2 flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span>enter_name:</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors font-mono placeholder:text-gray-600"
                  placeholder="John Doe"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2 flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span>enter_email:</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors font-mono placeholder:text-gray-600"
                  placeholder="john@example.com"
                  required
                />
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-mono text-gray-400 mb-2 flex items-center gap-2">
                  <span className="text-primary">$</span>
                  <span>enter_message:</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors font-mono resize-none placeholder:text-gray-600"
                  rows="5"
                  placeholder="Your message here..."
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group w-full bg-primary hover:bg-blue-600 text-white font-mono py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative z-10 flex items-center gap-2">
                  <span>$ send_message --execute</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
            </form>

            {/* Terminal Footer */}
            <div className="bg-terminal-bg px-4 py-2 border-t border-white/10 flex items-center justify-between">
              <div className="text-xs text-gray-500 font-mono flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span>● Encrypted Connection</span>
              </div>
              <div className="text-xs text-gray-600 font-mono">
                UTF-8 | Ln 1, Col 1
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Social & Info */}
        <div className="space-y-6">
          
          {/* Availability Card */}
          <div className="glass-panel rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-xl">📡</span>
              Availability
            </h3>
            <div className="space-y-3">
              {availability.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 flex items-center gap-2">
                    <span>{item.icon}</span>
                    {item.label}
                  </span>
                  <span className={`font-mono font-semibold flex items-center gap-2 ${
                    item.pulse ? 'text-green-400' : 'text-white'
                  }`}>
                    {item.pulse && <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>}
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="glass-panel rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-xl">🔗</span>
              Connect
            </h3>
            <div className="space-y-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  className={`flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/30 transition-all duration-300 group ${social.color}`}
                >
                  <span className="text-2xl group-hover:scale-110 transition-transform">
                    {social.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm">{social.name}</div>
                    <div className="text-xs text-gray-500 font-mono truncate">
                      {social.handle}
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    arrow_outward
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Info */}
          <div className="glass-panel rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="text-xl">💡</span>
              Quick Info
            </h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>• Open to freelance projects</p>
              <p>• Available for consultations</p>
              <p>• Remote work preferred</p>
              <p>• Based in Pune, India 🇮🇳</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-12 text-center">
        <div className="glass-panel rounded-xl p-8 border border-white/10">
          <p className="text-gray-400 font-mono text-sm mb-4">
            "Let's build something amazing together"
          </p>
          <div className="flex items-center justify-center gap-2 text-primary">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="font-mono text-xs">Ready to collaborate</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
