import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid-bg bg-navy px-4 py-32 text-center text-white">
      <p className="font-mono text-sm text-cyan">404 · trace not found</p>
      <h1 className="mt-3 font-display text-4xl font-semibold">This page isn't linked to anything</h1>
      <Link to="/" className="mt-8 inline-block rounded-md bg-cyan px-5 py-3 font-semibold text-navy">Back to home</Link>
    </div>
  )
}
