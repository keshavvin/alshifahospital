const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  let body
  try { body = await res.json() } catch { body = {} }
  if (!res.ok || body.ok === false) {
    throw new Error(body.error || `Request failed (${res.status})`)
  }
  return body
}

export const api = {
  health: () => request('/health'),
  stats: () => request('/stats'),
  doctors: () => request('/doctors'),
  departments: () => request('/departments'),
  contact: (data) => request('/contact', { method: 'POST', body: JSON.stringify(data) }),
  appointment: (data) => request('/appointments', { method: 'POST', body: JSON.stringify(data) }),
  subscribe: (email) => request('/subscribe', { method: 'POST', body: JSON.stringify({ email }) }),
  donate: (data) => request('/donate', { method: 'POST', body: JSON.stringify(data) }),
}
