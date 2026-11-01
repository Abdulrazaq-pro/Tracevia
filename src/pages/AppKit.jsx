import { useState } from 'react'
import { Copy, Check, Download, AlertTriangle } from 'lucide-react'
import { Mark } from '../components/Logo.jsx'
import { site } from '../data/site.js'
import { linkedin } from '../data/linkedin.js'
import { answers, assumed, businessDetails, q9, longDescription } from '../data/awsActivate.js'

function CopyBtn({ text }) {
  const [done, setDone] = useState(false)
  return (
    <button onClick={async () => { try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500) } catch { /* clipboard blocked */ } }}
      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-ink/15 bg-white px-2 py-1 text-xs font-semibold hover:border-ink" aria-label="Copy">
      {done ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {done ? 'Copied' : 'Copy'}
    </button>
  )
}

const Card = ({ title, children, id }) => (
  <section id={id} className="scroll-mt-20 rounded-2xl border border-ink/10 bg-white p-5 sm:p-7">
    <h2 className="font-serif text-2xl">{title}</h2>
    <div className="mt-5">{children}</div>
  </section>
)

const Row = ({ label, value }) => (
  <div className="flex items-start justify-between gap-3 border-t border-ink/5 py-2.5 text-sm first:border-0">
    <div className="min-w-0"><div className="text-xs text-mute">{label}</div><div className="break-words font-medium">{value}</div></div>
    <CopyBtn text={value} />
  </div>
)

const btn = 'inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-semibold hover:border-ink'

export default function AppKit() {
  const allAnswers = answers.map((x) => `${x.q}: ${x.a.join(', ')}`).join('\n')
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6">
      <header>
        <span className="text-xs font-semibold uppercase tracking-wider text-stamp">Internal · not linked from the site</span>
        <h1 className="mt-2 font-serif text-4xl">Tracevia application kit</h1>
        <p className="mt-2 text-mute">Brand assets, LinkedIn company profile and AWS Activate answers — everything needed to complete the application in one place.</p>
        <nav className="mt-4 flex flex-wrap gap-2 text-sm">
          {[['Company', '#company'], ['Brand', '#brand'], ['LinkedIn', '#linkedin'], ['AWS Activate', '#aws'], ['To verify', '#verify']].map(([l, h]) => <a key={h} href={h} className="rounded-full bg-paper-2 px-3 py-1 font-medium">{l}</a>)}
        </nav>
      </header>

      <Card id="verify" title="Check before submitting">
        <ul className="space-y-2 text-sm">
          {assumed.map((a) => <li key={a} className="flex gap-2"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />{a}</li>)}
        </ul>
      </Card>

      <Card id="company" title="Company record">
        {[['Company name', site.name], ['Website', site.url], ['Business email', site.email], ['Founder', `${site.founder.name} — ${site.founder.title}`], ['Founder LinkedIn', site.founder.linkedin], ['Company LinkedIn', site.linkedin], ['Founded', site.founded], ['Product stage', site.stage], ['Tagline', site.tagline], ['Positioning statement', site.positioning]].map(([l, v]) => <Row key={l} label={l} value={v} />)}
        <div className="mt-4 rounded-xl bg-paper/60 p-4">
          <div className="mb-2 flex items-center justify-between"><span className="text-xs text-mute">Business description for AWS / HubSpot forms ({longDescription.length} characters)</span><CopyBtn text={longDescription} /></div>
          <p className="whitespace-pre-line text-sm">{longDescription}</p>
        </div>
      </Card>

      <Card id="brand" title="Logo and banner">
        <div className="grid gap-6 md:grid-cols-[200px_1fr]">
          <div>
            <div className="grid aspect-square place-items-center rounded-xl bg-paper p-6"><Mark className="h-full w-full" /></div>
            <div className="mt-3 flex flex-wrap gap-2">
              <a className={btn} href="/assets/logo.svg" download="tracevia-logo.svg"><Download className="h-3.5 w-3.5" /> SVG</a>
              <a className={btn} href="/assets/logo-400.png" download="tracevia-logo-400.png"><Download className="h-3.5 w-3.5" /> PNG 400×400</a>
            </div>
            <p className="mt-2 text-xs text-mute">Use the 400×400 PNG as the LinkedIn logo.</p>
          </div>
          <div className="min-w-0">
            <img src="/assets/linkedin-banner.png" alt="Tracevia LinkedIn banner" className="w-full rounded-xl border border-ink/10" width="1584" height="396" />
            <div className="mt-3 flex flex-wrap gap-2">
              <a className={btn} href="/assets/linkedin-banner.svg" download="tracevia-linkedin-banner.svg"><Download className="h-3.5 w-3.5" /> SVG</a>
              <a className={btn} href="/assets/linkedin-banner.png" download="tracevia-linkedin-banner.png"><Download className="h-3.5 w-3.5" /> PNG 1584×396</a>
            </div>
            <p className="mt-2 text-xs text-mute">1584 × 396 px. Left third kept clear for LinkedIn's logo overlay. Colours: Navy #0A1A2F · Cyan #22D3EE · Slate #64748B · Amber #F59E0B · White. Fonts: Space Grotesk (display), Inter (text), JetBrains Mono (data).</p>
          </div>
        </div>
      </Card>

      <Card id="linkedin" title="LinkedIn company profile">
        {linkedin.fields.map(([l, v]) => <Row key={l} label={l} value={v} />)}
        <Row label={`Tagline (${linkedin.tagline.length}/120 characters)`} value={linkedin.tagline} />
        <div className="mt-4 rounded-xl bg-paper/60 p-4">
          <div className="mb-2 flex items-center justify-between"><span className="text-xs text-mute">Overview ({linkedin.overview.length}/2,000 characters)</span><CopyBtn text={linkedin.overview} /></div>
          <p className="whitespace-pre-line text-sm">{linkedin.overview}</p>
        </div>
        <div className="mt-4 rounded-xl bg-paper/60 p-4">
          <div className="mb-2 flex items-center justify-between"><span className="text-xs text-mute">Specialties ({linkedin.specialties.length}/20)</span><CopyBtn text={linkedin.specialties.join(', ')} /></div>
          <div className="flex flex-wrap gap-1.5">{linkedin.specialties.map((s) => <span key={s} className="rounded-full bg-white px-2.5 py-1 text-xs">{s}</span>)}</div>
        </div>
      </Card>

      <Card id="aws" title="AWS Activate application">
        <h3 className="font-semibold">Business details used</h3>
        <dl className="mt-2 grid gap-x-6 text-sm sm:grid-cols-[220px_1fr]">
          {businessDetails.map(([k, v]) => <div key={k} className="contents"><dt className="border-t border-ink/5 py-2 text-mute">{k}</dt><dd className="border-t border-ink/5 py-2">{v}</dd></div>)}
        </dl>
        <div className="mt-8 flex items-center justify-between"><h3 className="font-semibold">Answers Q1–Q14</h3><CopyBtn text={allAnswers} /></div>
        <ol className="mt-3 space-y-3">
          {answers.map((x) => (
            <li key={x.q} className="rounded-xl border border-ink/10 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="font-semibold">{x.q} {x.assumed && <span className="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[11px] text-amber-800">assumed</span>}</div>
                <CopyBtn text={x.a.join(x.a.length > 3 ? '\n' : ', ')} />
              </div>
              {x.a.length > 1
                ? <div className="mt-2 flex flex-wrap gap-1.5">{x.a.map((a) => <span key={a} className="rounded-full bg-ink px-2.5 py-1 text-xs text-paper">{a}</span>)}</div>
                : <p className="mt-2 text-sm font-medium">{x.a[0]}</p>}
              {x.count && <p className="mt-1 text-xs text-mute">{q9.length} characters (limit 30–250)</p>}
              <p className="mt-2 text-xs text-mute">Why: {x.why}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-mute">Company record for consistency: {site.name} · {site.url} · {site.email} · founded {site.founded} · founder {site.founder.name} · stage "{site.stage}".</p>
      </Card>
    </div>
  )
}
