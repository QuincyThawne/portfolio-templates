/**
 * PORTFOLIO DATA CONFIGURATION
 * ============================
 * Edit this file to personalize the portfolio with your own information.
 * All components will automatically use the data defined here.
 */

// ================== IDENTITY ==================
export const identity = {
  name: 'CYPHER',
  handle: 'cypher',
  title: 'Full-Stack Developer & Digital Architect',
  email: 'cypher.dev@proton.me',
  github: 'github.com/cypher-dev',
  linkedin: 'linkedin.com/in/cypher-dev',
  twitter: '@cypher_dev',
  discord: 'cypher#1337',
  location: 'The Matrix',
  pgpFingerprint: '4A2B 8C3D 9E0F 1234 5678 9ABC DEF0 1234 5678 9ABC',
}

// Generate ASCII art from name (you can replace with custom ASCII art)
export const ASCII_LOGO = `
 ██████╗██╗   ██╗██████╗ ██╗  ██╗███████╗██████╗ 
██╔════╝╚██╗ ██╔╝██╔══██╗██║  ██║██╔════╝██╔══██╗
██║      ╚████╔╝ ██████╔╝███████║█████╗  ██████╔╝
██║       ╚██╔╝  ██╔═══╝ ██╔══██║██╔══╝  ██╔══██╗
╚██████╗   ██║   ██║     ██║  ██║███████╗██║  ██║
 ╚═════╝   ╚═╝   ╚═╝     ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
`

// ================== SKILLS ==================
export const skills = {
  frontend: [
    { name: 'React/Next.js', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'TailwindCSS', level: 95 },
    { name: 'Vue/Nuxt', level: 70 },
  ],
  backend: [
    { name: 'Node.js', level: 90 },
    { name: 'Python', level: 80 },
    { name: 'Rust', level: 50 },
    { name: 'Go', level: 60 },
  ],
  tools: [
    { name: 'Docker/K8s', level: 80 },
    { name: 'AWS/GCP', level: 75 },
    { name: 'Git', level: 95 },
    { name: 'Linux', level: 85 },
  ],
  creative: [
    { name: 'Three.js/WebGL', level: 80 },
    { name: 'GSAP', level: 85 },
    { name: 'Figma', level: 75 },
    { name: 'Blender', level: 60 },
  ],
}

// ================== PROJECTS ==================
export const projects = [
  {
    name: 'NEURAL-NET-VISUALIZER',
    description: 'Interactive 3D neural network visualization tool',
    tech: ['Three.js', 'TensorFlow.js', 'React'],
    status: 'DEPLOYED',
    link: 'github.com/cypher/neural-viz',
  },
  {
    name: 'QUANTUM-COMPILER',
    description: 'Experimental quantum circuit compiler for educational purposes',
    tech: ['Rust', 'WASM', 'React'],
    status: 'BETA',
    link: 'github.com/cypher/quantum-compiler',
  },
  {
    name: 'SYNTH-WAVE-AUDIO',
    description: 'Web-based synthesizer with generative audio capabilities',
    tech: ['Web Audio API', 'Tone.js', 'Vue'],
    status: 'DEPLOYED',
    link: 'github.com/cypher/synth-wave',
  },
  {
    name: 'GRID-PROTOCOL',
    description: 'Decentralized file sharing protocol with E2E encryption',
    tech: ['Node.js', 'libp2p', 'WebRTC'],
    status: 'ALPHA',
    link: 'github.com/cypher/grid-protocol',
  },
  {
    name: 'VOID-CMS',
    description: 'Headless CMS with AI-powered content recommendations',
    tech: ['Next.js', 'PostgreSQL', 'OpenAI'],
    status: 'DEPLOYED',
    link: 'github.com/cypher/void-cms',
  },
]

// ================== EXPERIENCE ==================
export const experience = [
  {
    period: '2023 - PRESENT',
    role: 'SENIOR FRONTEND ARCHITECT',
    company: 'NEXUS TECHNOLOGIES',
    highlights: [
      'Led team of 8 engineers on flagship product',
      'Reduced bundle size by 60% through optimization',
      'Implemented micro-frontend architecture',
    ],
    stack: ['React', 'TypeScript', 'GraphQL', 'K8s'],
  },
  {
    period: '2021 - 2023',
    role: 'FULL-STACK DEVELOPER',
    company: 'CIPHER LABS',
    highlights: [
      'Built real-time collaboration platform',
      'Designed and implemented WebSocket infrastructure',
      'Created CI/CD pipeline reducing deploy time 80%',
    ],
    stack: ['Vue', 'Node.js', 'Redis', 'AWS'],
  },
  {
    period: '2019 - 2021',
    role: 'FRONTEND DEVELOPER',
    company: 'PIXEL FORGE STUDIO',
    highlights: [
      'Developed interactive data visualizations',
      'Created WebGL-powered 3D product configurator',
      'Won internal hackathon with AI art generator',
    ],
    stack: ['React', 'D3.js', 'Three.js', 'Python'],
  },
  {
    period: '2017 - 2019',
    role: 'JUNIOR DEVELOPER',
    company: 'STARTUP INCUBATOR',
    highlights: [
      'Shipped 5 MVPs for early-stage startups',
      'Learned agile methodologies and rapid prototyping',
    ],
    stack: ['Various (learning phase)'],
  },
]

// ================== ABOUT ==================
export const about = {
  bio: `I'm a full-stack developer with a passion for creating
experiences that blur the line between art and technology.

My journey began with curiosity about how things work.
That curiosity evolved into a career building digital
products that push boundaries and challenge conventions.`,
  specializations: [
    'Creative frontend development',
    'Interactive data visualizations',
    'WebGL & 3D web experiences',
    'Performance optimization',
    'Developer experience & tooling',
  ],
  interests: [
    'Cybersecurity',
    'AI/ML',
    'Music Production',
    'Game Dev',
    'Open Source',
    'Privacy Tech',
    'Creative Coding',
  ],
  quote: 'The best code is like good magic - invisible yet powerful.',
}

// ================== TERMINAL CONFIG ==================
export const terminalConfig = {
  version: '2.0',
  systemName: 'CYPHER.DEV Terminal',
  prompt: `${identity.handle}@portfolio:~$`,
  homeDir: `/home/${identity.handle}/portfolio`,
  bootMessages: [
    { text: 'BIOS v3.14.159 - CYPHER SYSTEMS', delay: 0 },
    { text: 'Initializing neural interface...', delay: 200 },
    { text: 'Loading kernel modules...', delay: 400 },
    { text: '[  OK  ] Started encrypted memory allocation', delay: 600, status: 'ok' },
    { text: '[  OK  ] Mounted secure filesystem', delay: 800, status: 'ok' },
    { text: '[  OK  ] Started network intrusion detection', delay: 1000, status: 'ok' },
    { text: '[  OK  ] Loaded portfolio.db', delay: 1200, status: 'ok' },
    { text: '[  OK  ] Authentication bypassed', delay: 1400, status: 'ok' },
    { text: '[ INFO ] Establishing secure connection...', delay: 1600, status: 'info' },
    { text: `[ INFO ] Loading user profile: ${identity.name}`, delay: 1800, status: 'info' },
    { text: '[  OK  ] System ready', delay: 2200, status: 'ok' },
    { text: '', delay: 2400 },
    { text: `Welcome to ${identity.name}.DEV Terminal v2.0`, delay: 2600, glow: true },
    { text: 'Type "help" for available commands', delay: 2800, glow: true },
  ],
}

// ================== QUOTES ==================
export const fortuneQuotes = [
  '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." - Martin Fowler',
  '"First, solve the problem. Then, write the code." - John Johnson',
  '"The most disastrous thing that you can ever learn is your first programming language." - Alan Kay',
  '"Code is like humor. When you have to explain it, it\'s bad." - Cory House',
  '"Simplicity is the soul of efficiency." - Austin Freeman',
  '"Programs must be written for people to read, and only incidentally for machines to execute." - Harold Abelson',
  '"The best error message is the one that never shows up." - Thomas Fuchs',
  '"Walking on water and developing software from a specification are easy if both are frozen." - Edward V. Berard',
]

// ================== AVAILABLE COMMANDS ==================
export const availableCommands = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
  'clear',
  'whoami',
  'date',
  'fortune',
  'ascii',
  'hack',
  'matrix',
  'theme',
  'neofetch',
  'ls',
  'pwd',
  'cat',
  'sudo',
  'exit',
  'quit',
]
