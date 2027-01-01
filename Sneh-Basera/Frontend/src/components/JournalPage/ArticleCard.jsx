import { Link } from 'react-router-dom'
import './ArticleCard.css'

export default function ArticleCard({ article }) {
  return (
    <article className="journal-card">
      <Link className="journal-card-image" to={'/journal/' + article.slug} tabIndex={-1} aria-hidden="true">
        <img src={'/images/' + article.image} alt="" loading="lazy" />
      </Link>
      <p className="journal-meta">{article.category} <span aria-hidden="true">·</span> {article.readTime}</p>
      <h3><Link className="journal-title-link" to={'/journal/' + article.slug}>{article.title}&nbsp;<span aria-hidden="true">↗</span></Link></h3>
      <p className="journal-excerpt">{article.excerpt}</p>
    </article>
  )
}
