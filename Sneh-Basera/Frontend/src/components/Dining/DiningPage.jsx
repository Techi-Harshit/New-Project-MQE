import ResortPage from '../Layout/Resort/ResortPage'
import DiningStory from './sections/DiningStory'
import DiningJournal from './sections/DiningJournal'

export default function DiningPage() {
  return (
    <ResortPage title={<>Riverside <em>Dining</em></>}
      images={['garden-tea.webp', 'dining.webp', 'meal.jpg']}>
      <DiningStory />
      <DiningJournal />
    </ResortPage>
  )
}
