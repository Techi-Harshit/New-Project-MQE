import { guestNotes } from '../../../data/journal'
import './ReviewShowcase.css'

function RiverLines() {
  return (
    <svg className="review-river-lines" viewBox="0 0 360 100" fill="none" aria-hidden="true" preserveAspectRatio="none">
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M-20 ${18 + i * 12} C 70 ${-20 + i * 12}, 125 ${62 + i * 8}, 205 ${26 + i * 10} S 310 ${-10 + i * 12}, 390 ${20 + i * 12}`} />
      ))}
    </svg>
  )
}

export default function ReviewShowcase() {
  const [featured, ...notes] = guestNotes
  if (!featured) return null
  return (
    <div className="review-showcase">
      <article className="review-feature">
        <div className="review-feature-image">
          <img src="/images/riverside-veranda.webp" alt="Riverside veranda at Sneh Basera" loading="lazy" />
          <span>Riverside perspectives</span>
        </div>
        <div className="review-feature-body">
          <div className="review-feature-label"><span aria-hidden="true">“</span> Featured note</div>
          <blockquote>{featured.quote}</blockquote>
          <div className="review-feature-credit">
            <div><h3>{featured.name}</h3><p>{featured.theme}</p></div>
            <span>Illustrative guest note</span>
          </div>
        </div>
      </article>
      <div className="review-side-notes">
        {notes.map((note, index) => (
          <article className="review-sidenote" key={note.name}>
            <div className="review-sidenote-top"><span>{note.theme}</span><span>{String(index + 2).padStart(2, '0')}</span></div>
            <blockquote>{note.quote}</blockquote>
            <div className="review-sidenote-credit"><h3>{note.name}</h3><p>Illustrative guest note</p></div>
          </article>
        ))}
        <RiverLines />
      </div>
    </div>
  )
}
