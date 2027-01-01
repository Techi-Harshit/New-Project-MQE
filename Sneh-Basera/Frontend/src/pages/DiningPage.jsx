import ResortPage from '../components/Resort/ResortPage'
import DiningStory from '../components/DiningPage/DiningStory'
import DiningJournal from '../components/DiningPage/DiningJournal'

export default function DiningPage() {
  return (
    <ResortPage title={<>Riverside <em>Dining</em></>}
      images={['garden-tea.webp', 'dining.webp', 'meal.jpg']}>
      <DiningStory />
      <DiningJournal />
    </ResortPage>
  )
}
