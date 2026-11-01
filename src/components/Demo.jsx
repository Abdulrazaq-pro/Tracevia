import { useMemo, useState } from 'react'
import { Boxes, ShieldAlert, FileText, Sparkles, Search, X, Activity, ArrowRight } from 'lucide-react'
import { batches as seed, investigations, activity } from '../data/demo.js'

const tone = { Released: 'bg-emerald-50 text-emerald-700 ring-emerald-200', Investigating: 'bg-amber-50 text-amber-700 ring-amber-200', 'On hold': 'bg-red-50 text-red-700 ring-red-200' }
const Pill = ({ s }) => <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${tone[s]}`}>{s}</span>

const tabs = [['batches', 'Batches', Boxes], ['investigations', 'Investigations', ShieldAlert], ['documents', 'Documents', FileText], ['assistant', 'Assistant', Sparkles]]

const qa = [
  ['Which production batches used material from Supplier B?', (b) => {
    const hit = b.filter((x) => x.supplier.startsWith('Supplier B'))
    return { text: `${hit.length} batches used cocoa lots from Supplier B — Ogun Cocoa.`, rows: hit.map((x) => `${x.id} · ${x.product} · lots ${x.lots[0]} · ${x.status}`) }
  }],
  ['Which shipments contain lot RM-COC-0931?', (b) => {
    const hit = b.filter((x) => x.lots.includes('RM-COC-0931'))
    return { text: `Lot RM-COC-0931 went into ${hit.length} batches, shipped as ${hit.flatMap((x) => x.shipments).length} shipments.`, rows: hit.flatMap((x) => x.shipments.map((s) => `${s} ← ${x.id}`)) }
  }],
  ['Is there a recurring moisture issue on Line 2?', (b) => {
    const hit = b.filter((x) => x.line === 'Line 2' && x.inspection.startsWith('Moisture'))
    return { text: 'Moisture readings on Line 2 rose across the last three Chocolate Malt batches, and the two over limit share cocoa lot RM-COC-0931, whose COA reports 6.8% moisture. Review the lot before releasing further batches.', rows: hit.map((x) => `${x.id} · ${x.inspection}`) }
  }],
]

export default function Demo() {
  const [tab, setTab] = useState('batches')
  const [rows, setRows] = useState(seed)
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('All')
  const [open, setOpen] = useState(null)
  const [ask, setAsk] = useState(null)

  const list = useMemo(() => rows.filter((b) => (status === 'All' || b.status === status) && `${b.id} ${b.product} ${b.supplier} ${b.lots.join(' ')}`.toLowerCase().includes(q.toLowerCase())), [rows, q, status])
  const setBatchStatus = (id, s) => { setRows(rows.map((b) => (b.id === id ? { ...b, status: s } : b))); setOpen((o) => ({ ...o, status: s })) }
  const count = (s) => rows.filter((b) => b.status === s).length

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
        <span className="font-mono text-slate-500">app.tracevia.site / Ikeja Foods Plant</span>
        <span className="rounded border border-slate-300 px-1.5 py-0.5 text-slate-500">Sample Data</span>
      </div>
      <div className="grid md:grid-cols-[190px_1fr]">
        <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 md:flex-col md:border-r md:border-b-0" aria-label="Demo workspace">
          {tabs.map(([k, l, I]) => (
            <button key={k} onClick={() => setTab(k)} aria-current={tab === k} className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm ${tab === k ? 'bg-navy text-white' : 'text-slate-600 hover:bg-slate-100'}`}><I className="h-4 w-4" /> {l}</button>
          ))}
          <div className="mt-4 hidden border-t border-slate-200 pt-3 md:block">
            <div className="flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400"><Activity className="h-3 w-3" /> Activity</div>
            <ul className="mt-2 space-y-2 px-2">
              {activity.map(([t, a]) => <li key={a} className="text-[11px] leading-snug text-slate-600"><span className="font-mono text-slate-400">{t}</span><br />{a}</li>)}
            </ul>
          </div>
        </nav>

        <div className="min-w-0 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[['Batches this week', rows.length], ['On hold', count('On hold')], ['Investigating', count('Investigating')], ['Open investigations', investigations.filter((i) => i.step !== 'Closed').length]].map(([l, v]) => (
              <div key={l} className="rounded-lg border border-slate-200 p-3"><div className="text-[11px] text-slate-500">{l}</div><div className="font-display text-2xl">{v}</div></div>
            ))}
          </div>

          {tab === 'batches' && (
            <div className="mt-4">
              <div className="flex flex-col gap-2 sm:flex-row">
                <label className="relative flex-1"><span className="sr-only">Search batches</span>
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search batch, product, supplier or lot" className="w-full rounded-md border border-slate-300 py-2 pl-8 pr-3 text-sm outline-none focus:border-cyan" />
                </label>
                <label><span className="sr-only">Filter status</span>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                    {['All', 'Released', 'Investigating', 'On hold'].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="text-[11px] uppercase tracking-wider text-slate-400"><tr><th className="py-2">Batch</th><th>Product</th><th>Supplier</th><th>Date</th><th>Status</th></tr></thead>
                  <tbody>
                    {list.map((b) => (
                      <tr key={b.id} onClick={() => setOpen(b)} className="cursor-pointer border-t border-slate-100 hover:bg-slate-50">
                        <td className="py-2.5"><button className="font-mono text-xs font-semibold text-navy underline-offset-2 hover:underline" onClick={(e) => { e.stopPropagation(); setOpen(b) }}>{b.id}</button></td>
                        <td>{b.product}</td><td className="text-slate-600">{b.supplier}</td><td className="font-mono text-xs text-slate-500">{b.date}</td><td><Pill s={b.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {!list.length && <p className="py-8 text-center text-sm text-slate-500">No batches match that search.</p>}
              </div>
            </div>
          )}

          {tab === 'investigations' && (
            <ul className="mt-4 space-y-3">
              {investigations.map((i) => (
                <li key={i.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div><span className="font-mono text-xs text-slate-400">{i.id}</span> <span className="font-semibold">{i.title}</span></div>
                    <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${i.severity === 'High' ? 'bg-red-100 text-red-700' : i.severity === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'}`}>{i.severity}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-[11px]">
                    {['Contain', 'Root cause', 'Corrective action', 'Closed'].map((s, n, arr) => {
                      const done = arr.indexOf(i.step) >= n
                      return <span key={s} className="flex flex-1 flex-col gap-1"><span className={`h-1.5 rounded-full ${done ? 'bg-cyan' : 'bg-slate-200'}`} /><span className={done ? 'text-navy' : 'text-slate-400'}>{s}</span></span>
                    })}
                  </div>
                  <p className="mt-3 text-xs text-slate-500">Owner {i.owner} · opened {i.opened} · {i.batches} batch(es), {i.shipments} shipment(s) in scope</p>
                </li>
              ))}
            </ul>
          )}

          {tab === 'documents' && (
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-[11px] leading-relaxed text-slate-600">
                <div className="text-xs font-semibold text-navy">CERTIFICATE OF ANALYSIS</div>
                <div className="mt-1">Ogun Cocoa Processing — Cocoa powder, natural</div>
                <div className="mt-3 grid grid-cols-2 gap-y-1">
                  <span>Lot no.</span><mark className="bg-cyan/30">RM-COC-0931</mark>
                  <span>Manufactured</span><mark className="bg-cyan/30">2026-10-12</mark>
                  <span>Moisture</span><mark className="bg-amber/30">6.8 %</mark>
                  <span>Fat content</span><mark className="bg-cyan/30">11.2 %</mark>
                  <span>pH</span><mark className="bg-cyan/30">5.6</mark>
                  <span>Analyst</span><span>Q.C. Lab 2</span>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-4 text-sm">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Extracted fields</div>
                <dl className="mt-2 space-y-1.5">
                  {[['Lot', 'RM-COC-0931'], ['Supplier', 'Supplier B — Ogun Cocoa'], ['Moisture', '6.8% — above your 5.0% spec'], ['Linked batches', 'PB-2611-013, PB-2611-014']].map(([k, v]) => <div key={k} className="flex justify-between gap-3 border-b border-slate-100 pb-1.5"><dt className="text-slate-500">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
                </dl>
                <p className="mt-3 rounded-md bg-amber-50 p-2.5 text-xs text-amber-800">Moisture is above the incoming material spec. Two batches using this lot have inspection readings over limit.</p>
              </div>
            </div>
          )}

          {tab === 'assistant' && (
            <div className="mt-4">
              <div className="flex flex-wrap gap-2">
                {qa.map(([question], n) => <button key={question} onClick={() => setAsk(n)} className={`rounded-full border px-3 py-1.5 text-left text-xs ${ask === n ? 'border-navy bg-navy text-white' : 'border-slate-300 hover:border-navy'}`}>{question}</button>)}
              </div>
              <div className="mt-4 min-h-40 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
                {ask === null ? <p className="text-slate-500">Choose a question to see how the assistant answers with evidence from linked records.</p> : (() => {
                  const r = qa[ask][1](rows)
                  return <><div className="flex gap-2"><Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan" /><p>{r.text}</p></div>
                    <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Evidence</div>
                    <ul className="mt-1 space-y-1 font-mono text-xs text-slate-600">{r.rows.map((x) => <li key={x}>{x}</li>)}</ul></>
                })()}
              </div>
            </div>
          )}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy/60 p-4" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={`Batch ${open.id}`}>
          <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div><div className="font-mono text-xs text-slate-400">{open.id} · Sample Data</div><h3 className="font-display text-xl">{open.product}</h3></div>
              <button onClick={() => setOpen(null)} aria-label="Close" className="rounded p-1 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
              {open.lots.map((l) => <span key={l} className="rounded bg-slate-100 px-2 py-1">{l}</span>)}
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="rounded bg-navy px-2 py-1 text-white">{open.id}</span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              {open.shipments.map((s) => <span key={s} className="rounded bg-cyan/20 px-2 py-1">{s}</span>)}
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {[['Line', open.line], ['Produced', open.date], ['Quantity', `${open.qty.toLocaleString()} units`], ['Status', <Pill key="s" s={open.status} />], ['Latest inspection', open.inspection]].map(([k, v]) => <div key={k}><dt className="text-xs text-slate-500">{k}</dt><dd className="font-medium">{v}</dd></div>)}
            </dl>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Released', 'Investigating', 'On hold'].filter((s) => s !== open.status).map((s) => (
                <button key={s} onClick={() => setBatchStatus(open.id, s)} className={`rounded-md px-3 py-2 text-sm font-semibold ${s === 'On hold' ? 'bg-red-600 text-white' : s === 'Released' ? 'bg-emerald-600 text-white' : 'bg-amber text-navy'}`}>{s === 'Released' ? 'Release batch' : s === 'On hold' ? 'Place on hold' : 'Open investigation'}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
