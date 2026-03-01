import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { headerReveal, stampReveal, tabReveal } from '../utils/motion'

const CaseHeader = () => {
  const { identity, branding, navigation } = siteConfig

  return (
    <header className="p-6">
      <motion.div 
        className="max-w-6xl mx-auto"
        {...headerReveal}
      >
        {/* Case folder header */}
        <div className="case-folder p-6 rounded-b-lg">
          <div className="flex justify-between items-start">
            <div>
              <div className="stamp inline-block mb-4">
                CASE FILE #{identity.caseNumber}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-board-ink mb-2">
                SUBJECT: {identity.name}
              </h1>
              <p className="text-board-pencil text-lg">
                {identity.role}
              </p>
            </div>

            {/* Classification stamp */}
            <motion.div 
              className="stamp text-2xl"
              {...stampReveal(-15, 0.5)}
            >
              {branding.classification}
            </motion.div>
          </div>

          {/* File tabs */}
          <div className="flex gap-4 mt-6">
            {navigation.map((tab, i) => (
              <motion.a
                key={tab.id}
                href={`#${tab.id}`}
                className="px-4 py-2 bg-board-paper rounded-t border-2 border-board-corkDark border-b-0 text-sm hover:bg-white transition-colors"
                {...tabReveal(i)}
              >
                {tab.label}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </header>
  )
}

export default CaseHeader
