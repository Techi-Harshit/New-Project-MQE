import { useEffect, useRef, useState } from 'react'
import { booking } from '../../data/resort'

const slides = [
  ['river.webp', 'Find stillness', 'by the Ganga.', 'Watch the first light reach the river. Settle into a quiet morning of meditation in the foothills of the Himalayas.'],
  ['huts.jpg', 'Make time', 'for slow mornings.', 'Choose a room overlooking the Ganga or a cottage tucked into the garden.'],
  ['ganga.jpg', 'Start the day', 'by the river.', 'Find a quiet spot for meditation and listen to the water and birds in the trees.'],
]

export default function Hero() {
  const hero = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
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
    if (!playing || !visible || hovered) return
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 8000)
    return () => clearTimeout(timer)
  }, [index, playing, visible, hovered])

  function move(step) {
    setPlaying(false)
    setIndex(current => (current + step + slides.length) % slides.length)
  }

  return (
    <section
      ref={hero}
      className={playing ? 'hero' : 'hero paused'}
      aria-label="Resort highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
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
          <a className="button gold" href="#stay">Explore Stays</a>
          <a className="button outline" target="_blank" rel="noreferrer" href={booking}>Plan Your Visit</a>
        </div>
      </div>
      <button className="prev" aria-label="Previous slide" onClick={() => move(-1)}>‹</button>
      <button className="next" aria-label="Next slide" onClick={() => move(1)}>›</button>
    </section>
  )
}
