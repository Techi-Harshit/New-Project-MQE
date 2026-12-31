import { useRef, useState } from 'react'
import './ResortVideo.css'

export default function ResortVideo() {
  const video = useRef(null)
  const [showControls, setShowControls] = useState(false)

  function playVideo() {
    setShowControls(true)
    video.current.play().catch(() => {
      // Native controls let visitors retry if the browser blocks playback.
      video.current.focus()
    })
  }

  return (
    <section className="resort-section resort-video" aria-labelledby="video-title">
      <div className="section-grid">
        <div>
          <p className="eyebrow">Sneh Basera Riverside Resort</p>
          <h2 id="video-title">A day by the Ganga</h2>
          <p>Start the morning on the veranda with a cup of tea. Follow the garden path to the river and find a quiet spot to sit as the mist lifts over the hills.</p>
          <p>Share a warm vegetarian thali at lunch, then settle into a river view room or a garden cottage. As the sun sets, watch the water turn gold.</p>
        </div>
        <div className="video-player">
          <video
            ref={video}
            src="/videos/sneh-basera.mp4"
            poster="/images/river.webp"
            aria-label="A silent tour of the Ganga, garden cottage, river view room and vegetarian thali"
            preload="none"
            playsInline
            controls={showControls}
          />
          {!showControls && (
            <button type="button" className="video-play" onClick={playVideo} aria-label="Play resort video">
              <span aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
