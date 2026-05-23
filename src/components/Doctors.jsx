import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaFacebookF, FaTwitter, FaLinkedinIn, FaCalendarCheck, FaStar } from 'react-icons/fa'

const doctors = [
  { name: 'Dr. Ahmed Khan', spec: 'Cardiologist', exp: '15+ years', rating: 4.9, color: 'from-blue-400 to-blue-600', skin: '#f4c2a1', hair: '#1f1f1f' },
  { name: 'Dr. Fatima Ali', spec: 'Neurologist', exp: '12+ years', rating: 4.8, color: 'from-pink-400 to-pink-600', skin: '#f4c2a1', hair: '#2b1810', hijab: true },
  { name: 'Dr. Rahul Sharma', spec: 'Orthopaedic', exp: '20+ years', rating: 5.0, color: 'from-green-400 to-green-600', skin: '#e8b89c', hair: '#1f1f1f' },
  { name: 'Dr. Priya Verma', spec: 'Gynaecologist', exp: '10+ years', rating: 4.9, color: 'from-purple-400 to-purple-600', skin: '#f4c2a1', hair: '#2b1810' },
  { name: 'Dr. Mohammed Iqbal', spec: 'Paediatrician', exp: '18+ years', rating: 4.9, color: 'from-orange-400 to-orange-600', skin: '#e8b89c', hair: '#1f1f1f', beard: true },
  { name: 'Dr. Sara Khan', spec: 'Dermatologist', exp: '8+ years', rating: 4.7, color: 'from-teal-400 to-teal-600', skin: '#f4c2a1', hair: '#3b2820', hijab: true },
  { name: 'Dr. Vikram Singh', spec: 'Neurosurgeon', exp: '25+ years', rating: 5.0, color: 'from-red-400 to-red-600', skin: '#e8b89c', hair: '#5a5a5a' },
  { name: 'Dr. Aisha Begum', spec: 'Nephrologist', exp: '14+ years', rating: 4.8, color: 'from-indigo-400 to-indigo-600', skin: '#f4c2a1', hair: '#3b2820', hijab: true },
]

const DoctorAvatar = ({ doc }) => {
  const id = doc.name.replace(/\s/g, '')
  return (
    <svg className="w-full h-full" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`bg-${id}`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <linearGradient id={`coat-${id}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f3f4f6" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#bg-${id})`} />
      {/* Decorative circles */}
      <circle cx="40" cy="40" r="20" fill="#ffffff" opacity="0.3" />
      <circle cx="260" cy="60" r="14" fill="#ffffff" opacity="0.2" />
      <circle cx="270" cy="240" r="35" fill="#ffffff" opacity="0.15" />

      {/* Body / Lab coat */}
      <path d="M 60 300 Q 60 200 150 180 Q 240 200 240 300 Z" fill={`url(#coat-${id})`} stroke="#d1d5db" strokeWidth="1" />
      {/* Coat collar */}
      <path d="M 130 185 L 150 215 L 170 185" fill={doc.color.includes('blue') ? '#3b82f6' : '#00ac98'} />
      {/* Inner shirt */}
      <path d="M 138 190 L 150 220 L 162 190 Z" fill="#374151" />
      {/* Stethoscope */}
      <path d="M 115 200 Q 95 245 95 275" stroke="#1f2937" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M 185 200 Q 205 245 205 275" stroke="#1f2937" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="95" cy="280" r="6" fill="#1f2937" />
      <circle cx="205" cy="280" r="6" fill="#1f2937" />
      <path d="M 95 280 Q 150 295 205 280" stroke="#1f2937" strokeWidth="3" fill="none" />
      <circle cx="150" cy="290" r="10" fill="#1f2937" />
      <circle cx="150" cy="290" r="6" fill="#374151" />

      {/* Neck */}
      <rect x="138" y="155" width="24" height="32" fill={doc.skin} />
      <path d="M 138 175 Q 150 183 162 175 L 162 187 L 138 187 Z" fill="#e3a578" />

      {/* Head */}
      <circle cx="150" cy="115" r="42" fill={doc.skin} />
      {/* Ears */}
      {!doc.hijab && (
        <>
          <ellipse cx="110" cy="120" rx="6" ry="10" fill={doc.skin} />
          <ellipse cx="190" cy="120" rx="6" ry="10" fill={doc.skin} />
        </>
      )}

      {/* Hijab */}
      {doc.hijab && (
        <path d="M 100 110 Q 100 60 150 55 Q 200 60 200 110 Q 200 150 185 175 L 115 175 Q 100 150 100 110" fill={doc.hair} />
      )}

      {/* Hair (if not hijab) */}
      {!doc.hijab && (
        <>
          <path d="M 112 95 Q 112 65 150 65 Q 188 65 188 95 Q 188 80 150 80 Q 112 80 112 95" fill={doc.hair} />
          <path d="M 112 75 Q 130 60 150 65 Q 170 60 188 75 Q 175 55 150 55 Q 125 55 112 75" fill={doc.hair} />
        </>
      )}

      {/* Eyebrows */}
      <path d="M 132 102 Q 138 99 144 102" stroke={doc.hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 156 102 Q 162 99 168 102" stroke={doc.hair} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Eyes */}
      <ellipse cx="138" cy="112" rx="3.5" ry="4.5" fill="#ffffff" />
      <ellipse cx="162" cy="112" rx="3.5" ry="4.5" fill="#ffffff" />
      <circle cx="138" cy="113" r="2.2" fill="#1f2937" />
      <circle cx="162" cy="113" r="2.2" fill="#1f2937" />
      <circle cx="139" cy="112" r="0.8" fill="#ffffff" />
      <circle cx="163" cy="112" r="0.8" fill="#ffffff" />

      {/* Nose */}
      <path d="M 150 118 L 147 132 Q 150 135 153 132 Z" fill="#e3a578" />

      {/* Smile */}
      <path d="M 138 142 Q 150 152 162 142" stroke="#1f1f1f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 140 144 Q 150 149 160 144" fill="#dc2626" opacity="0.4" />

      {/* Beard */}
      {doc.beard && (
        <path d="M 120 135 Q 120 160 150 165 Q 180 160 180 135 Q 175 150 150 155 Q 125 150 120 135" fill={doc.hair} />
      )}

      {/* ID Badge */}
      <rect x="170" y="225" width="22" height="28" fill="#ffffff" stroke="#00ac98" strokeWidth="1" rx="2" />
      <rect x="173" y="228" width="16" height="10" fill="#00ac98" />
      <line x1="173" y1="242" x2="189" y2="242" stroke="#9ca3af" strokeWidth="1" />
      <line x1="173" y1="246" x2="186" y2="246" stroke="#9ca3af" strokeWidth="1" />
    </svg>
  )
}

const Doctors = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 via-white to-gray-50" id="doctors">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Know Your Doctor
          </span>
          <h2 className="section-title">
            Meet Our <span className="gradient-text">Expert Consultants</span>
          </h2>
          <p className="section-subtitle">
            Our team of highly qualified and experienced doctors are committed to providing
            you with the best possible care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-gray-100"
            >
              <div className={`relative bg-gradient-to-br ${doc.color} aspect-square overflow-hidden`}>
                <DoctorAvatar doc={doc} />
                {/* Rating badge */}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-bold text-gray-900 shadow-md">
                  <FaStar className="text-yellow-400" /> {doc.rating}
                </div>
                {/* Social overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 gap-2">
                  <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-all text-sm">
                    <FaFacebookF />
                  </a>
                  <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-all text-sm">
                    <FaTwitter />
                  </a>
                  <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-all text-sm">
                    <FaLinkedinIn />
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900 leading-tight">{doc.name}</h3>
                <p className="text-primary-600 text-sm font-medium mt-1">{doc.spec}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">{doc.exp}</span>
                  <Link to="/appointment" className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:gap-2 transition-all">
                    <FaCalendarCheck /> Book
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/doctors" className="btn-primary">
            View All Doctors <FaArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Doctors
