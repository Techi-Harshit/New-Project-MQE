import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="container" style={{ paddingBlock: '5rem' }}>
      <h1>Page not found</h1>
      <Link className="button" to="/">Back to home</Link>
    </section>
  )
}
