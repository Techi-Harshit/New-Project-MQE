import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import './PhotoCard.css'

export default function PhotoCard({ photo, index }) {
  const destination = index === 0 ? '/meditation' : '/dining'
  const label = index === 0 ? 'Explore meditation' : 'Explore dining'
  const movement = useRef(null)
  const frame = useRef(0)
  const position = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 })

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function interpolate() {
    const point = position.current
    point.x += (point.targetX - point.x) * 0.12
    point.y += (point.targetY - point.y) * 0.12
    const settled = Math.abs(point.targetX - point.x) < 0.05 && Math.abs(point.targetY - point.y) < 0.05
    if (settled) {
      point.x = point.targetX
      point.y = point.targetY
    }
    movement.current.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`
    frame.current = settled ? 0 : requestAnimationFrame(interpolate)
  }

  function followPointer(event) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    position.current.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 16
    position.current.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 16
    if (!frame.current) frame.current = requestAnimationFrame(interpolate)
  }

  function resetPointer() {
    if (!frame.current && position.current.x === 0 && position.current.y === 0) return
    position.current.targetX = 0
    position.current.targetY = 0
    if (!frame.current) frame.current = requestAnimationFrame(interpolate)
  }

  return (
    <Link to={destination} className="editorial-photo photo-card" data-reveal
      aria-label={photo.title + " — " + label}
      onPointerMove={followPointer} onPointerLeave={resetPointer}>
      <span className="photo-visual">
        <span className="photo-movement" ref={movement}>
          <img src={'/images/' + photo.image} alt="" />
        </span>
      </span>
      <span className="photo-number" aria-hidden="true">0{index + 1}</span>
      <span className="photo-copy">
        <span className="photo-eyebrow">{photo.eyebrow}</span>
        <span className="photo-title">{photo.title}</span>
        <span className="photo-extra">
          <span>
            <span className="photo-description">{photo.caption}</span>
            <span className="photo-link">{label} →</span>
          </span>
        </span>
      </span>
      <span className="photo-arrow" aria-hidden="true"><span>↗</span></span>
    </Link>
  )
}
