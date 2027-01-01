import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { usePageTop } from '../hooks/usePageTop'
import '../components/ContactPage/ContactPage.css'
import ContactHero from '../components/ContactPage/ContactHero'
import EnquiryForm from '../components/ContactPage/EnquiryForm'
import Location from '../components/ContactPage/Location'
import SocialMedia from '../components/ContactPage/SocialMedia'

export default function ContactPage() {
  usePageTop()
  const { hash } = useLocation()
  const page = useRef(null)

  useEffect(() => {
    if (hash !== '#enquiry-form') return
    const form = document.getElementById('enquiry-form')
    if (!form) return
    requestAnimationFrame(() => form.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [hash])

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return
    const targets = page.current.querySelectorAll('.contact-form-panel, .contact-location, .contact-social')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('contact-in-view', entry.isIntersecting)
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' })
    targets.forEach(target => {
      target.classList.add('contact-reveal')
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      targets.forEach(target => target.classList.remove('contact-reveal', 'contact-in-view'))
    }
  }, [])

  return (
    <div className="contact-page" ref={page}>
      <ContactHero />
      <div className="contact-wrap contact-content">
        <EnquiryForm />
        <aside className="contact-aside">
          <Location />
          <SocialMedia />
        </aside>
      </div>
    </div>
  )
}
