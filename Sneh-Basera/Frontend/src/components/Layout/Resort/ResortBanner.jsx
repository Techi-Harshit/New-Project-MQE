import './ResortBanner.css'

export default function ResortBanner({ title, images }) {
  return (
    <section className="detail-banner">
      <div className="detail-width">
        <div>
          <p className="detail-label">Sneh Basera</p>
          <h1>{title}</h1>
        </div>
        <div className="detail-triptych">
          {images.map(image => (
            <div key={image}><img src={'/images/' + image} alt="" /></div>
          ))}
        </div>
      </div>
    </section>
  )
}
