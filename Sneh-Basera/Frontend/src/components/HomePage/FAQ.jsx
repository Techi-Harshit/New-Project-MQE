import { booking } from '../../data/resort'

const questions = [
  ['What rooms does Sneh Basera offer?', 'Choose a room overlooking the Ganga or a cottage tucked into the garden.'],
  ['Can beginners join riverside meditation?', 'Beginners are welcome. Contact our team for meditation timings and guidance for your first session.'],
  ['How do I book a stay at Sneh Basera?', <>Send us your dates and guest count via <a href={booking} target="_blank" rel="noreferrer">Booking Enquiry</a> on WhatsApp to check availability.</>],
]

export default function FAQ() {
  return (
    <section id="faq">
      <div className="container">
        <h3>Frequently Asked<br />Questions</h3>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question} name="faq">
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
