import { motion } from 'framer-motion'
import HeroCard from './cards/HeroCard'
import AboutCard from './cards/AboutCard'
import ProjectCard from './cards/ProjectCard'
import SkillsCard from './cards/SkillsCard'
import StatsCard from './cards/StatsCard'
import ContactCard from './cards/ContactCard'
import SocialCard from './cards/SocialCard'
import QuoteCard from './cards/QuoteCard'
import ExperienceCard from './cards/ExperienceCard'
import TechStackCard from './cards/TechStackCard'
import LocationCard from './cards/LocationCard'
import AvailabilityCard from './cards/AvailabilityCard'
import TestimonialsCard from './cards/TestimonialsCard'
import ServicesCard from './cards/ServicesCard'
import TechOrbitCard from './cards/TechOrbitCard'

const BentoGrid = ({ isDark }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[180px]"
    >
      {/* Hero - Large */}
      <motion.div variants={item} className="md:col-span-2 lg:col-span-2 row-span-2">
        <HeroCard />
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="col-span-1 row-span-1">
        <StatsCard type="projects" value="50+" label="Projects" color="blue" />
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="col-span-1 row-span-1">
        <StatsCard type="years" value="7+" label="Years Exp" color="purple" />
      </motion.div>

      {/* About */}
      <motion.div variants={item} className="col-span-1 lg:col-span-2 row-span-1">
        <AboutCard />
      </motion.div>

      {/* Project 1 */}
      <motion.div variants={item} className="col-span-1 row-span-2">
        <ProjectCard
          title="Nebula"
          description="3D Data Visualization"
          color="gradient-purple"
          emoji="🌌"
        />
      </motion.div>

      {/* Tech Stack */}
      <motion.div variants={item} className="col-span-1 lg:col-span-2 row-span-1">
        <TechStackCard />
      </motion.div>

      {/* Project 2 */}
      <motion.div variants={item} className="col-span-1 row-span-1">
        <ProjectCard
          title="Pulse"
          description="Health Tracking"
          color="gradient-pink"
          emoji="💓"
        />
      </motion.div>

      {/* Skills */}
      <motion.div variants={item} className="col-span-1 lg:col-span-2 row-span-2">
        <SkillsCard />
      </motion.div>

      {/* Quote */}
      <motion.div variants={item} className="col-span-1 row-span-1">
        <QuoteCard />
      </motion.div>

      {/* Location */}
      <motion.div variants={item} className="col-span-1 row-span-1">
        <LocationCard />
      </motion.div>

      {/* Experience */}
      <motion.div variants={item} className="col-span-1 lg:col-span-2 row-span-1">
        <ExperienceCard />
      </motion.div>

      {/* Project 3 */}
      <motion.div variants={item} className="col-span-1 row-span-2">
        <ProjectCard
          title="Flux"
          description="Real-time Collab"
          color="gradient-green"
          emoji="⚡"
        />
      </motion.div>

      {/* Availability */}
      <motion.div variants={item} className="col-span-1 row-span-1">
        <AvailabilityCard />
      </motion.div>

      {/* Contact */}
      <motion.div variants={item} className="col-span-1 lg:col-span-2 row-span-1">
        <ContactCard />
      </motion.div>

      {/* Social */}
      <motion.div variants={item} className="col-span-1 row-span-1">
        <SocialCard />
      </motion.div>

      {/* Services - New */}
      <motion.div variants={item} className="col-span-1 lg:col-span-2 row-span-2">
        <ServicesCard />
      </motion.div>

      {/* Tech Orbit - New */}
      <motion.div variants={item} className="col-span-1 row-span-2">
        <TechOrbitCard />
      </motion.div>

      {/* Testimonials - New */}
      <motion.div variants={item} className="col-span-1 lg:col-span-2 row-span-1">
        <TestimonialsCard />
      </motion.div>
    </motion.div>
  )
}

export default BentoGrid
