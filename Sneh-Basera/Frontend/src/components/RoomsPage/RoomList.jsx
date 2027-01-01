import { stays } from '../../data/stays'
import { whatsapp } from '../../data/resort'
import './RoomList.css'

const descriptions = {
  'river-view': 'Draw back the curtains to see the Ganga through the trees. Pull a chair up to the window for morning tea or spend a quiet afternoon reading as the light changes on the hills.',
  'garden-cottage': 'Follow the garden path to a shaded veranda. Step outside with a cup of tea, listen for birds in the trees and watch the last of the sun catch the flowers.',
}

export default function RoomList() {
  return (
    <section className="stay-list">
      <div className="detail-width">
        <h2 data-arrival>Choose your <em>stay</em></h2>
        {stays.map((room, index) => (
          <article key={room.id} id={room.id} data-arrival>
            <div className="detail-image">
              <img src={'/images/' + room.image} alt={room.description} loading="lazy" />
            </div>
            <div className="stay-copy">
              <p className="detail-label">0{index + 1} / 0{stays.length}</p>
              <h3>{room.name}</h3>
              <p>{descriptions[room.id]}</p>
              <a className="button gold" href={whatsapp + '?text=' + encodeURIComponent(
                'Hello Sneh Basera, please share rates and availability for the ' + room.name + '.'
              )} target="_blank" rel="noreferrer" aria-label={'Enquire about ' + room.name}>Booking Enquiry ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
