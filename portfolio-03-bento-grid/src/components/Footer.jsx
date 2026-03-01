import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      className="mt-12 py-8 text-center"
    >
      <p className="text-sm text-gray-500 dark:text-gray-400">
        © 2024 MOSAIC.DEV. Crafted with passion and pixels.
      </p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
        Built with React, TailwindCSS & Framer Motion
      </p>
    </motion.footer>
  )
}

export default Footer
