import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useScrollReveal(selector, options = {}) {
  useEffect(() => {
    const elements = gsap.utils.toArray(selector)
    elements.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: options.y ?? 50, scale: options.scale ?? 1 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: options.duration ?? 0.9,
          delay: (options.stagger ?? 0.1) * i,
          ease: options.ease ?? 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: options.start ?? 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [selector])
}
