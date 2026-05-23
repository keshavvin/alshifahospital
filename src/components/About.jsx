import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaCheck, FaAward, FaHandHoldingHeart, FaUsers } from 'react-icons/fa'

const About = () => {
  const highlights = [
    'Located in Jamia Nagar, New Delhi',
    'Serves around 2 million people',
    '20 departments including diagnostic centers',
    '342 qualified staff members',
    'Lowest dialysis rates in New Delhi',
    'Free vaccination center (Govt. of Delhi)',
  ]

  return (
    <section className="section-padding bg-white relative overflow-hidden" id="about">
      {/* Decorative shapes */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary-100 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent-100 rounded-full opacity-30 blur-3xl"></div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="rounded-2xl overflow-hidden shadow-xl h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center"
                >
                  <svg viewBox="0 0 200 200" className="w-32 h-32 text-white">
                    <path d="M100 30 L 100 170 M 30 100 L 170 100" stroke="currentColor" strokeWidth="20" strokeLinecap="round" />
                    <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="6" fill="none" />
                  </svg>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="rounded-2xl overflow-hidden shadow-xl h-64 bg-gradient-to-br from-accent-400 to-accent-600 p-6 flex flex-col justify-end text-white"
                >
                  <FaAward className="text-5xl mb-3 opacity-80" />
                  <div className="text-3xl font-bold">Trusted</div>
                  <div className="text-sm opacity-90">Healthcare Provider</div>
                </motion.div>
              </div>
              <div className="space-y-4 pt-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="rounded-2xl overflow-hidden shadow-xl h-64 bg-gradient-to-br from-primary-600 to-primary-800 p-6 flex flex-col justify-end text-white"
                >
                  <FaHandHoldingHeart className="text-5xl mb-3 opacity-80" />
                  <div className="text-3xl font-bold">Caring</div>
                  <div className="text-sm opacity-90">For Community</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="rounded-2xl overflow-hidden shadow-xl h-48 bg-gradient-to-br from-secondary-500 to-secondary-700 p-6 flex flex-col justify-end text-white"
                >
                  <FaUsers className="text-5xl mb-3 opacity-80" />
                  <div className="text-3xl font-bold">2M+</div>
                  <div className="text-sm opacity-90">Patients Served</div>
                </motion.div>
              </div>
            </div>

            {/* Floating stat - sits cleanly below the grid, not overlapping any cards */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute top-full left-1/2 -translate-x-1/2 mt-5 bg-white rounded-2xl shadow-2xl p-4 flex items-center gap-3 border border-gray-100 z-10 whitespace-nowrap"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-base font-bold">1994</span>
              </div>
              <div>
                <div className="text-xs text-gray-500 leading-none">Established</div>
                <div className="font-bold text-gray-900 leading-tight mt-1">Human Welfare Trust</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
              About Us
            </span>
            <h2 className="section-title">
              Alshifa <span className="gradient-text">Multispeciality</span> Hospital
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Alshifa Multispeciality Hospital is run under the aegis of <strong>Human Welfare Trust (HWT)</strong> -
              national level implementing organization of <em>'Vision 2026'</em> project. The hospital, located in
              Jamia Nagar, New Delhi, focuses on healthcare and community development services at an affordable cost.
              It ensures better health care services for the welfare of around two million people mainly belonging to
              lower and middle-income groups of the society residing in its adjacent areas.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Established in 1994, Human Welfare Trust has evolved as one of India's leading nongovernmental
              organizations dedicated in carrying out humanitarian and development programs to fight poverty and
              people's sufferings — working in partnership with vulnerable communities regardless of faith, caste,
              gender, or political beliefs.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <span className="mt-1 w-5 h-5 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">
                    <FaCheck />
                  </span>
                  <span className="text-sm text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/about" className="btn-primary">
              Our Vision & Mission <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
