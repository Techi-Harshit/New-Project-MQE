import { useState } from 'react'
import { booking } from '../../data/resort'

const stays = [
  {
    name: 'River View Room',
    image: 'river-room.webp',
    description: 'Read by the window and watch the morning mist lift over the water.',
  },
  {
    name: 'Garden Cottage',
    image: 'retreat.webp',
    description: 'Step onto the veranda and enjoy a cup of tea surrounded by greenery.',
  },
]

export default function Stays() {
  const [selected, setSelected] = useState(stays[0])

  return (
    <section id="stay" className="resort-section">
      <div className="section-grid">
        <div>
          <p className="eyebrow">Rooms &amp; Cottages</p>
          <h2>Where you’ll stay</h2>
          {stays.map(stay => (
            <details key={stay.name} name="stays" open={stay === stays[0]} onToggle={event => {
              if (event.currentTarget.open) setSelected(stay)
            }}>
              <summary>{stay.name}</summary>
              <p>{stay.description}</p>
            </details>
          ))}
          <a className="button" href={booking} target="_blank" rel="noreferrer">
            Enquire about a stay <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="stay-photo">
          <img key={selected.image} src={'/images/' + selected.image} alt={selected.name} />
        </div>
      </div>
    </section>
  )
}
