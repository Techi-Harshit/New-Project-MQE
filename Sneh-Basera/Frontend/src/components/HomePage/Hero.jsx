import './Hero.css'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

const slides = [
  ['river.webp', 'Find stillness', 'by the Ganga.', 'Watch the first light reach the river. Settle into a quiet morning of meditation in the foothills of the Himalayas.'],
  ['huts.jpg', 'Make time', 'for slow mornings.', 'Choose a room overlooking the Ganga or a cottage tucked into the garden.'],
  ['ganga.jpg', 'Start the day', 'by the river.', 'Find a quiet spot for meditation and listen to the water and birds in the trees.'],
]

export default function Hero() {
  const gesture = useRef(null)
  const hero = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const [, title, accent, description] = slides[index]

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stopMotion = () => {
      if (motion.matches) setPlaying(false)
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(hero.current)
    motion.addEventListener('change', stopMotion)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', stopMotion)
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 4500)
    return () => clearTimeout(timer)
  }, [index, playing, visible])

  function move(step) {
    setIndex(current => (current + step + slides.length) % slides.length)
  }

  function startSwipe(event) {
    gesture.current = event.touches.length === 1 && window.matchMedia('(max-width: 1024px)').matches
      ? event.touches[0] : null
  }

  function endSwipe(event) {
    const start = gesture.current
    gesture.current = null
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      move(dx < 0 ? 1 : -1)
    }
  }

  return (
    <section
      onTouchStart={startSwipe}
      onTouchEnd={endSwipe}
      onTouchCancel={() => { gesture.current = null }}
      ref={hero}
      className={playing ? 'hero' : 'hero paused'}
      aria-label="Resort highlights"
      aria-roledescription="carousel"
      onFocus={event => {
        if (event.target.matches(':focus-visible')) setPlaying(false)
      }}
    >
      {slides.map(([image], position) => (
        <img
          key={image}
          className={position === index ? 'hero-image active' : 'hero-image'}
          src={'/images/' + image}
          alt=""
          fetchPriority={position === 0 ? 'high' : 'low'}
        />
      ))}
      <div className="hero-content">
        <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <div key={index} className="slide-copy">
            <h1><span>{title}</span><em>{accent}</em></h1>
            <p>{description}</p>
          </div>
        </div>
        <div className="actions">
          <Link className="button gold" to="/rooms">Explore Stays <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="hero-indicators" role="group" aria-label="Choose a slide">
        {slides.map(([image, heading, ending], position) => (
          <button key={image} type="button" aria-label={heading + ' ' + ending}
            aria-pressed={index === position} onClick={() => setIndex(position)} />
        ))}
      </div>
      <div className="hero-controls">
        <button className="prev" aria-label="Previous slide" onClick={() => move(-1)}>←</button>
        <button className="next" aria-label="Next slide" onClick={() => move(1)}>→</button>
      </div>
    </section>
  )
}
