import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const db = new DatabaseSync(path.join(__dirname, 'alshifa.db'))

db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    department TEXT NOT NULL,
    appointment_date TEXT NOT NULL,
    notes TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS donations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    donor_name TEXT,
    donor_email TEXT,
    donor_phone TEXT,
    amount INTEGER NOT NULL,
    purpose TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS doctors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    specialty TEXT NOT NULL,
    experience TEXT,
    rating REAL DEFAULT 4.8,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS departments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`)

const doctorCount = db.prepare('SELECT COUNT(*) as c FROM doctors').get().c
if (doctorCount === 0) {
  const insert = db.prepare('INSERT INTO doctors (name, specialty, experience, rating) VALUES (?, ?, ?, ?)')
  const docs = [
    ['Dr. Ahmed Khan', 'Cardiologist', '15+ years', 4.9],
    ['Dr. Fatima Ali', 'Neurologist', '12+ years', 4.8],
    ['Dr. Rahul Sharma', 'Orthopaedic', '20+ years', 5.0],
    ['Dr. Priya Verma', 'Gynaecologist', '10+ years', 4.9],
    ['Dr. Mohammed Iqbal', 'Paediatrician', '18+ years', 4.9],
    ['Dr. Sara Khan', 'Dermatologist', '8+ years', 4.7],
    ['Dr. Vikram Singh', 'Neurosurgeon', '25+ years', 5.0],
    ['Dr. Aisha Begum', 'Nephrologist', '14+ years', 4.8],
  ]
  for (const d of docs) insert.run(...d)
}

const deptCount = db.prepare('SELECT COUNT(*) as c FROM departments').get().c
if (deptCount === 0) {
  const insert = db.prepare('INSERT INTO departments (name, description) VALUES (?, ?)')
  const list = [
    ['General Medicine', 'Primary care and internal medicine consultations'],
    ['Cardiology', 'Heart and cardiovascular care'],
    ['Neurology', 'Brain, spinal cord and nervous system disorders'],
    ['Orthopaedics', 'Musculoskeletal injuries and joint care'],
    ['Gynaecology', 'Womens health, obstetrics and reproductive care'],
    ['Paediatrics', 'Healthcare for infants, children, and adolescents'],
    ['Dermatology', 'Skin, hair and nail conditions'],
    ['E.N.T', 'Ear, nose and throat specialty'],
    ['Ophthalmology', 'Eye care and surgery'],
    ['Dental', 'Oral health and dental procedures'],
    ['Psychiatry', 'Mental health consultation and therapy'],
    ['Nephrology', 'Kidney care including dialysis'],
    ['Urology', 'Urinary tract and male reproductive system'],
    ['Pulmonology', 'Lung and respiratory conditions'],
  ]
  for (const [name, desc] of list) insert.run(name, desc)
}

export default db
