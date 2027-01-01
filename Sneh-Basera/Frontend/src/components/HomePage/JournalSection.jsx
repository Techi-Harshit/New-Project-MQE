import '../Layout/JournalLayout.css'
import { Link } from 'react-router-dom'
import ArticleGrid from '../JournalPage/ArticleGrid'
import RevealSection from './RevealSection'
import './JournalSection.css'

export default function JournalSection() {
  return (
    <RevealSection className="journal-home" id="journal" aria-labelledby="journal-heading">
      <div className="journal-inner">
        <div className="journal-heading">
          <div><p className="journal-kicker">The Sneh Basera Journal</p><h2 id="journal-heading">Notes from <em>the river</em></h2></div>
          <div><p>Stories, local rhythms and thoughtful guides for a slower riverside stay.</p><Link className="journal-text-link" to="/journal">Explore the journal <span aria-hidden="true">→</span></Link></div>
        </div>
        <ArticleGrid />
      </div>
    </RevealSection>
  )
}
