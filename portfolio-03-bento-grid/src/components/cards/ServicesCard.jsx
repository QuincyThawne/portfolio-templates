import { motion } from 'framer-motion'
import { services } from '../../data/portfolio'

const iconComponents = {
  code: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  palette: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
  sparkles: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  chat: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
}

const colorClasses = {
  blue: {
    bg: 'bg-blue-500/10 group-hover:bg-blue-500/20',
    icon: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    text: 'group-hover:text-blue-500',
  },
  purple: {
    bg: 'bg-purple-500/10 group-hover:bg-purple-500/20',
    icon: 'bg-gradient-to-br from-purple-500 to-pink-500',
    text: 'group-hover:text-purple-500',
  },
  pink: {
    bg: 'bg-pink-500/10 group-hover:bg-pink-500/20',
    icon: 'bg-gradient-to-br from-pink-500 to-orange-500',
    text: 'group-hover:text-pink-500',
  },
  green: {
    bg: 'bg-green-500/10 group-hover:bg-green-500/20',
    icon: 'bg-gradient-to-br from-green-500 to-cyan-500',
    text: 'group-hover:text-green-500',
  },
}

const ServicesCard = () => {
  return (
    <div className="bento-card h-full p-6 flex flex-col overflow-hidden">
      <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
        Services
      </h3>

      <div className="flex-1 grid grid-cols-2 gap-3">
        {services.map((service, index) => {
          const colors = colorClasses[service.color]
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.03, y: -2 }}
              className={`p-4 rounded-2xl ${colors.bg} transition-all duration-300 cursor-pointer group`}
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`w-10 h-10 rounded-xl ${colors.icon} flex items-center justify-center mb-3 text-white shadow-lg`}
              >
                {iconComponents[service.icon]}
              </motion.div>
              <h4 className={`text-gray-900 dark:text-white font-semibold text-sm mb-1 transition-colors ${colors.text}`}>
                {service.title}
              </h4>
              <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default ServicesCard
