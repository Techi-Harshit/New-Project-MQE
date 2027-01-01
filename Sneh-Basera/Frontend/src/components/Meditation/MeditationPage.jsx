import { useEffect, useRef } from 'react'
import { usePageTop } from '../../hooks/usePageTop'
import QuietCorners from './sections/QuietCorners'
import './MeditationPage.css'
import MeditationHero from './sections/MeditationHero'
import MeditationIntro from './sections/MeditationIntro'
import VisitInvitation from './sections/VisitInvitation'

export default function MeditationPage() {
  usePageTop()
  const page = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('meditation-visible', entry.isIntersecting)
      }
    }, { threshold: 0.1 })
    const targets = page.current.querySelectorAll('[data-meditation-reveal]')
    targets.forEach(target => {
      target.classList.add('meditation-reveal')
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      targets.forEach(target => target.classList.remove('meditation-reveal', 'meditation-visible'))
    }
  }, [])

  return (
    <div className="meditation-page" ref={page}>
      <MeditationHero />

      <MeditationIntro />

      <QuietCorners />

      <VisitInvitation />
    </div>
  )
}
