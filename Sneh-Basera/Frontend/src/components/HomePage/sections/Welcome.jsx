import { photos } from '../../../data/resort'
import PhotoCard from './PhotoCard'
import './Welcome.css'

export default function Welcome() {
  return (
    <section id="about" className="editorial">
      <div className="editorial-inner">
        <div className="about-intro">
          <h2 data-reveal>A slower rhythm<br /><em>by the river</em></h2>
          <div>
            <p data-reveal>Take your tea outside. Follow the garden path and watch the morning light move across the Ganga.</p>
          </div>
        </div>
        <div className="about-photos">
          {photos.slice(0, 2).map((photo, index) => (
            <PhotoCard key={photo.image} photo={photo} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
