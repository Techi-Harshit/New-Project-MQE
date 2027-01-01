import { useState } from 'react'
import './QuietCorners.css'

const corners = [
  {
    name: 'Garden',
    image: 'retreat.webp',
    prompt: 'Walk slowly along the garden path. Notice how the shade moves across the stones as the leaves stir.',
  },
  {
    name: 'Veranda',
    image: 'garden-tea.webp',
    prompt: 'Wrap your hands around a warm cup of tea. Before the first sip, pause to take in its fragrance.',
  },
  {
    name: 'Window',
    image: 'river-room.webp',
    prompt: 'Sit beside the window and follow a patch of light on the Ganga. Let your gaze soften as it drifts away.',
  },
]

export default function QuietCorners() {
  const [selected, setSelected] = useState(0)
  return (
    <section className="quiet-corners" data-meditation-reveal aria-labelledby="corners-heading">
      {corners.map(({ name, image }, index) => (
        <img key={name} src={'/images/' + image} alt="" loading="lazy"
          className={selected === index ? 'is-selected' : ''} />
      ))}
      <div className="meditation-wrap meditation-copy">
        <p className="meditation-kicker">Mindful moments</p>
        <h2 id="corners-heading">Find your <em>quiet corner</em></h2>
        <div className="corner-options" role="group" aria-label="Choose a setting">
          {corners.map(({ name }, index) => (
            <button type="button" key={name} aria-pressed={selected === index}
              onClick={() => setSelected(index)}>{name}</button>
          ))}
        </div>
        <div className="corner-prompts" aria-live="polite" aria-atomic="true">
          {corners.map(({ name, prompt }, index) => (
            <p key={name} aria-hidden={selected !== index}>{prompt}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
