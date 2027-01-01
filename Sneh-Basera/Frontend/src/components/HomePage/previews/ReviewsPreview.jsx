import { Link } from 'react-router-dom'
import ReviewShowcase from '../../Reviews/sections/ReviewShowcase'
import RevealSection from './RevealSection'
import './ReviewsPreview.css'

export default function ReviewsPreview() {
  return (
    <RevealSection repeat className="reviews-home" id="reviews" aria-labelledby="reviews-heading">
      <div className="journal-inner">
        <div className="journal-heading reviews-heading">
          <div>
            <p className="journal-kicker">Guest reviews</p>
            <h2 id="reviews-heading">Voices from <em>the retreat</em></h2>
          </div>
          <div>
            <p>Discover the little moments guests look for in a riverside escape.</p>
            <Link className="journal-text-link" to="/reviews">View all reviews <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <ReviewShowcase />
      </div>
    </RevealSection>
  )
}
