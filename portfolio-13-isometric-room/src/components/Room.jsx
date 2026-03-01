import { motion } from 'framer-motion'
import { siteConfig } from '../data/portfolio.config'
import { roomReveal, objectSpring, objectSlideY, objectSlideX } from '../utils/motion'
import Desk from './objects/Desk'
import Monitor from './objects/Monitor'
import Chair from './objects/Chair'
import Bookshelf from './objects/Bookshelf'
import Plant from './objects/Plant'
import Poster from './objects/Poster'
import CoffeeMug from './objects/CoffeeMug'

const Room = ({ setSelectedItem }) => {
  const { roomObjects } = siteConfig

  return (
    <motion.div 
      className="relative w-full max-w-4xl mx-auto min-h-[600px] flex items-center justify-center"
      {...roomReveal(0.2)}
    >
      {/* Room floor and walls (simplified 2D isometric look) */}
      <div className="relative w-full aspect-video">
        {/* Floor */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 floor rounded-lg opacity-50" />

        {/* Wall Left */}
        <div className="absolute left-0 top-0 bottom-1/2 w-1/3 bg-gradient-to-r from-room-wall1 to-transparent rounded-tl-lg" />

        {/* Wall Back */}
        <div className="absolute top-0 left-1/3 right-0 h-1/2 bg-gradient-to-b from-room-wall2 to-transparent rounded-tr-lg" />

        {/* Objects in the room */}
        <div className="absolute inset-0 p-8">
          {/* Poster on wall */}
          <motion.div 
            className="absolute top-8 right-1/4"
            {...objectSpring(0.3)}
          >
            <Poster onClick={() => setSelectedItem(roomObjects.poster.target)} />
          </motion.div>

          {/* Bookshelf on wall */}
          <motion.div 
            className="absolute top-12 left-12"
            {...objectSpring(0.4)}
          >
            <Bookshelf onClick={() => setSelectedItem(roomObjects.bookshelf.target)} />
          </motion.div>

          {/* Desk with items */}
          <motion.div 
            className="absolute bottom-24 left-1/4"
            {...objectSlideY(0.5)}
          >
            <Desk onClick={() => setSelectedItem(roomObjects.desk.target)}>
              {/* Monitor on desk */}
              <div className="absolute -top-20 left-8">
                <Monitor onClick={(e) => { e.stopPropagation(); setSelectedItem(roomObjects.monitor.target); }} />
              </div>

              {/* Coffee mug */}
              <div className="absolute -top-6 right-8">
                <CoffeeMug />
              </div>

              {/* Keyboard */}
              <div className="absolute -top-4 left-16">
                <div className="keyboard">
                  {[...Array(30)].map((_, i) => (
                    <div key={i} className="key" />
                  ))}
                </div>
              </div>

              {/* Mouse */}
              <div className="absolute -top-4 right-16">
                <div className="mouse" />
              </div>
            </Desk>
          </motion.div>

          {/* Chair */}
          <motion.div 
            className="absolute bottom-16 left-1/3 ml-24"
            {...objectSlideX(0.6)}
          >
            <Chair onClick={() => setSelectedItem(roomObjects.chair.target)} />
          </motion.div>

          {/* Plant */}
          <motion.div 
            className="absolute bottom-20 right-1/4"
            {...objectSpring(0.7)}
          >
            <Plant onClick={() => setSelectedItem(roomObjects.plantSmall.target)} />
          </motion.div>

          {/* Second plant */}
          <motion.div 
            className="absolute bottom-32 left-8"
            {...objectSpring(0.8)}
          >
            <Plant size="lg" onClick={() => setSelectedItem(roomObjects.plantLarge.target)} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default Room
