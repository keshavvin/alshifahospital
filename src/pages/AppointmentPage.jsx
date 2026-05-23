import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { api } from '../lib/api'
import {
  FaUser, FaPhoneAlt, FaEnvelope, FaCalendarAlt, FaUserMd,
  FaCheckCircle, FaPaperPlane, FaExclamationTriangle
} from 'react-icons/fa'

const AppointmentPage = () => {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', department: '', date: '', message: ''
  })
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const [departments, setDepartments] = useState([
    'General Medicine', 'Cardiology', 'Neurology', 'Orthopaedics', 'Gynaecology',
    'Paediatrics', 'Dermatology', 'E.N.T', 'Ophthalmology', 'Dental', 'Psychiatry'
  ])

  useEffect(() => {
    api.departments()
      .then(r => setDepartments(r.data.map(d => d.name)))
      .catch(() => {})
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: '' })
    try {
      const res = await api.appointment(form)
      setStatus({ state: 'success', message: res.message, id: res.id })
      setForm({ name: '', email: '', phone: '', department: '', date: '', message: '' })
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  return (
    <>
      <PageHeader
        title="Book Appointment"
        subtitle="Schedule your consultation with our expert doctors"
        breadcrumbs={[{ label: 'Appointment' }]}
      />

      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12"
          >
            {status.state === 'success' ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center py-12"
              >
                <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-green-700 mb-2 font-heading">Appointment Booked!</h3>
                <p className="text-gray-600">{status.message}</p>
                <p className="text-sm text-gray-500 mt-3">Confirmation ID: <span className="font-mono font-semibold">#{status.id}</span></p>
                <button
                  onClick={() => setStatus({ state: 'idle', message: '' })}
                  className="mt-6 inline-flex items-center gap-2 text-primary-600 font-semibold hover:underline"
                >
                  Book another appointment
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="text-3xl font-bold mb-2 font-heading">Patient Details</h2>
                <p className="text-gray-600 mb-8">Fill in the form below to book an appointment.</p>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="relative">
                    <FaUser className="absolute left-4 top-4 text-gray-400" />
                    <input type="text" required placeholder="Full Name"
                      value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" />
                  </div>
                  <div className="relative">
                    <FaPhoneAlt className="absolute left-4 top-4 text-gray-400" />
                    <input type="tel" required placeholder="Phone"
                      value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" />
                  </div>
                </div>

                <div className="relative mb-4">
                  <FaEnvelope className="absolute left-4 top-4 text-gray-400" />
                  <input type="email" required placeholder="Email"
                    value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" />
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="relative">
                    <FaUserMd className="absolute left-4 top-4 text-gray-400" />
                    <select required value={form.department}
                      onChange={(e) => setForm({...form, department: e.target.value})}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 appearance-none bg-white">
                      <option value="">Select Department</option>
                      {departments.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="relative">
                    <FaCalendarAlt className="absolute left-4 top-4 text-gray-400" />
                    <input type="date" required
                      value={form.date} onChange={(e) => setForm({...form, date: e.target.value})}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" />
                  </div>
                </div>

                <textarea rows="4" placeholder="Brief description of your concern..."
                  value={form.message} onChange={(e) => setForm({...form, message: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 resize-none mb-6"></textarea>

                {status.state === 'error' && (
                  <div className="flex items-center gap-2 p-3 mb-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                    <FaExclamationTriangle className="flex-shrink-0" /> {status.message}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={status.state === 'loading'}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status.state === 'loading' ? 'Booking...' : <>Book Appointment <FaPaperPlane /></>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default AppointmentPage
