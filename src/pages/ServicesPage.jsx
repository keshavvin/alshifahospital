import PageHeader from '../components/PageHeader'
import Services from '../components/Services'
import { motion } from 'framer-motion'
import {
  FaAmbulance, FaXRay, FaProcedures, FaSyringe, FaFlask, FaHeartbeat,
  FaBrain, FaLungs, FaBaby, FaCapsules
} from 'react-icons/fa'

const detailServices = [
  {
    icon: <FaAmbulance />,
    name: '24x7 Ambulance Service',
    desc: 'Our fleet of ambulances comes equipped with monitors and oxygen supply, and adequate staff for patient care during transportation. Available round-the-clock for any emergency.',
    color: 'from-red-500 to-red-700',
  },
  {
    icon: <FaProcedures />,
    name: 'ICU & NICU',
    desc: 'State-of-the-art intensive care units for adults and newborns, with critical care specialists and 24/7 monitoring.',
    color: 'from-blue-500 to-blue-700',
  },
  {
    icon: <FaFlask />,
    name: 'Pathology & Laboratory',
    desc: 'Comprehensive lab testing with accurate and timely results, including blood tests, biopsy and microbiological investigations.',
    color: 'from-purple-500 to-purple-700',
  },
  {
    icon: <FaCapsules />,
    name: 'In-House Pharmacy',
    desc: 'Affordable medicines available 24/7 to ensure continuity of treatment. Discounts available for the underprivileged.',
    color: 'from-green-500 to-green-700',
  },
  {
    icon: <FaXRay />,
    name: 'Imaging & Radiology',
    desc: 'Digital X-Ray, CT Scan, Ultrasonography, Color Doppler — modern imaging for accurate diagnosis.',
    color: 'from-indigo-500 to-indigo-700',
  },
  {
    icon: <FaBrain />,
    name: 'EEG & Neurological Diagnostics',
    desc: 'Advanced brain wave analysis and neurological diagnostic services with experienced specialists.',
    color: 'from-violet-500 to-violet-700',
  },
  {
    icon: <FaHeartbeat />,
    name: 'Cardiac Diagnostics',
    desc: 'Echocardiography, Treadmill Test (T.M.T) and other cardiac investigations using the latest equipment.',
    color: 'from-pink-500 to-pink-700',
  },
  {
    icon: <FaLungs />,
    name: 'Spirometry',
    desc: 'Lung function tests for the diagnosis and monitoring of pulmonary conditions like asthma and COPD.',
    color: 'from-teal-500 to-teal-700',
  },
  {
    icon: <FaSyringe />,
    name: 'Dialysis Centre',
    desc: 'Lowest dialysis rates in New Delhi. Quality care for kidney patients with state-of-the-art machines and trained nephrologists.',
    color: 'from-cyan-500 to-cyan-700',
  },
  {
    icon: <FaBaby />,
    name: 'Free Vaccination Centre',
    desc: 'In collaboration with the Govt. of Delhi, we run a free vaccination centre for children and adults.',
    color: 'from-orange-500 to-orange-700',
  },
]

const ServicesPage = () => {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive healthcare solutions delivered with compassion and expertise"
        breadcrumbs={[{ label: 'Services' }]}
      />
      <Services />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Service <span className="gradient-text">Highlights</span></h2>
            <p className="section-subtitle">In-depth look at our key medical services</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detailServices.map((srv, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden border border-gray-100 transition-all group"
              >
                <div className={`h-2 bg-gradient-to-r ${srv.color}`}></div>
                <div className="p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${srv.color} text-white flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                    {srv.icon}
                  </div>
                  <h4 className="font-bold text-lg text-gray-900 mb-2">{srv.name}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{srv.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default ServicesPage
