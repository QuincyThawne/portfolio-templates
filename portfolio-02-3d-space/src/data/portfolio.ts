// ================================================
// PORTFOLIO CONFIGURATION
// ================================================
// Edit this file to customize your portfolio.
// All personal information, projects, skills, and
// contact details can be modified here.
// ================================================

export interface Section {
  id: string
  label: string
  position: [number, number, number]
  color: string
}

export interface Stat {
  label: string
  value: string
}

export interface Project {
  name: string
  description: string
  tech: string[]
  image: string // emoji or image URL
  link?: string
}

export interface Skill {
  name: string
  level: number // 0-100
}

export interface SkillCategory {
  name: string
  skills: Skill[]
}

export interface SocialLink {
  name: string
  url: string
  icon: string // emoji or icon component name
}

// ================================================
// SITE CONFIGURATION
// ================================================
export const siteConfig = {
  name: 'VOID.SPACE',
  tagline: 'Navigate through the void • Click objects to explore',
  loadingText: 'Initializing void...',
}

// ================================================
// NAVIGATION SECTIONS
// ================================================
// Modify positions [x, y, z] to change 3D layout
// Modify colors to match your brand
export const sections: Section[] = [
  { id: 'about', label: 'About', position: [-4, 2, 0], color: '#7c3aed' },
  { id: 'work', label: 'Work', position: [4, 1, -2], color: '#ec4899' },
  { id: 'skills', label: 'Skills', position: [0, -2, 2], color: '#06b6d4' },
  { id: 'contact', label: 'Contact', position: [-3, -1, -3], color: '#6366f1' },
]

// ================================================
// ABOUT SECTION
// ================================================
export const about = {
  title: 'About Me',
  subtitle: 'Creative Developer & Digital Artist',
  content: `I'm a full-stack developer with a passion for creating immersive digital experiences. 
My work lives at the intersection of code and creativity, where technical precision meets artistic expression.

With over 7 years of experience building web applications, I specialize in creating 3D web experiences, 
interactive visualizations, and performant user interfaces that push the boundaries of what's possible on the web.`,
  stats: [
    { label: 'Years Experience', value: '7+' },
    { label: 'Projects Completed', value: '50+' },
    { label: 'Happy Clients', value: '30+' },
  ] as Stat[],
}

// ================================================
// WORK / PROJECTS SECTION
// ================================================
export const work = {
  title: 'Selected Work',
  projects: [
    {
      name: 'Nebula Dashboard',
      description: 'Real-time 3D data visualization platform for space exploration data',
      tech: ['Three.js', 'React', 'WebGL', 'D3.js'],
      image: '🌌',
      link: 'https://example.com/nebula',
    },
    {
      name: 'Morpheus VR',
      description: 'WebXR virtual reality experience for architectural visualization',
      tech: ['A-Frame', 'Three.js', 'WebXR', 'Blender'],
      image: '🥽',
      link: 'https://example.com/morpheus',
    },
    {
      name: 'Quantum UI Kit',
      description: 'Award-winning design system with 3D interactive components',
      tech: ['React', 'Framer Motion', 'Storybook', 'Figma'],
      image: '✨',
      link: 'https://example.com/quantum',
    },
    {
      name: 'SynthWave Audio',
      description: 'Generative music platform with real-time audio visualization',
      tech: ['Web Audio API', 'Canvas', 'Tone.js', 'GSAP'],
      image: '🎵',
      link: 'https://example.com/synthwave',
    },
  ] as Project[],
}

// ================================================
// SKILLS SECTION
// ================================================
export const skills = {
  title: 'Skills & Expertise',
  categories: [
    {
      name: 'Frontend',
      skills: [
        { name: 'React/Next.js', level: 95 },
        { name: 'Three.js/WebGL', level: 90 },
        { name: 'TypeScript', level: 92 },
        { name: 'Framer Motion', level: 88 },
      ],
    },
    {
      name: 'Backend',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Python', level: 82 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'GraphQL', level: 80 },
      ],
    },
    {
      name: 'Creative',
      skills: [
        { name: 'Blender', level: 75 },
        { name: 'Figma', level: 85 },
        { name: 'After Effects', level: 70 },
        { name: 'Shader Programming', level: 78 },
      ],
    },
  ] as SkillCategory[],
}

// ================================================
// CONTACT SECTION
// ================================================
export const contact = {
  title: 'Get In Touch',
  subtitle: "Let's create something extraordinary together",
  email: 'hello@void.space',
  social: [
    { name: 'GitHub', url: 'https://github.com/yourusername', icon: '🔗' },
    { name: 'Twitter', url: 'https://twitter.com/yourusername', icon: '🐦' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/yourusername', icon: '💼' },
    { name: 'Dribbble', url: 'https://dribbble.com/yourusername', icon: '🏀' },
  ] as SocialLink[],
}

// ================================================
// THEME COLORS
// ================================================
// These should match your tailwind.config.js
export const themeColors = {
  black: '#0a0a0f',
  purple: '#7c3aed',
  pink: '#ec4899',
  cyan: '#06b6d4',
  blue: '#3b82f6',
  indigo: '#6366f1',
}

// ================================================
// 3D SCENE SETTINGS
// ================================================
export const sceneConfig = {
  camera: {
    position: [0, 0, 10] as [number, number, number],
    fov: 60,
  },
  stars: {
    count: 5000,
    radius: 100,
    depth: 50,
  },
  sparkles: {
    count: 100,
    size: 2,
    speed: 0.5,
  },
  nebulaClouds: [
    { position: [-15, 8, -30] as [number, number, number], color: '#7c3aed', opacity: 0.12 },
    { position: [18, -5, -25] as [number, number, number], color: '#ec4899', opacity: 0.1 },
    { position: [0, 15, -35] as [number, number, number], color: '#06b6d4', opacity: 0.08 },
  ],
  orbitalRings: [
    { radius: 6, color: '#7c3aed', speed: 0.5, tilt: 0 },
    { radius: 8, color: '#ec4899', speed: -0.3, tilt: Math.PI / 4 },
    { radius: 10, color: '#06b6d4', speed: 0.2, tilt: Math.PI / 3 },
  ],
  particleTrail: {
    count: 50,
    color: '#7c3aed',
    opacity: 0.6,
  },
  postProcessing: {
    bloom: {
      luminanceThreshold: 0.2,
      luminanceSmoothing: 0.9,
      intensity: 0.5,
    },
    chromaticAberration: {
      offset: [0.0005, 0.0005] as [number, number],
    },
    depthOfField: {
      focusDistance: 0,
      focalLength: 0.02,
      bokehScale: 2,
    },
    vignette: {
      offset: 0.1,
      darkness: 0.8,
    },
  },
}

// ================================================
// INTERACTION SETTINGS
// ================================================
export const interactionConfig = {
  // Keyboard shortcuts (1-based index for sections)
  enableKeyboardNav: true,
  // Scroll to reveal sections
  enableScrollNav: true,
  // Show keyboard hints in navigation
  showKeyboardHints: true,
}
