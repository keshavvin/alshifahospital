import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import SpecialitiesPage from './pages/SpecialitiesPage'
import DoctorsPage from './pages/DoctorsPage'
import ContactPage from './pages/ContactPage'
import AppointmentPage from './pages/AppointmentPage'
import {
  InsurancePage,
  PatientsPage,
  CareersPage,
  DonationsPage,
  NotFoundPage,
} from './pages/SimplePages'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/specialities" element={<SpecialitiesPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/insurance" element={<InsurancePage />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/donations" element={<DonationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
