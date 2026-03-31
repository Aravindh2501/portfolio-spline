import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { PORTFOLIO_DATA as D } from '../../utils/data'
import useMagnetic from '../../hooks/useMagnetic'

// Use @splinetool/runtime directly — avoids lodash.debounce ESM crash
// from @splinetool/react-spline's internal ParentSize dependency
function SplineScene({ scene }) {
  const canvasRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    let app
    const load = async () => {
      try {
        const { Application } = await import('@splinetool/runtime')
        app = new Application(canvasRef.current)
        await app.load(scene)
        setLoaded(true)
      } catch (e) {
        console.warn('Spline load error:', e)
        setError(true)
      }
    }
    if (canvasRef.current) load()
    return () => { try { app?.dispose?.() } catch (_) {} }
  }, [scene])

  return (
    <div className="w-full h-full relative">
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-64 h-64">
            <div className="absolute inset-0 rounded-full animate-spin-slow"
              style={{ border: '1px solid rgba(0,212,255,0.2)' }} />
            <div className="absolute inset-8 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(0,212,255,0.08), rgba(124,58,237,0.04))',
                border: '0.5px solid rgba(0,212,255,0.15)',
                animation: 'float 6s ease-in-out infinite',
              }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-6xl text-gradient select-none">MA</span>
            </div>
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        style={{
          width: '100%', height: '100%',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.8s ease',
          display: error ? 'none' : 'block',
        }}
      />
    </div>
  )
}

function MagneticBtn({ children, className, onClick }) {
  const ref = useMagnetic(0.5)
  return <div ref={ref} onClick={onClick} className={className} data-magnetic>{children}</div>
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } },
}

// Char-by-char animation using Framer Motion — no GSAP DOM queries
function AnimatedText({ text, color, gradientStyle }) {
  return (
    <span className="block" style={{ display: 'block' }}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.5, delay: 0.4 + i * 0.04, ease: [0.23, 1, 0.32, 1] }}
          style={{ display: 'inline-block', color: color || undefined, transformOrigin: 'bottom', ...gradientStyle }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero() {
  const scrollBtnRef = useMagnetic(0.6)
  const scrollToAbout = () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{ perspective: '1000px' }}>

      {/* Spline robot right side */}
      <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full pointer-events-none lg:pointer-events-auto">
        <SplineScene scene="https://prod.spline.design/qXjQGhknmeyzo01o/scene.splinecode" />
      </div>

      {/* Fade edge */}
      <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none hidden lg:block"
        style={{ background: 'linear-gradient(to right, #080a0f 0%, transparent 40%)' }} />

      {/* Left content */}
      <div className="relative z-10 w-full lg:w-1/2 px-8 md:px-16 lg:px-20 pt-20 pb-32">
        <motion.div variants={container} initial="hidden" animate="show">

          <motion.div variants={item} className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="font-mono text-xs text-[#10b981] tracking-widest uppercase">Available for opportunities</span>
          </motion.div>

          <motion.div variants={item} className="mb-2">
            <span className="font-mono text-sm text-[#4a5568] tracking-widest">Hello, I'm</span>
          </motion.div>

          <h1 className="font-display leading-none mb-4" style={{ fontSize: 'clamp(52px, 9vw, 112px)', letterSpacing: '-2px' }}>
            <AnimatedText text="MUTHU" color="#ffffff" />
            <AnimatedText
              text="ARAVINDH"
              gradientStyle={{
                background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            />
          </h1>

          <motion.div variants={item} className="mb-6">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full"
              style={{ background: 'rgba(0,212,255,0.06)', border: '0.5px solid rgba(0,212,255,0.2)' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />
              <span className="font-mono text-sm text-[#00d4ff] tracking-wide">
                Senior Frontend Developer · React.js & React Native
              </span>
            </div>
          </motion.div>

          <motion.p variants={item} className="text-[#94a3b8] text-base leading-relaxed max-w-md mb-10 font-light">
            3+ years building enterprise-scale React apps. Specialist in{' '}
            <span className="text-[#00d4ff]">high-performance UI architecture</span> — virtual scrolling,
            drag-and-drop systems, and <span className="text-[#a78bfa]">60fps everything</span>.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 mb-12">
            <MagneticBtn className="cursor-pointer"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              <button className="animated-border px-7 py-3 rounded-full font-mono text-sm text-[#00d4ff] tracking-wide"
                style={{ background: 'rgba(0,212,255,0.06)' }}>
                View Projects
              </button>
            </MagneticBtn>
            <MagneticBtn className="cursor-pointer"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              <button className="px-7 py-3 rounded-full font-mono text-sm text-[#080a0f] font-medium tracking-wide"
                style={{ background: '#00d4ff' }}>
                Hire Me
              </button>
            </MagneticBtn>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-4">
            {[
              { href: D.github, icon: FiGithub, label: 'GitHub' },
              { href: D.linkedin, icon: FiLinkedin, label: 'LinkedIn' },
              { href: `mailto:${D.email}`, icon: FiMail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#4a5568] hover:text-[#00d4ff] transition-all duration-300"
                style={{ border: '0.5px solid rgba(255,255,255,0.08)' }} aria-label={label}>
                <Icon size={16} />
              </a>
            ))}
            <div className="h-px flex-1 max-w-20" style={{ background: 'rgba(255,255,255,0.06)' }} />
            <span className="font-mono text-[10px] text-[#4a5568] tracking-widest">Chennai, India</span>
          </motion.div>

        </motion.div>

        {/* Scroll indicator */}
        <div ref={scrollBtnRef} onClick={scrollToAbout}
          className="absolute bottom-10 left-8 md:left-16 lg:left-20 cursor-pointer flex flex-col items-center gap-2 group" data-magnetic>
          <span className="font-mono text-[10px] text-[#4a5568] tracking-widest uppercase group-hover:text-[#00d4ff] transition-colors">Scroll</span>
          <div className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
            style={{ border: '0.5px solid rgba(255,255,255,0.1)' }}>
            <motion.div className="w-1 h-2 rounded-full bg-[#00d4ff]"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center"
        style={{ borderTop: '0.5px solid rgba(255,255,255,0.04)' }}>
        {D.stats.map((s, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.1 }}
            className="flex-1 flex flex-col items-center py-4"
            style={{ borderRight: i < D.stats.length - 1 ? '0.5px solid rgba(255,255,255,0.04)' : 'none' }}>
            <span className="font-display text-2xl text-gradient">{s.value}</span>
            <span className="font-mono text-[9px] text-[#4a5568] tracking-widest uppercase mt-1">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
