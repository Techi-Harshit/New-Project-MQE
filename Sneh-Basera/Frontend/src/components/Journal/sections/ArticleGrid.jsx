import { articles } from '../../../data/journal'
import ArticleCard from './ArticleCard'
import './ArticleGrid.css'

export default function ArticleGrid() {
  return (
    <div className="journal-cards">{articles.map(article => <ArticleCard key={article.slug} article={article} />)}</div>
  )
}
