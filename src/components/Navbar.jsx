import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter,
  FaInstagram, FaYoutube, FaChevronDown, FaBars, FaTimes,
  FaAmbulance, FaClock, FaCalendarCheck
} from 'react-icons/fa'

const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'About', path: '/about',
    children: [
      { name: 'Vision & Mission', path: '/about#vision' },
      { name: 'Broad Objectives', path: '/about#objectives' },
      { name: 'Photo Gallery', path: '/about#gallery' },
    ]
  },
  {
    name: 'Services', path: '/services',
    children: [
      { name: 'Emergency Services', path: '/services#emergency' },
      { name: 'ICU & NICU', path: '/services#icu' },
      { name: 'Laboratory', path: '/services#lab' },
      { name: 'Pharmacy', path: '/services#pharmacy' },
      { name: 'Ambulance', path: '/services#ambulance' },
    ]
  },
  {
    name: 'Specialities', path: '/specialities',
    children: [
      { name: 'General Medicine', path: '/specialities#general' },
      { name: 'Cardiology', path: '/specialities#cardio' },
      { name: 'Neurology', path: '/specialities#neuro' },
      { name: 'Orthopaedics', path: '/specialities#ortho' },
    ]
  },
  { name: 'Doctors', path: '/doctors' },
  { name: 'Insurance', path: '/insurance' },
  {
    name: 'More', path: '#',
    children: [
      { name: 'Patients', path: '/patients' },
      { name: 'Careers', path: '/careers' },
      { name: 'Donations', path: '/donations' },
    ]
  },
  { name: 'Contact', path: '/contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openSubMenu, setOpenSubMenu] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setOpenSubMenu(null)
  }, [location])

  return (
    <>
      {/* Top Information Bar */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-primary-800 via-primary-700 to-primary-800 text-white py-2 text-xs hidden lg:block"
      >
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-5">
            <a href="mailto:info@alshifahospital.net" className="flex items-center gap-2 hover:text-accent-300 transition-colors">
              <FaEnvelope className="text-[10px]" />
              <span>info@alshifahospital.net</span>
            </a>
            <span className="flex items-center gap-2 text-primary-100">
              <FaMapMarkerAlt className="text-[10px]" />
              <span>D-305, Abul Fazal Enclave, Jamia Nagar, New Delhi</span>
            </span>
            <span className="flex items-center gap-2 text-accent-300">
              <FaClock className="text-[10px] animate-spin-slow" />
              <span>24x7 Emergency</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="hover:text-accent-300 transition-colors hover:scale-125 transform"><FaFacebookF /></a>
              <a href="#" aria-label="Twitter" className="hover:text-accent-300 transition-colors hover:scale-125 transform"><FaTwitter /></a>
              <a href="#" aria-label="Instagram" className="hover:text-accent-300 transition-colors hover:scale-125 transform"><FaInstagram /></a>
              <a href="#" aria-label="YouTube" className="hover:text-accent-300 transition-colors hover:scale-125 transform"><FaYoutube /></a>
            </div>
            <a href="tel:+911141513520" className="flex items-center gap-2 bg-accent-500 hover:bg-accent-600 px-3 py-1 rounded-full font-semibold transition-all hover:scale-105">
              <FaAmbulance className="animate-pulse" /> Emergency: +91-11-4151 3520
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-xl py-2' : 'bg-white py-3'
        }`}
      >
        <div className="container-custom">
          <div className="flex justify-between items-center gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0" aria-label="Alshifa Hospital Home">
              <motion.img
                src="/logo.png"
                alt="Alshifa Multi Speciality Hospital"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="h-14 lg:h-16 w-auto object-contain drop-shadow-sm"
              />
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group">
                  {link.path === '#' ? (
                    <button className="flex items-center gap-1 px-2 xl:px-3 py-2 text-sm font-semibold rounded-lg text-gray-700 hover:text-primary-600 hover:bg-primary-50 transition-all">
                      {link.name}
                      {link.children && <FaChevronDown className="text-[10px] group-hover:rotate-180 transition-transform" />}
                    </button>
                  ) : (
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      className={({ isActive }) =>
                        `flex items-center gap-1 px-2 xl:px-3 py-2 text-sm font-semibold rounded-lg transition-all ${
                          isActive
                            ? 'text-primary-600 bg-primary-50'
                            : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                        }`
                      }
                    >
                      {link.name}
                      {link.children && <FaChevronDown className="text-[10px] group-hover:rotate-180 transition-transform" />}
                    </NavLink>
                  )}
                  {link.children && (
                    <ul className="absolute top-full left-0 mt-2 w-56 bg-white shadow-2xl rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 z-50">
                      {link.children.map((child) => (
                        <li key={child.name}>
                          <Link
                            to={child.path}
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 hover:pl-6 transition-all border-b border-gray-50 last:border-0"
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            {/* CTA Button (desktop) */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <Link to="/appointment" className="btn-primary text-sm !py-2 !px-4">
                <FaCalendarCheck /> Book Appointment
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg bg-primary-50 text-primary-600 text-xl"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <ul className="container-custom py-4 space-y-1 max-h-[70vh] overflow-y-auto">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <div className="flex items-center justify-between">
                      {link.path === '#' ? (
                        <span className="flex-1 px-4 py-3 text-sm font-semibold text-gray-700">{link.name}</span>
                      ) : (
                        <NavLink
                          to={link.path}
                          end={link.path === '/'}
                          className={({ isActive }) =>
                            `flex-1 px-4 py-3 text-sm font-semibold rounded-lg ${
                              isActive ? 'text-primary-600 bg-primary-50' : 'text-gray-700'
                            }`
                          }
                        >
                          {link.name}
                        </NavLink>
                      )}
                      {link.children && (
                        <button
                          onClick={() => setOpenSubMenu(openSubMenu === link.name ? null : link.name)}
                          className="px-4 py-3 text-primary-600"
                        >
                          <FaChevronDown className={`transition-transform ${openSubMenu === link.name ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                    {link.children && openSubMenu === link.name && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="ml-4 mt-1 border-l-2 border-primary-200"
                      >
                        {link.children.map((child) => (
                          <li key={child.name}>
                            <Link
                              to={child.path}
                              className="block px-4 py-2 text-sm text-gray-600 hover:text-primary-600"
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </li>
                ))}
                <li className="pt-3">
                  <Link to="/appointment" className="btn-primary w-full justify-center">
                    <FaCalendarCheck /> Book Appointment
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}

export default Navbar
