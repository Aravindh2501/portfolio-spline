import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSend, FiCheck, FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { PORTFOLIO_DATA as D } from '../../utils/data'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      // EmailJS integration — replace these IDs with your own from emailjs.com
      const { default: emailjs } = await import('emailjs-com')
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',   // replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID',  // replace with your EmailJS template ID
        formRef.current,
        'YOUR_PUBLIC_KEY'    // replace with your EmailJS public key
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error(err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const contactLinks = [
    { icon: FiMail, label: D.email, href: `mailto:${D.email}`, color: '#00d4ff' },
    { icon: FiPhone, label: D.phone, href: `tel:${D.phone}`, color: '#7c3aed' },
    { icon: FiMapPin, label: D.location, href: '#', color: '#10b981' },
    { icon: FiGithub, label: 'github.com/Aravindh', href: D.github, color: '#f59e0b' },
    { icon: FiLinkedin, label: 'linkedin.com/in/Aravindh', href: D.linkedin, color: '#0ea5e9' },
  ]

  return (
    <section id="contact" className="relative py-32 px-8 md:px-16 lg:px-24">
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-[10px] text-[#4a5568] tracking-[4px] uppercase">06 / Contact</span>
        <div className="h-px flex-1 max-w-24" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </div>

      <h2 className="font-display text-5xl md:text-6xl text-white mb-4" style={{ letterSpacing: '-1px' }}>
        Let's <span className="text-gradient">Build</span> Together
      </h2>
      <p className="text-[#4a5568] font-light mb-14 max-w-lg">
        Open to full-time roles, freelance projects, and interesting collaborations.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl">
        {/* Left — contact info */}
        <div>
          <div className="space-y-3 mb-10">
            {contactLinks.map(({ icon: Icon, label, href, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl group transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.02)', border: '0.5px solid rgba(255,255,255,0.05)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${color}30`
                  e.currentTarget.style.background = `${color}05`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}10`, color }}
                >
                  <Icon size={16} />
                </div>
                <span className="text-sm text-[#94a3b8] group-hover:text-[#e2e8f0] transition-colors font-light">
                  {label}
                </span>
              </a>
            ))}
          </div>

          {/* Availability indicator */}
          <div
            className="flex items-center gap-3 p-4 rounded-xl"
            style={{ background: 'rgba(16,185,129,0.05)', border: '0.5px solid rgba(16,185,129,0.2)' }}
          >
            <div className="relative">
              <div className="w-3 h-3 rounded-full bg-[#10b981]" />
              <div className="absolute inset-0 w-3 h-3 rounded-full bg-[#10b981] animate-ping opacity-40" />
            </div>
            <div>
              <div className="text-sm text-[#10b981] font-medium">Available for work</div>
              <div className="text-xs text-[#4a5568] mt-0.5 font-mono">
                Typically responds within 24 hours
              </div>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <form ref={formRef} onSubmit={onSubmit} className="space-y-4">
          {[
            { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Rajesh Kumar' },
            { name: 'email', label: 'Email Address', type: 'email', placeholder: 'rajesh@company.com' },
          ].map((field) => (
            <div key={field.name}>
              <label className="block font-mono text-[10px] text-[#4a5568] tracking-widest uppercase mb-2">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={onChange}
                placeholder={field.placeholder}
                required
                className="w-full bg-transparent text-[#e2e8f0] text-sm px-4 py-3 rounded-xl outline-none transition-all duration-300 placeholder:text-[#4a5568]"
                style={{ border: '0.5px solid rgba(255,255,255,0.08)' }}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
            </div>
          ))}

          <div>
            <label className="block font-mono text-[10px] text-[#4a5568] tracking-widest uppercase mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              placeholder="Tell me about your project..."
              required
              rows={5}
              className="w-full bg-transparent text-[#e2e8f0] text-sm px-4 py-3 rounded-xl outline-none transition-all duration-300 placeholder:text-[#4a5568] resize-none"
              style={{ border: '0.5px solid rgba(255,255,255,0.08)' }}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending' || status === 'success'}
            className="w-full py-4 rounded-xl font-mono text-sm tracking-wide flex items-center justify-center gap-3 transition-all duration-300"
            style={{
              background: status === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(0,212,255,0.1)',
              border: status === 'success' ? '0.5px solid rgba(16,185,129,0.4)' : '0.5px solid rgba(0,212,255,0.3)',
              color: status === 'success' ? '#10b981' : '#00d4ff',
            }}
          >
            <AnimatePresence mode="wait">
              {status === 'sending' && (
                <motion.div
                  key="sending"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="w-4 h-4 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin"
                />
              )}
              {status === 'success' && (
                <motion.div
                  key="success"
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <FiCheck size={16} /> Message Sent!
                </motion.div>
              )}
              {(status === 'idle' || status === 'error') && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <FiSend size={14} />
                  {status === 'error' ? 'Try Again' : 'Send Message'}
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          <p className="text-center font-mono text-[10px] text-[#4a5568]">
            Replace EmailJS IDs in Contact/index.jsx with your own credentials
          </p>
        </form>
      </div>
    </section>
  )
}
