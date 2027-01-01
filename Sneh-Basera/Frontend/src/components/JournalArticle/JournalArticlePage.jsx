import { Link, useParams } from 'react-router-dom'
import { usePageTop } from '../../hooks/usePageTop'
import { articles } from '../../data/journal'
import NotFoundPage from '../NotFound/NotFoundPage'
import ArticleHeader from './sections/ArticleHeader'
import ArticleBody from './sections/ArticleBody'

export default function JournalArticlePage() {
  usePageTop()
  const { slug } = useParams()
  const article = articles.find(item => item.slug === slug)
  if (!article) return <NotFoundPage />
  return (
    <div className="journal-page">
      <article className="journal-inner journal-article">
        <Link className="journal-text-link" to="/journal">← All journal stories</Link>
        <ArticleHeader article={article} />
        <img src={'/images/' + article.image} alt={article.alt} />
        <ArticleBody article={article} />
        <Link className="journal-text-link" to="/journal">← All journal stories</Link>
      </article>
    </div>
  )
}
