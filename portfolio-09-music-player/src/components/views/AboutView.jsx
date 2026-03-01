import { motion } from 'framer-motion'
import { siteConfig } from '../../data/portfolio.config'
import { cardReveal, headerScale, trackReveal, createStaggerDelay } from '../../utils/motion'

const AboutView = () => {
  const { about, identity } = siteConfig
  const { bio, highlights, stats, featuredOn, headerEmoji, headerGradient } = about

  return (
    <div>
      {/* Header */}
      <div className="flex items-end gap-6 mb-8">
        <motion.div 
          className={`w-56 h-56 bg-gradient-to-br ${headerGradient} rounded-lg album-shadow flex items-center justify-center text-8xl`}
          {...headerScale}
        >
          {headerEmoji}
        </motion.div>
        <div>
          <p className="text-xs font-bold uppercase">Artist Profile</p>
          <h1 className="text-6xl font-bold mt-2 mb-4">About Me</h1>
          <p className="text-player-muted mb-4">
            {highlights.location} • Since {highlights.since}
          </p>
          <div className="flex gap-4">
            {highlights.metrics.map((metric) => (
              <span key={metric.label} className="text-sm">
                <strong>{metric.value}</strong> {metric.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bio section */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Artist Bio</h2>
        <div className="bg-player-card rounded-lg p-6">
          {bio.map((paragraph, i) => (
            <p key={i} className="text-player-muted leading-relaxed mb-4 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Career Stats</h2>
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="bg-player-card rounded-lg p-6 text-center"
              {...cardReveal(createStaggerDelay(i, 0.1))}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-player-accent">{stat.value}</div>
              <div className="text-sm text-player-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured On */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Featured On</h2>
        <div className="flex gap-4">
          {featuredOn.map((platform, i) => (
            <motion.a
              key={platform}
              href="#"
              className="px-6 py-3 bg-player-card rounded-full hover:bg-player-hover transition-colors"
              {...trackReveal(i + 6)}
            >
              {platform}
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AboutView
