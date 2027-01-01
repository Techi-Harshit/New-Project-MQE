import './MeditationIntro.css'

export default function MeditationIntro() {
  return (
    <section className="meditation-wrap meditation-intro" data-meditation-reveal>
      <div className="meditation-photo">
        <img src="/images/river.webp" alt="A boat crossing the Ganga in the golden light" />
      </div>
      <div className="meditation-copy">
        <p className="meditation-kicker">Riverside meditation</p>
        <h2>A quiet start <em>to the day</em></h2>
        <p>Find a comfortable seat facing the Ganga. Rest your hands in your lap and listen to the water as it passes the shore.</p>
        <p>If you’re new to meditation, begin with a few breaths. Watch the light move across the river or close your eyes and listen.</p>
      </div>
    </section>
  )
}
