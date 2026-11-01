import { useState } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { isEmail, submitForm } from '../lib/submit.js'
import { site } from '../data/site.js'

const input = 'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-cyan'

// fields: [name, label, type, options?, required?]
export default function LeadForm({ kind, fields, cta }) {
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')

  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value })

  async function onSubmit(e) {
    e.preventDefault()
    const errs = {}
    for (const [k, label, type, , required] of fields) {
      const v = (values[k] || '').trim()
      if (required && !v) errs[k] = `${label} is required`
      else if (type === 'email' && v && !isEmail(v)) errs[k] = 'Enter a valid email address'
    }
    setErrors(errs)
    if (Object.keys(errs).length) return
    setState('loading')
    try {
      await submitForm({ form: kind, ...values })
      setState('done')
      setValues({})
    } catch (err) {
      setState(err.message === 'not-configured' ? 'unconfigured' : 'error')
    }
  }

  if (state === 'done')
    return (
      <div className="flex items-start gap-3 rounded-xl bg-emerald-50 p-5 text-emerald-900" role="status">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> <p>Thanks — your message was received. We'll reply to the email you provided.</p>
      </div>
    )

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      {fields.map(([k, label, type, options, required]) => (
        <label key={k} className={`text-sm font-medium ${type === 'textarea' ? 'sm:col-span-2' : ''}`}>
          {label}{required && <span className="text-red-600"> *</span>}
          {type === 'select' ? (
            <select className={input} value={values[k] || ''} onChange={set(k)} aria-invalid={!!errors[k]}>
              <option value="">Select…</option>
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : type === 'textarea' ? (
            <textarea rows={4} className={input} value={values[k] || ''} onChange={set(k)} aria-invalid={!!errors[k]} />
          ) : (
            <input type={type} className={input} value={values[k] || ''} onChange={set(k)} aria-invalid={!!errors[k]} autoComplete={type === 'email' ? 'email' : undefined} />
          )}
          {errors[k] && <span className="mt-1 block text-xs text-red-700">{errors[k]}</span>}
        </label>
      ))}
      {(state === 'error' || state === 'unconfigured') && (
        <div className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800 sm:col-span-2" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            {state === 'unconfigured' ? 'Online submissions are not switched on yet.' : 'We could not send your message.'} Please email{' '}
            <a className="font-semibold underline" href={`mailto:${site.email}?subject=${encodeURIComponent('Tracevia — ' + kind)}`}>{site.email}</a> instead.
          </span>
        </div>
      )}
      <div className="sm:col-span-2">
        <button disabled={state === 'loading'} className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:brightness-95 disabled:opacity-60">
          {state === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />} {cta}
        </button>
      </div>
    </form>
  )
}
