import { Link } from 'react-router-dom'

// Mark: a lot node branching into two downstream nodes — one trace, every connection.
export function Mark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#0A1A2F" />
      <path d="M11 20h7c3 0 4-8 8-8h3M18 20c3 0 4 8 8 8h3" fill="none" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="11" cy="20" r="3.6" fill="#22D3EE" />
      <circle cx="29.5" cy="12" r="3" fill="#E2E8F0" />
      <circle cx="29.5" cy="28" r="3" fill="#F59E0B" />
    </svg>
  )
}

export default function Logo({ light }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Tracevia home">
      <Mark />
      <span className={`font-display text-lg font-semibold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>Tracevia</span>
    </Link>
  )
}
