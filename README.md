# Alshifa Multispeciality Hospital - React Website

A beautiful, fully responsive React website for Alshifa Multispeciality Hospital, Jamia Nagar, New Delhi.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations powered by **Framer Motion**
- Modern UI with Tailwind CSS
- 11+ pages (Home, About, Services, Specialities, Doctors, Insurance, Patients, Careers, Donations, Contact, Appointment booking, 404)
- Animated hero section with floating elements
- Counter animations for stats
- Auto-rotating testimonials carousel
- Doctor cards with hover social overlay
- Custom SVG doctor avatars (no external images)
- Contact form with success state
- Online appointment booking
- Quick-donate widget
- Newsletter subscription
- Sticky navbar with dropdown menus
- Mobile hamburger menu with collapsible submenus
- Floating Scroll-to-Top button
- Beautiful animated gradient backgrounds and blob effects

## Tech Stack

- **React 18** + **Vite**
- **React Router DOM** for routing
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Icons** for icon library

## Getting Started

The project is a monorepo with a React frontend (`/`) and an Express + SQLite backend (`/backend`).

### Run both frontend and backend

Open **two terminals**:

```bash
# Terminal 1 — Frontend (Vite dev server, port 3000)
npm install
npm run dev

# Terminal 2 — Backend (Express + node:sqlite, port 5000)
cd backend
npm install
npm start
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5000/api/health](http://localhost:5000/api/health)

### Build for production

```bash
npm run build        # frontend bundle -> /dist
```

## Backend API

All endpoints return JSON. Body parsing is JSON (`Content-Type: application/json`).

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Liveness check |
| GET | `/api/stats` | Aggregate counts (doctors, depts, etc.) |
| GET | `/api/doctors` | List doctors (seeded) |
| GET | `/api/departments` | List departments (seeded) |
| POST | `/api/contact` | Contact form submission |
| POST | `/api/appointments` | Book an appointment |
| POST | `/api/subscribe` | Newsletter subscribe |
| POST | `/api/donate` | Record donation intent |
| GET | `/api/admin/contacts` | Last 100 contacts |
| GET | `/api/admin/appointments` | Last 100 appointments |
| GET | `/api/admin/subscribers` | Last 100 subscribers |
| GET | `/api/admin/donations` | Last 100 donations |

Storage: a single SQLite file at `backend/alshifa.db` (created on first run).
Backend uses Node's built-in `node:sqlite` (Node 22.5+) — **no native compile required**.

## Project Structure

```
alshifahospital/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Specialities.jsx
│   │   ├── Stats.jsx
│   │   ├── Doctors.jsx
│   │   ├── Testimonials.jsx
│   │   ├── QuickLinks.jsx
│   │   ├── PageHeader.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ServicesPage.jsx
│   │   ├── SpecialitiesPage.jsx
│   │   ├── DoctorsPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── AppointmentPage.jsx
│   │   └── SimplePages.jsx (Insurance, Patients, Careers, Donations, 404)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Contact

- **Address**: D-305, Abul Fazal Enclave, Jamia Nagar, Okhla, New Delhi 110025
- **Phone**: +91-11-4151 3520 / +91-11-4151 3530
- **Email**: info@alshifahospital.net
