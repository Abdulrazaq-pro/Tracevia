import { Link } from 'react-router-dom'
import Linkedin from './LinkedinIcon.jsx'
import Logo from './Logo.jsx'
import { site } from '../data/site.js'

export default function Footer() {
  const cols = [
    ['Product', [['Platform', '/#platform'], ['Interactive demo', '/#demo'], ['Pricing', '/#pricing']]],
    ['Company', [['Industries', '/#industries'], ['Technology', '/#aws'], ['Team', '/#team'], ['Contact', '/#contact']]],
    ['Legal', [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms']]],
  ]
  return (
    <footer className="bg-navy text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm">AI-assisted product traceability and quality investigations for manufacturers and distributors.</p>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"><Linkedin className="h-4 w-4" /> Tracevia on LinkedIn</a>
        </div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500">{h}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map(([l, to]) => <li key={l}>{to.startsWith('/#') ? <a href={to} className="hover:text-white">{l}</a> : <Link to={to} className="hover:text-white">{l}</Link>}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs">© 2026 Tracevia · <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></div>
    </footer>
  )
}
