import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Brand from './Brand'
import './Header.css'

const links = [
  ['Home', '/#home'],
  ['Rooms', '/rooms'],
  ['Dining', '/dining'],
  ['Meditation', '/meditation'],
  ['Contact Us', '/contact'],
]

function BookingLink({ onClick }) {
  const { pathname, hash } = useLocation()
  return (
    <Link
      className="resort-nav-booking"
      to="/contact#enquiry-form"
      onClick={() => {
        onClick?.()
        if (pathname === '/contact' && hash === '#enquiry-form') {
          document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }}
    >
      <span>Booking Enquiry</span><span aria-hidden="true">↗</span>
    </Link>
  )
}

export default function Header() {
  const { hash, pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scroll, setScroll] = useState({ compact: false, hidden: false, active: '#home' })
  const drawer = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const sections = links.filter(([, href]) => href.startsWith('/#')).map(([, href]) => document.getElementById(href.slice(2))).filter(Boolean)
    let lastY = Math.max(0, window.scrollY)
    let frame = 0
    let distance = 0
    function update() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const delta = y - lastY
      distance = Math.sign(delta) === Math.sign(distance) ? distance + delta : delta
      const marker = Math.min(window.innerHeight * 0.35, 280)
      let active = '#home'
      for (const section of sections) {
        const bounds = section.getBoundingClientRect()
        if (bounds.top <= marker && bounds.bottom > marker) active = '#' + section.id
      }
      setScroll(previous => {
        const compact = y > 80
        let hidden = previous.hidden
        if (y <= 200 || distance < -12) hidden = false
        else if (distance > 12) hidden = true
        return previous.compact === compact && previous.hidden === hidden && previous.active === active
          ? previous : { compact, hidden, active }
      })
      lastY = y
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [pathname, hash])

  useEffect(() => {
    const dialog = drawer.current
    const toggleButton = toggle.current
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      toggleButton?.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    function closeOnDesktop(event) {
      if (event.matches) setOpen(false)
    }
    const query = window.matchMedia('(min-width: 1025px)')
    query.addEventListener('change', closeOnDesktop)
    return () => query.removeEventListener('change', closeOnDesktop)
  }, [])

  function navigationLinks() {
    return links.map(([label, href]) => {
      const sectionLink = href.startsWith('/#')
      const current = sectionLink ? pathname === '/' && scroll.active === href.slice(1) : pathname === href
      return (
        <Link key={href} to={href} aria-current={current ? (sectionLink ? 'location' : 'page') : undefined} onClick={event => {
          setOpen(false)
          if (sectionLink && pathname === '/' && hash === href.slice(1)) {
            event.preventDefault()
            document.getElementById(href.slice(2))?.scrollIntoView()
          }
        }}>
          {label}
        </Link>
      )
    })
  }

  return (
    <header className={['resort-header', (pathname === '/' || pathname === '/meditation') && 'over-hero', scroll.compact && 'is-compact', scroll.hidden && !open && 'is-hidden'].filter(Boolean).join(' ')}>
      <div className="resort-header-bar">
        <div className="resort-header-inner">
          <Link to="/#home" aria-label="Sneh Basera home"><Brand /></Link>
          <nav className="resort-desktop-nav" aria-label="Main">{navigationLinks()}</nav>
          <div className="resort-header-actions">
            <BookingLink onClick={() => setOpen(false)} />
            <button ref={toggle} className="resort-menu-toggle" type="button" aria-label="Open navigation menu"
              aria-expanded={open} aria-controls="resort-menu-drawer" onClick={() => setOpen(true)}>
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <dialog id="resort-menu-drawer" ref={drawer} className="resort-menu-drawer" aria-label="Navigation menu"
        onCancel={event => { event.preventDefault(); setOpen(false) }}
        onClick={event => {
          if (event.target !== event.currentTarget) return
          const rect = event.currentTarget.getBoundingClientRect()
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false)
        }}>
        <div className="resort-drawer-heading">
          <Brand />
          <button className="resort-drawer-close" type="button" aria-label="Close navigation menu" onClick={() => setOpen(false)}>
            <span aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">{navigationLinks()}</nav>
        <BookingLink onClick={() => setOpen(false)} />
      </dialog>
    </header>
  )
}
