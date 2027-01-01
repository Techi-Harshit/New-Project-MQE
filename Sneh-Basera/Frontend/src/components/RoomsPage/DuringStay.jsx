import { Link } from 'react-router-dom'
import './DuringStay.css'

export default function DuringStay() {
  return (
    <div className="detail-width stay-next" data-arrival>
      <h2>During your <em>stay</em></h2>
      <Link className="detail-link" to="/meditation">Morning meditation ↗</Link>
      <Link className="detail-link" to="/dining">Riverside dining ↗</Link>
    </div>
  )
}
