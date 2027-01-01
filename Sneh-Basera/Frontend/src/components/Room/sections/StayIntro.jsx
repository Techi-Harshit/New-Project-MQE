import { Link } from 'react-router-dom'
import './StayIntro.css'

export default function StayIntro() {
  return (
    <div className="detail-width stay-intro" data-arrival>
      <p>Wake up to the Ganga or step out into the garden. Choose the view you’d like to start your day with at Sneh Basera.</p>
      <div>
        <h3>Check-in &amp; check-out</h3>
        <Link className="detail-link" to="/contact">Ask about arrival and departure times ↗</Link>
      </div>
    </div>
  )
}
