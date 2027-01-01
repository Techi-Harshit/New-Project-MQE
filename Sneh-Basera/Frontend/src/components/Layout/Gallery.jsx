import { useImperativeHandle, useRef, useState } from 'react'
import { photos } from '../../data/resort'
import './Gallery.css'

export default function Gallery({ dialog }) {
  const [current, setCurrent] = useState(0)
  const { title, caption } = photos[current]
  const lightbox = useRef(null)
  const touchStart = useRef(null)

  useImperativeHandle(dialog, () => ({
    open(index) {
      setCurrent(index)
      lightbox.current.showModal()
    },
  }), [])

  function move(step) {
    setCurrent(index => (index + step + photos.length) % photos.length)
  }

  function handleSwipe(event) {
    if (!touchStart.current) return
    const start = touchStart.current
    touchStart.current = null
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
  }

  return (
    <dialog ref={lightbox} className="resort-gallery" aria-label="Gallery" onKeyDown={event => {
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }}>
      <button className="gallery-close" onClick={() => lightbox.current.close()} aria-label="Close gallery">×</button>
      <div className="gallery-stage" onTouchStart={event => { touchStart.current = event.touches[0] }}
        onTouchCancel={() => { touchStart.current = null }} onTouchEnd={handleSwipe}>
        {photos.map((photo, index) => (
          <img key={photo.image} src={'/images/' + photo.image} alt={photo.title}
            aria-hidden={index !== current} />
        ))}
      </div>
      <div className="gallery-controls">
        <button onClick={() => move(-1)} aria-label="Previous photo">←</button>
        <div aria-live="polite" aria-atomic="true">
          <span>{current + 1} / {photos.length}</span>
          <h2>{title}</h2>
          <p>{caption}</p>
        </div>
        <button onClick={() => move(1)} aria-label="Next photo">→</button>
      </div>
      <div className="gallery-thumbnails" aria-label="Gallery thumbnails">
        {photos.map((photo, index) => (
          <button key={photo.image} aria-label={'Show ' + photo.title} aria-current={index === current}
            onClick={() => setCurrent(index)}>
            <img src={'/images/' + photo.image} alt="" />
          </button>
        ))}
      </div>
    </dialog>
  )
}
