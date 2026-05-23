import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import About from '../components/About'
import Stats from '../components/Stats'
import { FaEye, FaBullseye, FaHandHoldingHeart, FaSeedling, FaCheck } from 'react-icons/fa'

const AboutPage = () => {
  const objectives = [
    'Provide affordable, accessible, and quality healthcare to all sections of society.',
    'Promote awareness about preventive healthcare in the community.',
    'Train and develop healthcare professionals committed to humanitarian service.',
    'Conduct free health camps and vaccination drives in underprivileged areas.',
    'Collaborate with government and non-government organizations for community welfare.',
    'Ensure dignified and compassionate care regardless of faith, caste, or status.',
  ]

  return (
    <>
      <PageHeader
        title="About Alshifa"
        subtitle="A trusted name in compassionate healthcare since 1994"
        breadcrumbs={[{ label: 'About' }]}
      />

      <About />

      {/* Vision & Mission */}
      <section className="section-padding bg-gray-50" id="vision">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
              Our Foundation
            </span>
            <h2 className="section-title">Vision & <span className="gradient-text">Mission</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-primary-500"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-2xl flex items-center justify-center text-3xl mb-5">
                <FaEye />
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a leading multispeciality hospital recognized for providing exceptional, affordable, and
                compassionate healthcare services to all sections of society, particularly the underprivileged,
                while upholding the highest standards of medical ethics and excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-accent-500"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-600 text-white rounded-2xl flex items-center justify-center text-3xl mb-5">
                <FaBullseye />
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver high-quality, patient-centric medical care at affordable rates, embracing
                state-of-the-art medical technology, while fostering a culture of empathy, integrity, and
                continuous improvement — serving humanity regardless of faith, caste, gender, or beliefs.
              </p>
            </motion.div>
          </div>

          {/* Vision 2026 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 bg-gradient-to-br from-primary-600 to-primary-800 text-white rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-1">
                <FaSeedling className="text-6xl text-accent-400 mb-4" />
                <h3 className="text-3xl font-bold font-heading">VISION 2026</h3>
              </div>
              <div className="md:col-span-2">
                <p className="text-primary-50 leading-relaxed">
                  An ambitious plan envisioned by Human Welfare Trust and other partner organizations to bring
                  about transformation on the social landscape of the country. The plan envisages the
                  establishment of multifarious institutions across the country, with a strong human resource of
                  committed volunteers and recognized community leaders — intervening for the basic amenities
                  of one-third of India's population.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Broad Objectives */}
      <section className="section-padding bg-white" id="objectives">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-1 bg-accent-100 text-accent-600 rounded-full text-sm font-semibold mb-4">
              What We Stand For
            </span>
            <h2 className="section-title">Broad <span className="gradient-text">Objectives</span></h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {objectives.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-2xl bg-gradient-to-r from-gray-50 to-primary-50 hover:from-primary-50 hover:to-accent-50 transition-all"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <FaCheck />
                </div>
                <p className="text-gray-700">{obj}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Stats />

      {/* HWT Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-700 text-white rounded-full flex items-center justify-center text-3xl">
                <FaHandHoldingHeart />
              </div>
              <div>
                <h3 className="text-3xl font-bold font-heading">Human Welfare Trust</h3>
                <p className="text-primary-600 font-medium">Established 1994</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Established in 1994, Human Welfare Trust has evolved as one of India's leading nongovernmental
              organizations dedicated in carrying out humanitarian and development programs to fight poverty
              and people's sufferings by working in partnership with vulnerable communities regardless of
              faith, caste, gender, or political beliefs.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Alshifa Multispeciality Hospital, run under HWT's aegis, is a flagship of this commitment —
              serving around two million people in lower and middle-income groups in and around Jamia Nagar,
              New Delhi.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
