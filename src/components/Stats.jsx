import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaUserMd, FaBed, FaUsers, FaProcedures, FaHospital, FaAward } from 'react-icons/fa'

const stats = [
  { icon: <FaUserMd />, value: 50, suffix: '+', label: 'Expert Doctors', color: 'from-blue-500 to-blue-700' },
  { icon: <FaBed />, value: 100, suffix: '+', label: 'Patient Beds', color: 'from-green-500 to-green-700' },
  { icon: <FaUsers />, value: 342, suffix: '+', label: 'Qualified Staff', color: 'from-purple-500 to-purple-700' },
  { icon: <FaHospital />, value: 20, suffix: '', label: 'Departments', color: 'from-pink-500 to-pink-700' },
  { icon: <FaProcedures />, value: 2, suffix: 'M+', label: 'Lives Touched', color: 'from-orange-500 to-orange-700' },
  { icon: <FaAward />, value: 30, suffix: '+', label: 'Years of Service', color: 'from-teal-500 to-teal-700' },
]

const Counter = ({ end, suffix }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.ceil(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, end])

  return <span ref={ref}>{count}{suffix}</span>
}

const Stats = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-bg"></div>

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20 L 20 0 M 20 20 L 0 20 M 20 20 L 40 20 M 20 20 L 20 40' stroke='%23ffffff' stroke-width='1'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center text-white"
            >
              <div className="w-14 h-14 mx-auto mb-3 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-1">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-white/80">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
