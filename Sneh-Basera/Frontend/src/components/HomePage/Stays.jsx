import { stays } from '../../data/stays'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { whatsapp } from '../../data/resort'
import RoomPhoto from './RoomPhoto'
import './Stays.css'

export default function Stays() {
  const [selected, setSelected] = useState(0)
  const section = useRef(null)
  const room = stays[selected]
  const enquiry = whatsapp + '?text=' + encodeURIComponent('Hello Sneh Basera, I would like to enquire about a stay in the ' + room.name + '.')

  useEffect(() => {
    const element = section.current
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        element.classList.remove('stay-visible')
      } else if (entry.intersectionRatio >= 0.2) {
        element.classList.add('stay-visible')
      }
    }, { threshold: [0, 0.2] })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} id="stay" className="editorial">
      <div className="editorial-inner stays-grid">
        <h2>Rooms &amp; cottages</h2>
        <RoomPhoto stays={stays} selected={selected} />
        <div className="stay-options">
          {stays.map((stay, index) => (
            <div className="room-option" key={stay.name}>
              <h3>
                <button type="button" aria-expanded={index === selected} aria-controls={'room-' + index}
                  onClick={() => setSelected(index)}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <span className="room-name">{stay.name}</span>
                  <span className="room-icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="room-description" id={'room-' + index} aria-hidden={index !== selected}>
                <div>
                  <p>{stay.description}</p>
                </div>
              </div>
            </div>
          ))}
          <Link className="stay-details" to={'/rooms#' + room.id}>View {room.name} →</Link>
          <a className="button stay-enquiry" href={enquiry} target="_blank" rel="noreferrer">
            Enquire about a stay <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
