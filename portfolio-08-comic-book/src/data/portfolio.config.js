/**
 * PORTFOLIO CONFIGURATION - COMIC BOOK
 * ======================================
 * Single source of truth for all portfolio content.
 * Edit this file to transform the portfolio into your own.
 */

export const siteConfig = {
  // ============================================
  // IDENTITY
  // ============================================
  identity: {
    name: 'Alex',
    title: 'Developer',
    tagline: 'A web-slinging full-stack developer fighting bugs and crafting epic digital experiences!',
    email: 'hero@pow.dev',
    location: 'Metropolis',
    availability: 'Ready for action!',
  },

  // ============================================
  // BRANDING
  // ============================================
  branding: {
    logo: 'POW!',
    logoStyle: 'action', // 'action', 'speech', 'thought'
    copyright: '© 2024 POW! All hero rights reserved.',
    tagline: 'Made with 💥 and lots of ☕',
    footerLinks: [
      { label: 'GitHub', href: '#', icon: '🔗' },
      { label: 'LinkedIn', href: '#', icon: '💼' },
      { label: 'Twitter', href: '#', icon: '🐦' },
    ],
  },

  // ============================================
  // THEME TOKENS
  // ============================================
  theme: {
    colors: {
      red: '#ff3b3f',
      blue: '#2196f3',
      cyan: '#00bcd4',
      pink: '#e91e63',
      yellow: '#ffeb3b',
      cream: '#fff9c4',
      black: '#1a1a1a',
      white: '#ffffff',
    },
    effects: ['halftone', 'starburst', 'speedLines', 'zigzag'],
    fonts: {
      comic: "'Comic Neue', cursive",
      action: "'Bangers', cursive",
    },
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: {
    items: ['About', 'Skills', 'Projects', 'Contact'],
    cta: {
      text: 'HIRE ME!',
      href: '#contact',
      color: 'red',
    },
  },

  // ============================================
  // HERO SECTION
  // ============================================
  hero: {
    greeting: {
      text: "Hey there! I'm",
      style: 'speech', // 'speech', 'thought', 'action'
    },
    headline: {
      lines: ['ALEX', 'DEVELOPER'],
      effect: 'action', // action text with stroke
    },
    subtitle: 'A web-slinging full-stack developer fighting bugs and crafting epic digital experiences!',
    cta: {
      primary: {
        text: 'VIEW WORK!',
        href: '#projects',
        color: 'yellow',
      },
      secondary: {
        text: 'CONTACT',
        href: '#contact',
        color: 'white',
      },
    },
    decorations: {
      actionWord: 'POW!',
      emoji: '💥',
    },
    stats: [
      { value: '7+', label: 'Years XP', color: 'red' },
      { value: '50+', label: 'Projects', color: 'blue' },
      { value: '∞', label: 'Coffee', color: 'pink' },
    ],
  },

  // ============================================
  // ABOUT SECTION
  // ============================================
  about: {
    panelTitle: 'ORIGIN STORY',
    panelNumber: '#01',
    quote: '"With great code comes great responsibility..."',
    paragraphs: [
      "By day, I'm a **Full-Stack Developer** wielding the mighty powers of React, Node.js, and TypeScript. By night... well, also coding. 🦸",
      "My journey began when I first discovered HTML in my bedroom lair. Since then, I've been on a mission to vanquish bugs, rescue clients from bad UX, and build digital experiences that truly **POW!**",
    ],
    badges: [
      { text: '🎯 PROBLEM SOLVER', color: 'yellow' },
      { text: '🚀 FAST LEARNER', color: 'cyan' },
      { text: '☕ COFFEE POWERED', color: 'pink' },
    ],
    timeline: [
      { year: '2016', event: 'First Line of Code', color: 'red', emoji: '💻' },
      { year: '2018', event: 'Built First App', color: 'blue', emoji: '📱' },
      { year: '2020', event: 'Joined Tech Co', color: 'cyan', emoji: '🏢' },
      { year: '2024', event: 'Freelance Hero', color: 'pink', emoji: '⚡' },
    ],
  },

  // ============================================
  // SKILLS SECTION
  // ============================================
  skills: {
    panelTitle: ['SUPER', 'POWERS!'],
    panelNumber: '#02',
    technical: [
      { name: 'React', level: 95, color: 'blue' },
      { name: 'TypeScript', level: 90, color: 'cyan' },
      { name: 'Node.js', level: 85, color: 'red' },
      { name: 'Next.js', level: 88, color: 'pink' },
      { name: 'Python', level: 75, color: 'yellow' },
      { name: 'CSS/Tailwind', level: 92, color: 'blue' },
    ],
    tools: [
      { name: 'Git', icon: '🔧' },
      { name: 'Docker', icon: '🐳' },
      { name: 'AWS', icon: '☁️' },
      { name: 'Figma', icon: '🎨' },
      { name: 'VS Code', icon: '💻' },
      { name: 'Linux', icon: '🐧' },
    ],
  },

  // ============================================
  // PROJECTS SECTION
  // ============================================
  projects: {
    sectionTitle: 'EPIC BATTLES! (AKA PROJECTS)',
    items: [
      {
        id: 1,
        title: 'SUPER APP',
        subtitle: 'Web Platform',
        description: 'A powerful SaaS platform that saves the day for businesses everywhere!',
        tech: ['React', 'Node.js', 'PostgreSQL'],
        color: 'red',
        emoji: '🦸',
        links: {
          demo: '#',
          github: '#',
        },
      },
      {
        id: 2,
        title: 'HEALTH HERO',
        subtitle: 'Mobile App',
        description: 'Fitness tracking app that gives users the power of self-improvement!',
        tech: ['React Native', 'Firebase'],
        color: 'blue',
        emoji: '💪',
        links: {
          demo: '#',
          github: '#',
        },
      },
      {
        id: 3,
        title: 'CODE QUEST',
        subtitle: 'Game Platform',
        description: 'Learn to code through epic adventures and boss battles!',
        tech: ['Next.js', 'Three.js'],
        color: 'cyan',
        emoji: '🎮',
        links: {
          demo: '#',
          github: '#',
        },
      },
      {
        id: 4,
        title: 'PIXEL PERFECT',
        subtitle: 'Design Tool',
        description: 'Create stunning designs faster than a speeding bullet!',
        tech: ['Vue.js', 'Canvas API'],
        color: 'pink',
        emoji: '🎨',
        links: {
          demo: '#',
          github: '#',
        },
      },
    ],
    viewProjectText: 'VIEW PROJECT →',
    githubText: 'GITHUB',
  },

  // ============================================
  // CONTACT SECTION
  // ============================================
  contact: {
    actionWord: 'KAPOW!',
    headline: "LET'S TEAM UP!",
    subtitle: "Got a mission that needs a hero? I'm ready to assemble and fight for your project!",
    formPrompt: 'Send me a signal!',
    form: {
      fields: {
        name: { label: 'YOUR NAME', placeholder: 'Peter Parker' },
        email: { label: 'EMAIL', placeholder: 'hero@example.com' },
        message: { label: 'MESSAGE', placeholder: 'Tell me about your mission...' },
      },
      submitText: 'SEND MESSAGE! 💥',
    },
    info: [
      { icon: '📧', label: 'Email', value: 'hero@pow.dev', href: 'mailto:hero@pow.dev' },
      { icon: '🔗', label: 'GitHub', value: 'github.com/powdev', href: 'https://github.com/powdev' },
      { icon: '🐦', label: 'Twitter', value: '@powdev', href: 'https://twitter.com/powdev' },
    ],
    decoration: '🦸',
  },

  // ============================================
  // SOCIAL LINKS
  // ============================================
  socials: [
    { name: 'GitHub', icon: '🔗', url: 'https://github.com' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
    { name: 'Email', icon: '📧', url: 'mailto:hero@pow.dev' },
  ],

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'POW! | Full-Stack Developer Portfolio',
    description: 'A web-slinging full-stack developer fighting bugs and crafting epic digital experiences!',
    keywords: ['developer', 'portfolio', 'comic', 'creative', 'react', 'frontend'],
    ogImage: '/og-image.jpg',
    twitterHandle: '@powdev',
  },
}

// Helper function to get color value
export const getColor = (colorName) => {
  return siteConfig.theme.colors[colorName] || colorName
}

export default siteConfig
