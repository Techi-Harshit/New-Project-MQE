import '../components/HomePage/Sections.css'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/HomePage/Hero'
import Welcome from '../components/HomePage/Welcome'
import Stays from '../components/HomePage/Stays'
import MeditationDining from '../components/HomePage/MeditationDining'
import ResortVideo from '../components/HomePage/ResortVideo'
import JournalSection from '../components/HomePage/JournalSection'
import ReviewsSection from '../components/HomePage/ReviewsSection'
import FAQ from '../components/HomePage/FAQ'
import '../components/HomePage/HomePage.css'
import '../components/HomePage/HomeSpacing.css'

export default function HomePage() {
  const { hash, key } = useLocation()

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          entry.target.classList.remove('revealed')
        } else if (entry.intersectionRatio >= 0.15) {
          entry.target.classList.add('revealed')
        }
      }
    }, { rootMargin: window.innerWidth <= 1024 ? '0px 0px -48px 0px' : '0px 0px -25% 0px', threshold: [0, 0.15] })
    document.querySelectorAll('.editorial [data-reveal]').forEach(element => observer.observe(element))

    const targets = document.querySelectorAll(
      '.section-grid, #faq .container, .footer-columns, .copyright'
    )
    const children = Array.from(targets).flatMap(target =>
      target.matches('.copyright') ? [target] : Array.from(target.children)
    )
    let frame = 0
    function updateReveals() {
      frame = 0
      const headerHeight = document.querySelector('header').offsetHeight
      const available = window.innerHeight - headerHeight - 16
      const threshold = window.innerWidth <= 1024 ? 0.25 : 0.9
      for (const child of children) {
        const bounds = child.getBoundingClientRect()
        const required = Math.min(bounds.height, available) * threshold
        const visible = Math.max(0, Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, headerHeight))
        child.classList.add('reveal-ready')
        if (visible >= required) child.classList.add('section-enter')
        else if (visible === 0) child.classList.remove('section-enter')
      }
    }
    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateReveals)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('load', scheduleUpdate)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('load', scheduleUpdate)
      children.forEach(child => child.classList.remove('section-enter', 'reveal-ready'))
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
  }, [hash, key])

  return (
    <>
      <Hero />
      <Welcome />
      <Stays />
      <MeditationDining />
      <ResortVideo />
      <JournalSection />
      <ReviewsSection />
      <FAQ />
    </>
  )
}
