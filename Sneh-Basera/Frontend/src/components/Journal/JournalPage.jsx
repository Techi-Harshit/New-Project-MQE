import { usePageTop } from '../../hooks/usePageTop'
import JournalHeader from './sections/JournalHeader'
import ArticleGrid from './sections/ArticleGrid'

export default function JournalPage() {
  usePageTop()
  return (
    <div className="journal-page">
      <div className="journal-inner">
        <JournalHeader />
        <ArticleGrid />
      </div>
    </div>
  )
}
