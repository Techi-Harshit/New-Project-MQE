import { usePageTop } from '../hooks/usePageTop'
import JournalHeader from '../components/JournalPage/JournalHeader'
import ArticleGrid from '../components/JournalPage/ArticleGrid'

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
