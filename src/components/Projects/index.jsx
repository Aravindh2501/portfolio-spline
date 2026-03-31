import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { PORTFOLIO_DATA as D } from '../../utils/data'

gsap.registerPlugin(ScrollTrigger)

function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  const glowRef = useRef(null)

  const onMouseMove = (e) => {
    const card = cardRef.current
    const glow = glowRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rx = (y - cy) / cy
    const ry = -(x - cx) / cx
    gsap.to(card, { rotateX: rx * 8, rotateY: ry * 8, duration: 0.3, ease: 'power2.out' })
    if (glow) {
      glow.style.left = x + 'px'
      glow.style.top = y + 'px'
      glow.style.opacity = '1'
    }
  }

  const onMouseLeave = () => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out' })
    if (glowRef.current) glowRef.current.style.opacity = '0'
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="project-card relative rounded-2xl overflow-hidden"
      style={{
        background: 'rgba(17,21,33,0.9)',
        border: `0.5px solid ${project.color}20`,
        transformStyle: 'preserve-3d',
        transition: 'border-color 0.3s',
        cursor: 'default',
      }}
    >
      {/* Mouse glow */}
      <div
        ref={glowRef}
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 200,
          height: 200,
          background: `radial-gradient(circle, ${project.color}15, transparent 70%)`,
          transform: 'translate(-50%, -50%)',
          opacity: 0,
          transition: 'opacity 0.3s',
        }}
      />

      {/* Top color bar */}
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

      <div className="p-6">
        {/* Category + metric */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="font-mono text-[10px] tracking-widest uppercase px-2 py-1 rounded-full"
            style={{ background: `${project.color}10`, color: project.color }}
          >
            {project.category}
          </span>
          <span
            className="font-mono text-[10px] text-[#4a5568] px-2 py-1 rounded-full"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            {project.metric}
          </span>
        </div>

        {/* Visual placeholder with gradient */}
        <div
          className="w-full h-32 rounded-xl mb-4 flex items-center justify-center relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${project.color}12, rgba(124,58,237,0.08))` }}
        >
          <span className="font-display text-6xl" style={{ color: `${project.color}30`, letterSpacing: '-2px' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${project.color}40, transparent)` }}
          />
        </div>

        {/* Title */}
        <h3 className="font-display text-2xl text-white mb-2" style={{ letterSpacing: '-0.5px' }}>
          {project.title}
        </h3>
        <p className="text-sm text-[#94a3b8] font-light leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] px-2 py-0.5 rounded text-[#4a5568]"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full transition-all"
              style={{ background: `${project.color}15`, color: project.color, border: `0.5px solid ${project.color}30` }}
            >
              <FiExternalLink size={11} /> Live Demo
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full text-[#4a5568] hover:text-[#94a3b8] transition-colors"
              style={{ border: '0.5px solid rgba(255,255,255,0.08)' }}
            >
              <FiGithub size={11} /> GitHub
            </a>
          )}
          <a
            href={D.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full text-[#4a5568] hover:text-[#94a3b8] transition-colors ml-auto"
            style={{ border: '0.5px solid rgba(255,255,255,0.06)' }}
          >
            <FiGithub size={11} /> View on GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        opacity: 0,
        y: 60,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 80%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 px-8 md:px-16 lg:px-24">
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-[10px] text-[#4a5568] tracking-[4px] uppercase">05 / Projects</span>
        <div className="h-px flex-1 max-w-24" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </div>

      <h2 className="font-display text-5xl md:text-6xl text-white mb-4" style={{ letterSpacing: '-1px' }}>
        Selected <span className="text-gradient">Work</span>
      </h2>
      <p className="text-[#4a5568] font-light mb-14 max-w-lg">
        Enterprise-grade systems, real-time platforms, and immersive 3D experiences.
      </p>

      <div
        className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        style={{ perspective: '1000px' }}
      >
        {D.projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
