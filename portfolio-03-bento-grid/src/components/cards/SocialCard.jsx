import { motion } from 'framer-motion'

const socials = [
  { name: 'GitHub', icon: '🔗', color: '#333' },
  { name: 'Twitter', icon: '🐦', color: '#1DA1F2' },
  { name: 'LinkedIn', icon: '💼', color: '#0A66C2' },
  { name: 'Dribbble', icon: '🏀', color: '#EA4C89' },
]

const SocialCard = () => {
  return (
    <div className="bento-card h-full p-6 flex flex-col justify-center">
      <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
        Social
      </h3>
      <div className="flex gap-2">
        {socials.map((social, index) => (
          <motion.a
            key={social.name}
            href="#"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-lg hover:shadow-md transition-shadow"
            title={social.name}
          >
            {social.icon}
          </motion.a>
        ))}
      </div>
    </div>
  )
}

export default SocialCard
