import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { api } from '../lib/api'
import {
  FaHeart, FaHandHoldingHeart, FaShieldAlt, FaBriefcase, FaArrowRight,
  FaCheck, FaUsers, FaGlobe, FaUserMd, FaCheckCircle, FaExclamationTriangle
} from 'react-icons/fa'

export const InsurancePage = () => {
  const partners = [
    'Star Health', 'HDFC ERGO', 'New India Assurance', 'United India Insurance',
    'Bajaj Allianz', 'ICICI Lombard', 'Oriental Insurance', 'National Insurance',
    'Reliance General', 'TATA AIG', 'Care Health', 'Religare Health',
  ]

  return (
    <>
      <PageHeader
        title="Insurance & TPA"
        subtitle="Cashless treatment available with all major insurance providers"
        breadcrumbs={[{ label: 'Insurance/TPA' }]}
      />
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 max-w-3xl mx-auto"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-2xl flex items-center justify-center text-3xl">
              <FaShieldAlt />
            </div>
            <h2 className="section-title">Insurance Partners</h2>
            <p className="section-subtitle">
              We accept all major health insurance plans and TPA cards. Get cashless treatment
              with our empanelled insurance providers.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {partners.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-gray-50 to-primary-50 hover:from-primary-50 hover:to-accent-50 rounded-2xl p-6 text-center border-2 border-transparent hover:border-primary-300 transition-all"
              >
                <FaShieldAlt className="text-3xl text-primary-500 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-800">{p}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export const PatientsPage = () => {
  const services = [
    { icon: <FaGlobe />, title: 'International Patients', desc: 'Cross-cultural care for patients from across the world.' },
    { icon: <FaUserMd />, title: 'Our Panel', desc: 'Empanelled with major corporates and government bodies.' },
    { icon: <FaUsers />, title: 'Patient Welfare', desc: 'Dedicated welfare programs for underprivileged patients.' },
    { icon: <FaHeart />, title: 'Patient Rights', desc: 'We respect every patient\'s right to dignified care.' },
  ]
  return (
    <>
      <PageHeader
        title="Patients"
        subtitle="Information and services for our valued patients"
        breadcrumbs={[{ label: 'Patients' }]}
      />
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all group"
              >
                <div className="w-16 h-16 mb-5 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-2xl flex items-center justify-center text-3xl group-hover:rotate-12 transition-transform">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 font-heading">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export const CareersPage = () => {
  const openings = [
    { role: 'Senior Cardiologist', dept: 'Cardiology', type: 'Full-Time' },
    { role: 'Staff Nurse', dept: 'ICU', type: 'Full-Time' },
    { role: 'Radiologist', dept: 'Radiology', type: 'Full-Time' },
    { role: 'Lab Technician', dept: 'Pathology', type: 'Full-Time' },
    { role: 'Pharmacist', dept: 'Pharmacy', type: 'Full-Time' },
    { role: 'Receptionist', dept: 'Administration', type: 'Full-Time' },
  ]
  return (
    <>
      <PageHeader
        title="Careers"
        subtitle="Join our mission of providing quality healthcare to all"
        breadcrumbs={[{ label: 'Careers' }]}
      />
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
              We're Hiring
            </span>
            <h2 className="section-title">Current <span className="gradient-text">Openings</span></h2>
            <p className="section-subtitle">Browse our open positions and apply today.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {openings.map((j, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-white to-primary-50 border border-gray-100 rounded-2xl p-6 hover:shadow-2xl transition-all group"
              >
                <FaBriefcase className="text-3xl text-primary-500 mb-3" />
                <h3 className="text-xl font-bold text-gray-900 mb-1">{j.role}</h3>
                <p className="text-sm text-gray-500 mb-4">{j.dept} • {j.type}</p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all">
                  Apply Now <FaArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export const DonationsPage = () => {
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleDonate = async (e) => {
    e.preventDefault()
    const amt = Number(amount)
    if (!Number.isFinite(amt) || amt < 1) {
      setStatus({ state: 'error', message: 'Please enter a valid amount' })
      return
    }
    setStatus({ state: 'loading', message: '' })
    try {
      const res = await api.donate({ amount: amt })
      setStatus({ state: 'success', message: res.message, id: res.id })
      setAmount('')
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  const ways = [
    'Sponsor a patient\'s treatment', 'Donate medical equipment',
    'Fund dialysis sessions for the underprivileged', 'Support free vaccination drives',
    'Contribute to the welfare fund', 'Sponsor blood donation camps',
  ]
  return (
    <>
      <PageHeader
        title="Donations"
        subtitle="Your contribution can save lives and bring hope"
        breadcrumbs={[{ label: 'Donations' }]}
      />
      <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-20 h-20 mb-6 bg-gradient-to-br from-secondary-500 to-secondary-700 text-white rounded-2xl flex items-center justify-center text-3xl heart-pulse">
                <FaHandHoldingHeart />
              </div>
              <h2 className="section-title">Make a <span className="gradient-text">Difference Today</span></h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Your generous contribution helps us continue our mission of providing quality affordable
                healthcare to those who cannot afford expensive medical treatments. Every rupee donated
                directly supports patient care, medical equipment, and free health camps.
              </p>
              <div className="space-y-3 mb-8">
                {ways.map((w, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-7 h-7 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs">
                      <FaCheck />
                    </div>
                    <span className="text-gray-700">{w}</span>
                  </motion.div>
                ))}
              </div>
              <Link to="/contact" className="btn-primary">
                Donate Now <FaHeart className="heart-pulse" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6 font-heading">Quick Donate</h3>
              {status.state === 'success' ? (
                <div className="text-center py-6">
                  <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-3" />
                  <h4 className="text-xl font-bold text-green-700 mb-2">Thank You!</h4>
                  <p className="text-gray-600 text-sm">{status.message}</p>
                  <p className="text-xs text-gray-500 mt-3">Reference: <span className="font-mono font-semibold">#{status.id}</span></p>
                  <button
                    onClick={() => setStatus({ state: 'idle', message: '' })}
                    className="mt-4 text-primary-600 text-sm font-semibold hover:underline"
                  >
                    Make another donation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDonate}>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[500, 1000, 2500, 5000, 10000, 25000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setAmount(String(amt))}
                        className={`py-3 border-2 rounded-xl font-bold transition-all ${
                          amount === String(amt)
                            ? 'bg-gradient-to-br from-primary-500 to-primary-700 text-white border-primary-700'
                            : 'bg-gradient-to-br from-gray-50 to-primary-50 border-gray-200 text-gray-700 hover:border-primary-500'
                        }`}
                      >
                        ₹{amt.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter custom amount"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 mb-3"
                  />
                  {status.state === 'error' && (
                    <div className="flex items-center gap-2 p-3 mb-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                      <FaExclamationTriangle /> {status.message}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={status.state === 'loading'}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {status.state === 'loading' ? 'Processing...' : <>Proceed to Donate <FaHeart /></>}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

export const NotFoundPage = () => {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="container-custom text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 1 }}
          className="text-9xl font-bold gradient-text mb-4"
        >
          404
        </motion.div>
        <h1 className="text-3xl font-bold mb-4 font-heading">Page Not Found</h1>
        <p className="text-gray-600 mb-8">The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary">
          Back to Home <FaArrowRight />
        </Link>
      </div>
    </section>
  )
}
