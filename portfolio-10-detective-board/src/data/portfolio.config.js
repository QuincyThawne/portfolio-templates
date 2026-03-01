/**
 * PORTFOLIO.CONFIG.JS - DETECTIVE BOARD THEME
 * ============================================
 * Investigation-style corkboard portfolio.
 * Edit ALL content from this single file.
 */

export const siteConfig = {
  // ========================================
  // IDENTITY
  // ========================================
  identity: {
    name: 'Alex Developer',
    role: 'Full-Stack Developer | Code Specialist | Bug Investigator',
    caseNumber: '2024-DEV',
  },

  // ========================================
  // BRANDING
  // ========================================
  branding: {
    classification: 'TOP SECRET',
    status: 'AVAILABLE FOR HIRE',
  },

  // ========================================
  // NAVIGATION TABS
  // ========================================
  navigation: [
    { id: 'evidence', label: 'Evidence' },
    { id: 'skills', label: 'Skills' },
    { id: 'cases', label: 'Cases' },
    { id: 'contact', label: 'Contact' },
  ],

  // ========================================
  // SUSPECT PROFILE (Main polaroid)
  // ========================================
  profile: {
    emoji: '👨‍💻',
    caption: 'SUSPECT: Alex Developer',
    position: { top: '20px', left: '50px' },
    rotation: -5,
    pinColor: 'red',
  },

  // ========================================
  // MOTIVE (Sticky note about you)
  // ========================================
  motive: {
    title: 'MOTIVE:',
    content: 'Passionate about creating exceptional digital experiences. Addicted to clean code.',
    position: { top: '30px', left: '280px' },
    rotation: 3,
    pinColor: 'yellow',
  },

  // ========================================
  // SKILLS EVIDENCE
  // ========================================
  skills: {
    title: 'KNOWN ABILITIES',
    position: { top: '50px', right: '50px' },
    rotation: 2,
    pinColor: 'blue',
    items: [
      { name: 'React / Next.js', level: 'Expert' },
      { name: 'TypeScript', level: 'Expert' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'Python', level: 'Proficient' },
      { name: 'PostgreSQL', level: 'Advanced' },
      { name: 'Three.js', level: 'Intermediate' },
    ],
  },

  // ========================================
  // TIMELINE
  // ========================================
  timeline: {
    title: 'TIMELINE OF ACTIVITIES',
    position: { top: '280px', left: '100px' },
    rotation: -2,
    pinColor: 'red',
    wide: true,
    events: [
      { year: '2016', label: 'First Code' },
      { year: '2018', label: 'First Job' },
      { year: '2020', label: 'Lead Dev' },
      { year: '2024', label: 'Freelance' },
    ],
  },

  // ========================================
  // PROJECTS (Case Files)
  // ========================================
  projects: [
    {
      id: 1,
      emoji: '💿',
      caption: 'CASE: Nebula Platform',
      position: { top: '300px', right: '80px' },
      rotation: -3,
      pinColor: 'green',
    },
    {
      id: 2,
      emoji: '💓',
      caption: 'CASE: Pulse Health',
      position: { top: '320px', right: '280px' },
      rotation: 5,
      pinColor: 'red',
    },
  ],

  // ========================================
  // TOOLS
  // ========================================
  tools: {
    title: 'TOOLS IN POSSESSION',
    position: { top: '480px', left: '300px' },
    rotation: 1,
    pinColor: 'yellow',
    items: ['Git', 'Docker', 'AWS', 'Figma', 'VS Code', 'Linux'],
  },

  // ========================================
  // CONTACT
  // ========================================
  contact: {
    title: '📞 CONTACT INFO:',
    position: { top: '450px', left: '50px' },
    rotation: -4,
    pinColor: 'blue',
    items: [
      { icon: '📧', value: 'hello@detective.dev' },
      { icon: '🔗', value: 'github.com/alexdev' },
      { icon: '💼', value: 'linkedin.com/in/alexdev' },
    ],
  },

  // ========================================
  // QUOTE NOTE
  // ========================================
  quote: {
    text: '"The code never lies... comments sometimes do."',
    attribution: "- Subject's motto",
    position: { bottom: '50px', right: '100px' },
    rotation: 6,
    pinColor: 'green',
    color: 'pink',
  },

  // ========================================
  // STRING CONNECTIONS (decorative)
  // ========================================
  strings: [
    { from: { x: 150, y: 100 }, to: { x: 400, y: 300 } },
    { from: { x: 400, y: 300 }, to: { x: 700, y: 200 } },
    { from: { x: 700, y: 200 }, to: { x: 900, y: 400 } },
  ],

  // ========================================
  // DECORATIONS (Coffee stains)
  // ========================================
  decorations: [
    { type: 'coffee-stain', position: { top: '200px', right: '100px' } },
    { type: 'coffee-stain', position: { bottom: '300px', left: '50px' } },
  ],

  // ========================================
  // SOCIALS
  // ========================================
  socials: [
    { platform: 'GitHub', url: 'https://github.com/alexdev', icon: '🔗' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/alexdev', icon: '💼' },
    { platform: 'Email', url: 'mailto:hello@detective.dev', icon: '📧' },
  ],

  // ========================================
  // METADATA
  // ========================================
  metadata: {
    title: 'Alex Developer | Detective Portfolio',
    description: 'Full-Stack Developer investigating digital solutions',
    keywords: ['developer', 'portfolio', 'react', 'full-stack'],
  },
}

export default siteConfig
