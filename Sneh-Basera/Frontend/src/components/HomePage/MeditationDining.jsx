import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './MeditationDining.css'

const experiences = [
  {
    to: '/meditation',
    title: 'Morning meditation',
    category: 'Riverside stillness',
    image: 'morning-meditation.webp',
    summary: 'Sit by the Ganga and listen to the current.',
    details: 'Take a seat facing the Ganga. Let the sound of the current bring your attention back to your breath.',
  },
  {
    to: '/dining',
    title: 'Riverside dining',
    category: 'The vegetarian table',
    image: 'dining.webp',
    summary: 'Fresh rotis, dal and seasonal vegetables.',
    details: 'Share a warm vegetarian thali with fresh rotis, dal and seasonal vegetables.',
  },
]

export default function MeditationDining() {
  const section = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = section.current.querySelectorAll('.experience-heading, .experience-story')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('experience-in-view', entry.isIntersecting)
      }
    }, { threshold: 0.12 })
    targets.forEach(target => {
      target.classList.add('experience-observed')
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      targets.forEach(target => target.classList.remove('experience-observed', 'experience-in-view'))
    }
  }, [])

  return (
    <section id="amenities" className="editorial experience-section" ref={section} aria-labelledby="experience-heading">
      <div className="editorial-inner">
        <div className="experience-heading">
          <p className="experience-kicker">Meditation &amp; dining</p>
          <h2 id="experience-heading">From sunrise to <em>supper</em></h2>
        </div>
        <div className="experience-stories">
          {experiences.map((item, index) => (
            <article className="experience-story" key={item.title} id={index === 1 ? 'dining' : undefined}>
              <div className="experience-story-image">
                <img src={'/images/' + item.image} alt="" loading="lazy" />
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="experience-story-body">
                <p className="experience-category">{item.category}</p>
                <h3>{item.title}</h3>
                <p className="experience-summary">{item.summary}</p>
                <p className="experience-description">{item.details}</p>
                <Link className="experience-action" to={item.to}>
                  Explore experience <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
