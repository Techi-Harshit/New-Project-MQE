import { whatsapp } from '../../../data/resort'
import './SocialMedia.css'

const socials = [
  ['Instagram', 'https://www.instagram.com/explore/search/keyword/?q=' + encodeURIComponent('Sneh Basera')],
  ['Facebook', 'https://www.facebook.com/search/top/?q=' + encodeURIComponent('Sneh Basera Riverside Resort')],
  ['WhatsApp', whatsapp],
]

export default function SocialMedia() {
  return (
    <section className="contact-social">
      <p className="contact-kicker">Stay connected</p>
      <h2>Social media</h2>
      <div>{socials.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name} <span aria-hidden="true">↗</span></a>)}</div>
      <small>Instagram and Facebook open a search for the resort.</small>
    </section>
  )
}
