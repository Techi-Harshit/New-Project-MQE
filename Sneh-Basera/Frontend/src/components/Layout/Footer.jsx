import { Link } from 'react-router-dom'
import { booking, whatsapp } from '../../data/resort'
import Brand from './Brand'
import './Footer.css'

const links = [
  ['About Us', '/#about'], ['Rooms', '/rooms'], ['Dining', '/dining'],
  ['Meditation', '/meditation'], ['Resort film', '/#film'], ['Journal', '/journal'],
  ['Reviews', '/reviews'], ['Contact Us', '/contact'], ['FAQs', '/#faq'],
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
      <h2>Newsletter</h2>
      <form onSubmit={requestSignup}>
        <input name="email" type="email" autoComplete="email" required placeholder="Your email address" aria-label="Your email address" />
        <button type="submit" aria-label="Request newsletter on WhatsApp" title="Request newsletter on WhatsApp">→</button>
      </form>
      <small>Request updates via WhatsApp.</small>
    </section>
  )
}

export default function Footer() {
  return (
    <footer id="contact" className="resort-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div className="footer-identity">
            <Link className="footer-brand" to="/#home" aria-label="Sneh Basera home"><Brand /></Link>
            <a className="footer-booking" href={booking} target="_blank" rel="noreferrer">
              Plan your stay <span aria-hidden="true">↗</span>
            </a>
          </div>
          <nav aria-label="Explore the resort">
            <h2>Explore</h2>
            {links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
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
