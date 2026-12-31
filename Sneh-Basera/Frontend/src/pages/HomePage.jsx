import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/HomePage/Hero'
import Welcome from '../components/HomePage/Welcome'
import Stays from '../components/HomePage/Stays'
import MeditationDining from '../components/HomePage/MeditationDining'
import ResortVideo from '../components/HomePage/ResortVideo'
import FAQ from '../components/HomePage/FAQ'
import '../components/HomePage/HomePage.css'

export default function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    const targets = document.querySelectorAll(
      '.section-grid > *, #faq .container > *, .experiences > *, .footer-columns > *, .copyright'
    )
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          entry.target.classList.remove('section-enter')
        } else if (entry.intersectionRatio >= 0.2) {
          entry.target.classList.add('section-enter')
        }
      }
    }, { rootMargin: '-10% 0px -24px 0px', threshold: [0, 0.2] })

    targets.forEach(target => observer.observe(target))
    return () => {
      observer.disconnect()
      targets.forEach(target => target.classList.remove('section-enter'))
    }
  }, [])

  useEffect(() => {
    if (!hash) return
    const section = document.getElementById(hash.slice(1))
    if (!section) return

    document.fonts.ready.then(() => {
      if (section.isConnected && window.location.hash === hash) {
        section.scrollIntoView()
      }
    })
  }, [hash])

  return (
    <>
      <Hero />
      <Welcome />
      <Stays />
      <MeditationDining />
      <ResortVideo />
      <FAQ />
    </>
  )
}
