import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <section className="container not-found">
      <h1>Page not found</h1>
      <Link className="button" to="/">Back to home</Link>
    </section>
  )
}
