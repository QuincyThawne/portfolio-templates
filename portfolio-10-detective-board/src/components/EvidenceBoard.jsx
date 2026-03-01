import { motion } from 'framer-motion'
import PolaroidCard from './PolaroidCard'
import StickyNote from './StickyNote'
import EvidenceCard from './EvidenceCard'
import StringConnection from './StringConnection'
import { siteConfig } from '../data/portfolio.config'
import { pinReveal, stampReveal, createStaggerDelay } from '../utils/motion'

const EvidenceBoard = () => {
  const { 
    profile, motive, skills, timeline, projects, tools, 
    contact, quote, branding, strings, decorations 
  } = siteConfig

  return (
    <main className="max-w-7xl mx-auto px-6 pb-20">
      {/* Board container */}
      <div className="relative min-h-[800px]">
        
        {/* Red string connections - decorative */}
        {strings.map((string, i) => (
          <StringConnection key={i} from={string.from} to={string.to} />
        ))}

        {/* Coffee stain decorations */}
        {decorations.map((dec, i) => (
          <div key={i} className={dec.type} style={dec.position} />
        ))}

        {/* SUSPECT PROFILE - Polaroid */}
        <motion.div
          style={{ position: 'absolute', ...profile.position }}
          {...pinReveal(profile.rotation, 0.2)}
        >
          <PolaroidCard
            emoji={profile.emoji}
            caption={profile.caption}
            rotation={profile.rotation}
            pinColor={profile.pinColor}
          />
        </motion.div>

        {/* MOTIVE - Sticky Note */}
        <motion.div
          style={{ position: 'absolute', ...motive.position }}
          {...pinReveal(motive.rotation, 0.3)}
        >
          <StickyNote rotation={motive.rotation} pinColor={motive.pinColor}>
            <p className="font-bold text-lg mb-2">{motive.title}</p>
            <p className="handwritten text-xl">
              {motive.content}
            </p>
          </StickyNote>
        </motion.div>

        {/* SKILLS EVIDENCE */}
        <motion.div
          id="skills"
          style={{ position: 'absolute', ...skills.position }}
          {...pinReveal(skills.rotation, 0.4)}
        >
          <EvidenceCard title={skills.title} rotation={skills.rotation} pinColor={skills.pinColor}>
            <ul className="space-y-2 text-sm">
              {skills.items.map((skill) => (
                <li key={skill.name}>✓ {skill.name} ({skill.level})</li>
              ))}
            </ul>
          </EvidenceCard>
        </motion.div>

        {/* TIMELINE - Evidence Card */}
        <motion.div
          style={{ position: 'absolute', ...timeline.position }}
          {...pinReveal(timeline.rotation, 0.5)}
        >
          <EvidenceCard title={timeline.title} rotation={timeline.rotation} pinColor={timeline.pinColor} wide={timeline.wide}>
            <div className="flex justify-between text-xs">
              {timeline.events.map((event) => (
                <div key={event.year} className="text-center">
                  <div className="font-bold">{event.year}</div>
                  <div>{event.label}</div>
                </div>
              ))}
            </div>
          </EvidenceCard>
        </motion.div>

        {/* PROJECT CASE FILES */}
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            id={i === 0 ? 'cases' : undefined}
            style={{ position: 'absolute', ...project.position }}
            {...pinReveal(project.rotation, 0.6 + i * 0.1)}
          >
            <PolaroidCard
              emoji={project.emoji}
              caption={project.caption}
              rotation={project.rotation}
              pinColor={project.pinColor}
            />
          </motion.div>
        ))}

        {/* CONTACT - Sticky Note */}
        <motion.div
          id="contact"
          style={{ position: 'absolute', ...contact.position }}
          {...pinReveal(contact.rotation, 0.8)}
        >
          <StickyNote rotation={contact.rotation} pinColor={contact.pinColor}>
            <p className="font-bold mb-2">{contact.title}</p>
            <p className="handwritten text-lg">
              {contact.items.map((item, i) => (
                <span key={i}>
                  {item.icon} {item.value}
                  {i < contact.items.length - 1 && <br />}
                </span>
              ))}
            </p>
          </StickyNote>
        </motion.div>

        {/* Tools */}
        <motion.div
          style={{ position: 'absolute', ...tools.position }}
          {...pinReveal(tools.rotation, 0.9)}
        >
          <EvidenceCard title={tools.title} rotation={tools.rotation} pinColor={tools.pinColor}>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              {tools.items.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </EvidenceCard>
        </motion.div>

        {/* Quote note */}
        <motion.div
          style={{ position: 'absolute', ...quote.position }}
          {...pinReveal(quote.rotation, 1.0)}
        >
          <StickyNote rotation={quote.rotation} pinColor={quote.pinColor} color={quote.color}>
            <p className="handwritten text-xl italic">
              {quote.text}
            </p>
            <p className="handwritten text-right mt-2">{quote.attribution}</p>
          </StickyNote>
        </motion.div>

        {/* Status stamp */}
        <motion.div
          style={{ position: 'absolute', bottom: '100px', left: '100px' }}
          {...stampReveal(-12, 1.2)}
        >
          <div className="stamp text-3xl border-green-600 text-green-600">
            {branding.status}
          </div>
        </motion.div>
      </div>
    </main>
  )
}

export default EvidenceBoard
