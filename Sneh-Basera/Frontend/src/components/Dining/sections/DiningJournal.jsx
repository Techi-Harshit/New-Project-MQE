import { Link } from 'react-router-dom'
import './DiningJournal.css'

export default function DiningJournal() {
  return (
    <section className="table-note" data-arrival>
      <div className="detail-width">
        <div>
          <p className="detail-label">From the journal</p>
          <h2>A seasonal <em>vegetarian thali</em></h2>
        </div>
        <Link className="detail-link" to="/journal/a-seasonal-vegetarian-table">Read the story ↗</Link>
      </div>
    </section>
  )
}
