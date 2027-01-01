import { Link } from 'react-router-dom'
import { booking } from '../../../data/resort'
import './FAQ.css'

const questions = [
  ['What rooms does Sneh Basera offer?', <>Choose a room overlooking the Ganga or a cottage tucked into the garden. <Link to="/rooms">Compare stays</Link></>],
  ['Can beginners join riverside meditation?', 'Beginners are welcome. Contact our team for meditation timings and guidance for your first session.'],
  ['How do I book a stay at Sneh Basera?', <>Send us your dates and guest count via <a href={booking} target="_blank" rel="noreferrer">Booking Enquiry</a> on WhatsApp to check availability.</>],
]

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-intro">
          <p className="faq-kicker">Before your stay</p>
          <h2 id="faq-heading">Frequently asked <em>questions</em></h2>
          <p>Helpful details for planning your time by the Ganga.</p>
          <Link to="/contact">Ask our team <span aria-hidden="true">↗</span></Link>
        </div>
        <div>
          {questions.map(([question, answer], index) => (
            <details key={question} name="faq">
              <summary>
                <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span>{question}</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
