import ResortPage from '../components/Resort/ResortPage'
import StayIntro from '../components/RoomsPage/StayIntro'
import RoomList from '../components/RoomsPage/RoomList'
import DuringStay from '../components/RoomsPage/DuringStay'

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
