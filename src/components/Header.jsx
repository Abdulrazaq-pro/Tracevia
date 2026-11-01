import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const nav = [['Platform', '/#platform'], ['Demo', '/#demo'], ['Industries', '/#industries'], ['Technology', '/#aws'], ['Pricing', '/#pricing'], ['Team', '/#team'], ['Contact', '/#contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo light />
        <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex" aria-label="Main">
          {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-white">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href="/#access" className="hidden rounded-md bg-cyan px-4 py-2 text-sm font-semibold text-navy hover:bg-cyan-2 sm:inline-block">Request early access</a>
          <button className="rounded-md p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 lg:hidden" aria-label="Mobile">
          {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 text-slate-200">{l}</a>)}
          <a href="/#access" onClick={() => setOpen(false)} className="mt-3 block rounded-md bg-cyan px-4 py-2.5 text-center font-semibold text-navy">Request early access</a>
        </nav>
      )}
    </header>
  )
}
