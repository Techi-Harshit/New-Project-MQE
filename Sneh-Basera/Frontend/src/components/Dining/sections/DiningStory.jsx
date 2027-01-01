import { Link } from 'react-router-dom'
import './DiningStory.css'

export default function DiningStory() {
  return (
    <section className="detail-width dining-story" data-arrival>
      <div>
        <p className="detail-label">The vegetarian table</p>
        <h2>A meal <em>by the Ganga</em></h2>
        <p>Start with tea on the veranda. By lunchtime, the table fills with small bowls of dal, seasonal vegetables and rice, with warm rotis to share.</p>
        <p>Try a little of each dish, then tear off a piece of roti to scoop up the last of the dal. Leave time to sit together and watch the river go by.</p>
        <ul><li>Fresh rotis</li><li>Seasonal sabzi</li><li>Dal &amp; rice</li></ul>
        <h3>Dining hours</h3>
        <p>Check meal timings for your stay and tell us about any dietary preferences before you arrive.</p>
        <Link className="button" to="/contact?interest=dining">Dining Enquiry ↗</Link>
      </div>
      <div className="dining-mosaic">
        <div className="detail-image"><img src="/images/dining.webp" alt="Vegetarian thali served beside the river" /></div>
        <div className="detail-image"><img src="/images/riverside-veranda.webp" alt="Veranda overlooking the Ganga" /></div>
        <div className="detail-image"><img src="/images/garden-tea.webp" alt="Tea for two in the garden" /></div>
      </div>
    </section>
  )
}
