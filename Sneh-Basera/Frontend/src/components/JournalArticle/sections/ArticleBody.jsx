import './ArticleBody.css'

export default function ArticleBody({ article }) {
  return (
    <div className="journal-article-body">{article.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
  )
}
