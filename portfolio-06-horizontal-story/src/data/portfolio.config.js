/**
 * PORTFOLIO CONFIGURATION
 * ========================
 * Single source of truth for all portfolio content.
 * Edit this file to transform the portfolio into your own.
 */

export const siteConfig = {
  // ============================================
  // IDENTITY
  // ============================================
  identity: {
    name: 'Chronicle',
    tagline: 'Digital Storyteller & Creative Developer',
    email: 'hello@chronicle.dev',
    location: 'San Francisco, CA',
    availability: 'Open to opportunities',
    resumeUrl: '/resume.pdf',
  },

  // ============================================
  // BRANDING
  // ============================================
  branding: {
    logo: {
      accent: 'CHRON',
      base: 'ICLE',
    },
    copyright: '© 2024 CHRONICLE. All stories reserved.',
  },

  // ============================================
  // THEME TOKENS
  // ============================================
  theme: {
    colors: {
      dark: '#0a0a0a',
      light: '#f5f5f5',
      accent: '#ff6b35',
      secondary: '#004e98',
      muted: '#6b6b6b',
      gradientStart: '#ff6b35',
      gradientEnd: '#ff9f1c',
    },
    fonts: {
      display: "'Playfair Display', serif",
      sans: "'Inter', sans-serif",
    },
  },

  // ============================================
  // NAVIGATION / CHAPTERS
  // ============================================
  chapters: [
    { id: 'intro', title: 'The Beginning', number: '01' },
    { id: 'origin', title: 'Origin Story', number: '02' },
    { id: 'skills', title: 'Arsenal', number: '03' },
    { id: 'work', title: 'Chapters', number: '04' },
    { id: 'philosophy', title: 'Philosophy', number: '05' },
    { id: 'future', title: 'Next Chapter', number: '06' },
  ],

  // ============================================
  // HERO / INTRO SECTION
  // ============================================
  intro: {
    chapterLabel: 'Chapter One',
    headline: {
      line1: 'The',
      line2: 'Beginning',
    },
    subtitle: 'Every story has a starting point. This is mine. A chronicle of code, creativity, and continuous growth.',
    scrollPrompt: 'Scroll horizontally',
    particleCount: 20,
  },

  // ============================================
  // ORIGIN / TIMELINE
  // ============================================
  origin: {
    chapterLabel: 'Chapter Two',
    headline: {
      line1: 'Origin',
      line2: 'Story',
    },
    description: [
      "It all started with curiosity and a blank text editor. What began as tinkering became a passion, then a career, and now a way of life.",
      "From self-taught coder to leading teams, every step has been a chapter in this ongoing story of growth and discovery."
    ],
    timeline: [
      { year: '2016', event: 'First line of code', icon: '💻' },
      { year: '2018', event: 'First web project', icon: '🌐' },
      { year: '2020', event: 'Professional journey begins', icon: '🚀' },
      { year: '2022', event: 'Lead developer role', icon: '👑' },
      { year: '2024', event: 'Freelance & consulting', icon: '✨' },
    ],
  },

  // ============================================
  // SKILLS / ARSENAL
  // ============================================
  skills: {
    chapterLabel: 'Chapter Three',
    headline: {
      prefix: 'The',
      highlight: 'Arsenal',
    },
    subtitle: 'Tools and technologies mastered over years of building digital experiences',
    categories: [
      {
        category: 'Frontend',
        items: ['React', 'Next.js', 'TypeScript', 'TailwindCSS'],
        color: '#ff6b35',
        icon: '🎨',
      },
      {
        category: 'Backend',
        items: ['Node.js', 'Python', 'PostgreSQL', 'GraphQL'],
        color: '#004e98',
        icon: '⚙️',
      },
      {
        category: 'Creative',
        items: ['Three.js', 'GSAP', 'Figma', 'Motion Design'],
        color: '#9b5de5',
        icon: '✨',
      },
      {
        category: 'Tools',
        items: ['Git', 'Docker', 'AWS', 'CI/CD'],
        color: '#00f5d4',
        icon: '🛠️',
      },
    ],
  },

  // ============================================
  // PROJECTS / WORK
  // ============================================
  projects: {
    chapterLabel: 'Chapter Four',
    headline: {
      prefix: 'Selected',
      highlight: 'Works',
    },
    items: [
      {
        id: 1,
        title: 'Nebula',
        subtitle: 'Digital Experience Platform',
        description: 'A cloud-based platform for creating immersive digital experiences with real-time collaboration.',
        year: '2024',
        tech: ['React', 'Three.js', 'Node.js'],
        color: '#ff6b35',
        link: '#',
        image: '/projects/nebula.jpg',
      },
      {
        id: 2,
        title: 'Pulse',
        subtitle: 'Health & Wellness App',
        description: 'Mobile-first wellness tracking with AI-powered insights and personalized recommendations.',
        year: '2023',
        tech: ['React Native', 'Python', 'TensorFlow'],
        color: '#00f5d4',
        link: '#',
        image: '/projects/pulse.jpg',
      },
      {
        id: 3,
        title: 'Vertex',
        subtitle: 'Brand Identity System',
        description: 'Complete visual identity and design system for a fintech startup.',
        year: '2023',
        tech: ['Figma', 'Motion', 'React'],
        color: '#9b5de5',
        link: '#',
        image: '/projects/vertex.jpg',
      },
    ],
  },

  // ============================================
  // PHILOSOPHY
  // ============================================
  philosophy: {
    chapterLabel: 'Chapter Five',
    headline: {
      prefix: 'My',
      highlight: 'Philosophy',
    },
    quote: {
      text: '"Code is poetry. Design is language. Together, they tell stories that connect people with possibilities."',
      attribution: '— My guiding principle',
    },
    beliefs: [
      {
        title: 'Craft Over Haste',
        description: 'Quality takes time. I believe in thoughtful, well-crafted solutions that stand the test of time.',
        icon: '🎯',
      },
      {
        title: 'Always Learning',
        description: "Technology evolves rapidly. Continuous learning is not optional—it's essential.",
        icon: '📚',
      },
      {
        title: 'User First',
        description: 'Technology should serve people, not the other way around. Every decision starts with the user.',
        icon: '💡',
      },
    ],
  },

  // ============================================
  // CONTACT / FUTURE
  // ============================================
  contact: {
    chapterLabel: 'The Next Chapter',
    headline: {
      line1: "Let's Write",
      line2: 'Together',
    },
    description: "This story isn't finished yet. I'm always looking for new chapters—collaborations, opportunities, and connections that push boundaries.",
    cta: {
      text: 'Start a Conversation',
      href: 'mailto:hello@chronicle.dev',
    },
  },

  // ============================================
  // SOCIAL LINKS
  // ============================================
  socials: [
    { name: 'GitHub', url: 'https://github.com', icon: '🔗' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
    { name: 'Twitter', url: 'https://twitter.com', icon: '🐦' },
    { name: 'Email', url: 'mailto:hello@chronicle.dev', icon: '📧' },
  ],

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'Chronicle | Digital Storyteller & Creative Developer',
    description: 'A chronicle of code, creativity, and continuous growth. Explore the story of a developer pushing boundaries.',
    keywords: ['developer', 'portfolio', 'creative', 'frontend', 'react', 'design'],
    ogImage: '/og-image.jpg',
    twitterHandle: '@chronicle',
  },
}

export default siteConfig
