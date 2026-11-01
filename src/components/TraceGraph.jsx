import { useState } from 'react'

// Hero lineage graph: click any node to trace it upstream to suppliers and downstream to shipments. Sample data.
const cols = ['Supplier', 'Material lot', 'Batch', 'Shipment']
const nodes = {
  s1: [0, 0, 'Ogun Cocoa'], s2: [0, 1, 'Kano Agro'], s3: [0, 2, 'Ibadan Starch'],
  l1: [1, 0, 'RM-COC-0931'], l4: [1, 1, 'RM-SUG-2208'], l2: [1, 2, 'RM-CRN-5521'], l3: [1, 3, 'RM-STA-3302'],
  b1: [2, 0, 'PB-2611-014'], b2: [2, 1, 'PB-2611-013'], b3: [2, 2, 'PB-2611-012'], b4: [2, 3, 'PB-2611-011'],
  h1: [3, 0, 'SH-7781'], h2: [3, 1, 'SH-7790'], h3: [3, 2, 'SH-7774'], h4: [3, 3, 'SH-7772'], h5: [3, 4, 'SH-7768'],
}
const edges = [['s1', 'l1'], ['s2', 'l4'], ['s2', 'l2'], ['s3', 'l3'], ['l1', 'b1'], ['l1', 'b2'], ['l4', 'b2'], ['l4', 'b3'], ['l2', 'b3'], ['l3', 'b4'], ['b1', 'h1'], ['b1', 'h2'], ['b2', 'h3'], ['b3', 'h4'], ['b4', 'h5']]

function reach(start) {
  const seen = new Set([start])
  for (const dir of [0, 1]) {
    const stack = [start]
    while (stack.length) {
      const n = stack.pop()
      for (const e of edges) if (e[dir] === n && !seen.has(e[1 - dir])) { seen.add(e[1 - dir]); stack.push(e[1 - dir]) }
    }
  }
  return seen
}

const W = 600, H = 360
const pos = (k) => { const [c, r] = nodes[k]; const count = Object.values(nodes).filter((n) => n[0] === c).length; return [70 + c * 153, 60 + (r + 0.5) * ((H - 80) / count)] }

export default function TraceGraph() {
  const [sel, setSel] = useState('l1')
  const hit = reach(sel)
  const ships = [...hit].filter((k) => k.startsWith('h')).length
  const batches = [...hit].filter((k) => k.startsWith('b')).length
  return (
    <div className="rounded-2xl border border-white/10 bg-navy-2/80 p-4 shadow-2xl shadow-cyan/5 sm:p-5">
      <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
        <span>trace / {nodes[sel][2]}</span>
        <span className="rounded border border-white/10 px-1.5 py-0.5">Sample data</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="group" aria-label="Product lineage graph">
        {cols.map((c, i) => <text key={c} x={70 + i * 153} y="22" textAnchor="middle" className="fill-slate-500 font-mono text-[11px] uppercase">{c}</text>)}
        {edges.map(([a, b]) => {
          const [x1, y1] = pos(a), [x2, y2] = pos(b), on = hit.has(a) && hit.has(b)
          return <path key={a + b} d={`M${x1},${y1} C${x1 + 70},${y1} ${x2 - 70},${y2} ${x2},${y2}`} fill="none" stroke={on ? '#22D3EE' : '#1E3A5F'} strokeWidth={on ? 2 : 1.2} className={on ? 'flow' : ''} />
        })}
        {Object.entries(nodes).map(([k, [, , label]]) => {
          const [x, y] = pos(k), on = hit.has(k), me = k === sel
          return (
            <g key={k} transform={`translate(${x},${y})`} onClick={() => setSel(k)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSel(k)} tabIndex={0} role="button" aria-pressed={me} aria-label={`Trace ${label}`} className="cursor-pointer outline-none">
              <rect x="-62" y="-13" width="124" height="26" rx="6" fill={me ? '#22D3EE' : on ? '#0E3B52' : '#0F2238'} stroke={on ? '#22D3EE' : '#24405F'} />
              <text textAnchor="middle" y="4" className={`font-mono text-[11px] ${me ? 'fill-navy font-semibold' : on ? 'fill-cyan-2' : 'fill-slate-400'}`}>{label}</text>
            </g>
          )
        })}
      </svg>
      <div className="mt-2 grid grid-cols-3 gap-2 text-center">
        {[['Linked records', hit.size - 1], ['Batches in scope', batches], ['Shipments in scope', ships]].map(([l, v]) => (
          <div key={l} className="rounded-lg bg-navy/70 px-2 py-2"><div className="font-display text-xl text-white">{v}</div><div className="text-[11px] text-slate-400">{l}</div></div>
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">Click any supplier, lot, batch or shipment to trace it.</p>
    </div>
  )
}
