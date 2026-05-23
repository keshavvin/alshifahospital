import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FaUserMd, FaBone, FaBaby, FaLungs, FaHeart, FaAllergies, FaBrain,
  FaTooth, FaEye, FaProcedures, FaStethoscope, FaArrowRight, FaSyringe,
  FaAssistiveListeningSystems, FaHandHoldingMedical, FaCut
} from 'react-icons/fa'
import { MdPregnantWoman, MdPsychology, MdHealing, MdBloodtype } from 'react-icons/md'
import { GiStomach, GiKidneys } from 'react-icons/gi'

const specialities = [
  { icon: <FaStethoscope />, name: 'General Medicine' },
  { icon: <FaUserMd />, name: 'General & Laparoscopic Surgery' },
  { icon: <FaBone />, name: 'Orthopaedics' },
  { icon: <MdPregnantWoman />, name: 'Gynae & Obstetrics' },
  { icon: <FaBaby />, name: 'Paediatric' },
  { icon: <FaBaby />, name: 'Neonatology' },
  { icon: <FaLungs />, name: 'Pulmonology' },
  { icon: <MdHealing />, name: 'Chronic Pain' },
  { icon: <FaHeart />, name: 'Cardiology' },
  { icon: <FaAllergies />, name: 'Dermatology' },
  { icon: <FaProcedures />, name: 'Urology' },
  { icon: <GiKidneys />, name: 'Nephrology' },
  { icon: <FaBrain />, name: 'Neurology' },
  { icon: <FaBrain />, name: 'Neurosurgery' },
  { icon: <FaHandHoldingMedical />, name: 'Plastic Surgery & Burn' },
  { icon: <MdPsychology />, name: 'Psychiatry' },
  { icon: <FaAssistiveListeningSystems />, name: 'E.N.T' },
  { icon: <FaEye />, name: 'Ophthalmology' },
  { icon: <FaSyringe />, name: 'Diabetes & Thyroid' },
  { icon: <FaTooth />, name: 'Dental' },
  { icon: <GiStomach />, name: 'Gastroenterology' },
  { icon: <FaCut />, name: 'Gastro Surgery' },
]

const Specialities = () => {
  return (
    <section className="section-padding bg-white relative overflow-hidden" id="specialities">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-50 rounded-full blur-3xl opacity-50"></div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 bg-accent-100 text-accent-600 rounded-full text-sm font-semibold mb-4">
            Our Specialities
          </span>
          <h2 className="section-title">
            Explore Our <span className="gradient-text">22+ Specialities</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive specialty care delivered by our team of expert doctors across multiple disciplines.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {specialities.map((spec, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-4 text-center hover:border-primary-500 hover:shadow-xl transition-all h-full">
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-primary-50 to-primary-100 group-hover:from-primary-500 group-hover:to-primary-700 flex items-center justify-center text-primary-600 group-hover:text-white text-2xl mb-3 transition-all">
                  {spec.icon}
                </div>
                <h4 className="text-sm font-semibold text-gray-800 group-hover:text-primary-600 transition-colors">
                  {spec.name}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link to="/specialities" className="btn-primary">
            Explore All Specialities <FaArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Specialities
