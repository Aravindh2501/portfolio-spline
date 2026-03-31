import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PORTFOLIO_DATA as D } from '../../utils/data'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate timeline line growing downward
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 2,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 70%',
            end: 'bottom 80%',
            scrub: true,
          },
        }
      )

      // Cards stagger in
      gsap.from('.exp-card', {
        opacity: 0,
        x: (i) => (i % 2 === 0 ? -60 : 60),
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 75%',
        },
      })

      // Dots pulse in
      gsap.from('.timeline-dot', {
        scale: 0,
        opacity: 0,
        stagger: 0.2,
        duration: 0.5,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 75%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="relative py-32 px-8 md:px-16 lg:px-24">
      <div className="flex items-center gap-4 mb-4">
        <span className="font-mono text-[10px] text-[#4a5568] tracking-[4px] uppercase">04 / Experience</span>
        <div className="h-px flex-1 max-w-24" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </div>

      <h2 className="font-display text-5xl md:text-6xl text-white mb-4" style={{ letterSpacing: '-1px' }}>
        Work <span className="text-gradient">History</span>
      </h2>
      <p className="text-[#4a5568] font-light mb-16 max-w-lg">
        3+ years across fintech, HRMS, ERP, file management, and enterprise CRM platforms.
      </p>

      <div className="timeline-container relative max-w-4xl mx-auto">
        {/* Vertical line */}
        <div
          ref={lineRef}
          className="absolute left-1/2 top-0 bottom-0 w-px"
          style={{
            background: 'linear-gradient(to bottom, #00d4ff, #7c3aed, #10b981)',
            transform: 'translateX(-50%)',
          }}
        />

        {D.experience.map((exp, i) => {
          const isLeft = i % 2 === 0
          return (
            <div key={i} className="exp-card relative flex items-start mb-16 last:mb-0">
              {/* Dot */}
              <div
                className="timeline-dot absolute left-1/2 top-6 w-4 h-4 rounded-full z-10"
                style={{
                  transform: 'translate(-50%, -50%)',
                  background: exp.color,
                  boxShadow: `0 0 16px ${exp.color}60`,
                }}
              />

              {/* Spacer / card layout */}
              <div className={`w-1/2 ${isLeft ? 'pr-10 text-right' : 'ml-auto pl-10 text-left'}`}>
                <div
                  className="glass-card rounded-2xl p-6 text-left"
                  style={{ borderColor: `${exp.color}30` }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${exp.color}60`
                    e.currentTarget.style.boxShadow = `0 0 30px ${exp.color}15`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${exp.color}30`
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* Period badge */}
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3 font-mono text-[10px] tracking-wider"
                    style={{ background: `${exp.color}10`, color: exp.color }}
                  >
                    <div className="w-1 h-1 rounded-full" style={{ background: exp.color }} />
                    {exp.period}
                  </div>

                  <h3 className="font-display text-xl text-white mb-1" style={{ letterSpacing: '-0.5px' }}>
                    {exp.role}
                  </h3>
                  <div className="font-mono text-sm mb-4" style={{ color: exp.color }}>
                    {exp.company} · {exp.location}
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-[#94a3b8] font-light">
                        <span
                          className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                          style={{ background: exp.color }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
