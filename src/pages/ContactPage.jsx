import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { api } from '../lib/api'
import {
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaPaperPlane,
  FaUser, FaCommentDots, FaCheckCircle, FaExclamationTriangle
} from 'react-icons/fa'

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: '' })
    try {
      const res = await api.contact(form)
      setStatus({ state: 'success', message: res.message })
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setStatus({ state: 'idle', message: '' }), 5000)
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Get in touch with us — we're here to help 24/7"
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {/* Contact info cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: <FaMapMarkerAlt />,
                title: 'Visit Us',
                lines: ['D-305, Abul Fazal Enclave', 'Jamia Nagar, Okhla', 'New Delhi 110025'],
                color: 'from-red-500 to-pink-600',
              },
              {
                icon: <FaPhoneAlt />,
                title: 'Call Us',
                lines: ['+91-11-4151 3520', '+91-11-4151 3530', '+91-9555163363'],
                color: 'from-blue-500 to-indigo-600',
              },
              {
                icon: <FaEnvelope />,
                title: 'Email Us',
                lines: ['info@alshifahospital.net', 'support@alshifahospital.net'],
                color: 'from-green-500 to-teal-600',
              },
              {
                icon: <FaClock />,
                title: 'Open Hours',
                lines: ['OPD: 9 AM - 8 PM', 'Emergency: 24/7', 'All days open'],
                color: 'from-orange-500 to-amber-600',
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl text-center transition-all"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center text-2xl`}>
                  {card.icon}
                </div>
                <h3 className="font-bold text-lg mb-3">{card.title}</h3>
                {card.lines.map((line, j) => (
                  <p key={j} className="text-sm text-gray-600">{line}</p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8"
            >
              <h2 className="text-3xl font-bold mb-2 font-heading">Send us a Message</h2>
              <p className="text-gray-600 mb-6">We'll respond within 24 hours.</p>
              {status.state === 'success' ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-green-50 border-2 border-green-500 rounded-2xl p-6 text-center"
                >
                  <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-green-700">Message Sent!</h3>
                  <p className="text-green-600">{status.message}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <FaUser className="absolute left-4 top-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                      />
                    </div>
                    <div className="relative">
                      <FaPhoneAlt className="absolute left-4 top-4 text-gray-400" />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                  />
                  <div className="relative">
                    <FaCommentDots className="absolute left-4 top-4 text-gray-400" />
                    <textarea
                      required
                      rows="5"
                      placeholder="Your Message..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                    />
                  </div>
                  {status.state === 'error' && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                      <FaExclamationTriangle className="flex-shrink-0" /> {status.message}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={status.state === 'loading'}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status.state === 'loading' ? 'Sending...' : <>Send Message <FaPaperPlane /></>}
                  </button>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden shadow-xl bg-white"
            >
              <iframe
                title="Alshifa Hospital Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.7866938013226!2d77.2906!3d28.5417!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMyJzMwLjAiTiA3N8KwMTcnMjYuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '500px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
