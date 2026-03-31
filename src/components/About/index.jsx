import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PORTFOLIO_DATA as D } from '../../utils/data'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-line', {
        opacity: 0,
        x: -60,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-text', start: 'top 80%' },
      })

      gsap.from('.about-card', {
        opacity: 0,
        scale: 0.9,
        y: 30,
        stagger: 0.1,
        duration: 0.7,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.about-cards', start: 'top 80%' },
      })

      gsap.from('.about-tech', {
        opacity: 0,
        y: 20,
        stagger: 0.05,
        duration: 0.5,
        scrollTrigger: { trigger: '.about-tech', start: 'top 85%' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const highlights = [
    { icon: '⚡', label: '60fps', desc: 'Performance obsessed' },
    { icon: '🏗', label: 'Architecture', desc: 'Scalable design systems' },
    { icon: '📱', label: 'Mobile', desc: 'React Native builder' },
    { icon: '🌐', label: '3D Web', desc: 'Three.js & WebGL' },
  ]

  const techStack = [
    'React.js', 'TypeScript', 'Next.js', 'Zustand', 'TanStack',
    'Node.js', 'Three.js', 'GSAP', 'MUI', 'Tailwind',
  ]

  return (
    <section id="about" ref={sectionRef} className="relative py-32 px-8 md:px-16 lg:px-24">
      {/* Section label */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-[10px] text-[#4a5568] tracking-[4px] uppercase">02 / About</span>
        <div className="h-px flex-1 max-w-24" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — avatar & cards */}
        <div>
          {/* Avatar block */}
          <div className="relative mb-10 w-fit">
            <div
              className="w-56 h-56 rounded-3xl flex items-center justify-center relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.1))', border: '0.5px solid rgba(0,212,255,0.2)' }}
            >
              <span className="font-display text-8xl text-gradient select-none">MA</span>
              {/* Glowing ring */}
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ boxShadow: 'inset 0 0 40px rgba(0,212,255,0.1)' }}
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl"
              style={{ background: 'rgba(16,185,129,0.1)', border: '0.5px solid rgba(16,185,129,0.3)' }}
            >
              <span className="font-mono text-xs text-[#10b981]">🟢 Open to work</span>
            </div>
          </div>

          {/* Highlight cards */}
          <div className="about-cards grid grid-cols-2 gap-3">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="about-card glass-card rounded-2xl p-4"
              >
                <div className="text-2xl mb-2">{h.icon}</div>
                <div className="font-mono text-sm text-[#00d4ff] font-medium">{h.label}</div>
                <div className="text-xs text-[#4a5568] mt-1">{h.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — text */}
        <div ref={textRef} className="about-text">
          <h2 className="font-display text-5xl md:text-6xl text-white mb-6" style={{ letterSpacing: '-1px' }}>
            Crafting <span className="text-gradient">Performant</span><br />
            Web Experiences
          </h2>

          <div className="space-y-4 text-[#94a3b8] font-light leading-relaxed mb-8">
            {[
              'Senior Frontend Developer based in Chennai, India with 3+ years shipping enterprise-scale React.js applications across CRM, HRMS, ERP, file management, and fintech.',
              'I specialize in high-performance UI — virtual scrolling 10,000+ row datasets at 60fps, building scalable component systems, and optimizing bundles by 35%+.',
              'Currently expanding into React Native mobile development, Three.js/WebGL creative experiences, and full-stack with .NET & PostgreSQL.',
            ].map((text, i) => (
              <p key={i} className="about-line">{text}</p>
            ))}
          </div>

          {/* Education */}
          <div
            className="about-line flex items-center gap-4 p-4 rounded-xl mb-8"
            style={{ background: 'rgba(255,255,255,0.02)', border: '0.5px solid rgba(255,255,255,0.06)' }}
          >
            <div className="text-2xl">🎓</div>
            <div>
              <div className="text-sm text-[#e2e8f0] font-medium">{D.education.degree}</div>
              <div className="text-xs text-[#4a5568] mt-0.5 font-mono">{D.education.institution} · {D.education.year}</div>
            </div>
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 about-tech">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="about-tech font-mono text-xs px-3 py-1 rounded-full text-[#94a3b8]"
                style={{ background: 'rgba(255,255,255,0.04)', border: '0.5px solid rgba(255,255,255,0.08)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
