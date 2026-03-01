import { motion, AnimatePresence } from 'framer-motion'

const CommandSuggestions = ({ input, commands, onSelect, visible }) => {
  const suggestions = commands.filter(cmd => 
    cmd.startsWith(input.toLowerCase()) && input.length > 0
  )

  if (!visible || suggestions.length === 0 || input === '') return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.15 }}
        className="absolute bottom-full left-0 mb-2 bg-terminal-bg/95 backdrop-blur-md border border-terminal-green/30 rounded-lg overflow-hidden shadow-lg shadow-terminal-green/10 z-50 min-w-48"
      >
        <div className="px-3 py-1.5 border-b border-terminal-green/20 text-xs text-terminal-green/50">
          Suggestions ({suggestions.length})
        </div>
        {suggestions.slice(0, 6).map((cmd, index) => (
          <motion.button
            key={cmd}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03 }}
            onClick={() => onSelect(cmd)}
            className="block w-full px-4 py-2 text-left text-terminal-green hover:bg-terminal-green/10 transition-all duration-150 font-mono text-sm group"
          >
            <span className="text-terminal-cyan group-hover:text-terminal-amber transition-colors">$</span>
            <span className="ml-2">
              <span className="text-terminal-amber">{input}</span>
              <span className="text-terminal-green/70">{cmd.slice(input.length)}</span>
            </span>
          </motion.button>
        ))}
        <div className="px-3 py-1.5 border-t border-terminal-green/20 text-xs text-terminal-green/30">
          Press <kbd className="px-1 py-0.5 bg-terminal-dark-green rounded text-terminal-cyan">Tab</kbd> to complete
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default CommandSuggestions
