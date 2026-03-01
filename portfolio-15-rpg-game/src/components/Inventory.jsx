import { motion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig, getInventoryGrid, getRarityClass } from '../data/portfolio.config'
import { panelReveal, inventorySlotReveal, itemDetailsReveal } from '../utils/motion'

const { inventory, contact, ui } = siteConfig

const Inventory = () => {
  const [selectedItem, setSelectedItem] = useState(null)
  const inventoryGrid = getInventoryGrid()

  return (
    <motion.div 
      className="rpg-panel p-6"
      variants={panelReveal}
      initial="hidden"
      animate="visible"
    >
      <div className="panel-corner tl" />
      <div className="panel-corner tr" />
      <div className="panel-corner bl" />
      <div className="panel-corner br" />

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-rpg-gold">{ui.inventoryTitle}</h2>
        <span className="text-rpg-muted text-sm">
          {inventory.items.length}/{inventory.maxSlots} {ui.slotsLabel}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Inventory Grid */}
        <div>
          <div className="grid grid-cols-4 gap-3">
            {inventoryGrid.map((item, i) => (
              <motion.div
                key={i}
                className={`inventory-slot ${item?.rarity || ''}`}
                onClick={() => item && setSelectedItem(item)}
                variants={inventorySlotReveal}
                initial="hidden"
                animate="visible"
                custom={i}
              >
                {item ? (
                  <span className="text-2xl">{item.icon}</span>
                ) : (
                  <span className="text-rpg-border text-xl">{inventory.emptySlotIcon}</span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Equipped Items */}
          <div className="mt-6">
            <h3 className="text-lg font-bold mb-3">{ui.equippedLabel}</h3>
            <div className="flex gap-3">
              {inventory.equipped.map((icon, i) => (
                <motion.div 
                  key={i} 
                  className="inventory-slot legendary"
                  variants={inventorySlotReveal}
                  initial="hidden"
                  animate="visible"
                  custom={i + inventoryGrid.length}
                >
                  <span className="text-2xl">{icon}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Item Details */}
        <div className="rpg-panel p-4">
          {selectedItem ? (
            <motion.div
              variants={itemDetailsReveal}
              initial="hidden"
              animate="visible"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`inventory-slot ${selectedItem.rarity}`}>
                  <span className="text-3xl">{selectedItem.icon}</span>
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${getRarityClass(selectedItem.rarity)}`}>
                    {selectedItem.name}
                  </h3>
                  <p className="text-sm text-rpg-muted capitalize">{selectedItem.rarity} Item</p>
                </div>
              </div>

              <p className="text-rpg-gold mb-4">{selectedItem.desc}</p>

              <div className="flex gap-3">
                <button className="rpg-button flex-1">{ui.equipButton}</button>
                <button className="rpg-button flex-1 opacity-50">{ui.sellButton}</button>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-12 text-rpg-muted">
              <p className="text-4xl mb-4">{inventory.noSelectionIcon}</p>
              <p>{inventory.noSelectionText}</p>
            </div>
          )}
        </div>
      </div>

      {/* Contact Section (as Quest Giver) */}
      <div className="mt-6 p-4 bg-rpg-bg rounded-lg border-2 border-rpg-gold">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{contact.icon}</span>
          <div className="flex-1">
            <h3 className="font-bold text-rpg-gold">{contact.title}</h3>
            <p className="text-sm text-rpg-muted">{contact.description}</p>
          </div>
          <a href={contact.buttonAction} className="rpg-button">
            {contact.buttonText}
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default Inventory
