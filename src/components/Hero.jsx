import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FaArrowRight, FaUserMd, FaHospital, FaHeartbeat, FaPhoneAlt,
  FaCalendarCheck, FaShieldAlt, FaCheckCircle, FaChevronLeft, FaChevronRight
} from 'react-icons/fa'

const slides = [
  {
    image: '/images/hospital-building.webp',
    badge: 'Alshifa Hospital',
    title: 'Quality Healthcare in the Heart of Delhi',
    subtitle: 'A trusted name in compassionate medical care since 1994 — serving 2 million+ people from Jamia Nagar and beyond.',
  },
  {
    image: '/images/covid-ambulance.webp',
    badge: 'COVID-19 Emergency Relief',
    title: 'Standing With Our Community in Times of Crisis',
    subtitle: 'Flag-off of our COVID-19 Ambulance — emergency relief initiative in partnership with Zakat Foundation of America (2021).',
  },
  {
    image: '/images/inauguration.webp',
    badge: 'Hospital Inauguration',
    title: 'Expanding Our Mission of Care',
    subtitle: 'New facility inauguration — bringing world-class medical services within reach of every patient.',
  },
  {
    image: '/images/ambulance.webp',
    badge: '24x7 Ambulance Service',
    title: 'Advanced Life Support, Always Ready',
    subtitle: 'Fully equipped Advanced Life Support ambulances with trained staff, monitors, and oxygen supply — available round the clock.',
  },
]

const Hero = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setCurrent((current + 1) % slides.length)
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length)

  return (
    <section className="relative overflow-hidden bg-primary-800">
      {/* Image Slider */}
      <div className="relative h-[600px] md:h-[680px] lg:h-[720px] w-full overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover"
            />
            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-900/70 to-primary-900/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent"></div>
          </motion.div>
        </AnimatePresence>

        {/* Slide content overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="container-custom relative z-10">
            <div className="max-w-3xl text-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/30 rounded-full px-4 py-2 mb-5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-400"></span>
                    </span>
                    <span className="text-sm font-medium">{slides[current].badge}</span>
                  </motion.div>

                  <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] font-heading mb-5 drop-shadow-lg">
                    {slides[current].title}
                  </h1>

                  <p className="text-base md:text-lg lg:text-xl text-primary-50 mb-8 max-w-2xl leading-relaxed drop-shadow">
                    {slides[current].subtitle}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    <Link to="/appointment" className="btn-accent">
                      <FaCalendarCheck /> Book Appointment
                    </Link>
                    <a href="tel:+911141513520" className="btn-outline group">
                      <FaPhoneAlt className="group-hover:animate-bounce" /> Emergency: 4151 3520
                    </a>
                  </div>

                  {/* Trust badges */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary-100">
                    {[
                      'NABH Accredited',
                      'ISO Certified',
                      'Cashless Insurance',
                      '24/7 Emergency'
                    ].map((b) => (
                      <span key={b} className="flex items-center gap-2">
                        <FaCheckCircle className="text-accent-400" /> {b}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 bg-white/15 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary-700 transition-all z-20 group"
        >
          <FaChevronLeft className="group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 bg-white/15 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary-700 transition-all z-20 group"
        >
          <FaChevronRight className="group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Pagination dots */}
        <div className="absolute bottom-32 md:bottom-36 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === current ? 'w-10 bg-accent-400' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-32 md:bottom-36 right-6 hidden md:flex items-center gap-2 text-white/80 text-sm z-20">
          <span className="text-2xl font-bold text-accent-400">0{current + 1}</span>
          <span className="text-white/40">/</span>
          <span>0{slides.length}</span>
        </div>
      </div>

      {/* Stats strip overlapping bottom of slider */}
      <div className="relative -mt-24 z-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 bg-white rounded-3xl shadow-2xl p-4 md:p-6 border border-gray-100"
          >
            {[
              { icon: <FaUserMd />, num: '50+', label: 'Expert Doctors', color: 'from-blue-500 to-blue-700' },
              { icon: <FaHospital />, num: '20', label: 'Departments', color: 'from-green-500 to-green-700' },
              { icon: <FaHeartbeat />, num: '342+', label: 'Qualified Staff', color: 'from-pink-500 to-pink-700' },
              { icon: <FaShieldAlt />, num: '2M+', label: 'Patients Served', color: 'from-orange-500 to-orange-700' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -5 }}
                className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 transition-all"
              >
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${stat.color} text-white flex items-center justify-center text-xl md:text-2xl flex-shrink-0 shadow-lg`}>
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold leading-none text-gray-900">{stat.num}</div>
                  <div className="text-xs md:text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom spacer (replaces wave) */}
      <div className="h-12 md:h-16"></div>
    </section>
  )
}

export default Hero
