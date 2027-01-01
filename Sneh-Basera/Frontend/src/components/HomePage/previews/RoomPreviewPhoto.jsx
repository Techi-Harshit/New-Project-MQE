import './RoomPreviewPhoto.css'
import { useContext, useEffect, useRef, useState } from 'react'
import { photos } from '../../../data/resort'
import { GalleryContext } from '../../Layout/GalleryContext'

export default function RoomPreviewPhoto({ stays, selected }) {
  const openGallery = useContext(GalleryContext)
  const images = useRef([])
  const [shown, setShown] = useState(0)
  const room = stays[shown]

  useEffect(() => {
    if (selected === shown) return
    let cancelled = false
    const image = images.current[selected]

    async function showRoom() {
      try {
        await image.decode()
      } catch {
        if (!image.naturalWidth) return
      }
      if (!cancelled) setShown(selected)
    }

    showRoom()
    return () => { cancelled = true }
  }, [selected, shown])

  return (
    <div className="stay-photo">
      <div className="room-frame">
        {stays.map((stay, index) => (
          <img key={stay.image} ref={element => { images.current[index] = element }}
            src={'/images/' + stay.image} alt={stay.name} aria-hidden={index !== shown}
            className={index === shown ? 'room-shown' : ''} />
        ))}
        <button className="room-fullscreen" type="button" aria-label={'View ' + room.name + ' fullscreen'}
          onClick={() => openGallery(photos.findIndex(photo => photo.image === room.image))}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5" />
          </svg>
        </button>
      </div>
    </div>
  )
}
