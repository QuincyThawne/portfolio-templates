import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { sidebarReveal } from '../utils/motion'

const Sidebar = () => {
  const { assistant, sidebar } = siteConfig

  return (
    <motion.aside 
      className="sidebar w-64 p-4 flex flex-col"
      {...sidebarReveal}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-6 px-2">
        <div className="w-8 h-8 rounded-lg avatar-ai flex items-center justify-center">
          <span className="text-white font-bold">{sidebar.logo}</span>
        </div>
        <div>
          <h1 className="font-semibold text-sm">{assistant.name.toUpperCase()}</h1>
          <p className="text-xs text-ai-muted">{assistant.tagline}</p>
        </div>
      </div>

      {/* New Chat Button */}
      <button className="w-full py-2 px-4 rounded-lg border border-ai-border text-sm hover:bg-ai-surface transition-colors mb-4 flex items-center gap-2">
        <span>➕</span>
        New Chat
      </button>

      {/* Conversation History */}
      <div className="flex-1 overflow-y-auto">
        <p className="text-xs text-ai-muted uppercase tracking-wider mb-2 px-2">Recent</p>
        <div className="space-y-1">
          {sidebar.conversations.map((conv) => (
            <div 
              key={conv.id}
              className={`sidebar-item text-sm truncate ${conv.active ? 'active' : ''}`}
            >
              💬 {conv.title}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-ai-border pt-4 mt-4">
        {sidebar.footer.map((item, i) => (
          <div 
            key={item.label}
            className={`sidebar-item text-sm flex items-center gap-2 ${i > 0 ? 'mt-1' : ''}`}
          >
            <span>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>
    </motion.aside>
  )
}

export default Sidebar
