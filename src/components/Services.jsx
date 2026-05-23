import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FaAmbulance, FaFlask, FaXRay, FaPills, FaHeartbeat, FaWalking,
  FaAppleAlt, FaBrain, FaStethoscope, FaProcedures, FaTint, FaArrowRight
} from 'react-icons/fa'
import { GiMedicines, GiKidneys } from 'react-icons/gi'
import { MdEmergency } from 'react-icons/md'

const services = [
  { icon: <MdEmergency />, name: 'Emergency Services', color: 'from-red-500 to-red-700', desc: '24/7 emergency medical care' },
  { icon: <FaProcedures />, name: 'ICU & NICU', color: 'from-blue-500 to-blue-700', desc: 'Intensive care for adults & infants' },
  { icon: <FaFlask />, name: 'Laboratory', color: 'from-purple-500 to-purple-700', desc: 'Comprehensive lab testing' },
  { icon: <GiMedicines />, name: 'Pharmacy', color: 'from-green-500 to-green-700', desc: 'In-house medicine dispensary' },
  { icon: <FaAmbulance />, name: 'Ambulance', color: 'from-orange-500 to-orange-700', desc: '24x7 ambulance service' },
  { icon: <FaXRay />, name: 'Digital X-Ray', color: 'from-indigo-500 to-indigo-700', desc: 'Modern imaging technology' },
  { icon: <FaStethoscope />, name: 'Radiology', color: 'from-pink-500 to-pink-700', desc: 'Advanced radiology dept' },
  { icon: <FaWalking />, name: 'Physiotherapy', color: 'from-teal-500 to-teal-700', desc: 'Recovery & rehabilitation' },
  { icon: <FaAppleAlt />, name: 'Dietitian', color: 'from-lime-500 to-lime-700', desc: 'Nutrition consultancy' },
  { icon: <FaBrain />, name: 'EEG Examination', color: 'from-violet-500 to-violet-700', desc: 'Brain wave analysis' },
  { icon: <FaHeartbeat />, name: 'Echocardiography', color: 'from-rose-500 to-rose-700', desc: 'Heart ultrasound imaging' },
  { icon: <GiKidneys />, name: 'Dialysis', color: 'from-cyan-500 to-cyan-700', desc: 'Lowest rates in New Delhi' },
]

const Services = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white" id="services">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="section-title">
            Comprehensive <span className="gradient-text">Medical Services</span>
          </h2>
          <p className="section-subtitle">
            From emergency care to advanced diagnostics, we offer a complete range of medical services
            designed to meet every healthcare need of our community.
          </p>
        </motion.div>

        {/* Featured Services - 24x7 Ambulance & Mobile Van */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary-500 to-secondary-700 p-8 text-white group"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-white/10 rounded-full"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:rotate-12 transition-transform">
                <FaAmbulance className="animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">24X7 Ambulance Service</h3>
              <p className="text-red-50 mb-5 leading-relaxed">
                Ambulance is one of the most fundamental parts of our Emergency Services. Our fleet of
                ambulances with monitors and oxygen supply supports the department efficiently serving the needy.
                Every ambulance houses adequate staff for taking care of patients during transportation.
              </p>
              <Link to="/services#ambulance" className="inline-flex items-center gap-2 bg-white text-secondary-700 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-100 transition-all">
                More Info <FaArrowRight />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white group"
          >
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-white/10 rounded-full"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:rotate-12 transition-transform">
                <FaTint />
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">Medical Mobile Van</h3>
              <p className="text-primary-50 mb-5 leading-relaxed">
                Our cross-cultural environment, state-of-the-art treatment and high quality healthcare at
                affordable cost are some of the many reasons why numerous patients from across the world
                choose to come to us for complex treatments during organ transplants and cardiac ailments.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/services" className="inline-flex items-center gap-2 bg-white text-primary-700 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-100 transition-all">
                  Know More <FaArrowRight />
                </Link>
                <Link to="/services#area" className="inline-flex items-center gap-2 border-2 border-white text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white hover:text-primary-700 transition-all">
                  View Area Covered
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-white rounded-2xl p-5 shadow-md hover:shadow-2xl transition-all border border-gray-100 group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} text-white flex items-center justify-center text-2xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                {service.icon}
              </div>
              <h4 className="font-bold text-gray-900 mb-1">{service.name}</h4>
              <p className="text-xs text-gray-500">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
