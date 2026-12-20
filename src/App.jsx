import { Component, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import AppKit from './pages/AppKit.jsx'
import NotFound from './pages/NotFound.jsx'

class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed)
      return <div className="p-16 text-center">Something went wrong. Please refresh, or email <a className="underline" href="mailto:ademola@tracevia.shop">ademola@tracevia.shop</a>.</div>
    return this.props.children
  }
}

const titles = { '/': 'Tracevia — AI-assisted product traceability and quality investigations', '/privacy': 'Privacy Policy — Tracevia', '/terms': 'Terms of Service — Tracevia', '/app': 'Tracevia — Application Kit' }

function ScrollAndTitle() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = titles[pathname.replace(/(.)\/$/, '$1')] || 'Page not found — Tracevia'
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <ErrorBoundary>
      <ScrollAndTitle />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/app" element={<AppKit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ErrorBoundary>
  )
}
