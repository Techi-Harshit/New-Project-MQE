import { Link } from 'react-router-dom'
import './VisitInvitation.css'

export default function VisitInvitation() {
  return (
    <section className="meditation-invitation" data-meditation-reveal>
      <div className="meditation-wrap">
        <div className="meditation-copy">
          <p className="meditation-kicker">Plan your visit</p>
          <h2>Join us <em>by the river</em></h2>
          <p>Share your preferred dates and ask our team about meditation timings during your stay.</p>
          <div className="meditation-actions">
            <Link className="button" to="/contact">Contact Us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="meditation-photo">
          <img src="/images/riverside-veranda.webp" alt="A shaded veranda overlooking the river" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
