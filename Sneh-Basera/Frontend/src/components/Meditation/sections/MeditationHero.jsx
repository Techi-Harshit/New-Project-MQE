import './MeditationHero.css'

export default function MeditationHero() {
  return (
    <section className="meditation-hero" data-meditation-reveal>
      <img src="/images/morning-meditation.webp" alt="A guest seated on the veranda facing the Ganga" fetchPriority="high" />
      <div className="meditation-wrap">
        <p className="meditation-kicker">Sneh Basera Riverside Resort</p>
        <h1>
          <span><span>Meditation</span></span>
          <span><em>by the Ganga</em></span>
        </h1>
        <p>Settle into the sound of the river, from the first birdsong to the last light on the water.</p>
      </div>
    </section>
  )
}
