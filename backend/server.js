import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import db from './db.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173'], credentials: true }))
app.use(express.json({ limit: '1mb' }))

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { ok: false, error: 'Too many requests. Please try again later.' },
})

const isEmail = (s) => typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
const isPhone = (s) => typeof s === 'string' && /^[+\d][\d\s\-()]{6,}$/.test(s)

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'alshifa-api', time: new Date().toISOString() })
})

app.get('/api/stats', (req, res) => {
  const [{ doctors }] = [db.prepare('SELECT COUNT(*) as doctors FROM doctors').get()]
  const [{ departments }] = [db.prepare('SELECT COUNT(*) as departments FROM departments').get()]
  const [{ appointments }] = [db.prepare('SELECT COUNT(*) as appointments FROM appointments').get()]
  res.json({
    ok: true,
    data: {
      doctors,
      departments,
      appointments,
      patientsServed: '2M+',
      qualifiedStaff: '342+',
      yearsOfService: '30+',
    },
  })
})

app.get('/api/doctors', (req, res) => {
  const rows = db.prepare('SELECT * FROM doctors ORDER BY rating DESC, name').all()
  res.json({ ok: true, data: rows })
})

app.get('/api/departments', (req, res) => {
  const rows = db.prepare('SELECT * FROM departments ORDER BY name').all()
  res.json({ ok: true, data: rows })
})

app.post('/api/contact', formLimiter, (req, res) => {
  const { name, email, phone, subject, message } = req.body || {}
  if (!name || !isEmail(email) || !message) {
    return res.status(400).json({ ok: false, error: 'name, valid email and message are required' })
  }
  const result = db.prepare(
    'INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)'
  ).run(name.trim(), email.trim(), phone || null, subject || null, message.trim())
  console.log(`[contact] #${Number(result.lastInsertRowid)} from ${email}`)
  res.json({ ok: true, id: Number(result.lastInsertRowid), message: 'Thank you, we will respond within 24 hours.' })
})

app.post('/api/appointments', formLimiter, (req, res) => {
  const { name, email, phone, department, date, message } = req.body || {}
  if (!name || !isEmail(email) || !isPhone(phone) || !department || !date) {
    return res.status(400).json({
      ok: false,
      error: 'name, valid email, valid phone, department and date are required',
    })
  }
  const result = db.prepare(
    'INSERT INTO appointments (name, email, phone, department, appointment_date, notes) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(name.trim(), email.trim(), phone.trim(), department, date, message || null)
  console.log(`[appointment] #${Number(result.lastInsertRowid)} ${name} - ${department} on ${date}`)
  res.json({
    ok: true,
    id: Number(result.lastInsertRowid),
    message: 'Appointment booked. We will contact you shortly to confirm.',
  })
})

app.post('/api/subscribe', formLimiter, (req, res) => {
  const { email } = req.body || {}
  if (!isEmail(email)) return res.status(400).json({ ok: false, error: 'valid email required' })
  try {
    const result = db.prepare('INSERT INTO subscribers (email) VALUES (?)').run(email.trim())
    console.log(`[subscriber] #${Number(result.lastInsertRowid)} ${email}`)
    res.json({ ok: true, message: 'Subscribed successfully.' })
  } catch (e) {
    if (e.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.json({ ok: true, message: 'You are already subscribed.' })
    }
    throw e
  }
})

app.post('/api/donate', formLimiter, (req, res) => {
  const { name, email, phone, amount, purpose } = req.body || {}
  const amt = Number(amount)
  if (!Number.isFinite(amt) || amt < 1) {
    return res.status(400).json({ ok: false, error: 'amount must be a positive number' })
  }
  const result = db.prepare(
    'INSERT INTO donations (donor_name, donor_email, donor_phone, amount, purpose) VALUES (?, ?, ?, ?, ?)'
  ).run(name || null, email || null, phone || null, amt, purpose || null)
  console.log(`[donation] #${Number(result.lastInsertRowid)} amount=${amt}`)
  res.json({
    ok: true,
    id: Number(result.lastInsertRowid),
    message: 'Thank you for your generous contribution. We will reach out with payment details.',
  })
})

app.get('/api/admin/contacts', (req, res) => {
  res.json({ ok: true, data: db.prepare('SELECT * FROM contacts ORDER BY created_at DESC LIMIT 100').all() })
})
app.get('/api/admin/appointments', (req, res) => {
  res.json({ ok: true, data: db.prepare('SELECT * FROM appointments ORDER BY created_at DESC LIMIT 100').all() })
})
app.get('/api/admin/subscribers', (req, res) => {
  res.json({ ok: true, data: db.prepare('SELECT * FROM subscribers ORDER BY created_at DESC LIMIT 100').all() })
})
app.get('/api/admin/donations', (req, res) => {
  res.json({ ok: true, data: db.prepare('SELECT * FROM donations ORDER BY created_at DESC LIMIT 100').all() })
})

app.use((err, req, res, next) => {
  console.error('[server error]', err)
  res.status(500).json({ ok: false, error: 'Internal server error' })
})

app.use((req, res) => res.status(404).json({ ok: false, error: 'Not found' }))

app.listen(PORT, () => {
  console.log(`Alshifa API listening on http://localhost:${PORT}`)
  console.log(`Health check: http://localhost:${PORT}/api/health`)
})
