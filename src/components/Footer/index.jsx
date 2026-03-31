import { FiGithub, FiLinkedin, FiMail, FiExternalLink } from 'react-icons/fi'
import { PORTFOLIO_DATA as D } from '../../utils/data'

export default function Footer() {
  const links = [
    { icon: FiGithub, href: D.github, label: 'GitHub' },
    { icon: FiLinkedin, href: D.linkedin, label: 'LinkedIn' },
    { icon: FiMail, href: `mailto:${D.email}`, label: 'Email' },
    { icon: FiExternalLink, href: `https://${D.portfolio}`, label: 'Portfolio' },
  ]

  return (
    <footer
      className="relative py-12 px-8 md:px-16 lg:px-24"
      style={{ borderTop: '0.5px solid rgba(255,255,255,0.05)' }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo / name */}
        <div>
          <div className="font-display text-2xl text-white mb-1" style={{ letterSpacing: '-0.5px' }}>
            MUTHU ARAVINDH
          </div>
          <div className="font-mono text-[10px] text-[#4a5568] tracking-widest">
            Senior Frontend Developer · Chennai, India
          </div>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-3">
          {links.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-[#4a5568] transition-all duration-300"
              style={{ border: '0.5px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#00d4ff'
                e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
                e.currentTarget.style.boxShadow = '0 0 16px rgba(0,212,255,0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#4a5568'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="font-mono text-[10px] text-[#4a5568] tracking-wide">
          © 2025 Muthu Aravindh
        </div>
      </div>

      {/* Bottom glow line */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)' }}
      />
    </footer>
  )
}
