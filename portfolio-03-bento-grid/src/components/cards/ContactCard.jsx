import { motion } from 'framer-motion'

const ContactCard = () => {
  return (
    <div className="bento-card h-full p-6 flex items-center justify-between overflow-hidden group">
      <div>
        <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">
          Let's Connect
        </h3>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          hello@mosaic.dev
        </p>
      </div>
      
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-2xl gradient-blue flex items-center justify-center text-white text-2xl cursor-pointer shadow-lg shadow-bento-accent/30"
      >
        ✉️
      </motion.div>
    </div>
  )
}

export default ContactCard
