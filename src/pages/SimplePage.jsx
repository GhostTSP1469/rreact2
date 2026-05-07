import { Link } from 'react-router-dom'

export default function SimplePage({ title, text }) {
  return (
    <main className="simple-page">
      <Link className="brand brand-dark" to="/">
        <span>TOTC</span>
      </Link>
      <h1>{title}</h1>
      <p>{text}</p>
      <Link className="btn btn-primary" to="/">
        Back to home
      </Link>
    </main>
  )
}
