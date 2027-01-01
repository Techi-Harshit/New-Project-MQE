import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import './ResortPage.css'
import ResortBanner from './ResortBanner'

export default function ResortPage({ title, images, children }) {
  const page = useRef(null)
  const { hash, key } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, key])

  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('arrived')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.08 })
    const elements = page.current.querySelectorAll('[data-arrival]')
    elements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={page} className="resort-detail">
      <ResortBanner title={title} images={images} />
      {children}
    </div>
  )
}
