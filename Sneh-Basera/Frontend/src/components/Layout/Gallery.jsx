import { useState } from 'react'
import { photos } from '../../data/resort'

export default function Gallery({ dialog }) {
  const [current, setCurrent] = useState(0)
  const [image, label] = photos[current]

  function move(step) {
    setCurrent(index => (index + step + photos.length) % photos.length)
  }

  return (
    <dialog ref={dialog} aria-label="Gallery" onKeyDown={event => {
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }}>
      <button className="close" onClick={() => dialog.current.close()} aria-label="Close gallery">×</button>
      <img src={'/images/' + image} alt={label} />
      <div className="gallery-controls">
        <button onClick={() => move(-1)} aria-label="Previous photo">←</button>
        <span aria-live="polite">{label} · {current + 1}/{photos.length}</span>
        <button onClick={() => move(1)} aria-label="Next photo">→</button>
      </div>
    </dialog>
  )
}
