import { motion } from 'framer-motion'

const Header = ({ isDark, setIsDark }) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between mb-12"
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl gradient-blue flex items-center justify-center">
          <span className="text-white font-bold text-lg">M</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            MOSAIC
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Creative Developer
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-8">
        {['Work', 'About', 'Skills', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Theme toggle */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Toggle theme"
      >
        <motion.span
          initial={false}
          animate={{ rotate: isDark ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-xl"
        >
          {isDark ? '🌙' : '☀️'}
        </motion.span>
      </button>
    </motion.header>
  )
}

export default Header
