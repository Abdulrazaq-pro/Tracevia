import { useState } from 'react'
import { ArrowRight, GitBranch, ScanSearch, Siren, FileScan, MessageSquareText, Check, Mail, Upload, Link2, Search, ClipboardCheck, Wheat, Pill, Package, Cog } from 'lucide-react'
import Linkedin from '../components/LinkedinIcon.jsx'
import TraceGraph from '../components/TraceGraph.jsx'
import Demo from '../components/Demo.jsx'
import LeadForm from '../components/LeadForm.jsx'
import { site, pricing } from '../data/site.js'

const Eyebrow = ({ children, dark }) => <p className={`font-mono text-xs uppercase tracking-[0.2em] ${dark ? 'text-cyan' : 'text-cyan-700'}`}>{children}</p>

const features = [
  { icon: GitBranch, name: 'Product Traceability Engine', what: 'Links suppliers, raw-material lots, production batches, finished goods and shipments into one genealogy.', why: 'Trace any lot backward to its source or forward to every customer from a single search.', demo: ['RM-COC-0931', '→ PB-2611-013, PB-2611-014', '→ SH-7774, SH-7779, SH-7781, SH-7790'] },
  { icon: FileScan, name: 'Intelligent Document Processing', what: 'Reads certificates of analysis, production reports, supplier records and inspection sheets, and extracts lot numbers, dates and test results.', why: 'Paper and PDF records become searchable data attached to the right batch, without retyping.', demo: ['COA_OgunCocoa_Oct.pdf', 'lot: RM-COC-0931 · moisture: 6.8%', 'attached to 2 batches'] },
  { icon: ScanSearch, name: 'AI Quality Inspection Analysis', what: 'Reviews inspection results, defect notes and production records across batches to find patterns.', why: 'See that the same defect keeps appearing on one line, shift or supplier before it becomes a complaint.', demo: ['Line 2 · moisture trend ↑ 3 batches', 'common factor: cocoa lot RM-COC-0931', 'confidence: review recommended'] },
  { icon: Siren, name: 'Recall Impact Investigation', what: 'Starts from a suspect lot or batch and assembles the list of potentially affected batches, shipments and customers from your records.', why: 'Contain the right stock quickly and avoid recalling more than you need to.', demo: ['INV-031 · scope: 2 batches', '4 shipments · 3 distributors', 'step: contain → root cause'] },
  { icon: MessageSquareText, name: 'AI Quality Assistant', what: 'Answers plain-language questions such as "Which production batches used material from Supplier B?" using only your linked records.', why: 'Every answer lists the batches, documents and shipments it came from, so it can be checked.', demo: ['Q: batches using Supplier B material?', 'A: 4 batches — PB-2611-007, 010, 013, 014', 'evidence: 4 records, 1 COA'] },
]

const segments = [
  { icon: Wheat, name: 'Food & beverage and agro-processing', pain: 'A complaint about one product means hours searching which ingredient lots went into which batches.', use: 'Register incoming lots with their COAs, link them to batches, and trace complaints in one search.' },
  { icon: Pill, name: 'Pharmaceutical distributors', pain: 'Batch numbers, expiry dates and supplier documents live in separate systems and inboxes.', use: 'Keep supplier certificates attached to each batch received and see exactly which customers each batch went to.' },
  { icon: Package, name: 'Consumer goods manufacturers', pain: 'Packaging, ingredient and line issues repeat because inspection notes are never compared.', use: 'Let AI inspection analysis compare defects across lines, shifts and suppliers.' },
  { icon: Cog, name: 'Industrial components & wholesale', pain: 'Proving which supplier lot went into a failed part, or which customers received it, is slow and manual.', use: 'Link supplier lots to builds and outbound orders, then scope an issue before calling customers.' },
]

const aws = [
  ['Amazon S3', 'Stores uploaded production reports, certificates of analysis and inspection documents.'],
  ['Amazon Textract', 'Extracts lot numbers, dates and test results from scanned and PDF quality documents.'],
  ['Amazon Bedrock', 'Powers inspection pattern analysis and the AI Quality Assistant, grounded in linked records.'],
  ['Amazon DynamoDB', 'Holds supplier, lot, batch, inspection and shipment records and the links between them.'],
  ['AWS Lambda', 'Runs document processing, trace queries and investigation workflows.'],
  ['Amazon API Gateway', 'Exposes secure APIs between the Tracevia web app and backend services.'],
  ['Amazon Cognito', 'Handles user sign-in and role-based access for each customer workspace.'],
  ['Amazon EventBridge', 'Schedules recurring quality checks and triggers alerts on new results.'],
  ['Amazon SES', 'Sends investigation updates and quality alert emails.'],
  ['Amazon CloudWatch', 'Monitors application health, processing errors and performance.'],
]

const pipeline = [
  ['Collect', 'Documents & records', 'Amazon S3 · API Gateway', 'Uploads and batch data enter a secure workspace'],
  ['Extract', 'Structured fields', 'Amazon Textract · Lambda', 'Lot numbers, dates and results pulled from documents'],
  ['Link', 'Product genealogy', 'Amazon DynamoDB', 'Suppliers → lots → batches → shipments connected'],
  ['Analyse', 'Quality intelligence', 'Amazon Bedrock · EventBridge', 'Patterns, recall scope and grounded answers'],
  ['Act', 'Teams & alerts', 'Cognito · SES · CloudWatch', 'Role-based app access, alerts and monitoring'],
]

export default function Home() {
  const [feat, setFeat] = useState(0)
  const F = features[feat]
  return (
    <>
      {/* Hero */}
      <section className="grid-bg relative overflow-hidden bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:pt-24">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-[11px] text-cyan-2"><span className="h-1.5 w-1.5 rounded-full bg-amber" /> In development · early access open</span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">From raw materials to final delivery. <span className="text-cyan">Every connection matters.</span></h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">Tracevia brings production records, supplier information, quality inspections and shipment histories together, so manufacturers and distributors can trace products and investigate quality issues with AI-assisted analysis.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#access" className="inline-flex items-center gap-2 rounded-md bg-cyan px-5 py-3 font-semibold text-navy hover:bg-cyan-2">Request early access <ArrowRight className="h-4 w-4" /></a>
              <a href="#demo" className="rounded-md border border-white/20 px-5 py-3 font-semibold hover:border-white/50">Explore the demo</a>
            </div>
          </div>
          <div className="reveal" style={{ animationDelay: '.15s' }}><TraceGraph /></div>
        </div>
        <div className="border-t border-white/10 bg-navy-2/60">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 px-4 sm:px-6 md:grid-cols-4 md:divide-x">
            {[['Backward + forward', 'trace from any lot or batch'], ['Documents → data', 'AI extraction from COAs & reports'], ['Recall scope', 'affected batches & shipments listed'], ['Grounded answers', 'every AI answer cites records']].map(([a, b]) => (
              <div key={a} className="px-4 py-6"><div className="font-display font-semibold text-white">{a}</div><div className="text-sm text-slate-400">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem as an incident timeline */}
      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl"><Eyebrow>The problem</Eyebrow><h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">A customer reports a bad product. Now what?</h2>
            <p className="mt-4 text-slate-600">In most plants the answer sits across spreadsheets, paper certificates, ERP exports and WhatsApp threads. The same investigation looks very different depending on whether those records are linked.</p></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              ['Today, without linked records', 'border-slate-300 bg-white', 'text-slate-400', [['Day 1', 'QA searches production logs for the batch code on the complaint.'], ['Day 1–2', 'Someone finds the paper COA folder to check which ingredient lots were used.'], ['Day 2–3', 'Emails to warehouse and sales to work out where the batch shipped.'], ['Day 3+', 'Decision made on incomplete data — often recalling more stock than needed, or missing affected shipments.']]],
              ['With Tracevia', 'border-cyan bg-navy text-white', 'text-cyan', [['Minute 1', 'Search the batch code. Its lots, supplier COAs and inspections are already linked.'], ['Minute 5', 'Trace the suspect lot forward to every batch and shipment that used it.'], ['Minute 10', 'AI analysis shows whether the same issue appeared in earlier batches or on other lines.'], ['Same day', 'Open an investigation with scope, owner and corrective-action steps recorded.']]],
            ].map(([t, box, tc, steps]) => (
              <div key={t} className={`rounded-2xl border p-6 sm:p-8 ${box}`}>
                <h3 className="font-display text-xl font-semibold">{t}</h3>
                <ol className="mt-6 space-y-5 border-l border-current/20 pl-5">
                  {steps.map(([w, d]) => <li key={w} className="relative"><span className={`absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-current ${tc}`} /><div className={`font-mono text-xs ${tc}`}>{w}</div><p className="mt-1 text-sm opacity-90">{d}</p></li>)}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">Timelines are illustrative of a typical manual investigation and the intended Tracevia workflow.</p>
        </div>
      </section>

      {/* Features: selector + live panel */}
      <section id="platform" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>Platform</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">One connected record for quality, suppliers and shipments</h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-2" role="tablist" aria-label="Features">
              {features.map((f, i) => (
                <button key={f.name} role="tab" aria-selected={feat === i} onClick={() => setFeat(i)} className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition ${feat === i ? 'border-navy bg-navy text-white' : 'border-slate-200 hover:border-slate-400'}`}>
                  <f.icon className={`mt-0.5 h-5 w-5 shrink-0 ${feat === i ? 'text-cyan' : 'text-slate-500'}`} />
                  <div><div className="font-display font-semibold">{f.name}</div>{feat === i && <p className="mt-1 text-sm text-slate-300">{f.what}</p>}</div>
                </button>
              ))}
            </div>
            <div className="grid-bg flex flex-col justify-between rounded-2xl bg-navy p-6 text-white sm:p-8" role="tabpanel">
              <div>
                <div className="font-mono text-xs text-slate-400">{String(feat + 1).padStart(2, '0')} / {String(features.length).padStart(2, '0')}</div>
                <h3 className="mt-2 font-display text-2xl font-semibold">{F.name}</h3>
                <p className="mt-3 text-slate-300">{F.why}</p>
              </div>
              <div className="mt-8 rounded-xl border border-white/10 bg-navy-2 p-4 font-mono text-sm">
                {F.demo.map((l, i) => <div key={l} className={i === 0 ? 'text-cyan-2' : 'mt-1 text-slate-300'}>{l}</div>)}
                <div className="mt-3 text-[10px] uppercase tracking-wider text-slate-500">Sample data</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-200 bg-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Four steps from scattered records to a traced answer</h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {[[Upload, 'Bring in records', 'Upload supplier COAs, production reports and inspection sheets, or import batch and shipment lists.'], [Link2, 'Link the chain', 'Tracevia extracts key fields and connects each lot to the batches and shipments it belongs to.'], [Search, 'Trace and analyse', 'Search any code to trace it both ways. AI highlights recurring defects and suspicious lots.'], [ClipboardCheck, 'Investigate and act', 'Open an investigation with scope, owner and status, and keep every decision on record.']].map(([I, t, d], n) => (
              <li key={t} className="relative rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between"><I className="h-5 w-5 text-cyan-700" /><span className="font-mono text-xs text-slate-400">0{n + 1}</span></div>
                <h3 className="mt-4 font-display font-semibold">{t}</h3><p className="mt-2 text-sm text-slate-600">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><Eyebrow>Interactive demo</Eyebrow><h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Walk through a moisture investigation</h2>
              <p className="mt-3 max-w-2xl text-slate-600">Search and filter batches, open a batch to see its genealogy and change its status, follow investigations, inspect an extracted certificate, and ask the assistant. All records are fictional sample data.</p></div>
          </div>
          <div className="mt-10"><Demo /></div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow dark>Who it's for</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">Built for teams who answer "where did this go?"</h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-2">
            {segments.map((s) => (
              <div key={s.name} className="bg-navy p-6 sm:p-8">
                <s.icon className="h-6 w-6 text-cyan" />
                <h3 className="mt-4 font-display text-xl font-semibold">{s.name}</h3>
                <p className="mt-3 text-sm text-slate-400"><span className="text-amber">Problem · </span>{s.pain}</p>
                <p className="mt-2 text-sm text-slate-300"><span className="text-cyan">With Tracevia · </span>{s.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AWS */}
      <section id="aws" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>Technology</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">How We Use Amazon Web Services</h2>
          <p className="mt-4 max-w-3xl text-slate-600">Tracevia's proposed architecture is serverless on AWS: quality documents land in Amazon S3, Amazon Textract turns them into structured fields, Amazon DynamoDB stores the links between suppliers, lots, batches and shipments, and Amazon Bedrock analyses those linked records to surface defect patterns and answer questions with cited evidence.</p>
          <div className="mt-10 grid gap-3 md:grid-cols-5">
            {pipeline.map(([step, title, svc, d], i) => (
              <div key={step} className="relative rounded-xl border border-slate-200 p-4">
                <div className="font-mono text-[11px] text-cyan-700">0{i + 1} · {step}</div>
                <div className="mt-2 font-display font-semibold">{title}</div>
                <div className="mt-2 rounded bg-navy px-2 py-1 font-mono text-[11px] text-cyan-2">{svc}</div>
                <p className="mt-2 text-xs text-slate-600">{d}</p>
                {i < 4 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white text-slate-400 md:block" />}
              </div>
            ))}
          </div>
          <ul className="mt-10 grid gap-x-10 gap-y-3 text-sm md:grid-cols-2">
            {aws.map(([n, d]) => <li key={n} className="border-b border-slate-100 pb-3"><span className="font-semibold">{n}:</span> <span className="text-slate-600">{d}</span></li>)}
          </ul>
        </div>
      </section>

      {/* Early access */}
      <section id="access" className="bg-mist py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>Progress & early access</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Help shape the first release</h2>
            <p className="mt-4 text-slate-600">Tracevia was founded in 2026 and the first version is being built now. The initial release focuses on the essentials quality teams asked for first.</p>
            <ul className="mt-6 space-y-3 text-sm">
              {['Supplier directory and batch registry', 'Production records and document uploads', 'Traceability search, backward and forward', 'AI-assisted quality summaries'].map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" />{x}</li>)}
            </ul>
            <p className="mt-6 text-sm text-slate-600">Early-access teams get a guided setup with their own records and direct input into the roadmap, including barcode/QR scanning and ERP integrations.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <LeadForm kind="Early access" cta="Request early access" fields={[
              ['name', 'Full name', 'text', null, true], ['email', 'Business email', 'email', null, true], ['company', 'Company', 'text', null, true],
              ['size', 'Company size', 'select', ['1–10', '11–50', '51–200', '201–1,000', '1,000+'], true],
              ['useCase', 'Primary use case', 'select', ['Batch and lot traceability', 'Recall readiness', 'Supplier document management', 'Inspection and defect analysis', 'Other'], true],
              ['message', 'Message', 'textarea'],
            ]} />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Simple monthly plans</h2>
          <p className="mt-3 text-slate-600">Prices in Nigerian naira, billed monthly. Plans become available at launch; early-access teams can request onboarding now.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pricing.map((p) => (
              <div key={p.name} className={`flex flex-col rounded-2xl border p-6 ${p.featured ? 'border-navy bg-navy text-white' : 'border-slate-200'}`}>
                <div className="flex items-center justify-between"><h3 className="font-display text-lg font-semibold">{p.name}</h3>{p.featured && <span className="rounded-full bg-cyan px-2 py-0.5 text-[11px] font-semibold text-navy">Most teams</span>}</div>
                <p className={`mt-1 text-sm ${p.featured ? 'text-slate-300' : 'text-slate-500'}`}>{p.for}</p>
                <div className="mt-5"><span className="font-display text-4xl font-semibold">{p.price}</span><span className={p.featured ? 'text-slate-400' : 'text-slate-500'}> / month</span></div>
                <ul className="mt-6 flex-1 space-y-2 text-sm">{p.items.map((x) => <li key={x} className="flex gap-2"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? 'text-cyan' : 'text-cyan-700'}`} />{x}</li>)}</ul>
                <a href="#access" className={`mt-6 rounded-md px-4 py-2.5 text-center text-sm font-semibold ${p.featured ? 'bg-cyan text-navy hover:bg-cyan-2' : 'border border-slate-300 hover:border-navy'}`}>Request early access</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="border-t border-slate-200 bg-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>Team</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">The Team Behind Tracevia</h2>
          <div className="mt-10 flex max-w-2xl flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:p-8">
            <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-navy font-display text-2xl font-semibold text-cyan" aria-hidden="true">MA</div>
            <div>
              <h3 className="font-display text-xl font-semibold">{site.founder.name}</h3>
              <p className="text-sm text-cyan-700">{site.founder.title}</p>
              <p className="mt-3 text-sm text-slate-600">{site.founder.bio}</p>
              <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline"><Linkedin className="h-4 w-4" /> LinkedIn profile</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Talk to the founding team</h2>
            <p className="mt-4 text-slate-600">Questions about traceability for your plant or warehouse, partnerships, or the product roadmap.</p>
            <div className="mt-6 space-y-3 text-sm">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 font-semibold hover:underline"><Mail className="h-4 w-4" /> {site.email}</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold hover:underline"><Linkedin className="h-4 w-4" /> linkedin.com/company/trac-evia</a>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6 sm:p-8">
            <LeadForm kind="Contact" cta="Send message" fields={[
              ['name', 'Full name', 'text', null, true], ['email', 'Business email', 'email', null, true], ['company', 'Company', 'text'],
              ['topic', 'Inquiry type', 'select', ['Product demo', 'Early access', 'Partnership', 'Press', 'Other'], true],
              ['message', 'Message', 'textarea', null, true],
            ]} />
          </div>
        </div>
      </section>
    </>
  )
}
