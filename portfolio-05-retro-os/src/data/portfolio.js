// ==============================================
// RETRO OS PORTFOLIO CONFIGURATION
// Edit this file to personalize your portfolio
// ==============================================

export const personalInfo = {
  name: 'Alex Chen',
  firstName: 'Alex',
  lastName: 'Chen',
  username: 'alexchen',
  title: 'Creative Developer',
  tagline: 'Building the future, one pixel at a time',
  email: 'alex@chen.dev',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  website: 'alexchen.dev',
  avatar: '👨‍💻',
  yearsExperience: 7,
  status: 'Available for hire',
  specialty: 'Frontend Development',
  
  bio: {
    short: 'Creative developer passionate about retro aesthetics and modern technology.',
    paragraphs: [
      "Welcome to my portfolio! I'm a passionate developer with 7+ years of experience creating digital experiences.",
      "I specialize in web applications, interactive visualizations, and user interfaces that delight.",
      "When I'm not coding, you can find me collecting vintage computers, playing retro games, or experimenting with creative coding.",
    ],
    funFacts: [
      'First computer: Windows 95 Compaq',
      'Favorite OS: Windows XP (aesthetic only!)',
      'Coffee preference: Cold brew, always',
      'Current side project: Building a CSS art gallery',
    ],
  },
}

// Desktop configuration
export const desktopConfig = {
  wallpaperColor: '#008080', // Classic teal
  osName: 'PIXEL.OS',
  osVersion: '2024',
}

// Desktop icons configuration
export const desktopIcons = [
  { id: 'about', label: 'About Me', icon: '👤' },
  { id: 'projects', label: 'My Projects', icon: '📁' },
  { id: 'skills', label: 'Skills.txt', icon: '📄' },
  { id: 'contact', label: 'Contact', icon: '📧' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'notepad', label: 'Notepad', icon: '📝' },
  { id: 'terminal', label: 'Terminal', icon: '🖥️' },
  { id: 'minesweeper', label: 'Minesweeper', icon: '💣' },
  { id: 'resume', label: 'Resume.pdf', icon: '📑' },
]

// Start menu configuration
export const startMenuConfig = {
  pinnedItems: [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'projects', label: 'My Projects', icon: '📁' },
    { id: 'skills', label: 'Skills', icon: '📄' },
    { id: 'contact', label: 'Contact', icon: '📧' },
  ],
  accessories: [
    { id: 'notepad', label: 'Notepad', icon: '📝' },
    { id: 'terminal', label: 'Terminal', icon: '🖥️' },
  ],
  games: [
    { id: 'minesweeper', label: 'Minesweeper', icon: '💣' },
  ],
}

// Window configurations
export const windowConfigs = {
  about: { title: 'About Me', icon: '👤', width: 500, height: 400 },
  projects: { title: 'My Projects', icon: '📁', width: 600, height: 500 },
  skills: { title: 'Skills.txt - Notepad', icon: '📄', width: 450, height: 400 },
  contact: { title: 'Contact', icon: '📧', width: 400, height: 320 },
  experience: { title: 'Work Experience', icon: '💼', width: 550, height: 450 },
  notepad: { title: 'Untitled - Notepad', icon: '📝', width: 450, height: 350 },
  terminal: { title: 'Command Prompt', icon: '🖥️', width: 550, height: 400 },
  minesweeper: { title: 'Minesweeper', icon: '💣', width: 300, height: 380 },
  resume: { title: 'Resume.pdf', icon: '📑', width: 500, height: 600 },
}

// Skills data
export const skills = [
  {
    category: 'FRONTEND DEVELOPMENT',
    items: [
      { name: 'React/Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'TailwindCSS', level: 92 },
      { name: 'Vue.js', level: 70 },
    ],
  },
  {
    category: 'BACKEND DEVELOPMENT',
    items: [
      { name: 'Node.js', level: 88 },
      { name: 'Python', level: 80 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'GraphQL', level: 75 },
    ],
  },
  {
    category: 'CREATIVE TOOLS',
    items: [
      { name: 'Three.js/WebGL', level: 85 },
      { name: 'GSAP', level: 88 },
      { name: 'Figma', level: 80 },
      { name: 'Blender', level: 60 },
    ],
  },
  {
    category: 'DEVOPS & TOOLS',
    items: [
      { name: 'Git', level: 95 },
      { name: 'Docker', level: 75 },
      { name: 'AWS', level: 72 },
      { name: 'Linux', level: 85 },
    ],
  },
]

// Projects data
export const projects = [
  {
    id: 'project-1',
    name: 'RetroWave Dashboard',
    description: 'A synthwave-inspired analytics dashboard with real-time data visualization and nostalgic 80s aesthetics.',
    icon: '📊',
    tech: ['React', 'D3.js', 'TailwindCSS', 'Framer Motion'],
    status: 'Completed',
    github: 'https://github.com/alexchen/retrowave-dashboard',
    demo: 'https://retrowave.demo.com',
    year: 2024,
  },
  {
    id: 'project-2',
    name: 'PixelChat',
    description: 'Real-time messaging app with pixel art avatars and retro game-inspired UI.',
    icon: '💬',
    tech: ['Next.js', 'Socket.io', 'PostgreSQL', 'Prisma'],
    status: 'In Development',
    github: 'https://github.com/alexchen/pixelchat',
    demo: null,
    year: 2024,
  },
  {
    id: 'project-3',
    name: 'VHS Portfolio',
    description: 'A portfolio template with VHS tape aesthetics, scan lines, and retro transitions.',
    icon: '📼',
    tech: ['React', 'GSAP', 'CSS Animations'],
    status: 'Completed',
    github: 'https://github.com/alexchen/vhs-portfolio',
    demo: 'https://vhs.demo.com',
    year: 2023,
  },
  {
    id: 'project-4',
    name: 'Terminal Todo',
    description: 'A CLI-inspired todo app that runs in the browser with vim-like keybindings.',
    icon: '✅',
    tech: ['TypeScript', 'React', 'LocalStorage'],
    status: 'Completed',
    github: 'https://github.com/alexchen/terminal-todo',
    demo: 'https://terminal-todo.demo.com',
    year: 2023,
  },
]

// Experience data
export const experiences = [
  {
    id: 'exp-1',
    period: '2022 - Present',
    role: 'Senior Frontend Developer',
    company: 'TechNova Inc.',
    location: 'San Francisco, CA',
    description: 'Leading frontend architecture for enterprise SaaS platform serving 100k+ users.',
    highlights: [
      'Architected micro-frontend system reducing deployment time by 60%',
      'Led team of 5 developers on design system implementation',
      'Improved Core Web Vitals scores by 40%',
    ],
    tech: ['React', 'TypeScript', 'GraphQL', 'AWS'],
  },
  {
    id: 'exp-2',
    period: '2020 - 2022',
    role: 'Frontend Developer',
    company: 'Creative Digital Agency',
    location: 'Los Angeles, CA',
    description: 'Built interactive web experiences for Fortune 500 clients.',
    highlights: [
      'Developed 30+ client websites with 98% satisfaction rate',
      'Created reusable component library',
      'Implemented complex animations using GSAP',
    ],
    tech: ['React', 'Vue.js', 'GSAP', 'Three.js'],
  },
  {
    id: 'exp-3',
    period: '2018 - 2020',
    role: 'Junior Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    description: 'Full-stack development for early-stage startup.',
    highlights: [
      'Built MVP that secured $2M seed funding',
      'Wore multiple hats: frontend, backend, DevOps',
      'Grew from junior to mid-level in 18 months',
    ],
    tech: ['JavaScript', 'Node.js', 'MongoDB', 'Docker'],
  },
]

// Social links
export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/alexchen', icon: '🐙' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/alexchen', icon: '💼' },
  { name: 'Twitter', url: 'https://twitter.com/alexchen', icon: '🐦' },
  { name: 'Email', url: 'mailto:alex@chen.dev', icon: '📧' },
]

// Boot sequence messages
export const bootMessages = [
  'Starting PIXEL.OS...',
  'Loading system files...',
  'Initializing portfolio modules...',
  'Loading projects database...',
  'Mounting skills directories...',
  'Starting window manager...',
  'Loading user profile...',
  'Ready.',
]

// Error messages for BSOD Easter egg
export const errorMessages = [
  'CRITICAL_PORTFOLIO_OVERLOAD',
  'SKILLS_BUFFER_OVERFLOW',
  'TOO_MANY_SIDE_PROJECTS',
  'COFFEE_EXCEPTION_NOT_HANDLED',
  'CREATIVITY_PAGE_FAULT',
  'DEADLINE_NOT_FOUND',
]

// Terminal commands
export const terminalCommands = {
  help: 'Available commands: help, about, skills, projects, contact, clear, whoami, neofetch, hack, matrix',
  about: `Name: ${personalInfo.name}\nTitle: ${personalInfo.title}\nLocation: ${personalInfo.location}`,
  whoami: personalInfo.username,
  clear: '[CLEAR]',
  hack: 'Initiating hack sequence... Just kidding! This is a portfolio 😄',
  matrix: 'Wake up, Neo... The Matrix has you...',
}

// Helper function to generate skill bar
export const generateSkillBar = (level, width = 10) => {
  const filled = Math.round((level / 100) * width)
  const empty = width - filled
  return '█'.repeat(filled) + '░'.repeat(empty)
}

export default {
  personalInfo,
  desktopConfig,
  desktopIcons,
  startMenuConfig,
  windowConfigs,
  skills,
  projects,
  experiences,
  socialLinks,
  bootMessages,
  errorMessages,
  terminalCommands,
  generateSkillBar,
}
