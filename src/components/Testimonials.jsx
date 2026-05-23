import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Mohammed Anwar',
    role: 'Patient - Cardiology',
    text: 'The care I received at Alshifa was exceptional. The doctors are highly skilled and the staff treats every patient like family. Truly grateful for their service.',
    rating: 5,
    avatar: '#f59e0b',
  },
  {
    name: 'Rashida Begum',
    role: 'Patient - Gynaecology',
    text: 'Affordable healthcare with the best quality. The dialysis service is a blessing for those who cannot afford expensive treatments. May Allah bless this institution.',
    rating: 5,
    avatar: '#ec4899',
  },
  {
    name: 'Vikash Kumar',
    role: 'Patient - Orthopaedics',
    text: 'I was treated here for a complex orthopaedic surgery. The doctors explained everything clearly and the recovery has been smooth. Highly recommend!',
    rating: 5,
    avatar: '#3b82f6',
  },
  {
    name: 'Sania Sheikh',
    role: 'Mother of Newborn',
    text: 'The NICU staff took excellent care of my premature baby. Their dedication saved my child\'s life. Forever grateful to Alshifa Hospital.',
    rating: 5,
    avatar: '#10b981',
  },
  {
    name: 'Abdul Rahman',
    role: 'International Patient',
    text: 'Came from abroad for treatment and was amazed by the quality of care at such affordable rates. The international patient services are outstanding.',
    rating: 5,
    avatar: '#8b5cf6',
  },
  {
    name: 'Meenakshi Devi',
    role: 'Patient - Neurology',
    text: 'The neurology department here is top-notch. They diagnosed my condition accurately when others couldn\'t. The treatment journey was supportive throughout.',
    rating: 5,
    avatar: '#ef4444',
  },
]

const Testimonials = () => {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-200 rounded-full opacity-30 blur-3xl"></div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 bg-accent-100 text-accent-600 rounded-full text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="section-title">
            What Our <span className="gradient-text">Patients Are Saying</span>
          </h2>
          <p className="section-subtitle">
            Real stories from real patients who experienced compassionate care at Alshifa.
          </p>
        </motion.div>

        {/* Featured testimonial */}
        <div className="max-w-4xl mx-auto mb-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative"
            >
              <FaQuoteLeft className="absolute top-6 left-6 text-6xl text-primary-100" />
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-xl" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-gray-700 text-center italic leading-relaxed mb-8">
                  "{testimonials[current].text}"
                </p>
                <div className="flex flex-col items-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3"
                    style={{ backgroundColor: testimonials[current].avatar }}
                  >
                    {testimonials[current].name.charAt(0)}
                  </div>
                  <h4 className="font-bold text-gray-900">{testimonials[current].name}</h4>
                  <p className="text-sm text-gray-500">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-all z-20"
            aria-label="Previous"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-all z-20"
            aria-label="Next"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current ? 'w-10 bg-primary-500' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
