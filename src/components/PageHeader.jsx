import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaHome, FaChevronRight } from 'react-icons/fa'

const PageHeader = ({ title, subtitle, breadcrumbs = [] }) => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-400 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0v60M0 30h60' stroke='%23ffffff' stroke-width='1'/%3E%3C/svg%3E")`,
        }}
      ></div>
      <div className="container-custom relative z-10 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-4"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-primary-100 max-w-2xl mx-auto mb-6"
          >
            {subtitle}
          </motion.p>
        )}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 text-sm"
        >
          <Link to="/" className="flex items-center gap-1 hover:text-accent-300 transition-colors">
            <FaHome /> Home
          </Link>
          {breadcrumbs.map((bc, i) => (
            <span key={i} className="flex items-center gap-2">
              <FaChevronRight className="text-xs" />
              {bc.path ? (
                <Link to={bc.path} className="hover:text-accent-300 transition-colors">{bc.label}</Link>
              ) : (
                <span className="text-accent-300">{bc.label}</span>
              )}
            </span>
          ))}
        </motion.nav>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-auto" preserveAspectRatio="none">
          <path fill="#ffffff" d="M0,32L80,42.7C160,53,320,75,480,69.3C640,64,800,32,960,26.7C1120,21,1280,43,1360,53.3L1440,64L1440,80L0,80Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default PageHeader
