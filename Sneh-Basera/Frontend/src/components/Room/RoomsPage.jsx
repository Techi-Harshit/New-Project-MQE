import ResortPage from '../Layout/Resort/ResortPage'
import StayIntro from './sections/StayIntro'
import RoomList from './sections/RoomList'
import DuringStay from './sections/DuringStay'

export default function RoomsPage() {
  return (
    <ResortPage title={<>Rooms <em>&amp; Cottages</em></>}
      images={['river-room.webp', 'retreat.webp', 'riverside-veranda.webp']}>
      <StayIntro />
      <RoomList />
      <DuringStay />
    </ResortPage>
  )
}
