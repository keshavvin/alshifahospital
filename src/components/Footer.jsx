import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { api } from '../lib/api'
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter,
  FaInstagram, FaYoutube, FaLinkedinIn, FaArrowUp, FaPaperPlane, FaCheck
} from 'react-icons/fa'

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const [email, setEmail] = useState('')
  const [subStatus, setSubStatus] = useState({ state: 'idle', message: '' })

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email) return
    setSubStatus({ state: 'loading', message: '' })
    try {
      const res = await api.subscribe(email)
      setSubStatus({ state: 'success', message: res.message })
      setEmail('')
      setTimeout(() => setSubStatus({ state: 'idle', message: '' }), 4000)
    } catch (err) {
      setSubStatus({ state: 'error', message: err.message })
    }
  }

  const hospitalLinks = [
    'The Hospital', 'Vision & Mission', 'Broad Objectives', 'Photo Gallery',
    'International Patients', 'Our Panel', 'Careers', 'Donations',
    'Bio Medical Waste Records', 'Contact us'
  ]

  const beds = ['Private Ward', 'Semi-Private Ward', 'General Female Ward', 'General Male Ward']

  const specialities = [
    'General Medicine', 'General & Laparoscopic Surgery', 'Orthopaedics', 'Gynae & Obstetrics',
    'Paediatric', 'Neonatology', 'Pulmonology', 'Chronic Pain', 'Cardiology', 'Dermatology',
    'Urology', 'Nephrology', 'Neurology', 'Neurosurgery', 'Plastic Surgery & Burn',
    'Psychiatry', 'E.N.T', 'Ophthalmology', 'Diabetes & Thyroid', 'Dental',
    'Gastroenterology', 'Gastro Surgery'
  ]

  const services = [
    'Emergency Services', 'ICU & NICU', 'Laboratory', 'Pharmacy', 'Ambulance',
    'Digital X-Ray', 'Radiology', 'Physiotherapy', 'Dietitian & Nutritionist',
    'EEG Examination', 'Echocardiography', 'Treadmill (T.M.T)', 'CT Scan',
    'Ultrasonography', 'Color Doppler', 'Spirometry', 'Pathology', 'Dialysis'
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 text-gray-300 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full opacity-10 blur-3xl"></div>

      {/* Newsletter top section */}
      <div className="relative z-10 border-b border-white/10">
        <div className="container-custom py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-heading">
                Subscribe to our newsletter
              </h3>
              <p className="text-gray-400">Stay updated with health tips and hospital news</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex flex-col w-full md:w-auto">
              <div className="flex w-full">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="px-5 py-3 rounded-l-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:bg-white/20 w-full md:w-80"
                />
                <button
                  type="submit"
                  disabled={subStatus.state === 'loading'}
                  className="bg-gradient-to-r from-accent-400 to-accent-600 text-white px-6 py-3 rounded-r-full font-semibold hover:from-accent-500 hover:to-accent-700 transition-all flex items-center gap-2 disabled:opacity-60"
                >
                  {subStatus.state === 'loading' ? '...' : <><FaPaperPlane /> Subscribe</>}
                </button>
              </div>
              {subStatus.state === 'success' && (
                <p className="mt-2 text-sm text-accent-300 flex items-center gap-2"><FaCheck /> {subStatus.message}</p>
              )}
              {subStatus.state === 'error' && (
                <p className="mt-2 text-sm text-red-300">{subStatus.message}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="relative z-10 container-custom py-16">
        <div className="grid lg:grid-cols-12 md:grid-cols-2 gap-8">
          {/* Brand */}
          <div className="lg:col-span-3">
            <Link to="/" className="inline-block mb-5" aria-label="Alshifa Hospital Home">
              <div className="bg-white/95 rounded-2xl p-3 inline-block shadow-lg">
                <img
                  src="/logo.png"
                  alt="Alshifa Multi Speciality Hospital"
                  className="h-16 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              Alshifa Multispeciality Hospital is run under the aegis of Human Welfare Trust (HWT) -
              providing quality affordable healthcare since 1994.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <FaFacebookF />, label: 'Facebook' },
                { icon: <FaTwitter />, label: 'Twitter' },
                { icon: <FaInstagram />, label: 'Instagram' },
                { icon: <FaYoutube />, label: 'YouTube' },
                { icon: <FaLinkedinIn />, label: 'LinkedIn' },
              ].map((soc, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={soc.label}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 hover:scale-110 transition-all text-sm"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* The Hospital */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-5 text-lg font-heading">The Hospital</h4>
            <ul className="space-y-2 text-sm">
              {hospitalLinks.map((l, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-primary-400 hover:translate-x-1 inline-block transition-all">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-5 text-lg font-heading">Our Specialities</h4>
            <ul className="grid grid-cols-1 gap-1.5 text-sm max-h-96 overflow-y-auto pr-2">
              {specialities.map((s, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-primary-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-5 text-lg font-heading">Services</h4>
            <ul className="space-y-1.5 text-sm max-h-96 overflow-y-auto pr-2">
              {services.map((s, i) => (
                <li key={i}>
                  <a href="#" className="hover:text-primary-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-5 text-lg font-heading">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-400 mt-1 flex-shrink-0" />
                <span>D-305, Abul Fazal Enclave<br />Jamia Nagar, Okhla<br />New Delhi 110025<br /><span className="text-gray-500">P.O. Box No. 9734</span></span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-primary-400 mt-1 flex-shrink-0" />
                <div className="space-y-1">
                  <a href="tel:+911141513520" className="block hover:text-primary-400">+91-11-4151 3520</a>
                  <a href="tel:+911141513530" className="block hover:text-primary-400">+91-11-4151 3530</a>
                  <a href="tel:+911142175350" className="block hover:text-primary-400">+91-11-4217 5350</a>
                  <a href="tel:+919555163363" className="block hover:text-primary-400">+91-9555163363</a>
                  <a href="tel:+919818844498" className="block hover:text-primary-400">+91-9818844498</a>
                  <a href="tel:+919015163363" className="block hover:text-primary-400">+91-9015163363</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary-400 mt-1 flex-shrink-0" />
                <a href="mailto:info@alshifahospital.net" className="hover:text-primary-400">info@alshifahospital.net</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Beds section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-4">
            <h4 className="text-white font-bold font-heading text-lg mr-4">Beds:</h4>
            {beds.map((b, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm hover:bg-primary-500/20 hover:border-primary-400 transition-all cursor-pointer"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/30">
        <div className="container-custom py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
          <p>
            CopyRight © {new Date().getFullYear()} <span className="text-primary-400 font-semibold">Alshifa Multi Specialty Hospital</span> | All rights reserved
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary-400 transition-colors">Usage Terms & Conditions</a>
            <span>|</span>
            <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </button>
    </footer>
  )
}

export default Footer
