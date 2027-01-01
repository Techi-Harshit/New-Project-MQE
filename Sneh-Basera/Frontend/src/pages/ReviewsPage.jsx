import { Link } from 'react-router-dom'
import ReviewsHeader from '../components/ReviewsPage/ReviewsHeader'
import ReviewShowcase from '../components/ReviewsPage/ReviewShowcase'
import { usePageTop } from '../hooks/usePageTop'

export default function ReviewsPage() {
  usePageTop()
  return (
    <div className="journal-page reviews-home">
      <div className="journal-inner">
        <ReviewsHeader />
        <ReviewShowcase />
        <Link className="journal-text-link" to="/#reviews">← Back to home reviews</Link>
      </div>
    </div>
  )
}
