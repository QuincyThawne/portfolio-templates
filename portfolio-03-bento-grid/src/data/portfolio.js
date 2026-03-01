/**
 * PORTFOLIO DATA CONFIGURATION
 * ============================
 * Edit this file to personalize the portfolio with your own information.
 * All components will automatically use the data defined here.
 */

// ================== IDENTITY ==================
export const personalInfo = {
  name: 'Alex Chen',
  firstName: 'Alex',
  lastName: 'Chen',
  title: 'Creative Developer',
  tagline: 'Crafting Digital Experiences',
  email: 'hello@alexchen.dev',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  timezone: 'PST (UTC-8)',
  availableForWork: true,
  resumeUrl: '/resume.pdf',
  avatar: '/avatar.jpg',
  bio: {
    short: "Passionate about creating seamless user experiences. I blend creativity with technical expertise to build products that people love.",
    long: "With over 5 years of experience in frontend development, I specialize in creating immersive digital experiences that blend creativity with technical excellence. I believe in the power of thoughtful design and clean code.",
    interests: ['3D Web Experiences', 'Creative Coding', 'UI Animation', 'Design Systems'],
    currentlyLearning: 'Rust & WebAssembly',
    funFact: 'I can solve a Rubik\'s cube in under 2 minutes',
  },
}

// ================== THEME CONFIG ==================
export const themeConfig = {
  primaryColor: 'blue',
  accentColor: 'purple',
  gradients: {
    primary: 'from-blue-500 to-cyan-500',
    secondary: 'from-purple-500 to-pink-500',
    accent: 'from-pink-500 to-orange-500',
    success: 'from-green-500 to-cyan-500',
  },
}

// ================== SERVICES ==================
export const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies',
    icon: 'code',
    color: 'blue',
  },
  {
    id: 2,
    title: 'UI/UX Design',
    description: 'User-centered design that balances aesthetics with functionality',
    icon: 'palette',
    color: 'purple',
  },
  {
    id: 3,
    title: 'Creative Development',
    description: 'Interactive experiences with 3D, animations, and creative coding',
    icon: 'sparkles',
    color: 'pink',
  },
  {
    id: 4,
    title: 'Consulting',
    description: 'Technical consulting and code reviews for your projects',
    icon: 'chat',
    color: 'green',
  },
]

// ================== TESTIMONIALS ==================
export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStart Inc.',
    avatar: '/testimonials/sarah.jpg',
    text: 'Alex delivered an exceptional website that exceeded our expectations. His attention to detail and creative approach made all the difference.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Park',
    role: 'Product Manager',
    company: 'DesignCo',
    avatar: '/testimonials/michael.jpg',
    text: 'Working with Alex was a pleasure. He understood our vision immediately and brought it to life with stunning animations.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Chen',
    role: 'Founder',
    company: 'Artisan Studio',
    avatar: '/testimonials/emily.jpg',
    text: 'The portfolio site Alex built for us has generated so many compliments. His creative coding skills are impressive.',
    rating: 5,
  },
]

// ================== STATS ==================
export const stats = [
  { id: 1, label: 'Projects', value: '50+', icon: 'folder', color: 'blue' },
  { id: 2, label: 'Years Exp', value: '7+', icon: 'calendar', color: 'purple' },
  { id: 3, label: 'Clients', value: '30+', icon: 'users', color: 'pink' },
  { id: 4, label: 'Awards', value: '12', icon: 'trophy', color: 'green' },
]

// ================== AVAILABILITY ==================
export const availability = {
  status: 'available', // 'available' | 'busy' | 'unavailable'
  type: 'Freelance',
  nextAvailable: null,
  preferredProjectLength: '2-4 weeks',
  responseTime: '24-48 hours',
  bookingLink: 'https://calendly.com/alexchen',
}

// ================== TECH STACK ==================
export const techStack = {
  primary: [
    { name: 'React', icon: '⚛️', color: '#61DAFB' },
    { name: 'TypeScript', icon: '📘', color: '#3178C6' },
    { name: 'Next.js', icon: '▲', color: '#000000' },
    { name: 'TailwindCSS', icon: '🎨', color: '#06B6D4' },
  ],
  secondary: [
    { name: 'Node.js', icon: '🟢', color: '#339933' },
    { name: 'Three.js', icon: '🎮', color: '#000000' },
    { name: 'PostgreSQL', icon: '🐘', color: '#4169E1' },
    { name: 'Docker', icon: '🐳', color: '#2496ED' },
  ],
  tools: [
    { name: 'Figma', icon: '🎯', color: '#F24E1E' },
    { name: 'Git', icon: '📦', color: '#F05032' },
    { name: 'AWS', icon: '☁️', color: '#FF9900' },
    { name: 'Vercel', icon: '🚀', color: '#000000' },
  ],
}

// ================== SKILLS ==================
export const skills = [
  { name: 'React', level: 95, color: '#61DAFB' },
  { name: 'TypeScript', level: 90, color: '#3178C6' },
  { name: 'Node.js', level: 85, color: '#339933' },
  { name: 'Three.js', level: 80, color: '#000000' },
  { name: 'TailwindCSS', level: 92, color: '#06B6D4' },
  { name: 'PostgreSQL', level: 78, color: '#4169E1' },
]

// ================== PROJECTS ==================
export const projects = [
  {
    id: 1,
    title: 'Nebula',
    description: '3D Data Visualization',
    longDescription: 'Interactive 3D data visualization platform for complex datasets',
    color: 'gradient-purple',
    emoji: '🌌',
    tech: ['Three.js', 'React', 'D3.js'],
    link: 'https://github.com/alexchen/nebula',
    featured: true,
  },
  {
    id: 2,
    title: 'Pulse',
    description: 'Health Tracking',
    longDescription: 'Modern health and fitness tracking application',
    color: 'gradient-pink',
    emoji: '💓',
    tech: ['React Native', 'Node.js', 'MongoDB'],
    link: 'https://github.com/alexchen/pulse',
    featured: true,
  },
  {
    id: 3,
    title: 'Flux',
    description: 'Real-time Collab',
    longDescription: 'Real-time collaboration tool for creative teams',
    color: 'gradient-green',
    emoji: '⚡',
    tech: ['Next.js', 'WebSocket', 'Redis'],
    link: 'https://github.com/alexchen/flux',
    featured: true,
  },
  {
    id: 4,
    title: 'Prism',
    description: 'Design System',
    longDescription: 'Comprehensive design system and component library',
    color: 'gradient-blue',
    emoji: '💎',
    tech: ['React', 'Storybook', 'TypeScript'],
    link: 'https://github.com/alexchen/prism',
    featured: false,
  },
]

// ================== EXPERIENCE ==================
export const experiences = [
  {
    id: 1,
    role: 'Senior Frontend Developer',
    company: 'TechCorp',
    period: '2022 - Present',
    description: 'Leading frontend architecture and mentoring junior developers',
  },
  {
    id: 2,
    role: 'Creative Developer',
    company: 'DesignStudio',
    period: '2020 - 2022',
    description: 'Built interactive experiences and 3D web applications',
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'StartupXYZ',
    period: '2018 - 2020',
    description: 'Developed responsive web applications and mobile apps',
  },
]

// ================== SOCIAL LINKS ==================
export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/alexchen', icon: 'github' },
  { name: 'Twitter', url: 'https://twitter.com/alexchen', icon: 'twitter' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/alexchen', icon: 'linkedin' },
  { name: 'Dribbble', url: 'https://dribbble.com/alexchen', icon: 'dribbble' },
]

// ================== QUOTES ==================
export const quotes = [
  {
    text: "Design is not just what it looks like and feels like. Design is how it works.",
    author: "Steve Jobs"
  },
  {
    text: "The best way to predict the future is to create it.",
    author: "Peter Drucker"
  },
  {
    text: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci"
  },
]
