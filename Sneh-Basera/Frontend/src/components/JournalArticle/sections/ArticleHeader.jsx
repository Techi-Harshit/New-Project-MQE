import '../../Journal/JournalLayout.css'
import './ArticleHeader.css'

export default function ArticleHeader({ article }) {
  return (
    <header className="journal-page-header">
      <p className="journal-meta">{article.category} · {article.readTime}</p>
      <h1>{article.title}</h1>
      <p>{article.excerpt}</p>
    </header>
  )
}
