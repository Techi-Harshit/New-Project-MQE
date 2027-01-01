import './Location.css'

const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Sneh Basera Riverside Resort Haridwar')

export default function Location() {
  return (
    <section className="contact-location">
      <img src="/images/riverside-veranda.webp" alt="Riverside veranda" />
      <div>
        <p className="contact-kicker">Find us</p>
        <h2>Our location</h2>
        <p>Sneh Basera Riverside Resort<br />Haridwar, Uttarakhand, India</p>
        <a className="contact-link" href={mapUrl} target="_blank" rel="noreferrer">Search on Google Maps ↗</a>
      </div>
    </section>
  )
}
