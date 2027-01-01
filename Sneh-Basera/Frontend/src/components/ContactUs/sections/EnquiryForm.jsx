import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { whatsapp } from '../../../data/resort'
import './EnquiryForm.css'

export default function EnquiryForm() {
  const [params] = useSearchParams()
  const [prepared, setPrepared] = useState(false)
  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      'Hello Sneh Basera, I would like to make an enquiry.',
      'Name: ' + data.get('name'),
      'Email: ' + data.get('email'),
      'Enquiry: ' + data.get('interest'),
      data.get('date') && 'Preferred arrival: ' + data.get('date'),
      'Message: ' + data.get('message'),
    ].filter(Boolean).join('\n')
    window.open(whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer')
    setPrepared(true)
  }
  const [today] = useState(() => {
    const now = new Date()
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
  })
  return (
    <section id="enquiry-form" className="contact-form-panel" aria-labelledby="enquiry-heading">
      <p className="contact-kicker">Guest enquiries</p>
      <h2 id="enquiry-heading">Tell us about <em>your visit</em></h2>
      <p>Share your plans and our team can help with availability, dining or meditation timings.</p>
      <form className="contact-form" onSubmit={submit} onChange={() => setPrepared(false)}>
        <div className="contact-fields">
          <label>Full name <input name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
          <label>Email address <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
          <label>Enquiry type
            <select name="interest" defaultValue={params.get('interest') === 'dining' ? 'Dining' : 'Room availability'}>
              <option>Room availability</option><option>Dining</option><option>Meditation</option><option>General enquiry</option>
            </select>
          </label>
          <label>Preferred arrival <input name="date" type="date" min={today} /></label>
        </div>
        <label>Message <textarea name="message" required maxLength={1500} rows={4} placeholder="Tell us your dates, guest count or any preferences." /></label>
        <button className="contact-submit" type="submit">Continue on WhatsApp <span aria-hidden="true">↗</span></button>
        <p className="contact-form-note" role="status">{prepared ? 'Your enquiry is prepared. Please send it in WhatsApp to reach our team.' : 'Your message opens in WhatsApp for you to send.'}</p>
      </form>
    </section>
  )
}
