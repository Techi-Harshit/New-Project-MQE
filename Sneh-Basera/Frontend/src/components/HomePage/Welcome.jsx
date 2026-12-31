import { useContext } from 'react'
import { GalleryContext } from '../Layout/GalleryContext'
import './Sections.css'

export default function Welcome() {
  const openGallery = useContext(GalleryContext)

  return (
    <section id="about" className="resort-section">
      <div className="section-grid">
        <img src="/images/retreat.webp" alt="A cottage surrounded by greenery and garden paths" />
        <div id="grounds">
          <p className="eyebrow">Welcome to Sneh Basera</p>
          <h2>A slower rhythm<br />by the river</h2>
          <p>Leave the clock in your room. Here, the first light on the Ganga marks the start of your day. Follow the garden path, sit with a cup of tea or simply watch the water move.</p>
          <button className="gallery-link" onClick={openGallery}>
            View the gallery <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
