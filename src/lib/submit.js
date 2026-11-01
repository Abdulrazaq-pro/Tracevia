const endpoint = import.meta.env.VITE_FORM_ENDPOINT

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

// Posts JSON to the configured endpoint. Throws when unconfigured or when the endpoint rejects the request.
export async function submitForm(payload) {
  if (!endpoint) throw new Error('not-configured')
  const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
  if (!res.ok) throw new Error('failed')
}
