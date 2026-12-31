import { useContext } from 'react'
import { GalleryContext } from './GalleryContext'
import { booking, whatsapp } from '../../data/resort'
import { Icon } from './Brand'

const links = [
  ['The Stay', 'stay', 'stay'],
  ['Riverside', 'river', 'about'],
  ['Dining', 'dining', 'dining'],
  ['Meditation', 'meditation', 'amenities'],
  ['The Grounds', 'grounds', 'about'],
]

function Newsletter() {
  function requestSignup(event) {
    event.preventDefault()
    const email = event.currentTarget.elements.email.value
    const message = 'Please sign me up for the Sneh Basera newsletter at ' + email
    window.open(whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section>
      <h4>Newsletter Sign Up</h4>
      <p>Seasonal notes and retreat dates from Sneh Basera.</p>
      <form onSubmit={requestSignup}>
        <input name="email" type="email" autoComplete="email" required placeholder="Your email address" aria-label="Your email address" />
        <button type="submit" aria-label="Request newsletter on WhatsApp" title="Request newsletter on WhatsApp">→</button>
      </form>
      <small>Send your request on WhatsApp.</small>
    </section>
  )
}

export default function Footer() {
  const openGallery = useContext(GalleryContext)

  return (
    <footer id="contact">
      <div className="footer-inner">
        <nav className="experiences" aria-label="Explore the resort">
          {links.map(([label, icon, id]) => (
            <a key={id} href={'/#' + id}><Icon name={icon} />{label}</a>
          ))}
          <button onClick={openGallery}><Icon name="gallery" />Gallery</button>
        </nav>
        <div className="footer-columns">
          <section>
            <h4>About Us</h4>
            <p>Sneh Basera is a riverside retreat for slow mornings, meditation and time together on the banks of the Ganga.</p>
          </section>
          <section>
            <h4>Contact</h4>
            <p>For room availability, meal preferences and meditation timings</p>
            <a href={booking} target="_blank" rel="noreferrer">Booking Enquiry　 →</a>
          </section>
          <nav aria-label="Quick links">
            <h4>Quick Links</h4>
            <a href="/#home">Home</a>
            <a href="/#about">About Us</a>
            <a href="/#stay">Rooms &amp; Cottages</a>
            <button onClick={openGallery}>Gallery</button>
            <a href="/#faq">FAQs</a>
          </nav>
          <Newsletter />
        </div>
        <div className="copyright">
          <span>© Sneh Basera Riverside Resort</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
