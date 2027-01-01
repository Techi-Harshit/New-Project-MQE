import { useEffect, useRef } from 'react'
import './RevealSection.css'

export default function RevealSection({ children, className = '', repeat = false, ...props }) {
  const ref = useRef(null)
  useEffect(() => {
    const element = ref.current
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = element.querySelectorAll('.journal-heading, .journal-card, .review-feature, .review-sidenote')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('journal-visible')
          if (!repeat) observer.unobserve(entry.target)
        } else if (repeat && !entry.target.contains(document.activeElement)) {
          entry.target.classList.remove('journal-visible')
        }
      }
    }, { threshold: 0.08 })
    targets.forEach(target => {
      target.classList.add('journal-ready')
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      targets.forEach(target => target.classList.remove('journal-ready', 'journal-visible'))
    }
  }, [repeat])
  return <section ref={ref} className={'journal-section ' + className} {...props}>{children}</section>
}
