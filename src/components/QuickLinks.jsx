import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaStethoscope, FaUserMd, FaArrowRight } from 'react-icons/fa'

const links = [
  {
    icon: <FaMapMarkerAlt />,
    title: 'Locate Hospital',
    desc: 'Find our hospital in Jamia Nagar, Okhla, New Delhi.',
    color: 'from-red-500 to-pink-600',
    to: '/contact',
  },
  {
    icon: <FaStethoscope />,
    title: 'Explore Specialities',
    desc: 'Browse all 22+ specialities offered at our hospital.',
    color: 'from-blue-500 to-indigo-600',
    to: '/specialities',
  },
  {
    icon: <FaUserMd />,
    title: 'Know Your Doctor',
    desc: 'Meet our team of 50+ expert consultants.',
    color: 'from-green-500 to-teal-600',
    to: '/doctors',
  },
]

const QuickLinks = () => {
  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-6">
          {links.map((link, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link
                to={link.to}
                className={`group relative block overflow-hidden rounded-3xl bg-gradient-to-br ${link.color} p-8 text-white shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 duration-500`}
              >
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:rotate-12 transition-transform">
                    {link.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 font-heading">{link.title}</h3>
                  <p className="text-white/90 mb-4">{link.desc}</p>
                  <span className="inline-flex items-center gap-2 font-semibold group-hover:gap-3 transition-all">
                    Learn More <FaArrowRight />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QuickLinks
