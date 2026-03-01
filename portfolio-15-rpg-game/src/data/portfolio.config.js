/**
 * Portfolio Configuration - RPG Game Theme
 * ==========================================
 * Centralized configuration for all portfolio content.
 * Edit this file to customize the portfolio without touching component code.
 */

export const siteConfig = {
  // ============================================
  // IDENTITY & BRANDING
  // ============================================
  identity: {
    name: 'Alex Developer',
    title: 'The Developer\'s Journey',
    subtitle: 'QUEST',
    tagline: 'Full-Stack Developer',
  },

  // ============================================
  // PLAYER STATS (Header Display)
  // ============================================
  player: {
    gold: 9999,
    level: 42,
    title: 'Master Developer',
  },

  // ============================================
  // CHARACTER PANEL
  // ============================================
  character: {
    name: 'Alex the Developer',
    class: 'Full-Stack Mage',
    avatar: '🧙‍♂️',
    level: 42,
    xp: {
      current: 8450,
      max: 10000,
    },
    hp: {
      current: 100,
      max: 100,
      label: 'HP',
    },
    mp: {
      current: 85,
      max: 100,
      label: 'MP',
    },
    bio: 'A seasoned developer who has mastered the arcane arts of full-stack development. With years of experience battling bugs and crafting elegant solutions, this mage continues to level up their skills.',
    status: {
      label: 'Status',
      value: 'Available for Hire',
      icon: '✨',
    },
  },

  // ============================================
  // CHARACTER STATS (Attributes)
  // ============================================
  stats: [
    { 
      name: 'Strength', 
      value: 85, 
      icon: '💪', 
      desc: 'Problem Solving',
      color: 'rpg-hp',
    },
    { 
      name: 'Intelligence', 
      value: 92, 
      icon: '🧠', 
      desc: 'Technical Knowledge',
      color: 'rpg-mp',
    },
    { 
      name: 'Dexterity', 
      value: 88, 
      icon: '⚡', 
      desc: 'Development Speed',
      color: 'rpg-gold',
    },
    { 
      name: 'Charisma', 
      value: 78, 
      icon: '💬', 
      desc: 'Communication',
      color: 'rpg-xp',
    },
    { 
      name: 'Wisdom', 
      value: 90, 
      icon: '📚', 
      desc: 'Architecture Design',
      color: 'rpg-legendary',
    },
    { 
      name: 'Endurance', 
      value: 95, 
      icon: '🔥', 
      desc: 'Debugging Stamina',
      color: 'rpg-epic',
    },
  ],

  // ============================================
  // NAVIGATION TABS
  // ============================================
  tabs: [
    { id: 'character', label: 'Character', icon: '👤' },
    { id: 'quests', label: 'Quests', icon: '📜' },
    { id: 'skills', label: 'Skills', icon: '⚔️' },
    { id: 'inventory', label: 'Inventory', icon: '🎒' },
  ],

  // ============================================
  // QUEST LOG (Projects)
  // ============================================
  quests: [
    {
      id: 1,
      title: 'Nebula Platform',
      description: 'Build an enterprise SaaS with real-time features',
      type: 'main',
      status: 'completed',
      rewards: ['50K Gold', 'Epic Experience', 'Legendary Item'],
      objectives: ['Setup architecture', 'Build API', 'Deploy to cloud'],
    },
    {
      id: 2,
      title: 'Pulse Health Dashboard',
      description: 'Create healthcare monitoring system',
      type: 'main',
      status: 'completed',
      rewards: ['40K Gold', 'Rare Item'],
      objectives: ['Design UI', 'Integrate APIs', 'Add visualizations'],
    },
    {
      id: 3,
      title: 'DataViz Studio',
      description: 'Develop interactive visualization toolkit',
      type: 'main',
      status: 'active',
      rewards: ['30K Gold', 'Epic Item'],
      objectives: ['Build components', 'Add animations', 'Write docs'],
      progress: 75,
    },
    {
      id: 4,
      title: 'Open Source Contribution',
      description: 'Contribute to community projects',
      type: 'side',
      status: 'active',
      rewards: ['Reputation +100'],
      objectives: ['Find issues', 'Submit PRs', 'Review code'],
      progress: 50,
    },
  ],

  questLegend: [
    { label: 'Main', color: 'text-rpg-gold', symbol: '●' },
    { label: 'Side', color: 'text-rpg-rare', symbol: '●' },
    { label: 'Completed', color: 'text-rpg-xp', symbol: '●' },
  ],

  // ============================================
  // SKILL TREE
  // ============================================
  skillCategories: [
    { id: 'frontend', name: 'Frontend Arts', icon: '🎨' },
    { id: 'backend', name: 'Backend Sorcery', icon: '⚙️' },
    { id: 'devops', name: 'DevOps Alchemy', icon: '🔧' },
  ],

  skills: [
    // Frontend tree
    { id: 'react', name: 'React', icon: '⚛️', level: 95, type: 'legendary', category: 'frontend' },
    { id: 'typescript', name: 'TypeScript', icon: '📘', level: 90, type: 'epic', category: 'frontend' },
    { id: 'nextjs', name: 'Next.js', icon: '▲', level: 88, type: 'epic', category: 'frontend' },
    { id: 'css', name: 'CSS/Tailwind', icon: '🎨', level: 92, type: 'legendary', category: 'frontend' },
    
    // Backend tree
    { id: 'nodejs', name: 'Node.js', icon: '💚', level: 88, type: 'epic', category: 'backend' },
    { id: 'python', name: 'Python', icon: '🐍', level: 82, type: 'rare', category: 'backend' },
    { id: 'graphql', name: 'GraphQL', icon: '◈', level: 78, type: 'rare', category: 'backend' },
    { id: 'postgres', name: 'PostgreSQL', icon: '🐘', level: 85, type: 'epic', category: 'backend' },
    
    // DevOps tree
    { id: 'aws', name: 'AWS', icon: '☁️', level: 78, type: 'rare', category: 'devops' },
    { id: 'docker', name: 'Docker', icon: '🐳', level: 80, type: 'rare', category: 'devops' },
    { id: 'git', name: 'Git', icon: '📝', level: 95, type: 'legendary', category: 'devops' },
  ],

  skillRarityLegend: [
    { type: 'legendary', label: 'Legendary', symbol: '★' },
    { type: 'epic', label: 'Epic', symbol: '★' },
    { type: 'rare', label: 'Rare', symbol: '★' },
  ],

  // ============================================
  // INVENTORY (Tools & Certifications)
  // ============================================
  inventory: {
    maxSlots: 12,
    items: [
      { id: 1, name: 'Sword of Clean Code', icon: '⚔️', rarity: 'legendary', desc: '+50 Code Quality' },
      { id: 2, name: 'Shield of Testing', icon: '🛡️', rarity: 'epic', desc: '+30 Bug Resistance' },
      { id: 3, name: 'Helmet of Focus', icon: '⛑️', rarity: 'rare', desc: '+20 Concentration' },
      { id: 4, name: 'Boots of Speed', icon: '👢', rarity: 'epic', desc: '+40 Development Speed' },
      { id: 5, name: 'Ring of Git', icon: '💍', rarity: 'legendary', desc: '+100 Version Control' },
      { id: 6, name: 'Amulet of Stack Overflow', icon: '📿', rarity: 'rare', desc: '+25 Problem Solving' },
      { id: 7, name: 'Gloves of Typing', icon: '🧤', rarity: 'common', desc: '+10 WPM' },
      { id: 8, name: 'Cape of Documentation', icon: '🎭', rarity: 'rare', desc: '+30 Code Clarity' },
    ],
    equipped: ['⚔️', '🛡️', '⛑️', '👢'],
    emptySlotIcon: '+',
    noSelectionIcon: '📦',
    noSelectionText: 'Select an item to view details',
  },

  // ============================================
  // CONTACT (Quest Giver)
  // ============================================
  contact: {
    icon: '🧙',
    title: 'Hire This Developer',
    description: 'Ready to embark on a new quest together?',
    buttonText: '📧 Contact',
    buttonAction: 'mailto:hello@example.com',
    email: 'hello@example.com',
  },

  // ============================================
  // ACHIEVEMENTS
  // ============================================
  achievements: [
    {
      id: 'first-visit',
      title: 'First Steps',
      description: 'Welcome to the portfolio!',
      icon: '🏆',
      unlockLabel: 'Achievement Unlocked!',
    },
    {
      id: 'explorer',
      title: 'Explorer',
      description: 'Visited all tabs',
      icon: '🗺️',
      unlockLabel: 'Achievement Unlocked!',
    },
    {
      id: 'completionist',
      title: 'Completionist',
      description: 'Viewed all content',
      icon: '🎖️',
      unlockLabel: 'Achievement Unlocked!',
    },
  ],

  defaultAchievement: {
    title: 'First Steps',
    description: 'Welcome to the portfolio!',
  },

  // ============================================
  // UI TEXT & LABELS
  // ============================================
  ui: {
    questLogTitle: '📜 Quest Log',
    skillTreeTitle: '⚔️ Skill Tree',
    inventoryTitle: '🎒 Inventory',
    characterPanelTitle: '📊 Stats',
    equippedLabel: 'Equipped',
    equipButton: 'Equip',
    sellButton: 'Sell',
    slotsLabel: 'slots',
    progressLabel: 'Progress',
    rewardsLabel: 'Rewards:',
    levelPrefix: 'Lv.',
  },

  // ============================================
  // THEME COLORS (CSS Custom Properties)
  // ============================================
  theme: {
    rarityColors: {
      legendary: 'rpg-legendary',
      epic: 'rpg-epic',
      rare: 'rpg-rare',
      common: 'rpg-muted',
    },
  },

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'Alex Developer | RPG Portfolio',
    description: 'A gamified portfolio experience styled as an RPG character sheet',
    keywords: ['developer', 'portfolio', 'rpg', 'game', 'react'],
  },
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get rarity class for an item/skill
 */
export const getRarityClass = (rarity) => {
  return `rarity-${rarity}`
}

/**
 * Get border color class for a rarity type
 */
export const getRarityBorderClass = (rarity) => {
  const { rarityColors } = siteConfig.theme
  return `border-${rarityColors[rarity] || 'rpg-muted'}`
}

/**
 * Get background color class for a rarity type
 */
export const getRarityBgClass = (rarity) => {
  const { rarityColors } = siteConfig.theme
  return `bg-${rarityColors[rarity] || 'rpg-muted'}`
}

/**
 * Get reward rarity from reward text
 */
export const getRewardRarity = (reward) => {
  if (reward.includes('Legendary')) return 'legendary'
  if (reward.includes('Epic')) return 'epic'
  if (reward.includes('Rare')) return 'rare'
  return 'gold'
}

/**
 * Get reward class based on content
 */
export const getRewardClass = (reward) => {
  const rarity = getRewardRarity(reward)
  if (rarity === 'gold') return 'bg-rpg-gold/20 text-rpg-gold'
  return `bg-rpg-${rarity}/20 text-rpg-${rarity}`
}

/**
 * Get skills by category
 */
export const getSkillsByCategory = (categoryId) => {
  return siteConfig.skills.filter(skill => skill.category === categoryId)
}

/**
 * Get inventory items with empty slots filled
 */
export const getInventoryGrid = () => {
  const { items, maxSlots } = siteConfig.inventory
  const grid = [...items]
  while (grid.length < maxSlots) {
    grid.push(null)
  }
  return grid
}

export default siteConfig
