import { useEffect, useRef, useState } from 'react'
import './ResortVideo.css'

export default function ResortVideo() {
  const video = useRef(null)
  const previewed = useRef(false)
  const fullFilm = useRef(false)
  const [showControls, setShowControls] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(null)

  useEffect(() => {
    const player = video.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        player.pause()
        return
      }
      if (entry.intersectionRatio < 0.5 || motion.matches || previewed.current || fullFilm.current) return
      previewed.current = true
      player.play().catch(() => {
        // The poster and play controls remain available if autoplay is blocked.
      })
    }, { threshold: [0, 0.5] })

    function stopPreview() {
      if (motion.matches && !fullFilm.current) player.pause()
    }

    observer.observe(player)
    motion.addEventListener('change', stopPreview)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', stopPreview)
      player.pause()
    }
  }, [])

  function playVideo() {
    const player = video.current
    if (fullFilm.current && !player.paused) {
      player.pause()
      return
    }
    if (!fullFilm.current || player.ended) player.currentTime = 0
    fullFilm.current = true
    setShowControls(true)
    player.play().catch(() => player.focus())
  }

  return (
    <section id="film" className="resort-section resort-video" aria-labelledby="video-title">
      <div className="section-grid">
        <div className="film-intro">
          <p className="eyebrow">Sneh Basera Riverside Resort</p>
          <h2 id="video-title">A day <em>by the Ganga</em></h2>
          <p>From morning tea on the veranda to sunset on the river, take a quiet tour of Sneh Basera.</p>
          <button type="button" className="film-link" onClick={playVideo}>
            {showControls ? (playing ? 'Pause film' : 'Resume film') : 'Watch film'}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="video-player">
          <video
            ref={video}
            src="/videos/sneh-basera.mp4"
            poster="/images/river.webp"
            aria-label="A silent tour of the Ganga, garden cottage, river view room and vegetarian thali"
            preload="metadata"
            playsInline
            muted
            controls={showControls}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={event => setDuration(Math.round(event.currentTarget.duration))}
            onTimeUpdate={event => {
              if (!fullFilm.current && event.currentTarget.currentTime >= 5) event.currentTarget.pause()
            }}
            onEnded={() => {
              setShowControls(false)
              fullFilm.current = false
            }}
          />
          {!showControls && (
            <button type="button" className="video-play" onClick={playVideo} aria-label="Play resort video">
              <span className="film-play-icon" aria-hidden="true" />
              {duration > 0 && <span className="film-duration">{duration} sec</span>}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
