/**
 * PORTFOLIO.CONFIG.JS - SPACESHIP COCKPIT THEME
 * ==============================================
 * Sci-fi spaceship command center portfolio.
 * Edit ALL content from this single file.
 */

export const siteConfig = {
  // ========================================
  // IDENTITY
  // ========================================
  identity: {
    name: 'Alex Developer',
    initials: 'AD',
    role: 'Full-Stack Engineer • Digital Architect • Code Explorer',
    bio: 'Navigating the digital cosmos, building scalable applications, and crafting elegant solutions across the full technology stack.',
  },

  // ========================================
  // BRANDING
  // ========================================
  branding: {
    title: 'COMMAND',
    subtitle: 'Developer Operations Center',
    mission: 'BUILD AMAZING THINGS',
  },

  // ========================================
  // NAVIGATION
  // ========================================
  navigation: [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'about', icon: '👤', label: 'Pilot Profile' },
    { id: 'skills', icon: '⚡', label: 'Systems' },
    { id: 'projects', icon: '🛸', label: 'Missions' },
    { id: 'contact', icon: '📡', label: 'Comms' },
  ],

  // ========================================
  // TOP BAR STATUS
  // ========================================
  topBar: {
    statuses: [
      { label: 'SYSTEMS', value: 'NOMINAL', active: true },
      { label: 'NETWORK', value: 'CONNECTED', active: true },
    ],
  },

  // ========================================
  // QUICK STATS (Left Panel)
  // ========================================
  quickStats: [
    { label: 'Projects', value: '24', percent: 80 },
    { label: 'Commits', value: '1.2K', percent: 65 },
    { label: 'Experience', value: '8 YRS', percent: 90 },
  ],

  // ========================================
  // OVERVIEW VIEW
  // ========================================
  overview: {
    headerEmoji: '👨‍🚀',
    stats: [
      { label: 'Years Active', value: '8+', icon: '⏱️' },
      { label: 'Missions Complete', value: '50+', icon: '✅' },
      { label: 'Tech Mastered', value: '15+', icon: '🔧' },
      { label: 'Crew Collaborations', value: '100+', icon: '👥' },
    ],
    activityLog: [
      { time: '2 hours ago', action: 'Deployed Nebula Platform v2.1', type: 'success' },
      { time: '1 day ago', action: 'Merged PR #423: API Optimization', type: 'info' },
      { time: '3 days ago', action: 'Completed System Architecture Review', type: 'success' },
      { time: '1 week ago', action: 'Launched Pulse Health Dashboard', type: 'success' },
    ],
  },

  // ========================================
  // ABOUT VIEW
  // ========================================
  about: {
    bio: [
      'With over 8 years of experience navigating the digital frontier, I specialize in building full-stack applications that scale across galaxies of users.',
      'My journey began with curiosity about how things work, leading to a passion for creating elegant, efficient solutions to complex problems.',
      'When not coding, you\'ll find me exploring new technologies, contributing to open source, and mentoring the next generation of developers.',
    ],
    vitalStats: [
      { label: 'Designation', value: 'Full-Stack Engineer' },
      { label: 'Base Station', value: 'New York, Earth' },
      { label: 'Years Active', value: '8+ Years' },
      { label: 'Languages', value: 'English, JavaScript, Python' },
      { label: 'Status', value: 'Available for Missions' },
    ],
    timeline: [
      { year: '2016', event: 'First Code' },
      { year: '2018', event: 'Junior Dev' },
      { year: '2020', event: 'Senior Dev' },
      { year: '2022', event: 'Lead Engineer' },
      { year: '2024', event: 'Freelance' },
    ],
  },

  // ========================================
  // SKILLS VIEW
  // ========================================
  skills: {
    items: [
      { name: 'React / Next.js', level: 95, category: 'Frontend' },
      { name: 'TypeScript', level: 90, category: 'Frontend' },
      { name: 'Node.js', level: 88, category: 'Backend' },
      { name: 'Python', level: 82, category: 'Backend' },
      { name: 'PostgreSQL', level: 85, category: 'Database' },
      { name: 'AWS', level: 78, category: 'DevOps' },
      { name: 'Docker', level: 80, category: 'DevOps' },
      { name: 'GraphQL', level: 75, category: 'API' },
    ],
    tools: [
      { name: 'VS Code', icon: '💻' },
      { name: 'Git', icon: '📝' },
      { name: 'Figma', icon: '🎨' },
      { name: 'Jest', icon: '🧪' },
      { name: 'Linux', icon: '🐧' },
      { name: 'Vercel', icon: '▲' },
    ],
    certifications: ['AWS Certified', 'Google Cloud', 'Meta React'],
  },

  // ========================================
  // PROJECTS VIEW
  // ========================================
  projects: {
    items: [
      {
        id: 'MISSION-001',
        name: 'Nebula Platform',
        description: 'Enterprise SaaS platform with real-time analytics',
        tech: ['React', 'Node.js', 'PostgreSQL'],
        status: 'COMPLETE',
        difficulty: 'HIGH',
      },
      {
        id: 'MISSION-002',
        name: 'Pulse Health',
        description: 'Healthcare dashboard for patient monitoring',
        tech: ['Next.js', 'Python', 'AWS'],
        status: 'COMPLETE',
        difficulty: 'HIGH',
      },
      {
        id: 'MISSION-003',
        name: 'Commerce Engine',
        description: 'Headless e-commerce solution with multi-currency',
        tech: ['TypeScript', 'GraphQL', 'Stripe'],
        status: 'COMPLETE',
        difficulty: 'MEDIUM',
      },
      {
        id: 'MISSION-004',
        name: 'DataViz Studio',
        description: 'Interactive data visualization toolkit',
        tech: ['D3.js', 'React', 'WebGL'],
        status: 'IN PROGRESS',
        difficulty: 'HIGH',
      },
    ],
    totalMissions: '50+',
  },

  // ========================================
  // RIGHT PANEL SYSTEMS
  // ========================================
  systems: [
    { name: 'Frontend Engine', status: 'active' },
    { name: 'Backend Core', status: 'active' },
    { name: 'Database Link', status: 'active' },
    { name: 'API Gateway', status: 'active' },
    { name: 'Build Pipeline', status: 'warning' },
  ],

  // ========================================
  // CONTACT VIEW
  // ========================================
  contact: {
    form: {
      fields: [
        { name: 'name', label: 'SENDER ID', type: 'text', placeholder: 'Your name' },
        { name: 'email', label: 'FREQUENCY', type: 'email', placeholder: 'your@email.com' },
        { name: 'message', label: 'MESSAGE', type: 'textarea', placeholder: 'Your transmission...' },
      ],
      submitLabel: 'SEND TRANSMISSION',
      successMessage: 'MESSAGE TRANSMITTED',
      successEta: 'Response ETA: 24-48 hours',
    },
    channels: [
      { label: 'Email', value: 'hello@command.dev', icon: '📧', href: 'mailto:hello@command.dev' },
      { label: 'GitHub', value: 'github.com/alexdev', icon: '💻', href: 'https://github.com' },
      { label: 'LinkedIn', value: 'linkedin.com/in/alexdev', icon: '🔗', href: 'https://linkedin.com' },
      { label: 'Twitter', value: '@alexdev', icon: '🐦', href: 'https://twitter.com' },
    ],
    availability: [
      'Full-time Positions',
      'Contract Work',
      'Technical Consulting',
      'Open Source Collaboration',
    ],
  },

  // ========================================
  // BOTTOM BAR
  // ========================================
  bottomBar: {
    controls: [
      { label: 'INIT', active: true },
      { label: 'SCAN', active: false },
      { label: 'SAVE', active: false },
      { label: 'LOAD', active: false },
      { label: 'EXEC', active: true },
    ],
    coordinates: {
      lat: '40.7128°N',
      lon: '74.0060°W',
    },
    socialLinks: [
      { label: 'GITHUB', icon: '💻', href: 'https://github.com' },
      { label: 'LINKEDIN', icon: '🔗', href: 'https://linkedin.com' },
    ],
  },

  // ========================================
  // METADATA
  // ========================================
  metadata: {
    title: 'Alex Developer | Command Center',
    description: 'Full-Stack Engineer navigating the digital cosmos',
    keywords: ['developer', 'portfolio', 'react', 'full-stack'],
  },
}

export default siteConfig
