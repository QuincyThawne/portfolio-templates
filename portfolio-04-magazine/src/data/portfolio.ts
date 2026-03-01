// ================================================
// PORTFOLIO CONFIGURATION - MAGAZINE STYLE
// ================================================
// Edit this file to customize your portfolio.
// All personal information, projects, skills, and
// contact details can be modified here.
// ================================================

// ================================================
// TYPE DEFINITIONS
// ================================================

export interface PersonalInfo {
  name: string
  firstName: string
  lastName: string
  title: string
  tagline: string
  description: string
  location: {
    city: string
    state: string
    country: string
    timezone: string
  }
  availability: {
    status: 'available' | 'busy' | 'unavailable'
    message: string
  }
  avatar?: string
  resumeUrl?: string
}

export interface SocialLink {
  name: string
  url: string
  icon?: string
}

export interface ContactInfo {
  email: string
  phone?: string
  socials: SocialLink[]
}

export interface Project {
  number: string
  title: string
  category: string
  year: string
  description: string
  image?: string
  link?: string
  technologies?: string[]
  featured?: boolean
}

export interface SkillCategory {
  title: string
  skills: string[]
}

export interface Stat {
  value: string
  label: string
}

export interface SiteConfig {
  name: string
  logoText: string
  issueNumber: string
  issueTitle: string
  year: string
  footerText: string
  copyrightText: string
}

export interface MarqueeConfig {
  words: string[]
  speed: number
}

export interface NavigationItem {
  label: string
  href: string
}

// ================================================
// SITE CONFIGURATION
// ================================================
export const siteConfig: SiteConfig = {
  name: 'EDITION',
  logoText: 'EDITION',
  issueNumber: '001',
  issueTitle: 'CREATIVE DEVELOPER',
  year: '2024',
  footerText: 'Designed & Built with precision',
  copyrightText: '© 2024 EDITION. All rights reserved.',
}

// ================================================
// NAVIGATION
// ================================================
export const navigation: NavigationItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

// ================================================
// PERSONAL INFORMATION
// ================================================
export const personalInfo: PersonalInfo = {
  name: 'Jordan Mitchell',
  firstName: 'Jordan',
  lastName: 'Mitchell',
  title: 'Creative Developer',
  tagline: 'Digital Artisan',
  description: `Crafting exceptional digital experiences through the intersection 
of design excellence and technical innovation.`,
  location: {
    city: 'New York',
    state: 'NY',
    country: 'USA',
    timezone: 'EST',
  },
  availability: {
    status: 'available',
    message: 'Open for projects',
  },
  avatar: '/images/avatar.jpg',
  resumeUrl: '/resume.pdf',
}

// ================================================
// CONTACT INFORMATION
// ================================================
export const contactInfo: ContactInfo = {
  email: 'hello@edition.dev',
  phone: '+1 (555) 123-4567',
  socials: [
    { name: 'Twitter', url: 'https://twitter.com/edition' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/edition' },
    { name: 'Dribbble', url: 'https://dribbble.com/edition' },
    { name: 'GitHub', url: 'https://github.com/edition' },
  ],
}

// ================================================
// HERO SECTION
// ================================================
export const heroConfig = {
  headline: {
    line1: 'Digital',
    line2: 'Artisan',
    line2Italic: true,
  },
  backgroundNumber: '01',
}

// ================================================
// ABOUT SECTION
// ================================================
export const aboutConfig = {
  sectionNumber: '02',
  headline: `I believe in the power of thoughtful design and clean code to create 
meaningful digital experiences.`,
  description: `With over 7 years of experience crafting digital products, I've developed 
a unique approach that combines strategic thinking with pixel-perfect execution. 
My work spans brand identities, immersive websites, and complex web applications.`,
  imageCaption: 'Portrait by James Wilson, 2024',
  stats: [
    { value: '7+', label: 'Years Experience' },
    { value: '50+', label: 'Projects Delivered' },
    { value: '12', label: 'Awards Won' },
  ] as Stat[],
}

// ================================================
// PROJECTS / WORK
// ================================================
export const workConfig = {
  sectionNumber: '03',
  headline: `A curated selection of projects that showcase my approach to design and development.`,
  viewAllText: 'View All Projects',
  viewAllLink: '/projects',
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'Nebula',
    category: '3D Experience',
    year: '2024',
    description: 'An immersive data visualization platform for space exploration.',
    image: '/images/projects/nebula.jpg',
    link: '/projects/nebula',
    technologies: ['Three.js', 'React', 'WebGL', 'D3.js'],
    featured: true,
  },
  {
    number: '02',
    title: 'Pulse',
    category: 'Mobile App',
    year: '2023',
    description: 'Health tracking reimagined with beautiful data visualizations.',
    image: '/images/projects/pulse.jpg',
    link: '/projects/pulse',
    technologies: ['React Native', 'Node.js', 'MongoDB'],
    featured: true,
  },
  {
    number: '03',
    title: 'Flux',
    category: 'Web Application',
    year: '2023',
    description: 'Real-time collaboration platform for distributed teams.',
    image: '/images/projects/flux.jpg',
    link: '/projects/flux',
    technologies: ['Next.js', 'Socket.io', 'PostgreSQL'],
    featured: true,
  },
  {
    number: '04',
    title: 'Vertex',
    category: 'Brand Identity',
    year: '2022',
    description: 'Complete brand redesign for a leading tech company.',
    image: '/images/projects/vertex.jpg',
    link: '/projects/vertex',
    technologies: ['Figma', 'After Effects', 'Illustrator'],
    featured: false,
  },
  {
    number: '05',
    title: 'Aurora',
    category: 'E-Commerce',
    year: '2022',
    description: 'Luxury fashion e-commerce platform with immersive shopping experience.',
    image: '/images/projects/aurora.jpg',
    link: '/projects/aurora',
    technologies: ['Next.js', 'Shopify', 'Tailwind'],
    featured: false,
  },
  {
    number: '06',
    title: 'Catalyst',
    category: 'SaaS Platform',
    year: '2021',
    description: 'Analytics dashboard for startup metrics and growth tracking.',
    image: '/images/projects/catalyst.jpg',
    link: '/projects/catalyst',
    technologies: ['React', 'Node.js', 'Chart.js'],
    featured: false,
  },
]

// ================================================
// SKILLS / CAPABILITIES
// ================================================
export const skillsConfig = {
  sectionNumber: '04',
  headline: 'A versatile toolkit refined through years of practice and experimentation.',
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Development',
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Three.js', 'GSAP'],
  },
  {
    title: 'Design',
    skills: ['Figma', 'After Effects', 'Blender', 'Photoshop', 'Illustrator'],
  },
  {
    title: 'Strategy',
    skills: ['UX Research', 'Brand Strategy', 'Content Strategy', 'Analytics'],
  },
]

// ================================================
// CONTACT SECTION
// ================================================
export const contactConfig = {
  sectionNumber: '05',
  headline: {
    line1: "Let's create",
    line2: 'something',
    line2Italic: true,
    line3: 'extraordinary',
  },
  emailLabel: 'Get in touch',
  socialLabel: 'Follow along',
}

// ================================================
// MARQUEE SECTION
// ================================================
export const marqueeConfig: MarqueeConfig = {
  words: ['Creative', '•', 'Developer', '•', 'Designer', '•', 'Innovator', '•', 'Architect', '•', 'Strategist', '•'],
  speed: 30,
}

// ================================================
// THEME CONFIGURATION
// ================================================
export const themeConfig = {
  colors: {
    black: '#0d0d0d',
    white: '#fafaf9',
    cream: '#f5f5dc',
    red: '#ff3333',
    gold: '#c9a227',
  },
  fonts: {
    display: 'Playfair Display, serif',
    sans: 'Helvetica Neue, Arial, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },
}

// ================================================
// ANIMATION SETTINGS
// ================================================
export const animationConfig = {
  enabled: true,
  reducedMotion: false,
  revealDelay: 0.1,
  staggerDelay: 0.05,
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 1.0,
  },
  ease: {
    smooth: [0.19, 1, 0.22, 1],
    bounce: [0.68, -0.55, 0.265, 1.55],
    sharp: [0.77, 0, 0.175, 1],
  },
}
