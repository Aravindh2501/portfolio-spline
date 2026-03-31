import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHome, FiUser, FiCode, FiBriefcase, FiGrid, FiMail } from 'react-icons/fi'
import useMagnetic from '../../hooks/useMagnetic'

const navItems = [
  { id: 'hero', label: 'Home', icon: FiHome },
  { id: 'about', label: 'About', icon: FiUser },
  { id: 'skills', label: 'Skills', icon: FiCode },
  { id: 'experience', label: 'Experience', icon: FiBriefcase },
  { id: 'projects', label: 'Projects', icon: FiGrid },
  { id: 'contact', label: 'Contact', icon: FiMail },
]

function NavItem({ item, active, onClick }) {
  const ref = useMagnetic(0.3)
  const Icon = item.icon
  return (
    <button
      ref={ref}
      onClick={() => onClick(item.id)}
      className={`relative flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 group ${
        active === item.id ? 'text-[#00d4ff]' : 'text-[#4a5568] hover:text-[#94a3b8]'
      }`}
      data-magnetic
    >
      {active === item.id && (
        <motion.div
          layoutId="activeNav"
          className="absolute inset-0 rounded-xl"
          style={{ background: 'rgba(0,212,255,0.08)', border: '0.5px solid rgba(0,212,255,0.25)' }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
      <Icon size={16} className="relative z-10" />
      <span className="text-[9px] font-mono uppercase tracking-widest relative z-10">{item.label}</span>
    </button>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('hero')
  const [visible, setVisible] = useState(true)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const sections = navItems.map(i => document.getElementById(i.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
            setActive(entry.target.id)
          }
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setVisible(y < lastY || y < 100)
      setLastY(y)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div
            className="flex items-center gap-1 px-3 py-2 rounded-2xl"
            style={{
              background: 'rgba(8, 10, 15, 0.85)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '0.5px solid rgba(0, 212, 255, 0.2)',
              boxShadow: '0 0 40px rgba(0,0,0,0.5), 0 0 20px rgba(0,212,255,0.05)',
            }}
          >
            {navItems.map(item => (
              <NavItem key={item.id} item={item} active={active} onClick={scrollTo} />
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
