import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PORTFOLIO_DATA as D } from '../../utils/data'

gsap.registerPlugin(ScrollTrigger)

function SkillCard({ group }) {
  const cardRef = useRef(null)

  const onMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(card, {
      rotateY: x * 15,
      rotateX: -y * 15,
      duration: 0.3,
      ease: 'power2.out',
    })
  }

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power3.out',
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="skill-card rounded-2xl p-5"
      style={{
        background: 'rgba(17, 21, 33, 0.8)',
        border: '0.5px solid rgba(255,255,255,0.07)',
        transformStyle: 'preserve-3d',
        transition: 'border-color 0.3s',
      }}
    >
      {/* Category header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full" style={{ background: group.color }} />
        <span className="font-mono text-xs tracking-widest uppercase" style={{ color: group.color }}>
          {group.category}
        </span>
      </div>

      {/* Skill items */}
      <div className="space-y-3">
        {group.items.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-[#94a3b8]">{skill.name}</span>
              <span className="font-mono text-xs text-[#4a5568]">{skill.level}%</span>
            </div>
            <div
              className="h-0.5 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            >
              <div
                className="skill-bar-fill h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${group.color}, ${group.color}99)`,
                  width: `${skill.level}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-card', {
        opacity: 0,
        y: 50,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
        },
      })

      // Animate skill bars when in view
      ScrollTrigger.create({
        trigger: '.skills-grid',
        start: 'top 75%',
        onEnter: () => {
          document.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.transform = 'scaleX(1)'
          })
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 px-8 md:px-16 lg:px-24">
      {/* Section label */}
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-[10px] text-[#4a5568] tracking-[4px] uppercase">03 / Skills</span>
        <div className="h-px flex-1 max-w-24" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </div>

      <h2 className="font-display text-5xl md:text-6xl text-white mb-4" style={{ letterSpacing: '-1px' }}>
        Technical <span className="text-gradient">Arsenal</span>
      </h2>
      <p className="text-[#4a5568] font-light mb-14 max-w-lg">
        A battle-tested stack refined across enterprise CRM, HRMS, ERP, and 3D creative projects.
      </p>

      <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" style={{ perspective: '800px' }}>
        {D.skills.map((group) => (
          <SkillCard key={group.category} group={group} />
        ))}
      </div>

      {/* Currently learning strip */}
      <div
        className="mt-12 p-6 rounded-2xl"
        style={{ background: 'rgba(255,255,255,0.02)', border: '0.5px solid rgba(255,255,255,0.06)' }}
      >
        <span className="font-mono text-xs text-[#10b981] tracking-widest uppercase mb-3 block">
          Currently Learning →
        </span>
        <div className="flex flex-wrap gap-3">
          {D.learning.map((item) => (
            <span
              key={item}
              className="font-mono text-xs px-3 py-1.5 rounded-full text-[#10b981]"
              style={{ background: 'rgba(16,185,129,0.08)', border: '0.5px solid rgba(16,185,129,0.2)' }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
