/**
 * PORTFOLIO CONFIGURATION - MUSIC PLAYER
 * =======================================
 * Single source of truth for all portfolio content.
 * Edit this file to transform the portfolio into your own.
 */

export const siteConfig = {
  // ============================================
  // IDENTITY
  // ============================================
  identity: {
    name: 'Alex Developer',
    tagline: 'Full-Stack Developer',
    email: 'hello@alexdev.com',
    location: 'San Francisco, CA',
    since: '2016',
    resumeUrl: '/resume.pdf',
  },

  // ============================================
  // BRANDING
  // ============================================
  branding: {
    logo: 'SOUNDWAVE',
    logoIcon: '♪',
    accentColor: 'player-accent',
    copyright: '© 2024 Alex Developer',
  },

  // ============================================
  // THEME TOKENS
  // ============================================
  theme: {
    colors: {
      accent: '#1db954',
      dark: '#121212',
      darker: '#0a0a0a',
      card: '#181818',
      hover: '#282828',
      subtle: '#333333',
      muted: '#b3b3b3',
    },
    gradients: {
      purple: 'from-purple-600 to-blue-500',
      green: 'from-player-accent to-emerald-500',
      orange: 'from-orange-500 to-pink-500',
      indigo: 'from-indigo-500 to-purple-600',
      red: 'from-red-500 to-orange-500',
      blue: 'from-blue-500 to-cyan-500',
      teal: 'from-green-500 to-teal-500',
    },
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: {
    mainLinks: [
      { id: 'home', icon: '🏠', label: 'Home' },
      { id: 'search', icon: '🔍', label: 'Search' },
      { id: 'library', icon: '📚', label: 'Your Library' },
    ],
    playlists: [
      { id: 'about', icon: '👤', label: 'About Me', type: 'playlist' },
      { id: 'skills', icon: '⚡', label: 'Skills Mix', type: 'playlist' },
      { id: 'projects', icon: '💿', label: 'Project Albums', type: 'playlist' },
      { id: 'experience', icon: '🎵', label: 'Experience Tracks', type: 'playlist' },
      { id: 'contact', icon: '📬', label: 'Contact', type: 'playlist' },
    ],
    downloadText: 'Download Resume',
  },

  // ============================================
  // HOME VIEW
  // ============================================
  home: {
    title: 'Alex Developer',
    subtitle: 'Full-Stack Developer • 50 Projects • 7 Years Experience',
    avatar: '👨‍💻',
    type: 'Developer Portfolio',
    featuredPlaylists: [
      { id: 1, viewId: 'about', title: 'About Me', description: 'Get to know the developer', gradient: 'from-purple-600 to-blue-500', emoji: '👨‍💻' },
      { id: 2, viewId: 'skills', title: 'Skills Mix', description: 'Technical abilities on repeat', gradient: 'from-player-accent to-emerald-500', emoji: '⚡' },
      { id: 3, viewId: 'projects', title: 'Project Albums', description: 'Greatest hits collection', gradient: 'from-orange-500 to-pink-500', emoji: '💿' },
      { id: 4, viewId: 'experience', title: 'Experience', description: 'Career journey tracks', gradient: 'from-indigo-500 to-purple-600', emoji: '🎵' },
    ],
    recentTracks: [
      { id: 1, title: 'React Development', duration: '3:42', plays: '1.2M' },
      { id: 2, title: 'TypeScript Mastery', duration: '4:15', plays: '890K' },
      { id: 3, title: 'Node.js Backend', duration: '3:18', plays: '750K' },
      { id: 4, title: 'UI/UX Design', duration: '2:55', plays: '650K' },
    ],
  },

  // ============================================
  // ABOUT VIEW
  // ============================================
  about: {
    title: 'About Me',
    subtitle: 'Solo artist • San Francisco, CA • Since 2016',
    avatar: '👨‍💻',
    type: 'Artist Profile',
    bio: [
      "Alex Developer is a full-stack virtuoso known for creating harmonious code compositions that blend frontend artistry with backend precision. With a discography spanning React symphonies, Node.js concertos, and TypeScript études, Alex has established themselves as a leading voice in the web development scene.",
      "When not touring the digital landscape, Alex enjoys exploring new frameworks, contributing to open source projects, and mentoring emerging artists in the craft of software development.",
    ],
    highlights: [
      { value: '1.2M', label: 'lines of code' },
      { value: '50+', label: 'projects shipped' },
      { value: '7+', label: 'years experience' },
    ],
    stats: [
      { label: 'Projects', value: '50+', icon: '💿' },
      { label: 'Years Active', value: '7+', icon: '📅' },
      { label: 'Happy Clients', value: '30+', icon: '⭐' },
      { label: 'Coffee Consumed', value: '∞', icon: '☕' },
    ],
    featuredOn: ['GitHub', 'LinkedIn', 'Twitter', 'Dev.to'],
  },

  // ============================================
  // SKILLS VIEW
  // ============================================
  skills: {
    title: 'Skills Mix',
    subtitle: 'Technical abilities on repeat • Always updating',
    avatar: '⚡',
    type: 'Playlist',
    categories: [
      {
        name: 'Frontend Hits',
        tracks: [
          { title: 'React', level: 95, plays: '1.5M', duration: '4:20' },
          { title: 'TypeScript', level: 90, plays: '1.2M', duration: '3:45' },
          { title: 'Next.js', level: 88, plays: '980K', duration: '4:00' },
          { title: 'Vue.js', level: 80, plays: '650K', duration: '3:30' },
          { title: 'CSS/Tailwind', level: 92, plays: '1.1M', duration: '3:15' },
        ],
      },
      {
        name: 'Backend Beats',
        tracks: [
          { title: 'Node.js', level: 90, plays: '1.3M', duration: '4:10' },
          { title: 'Python', level: 85, plays: '950K', duration: '3:55' },
          { title: 'PostgreSQL', level: 82, plays: '800K', duration: '3:40' },
          { title: 'GraphQL', level: 78, plays: '650K', duration: '3:25' },
        ],
      },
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
  // PROJECTS VIEW
  // ============================================
  projects: {
    title: 'Project Albums',
    subtitle: '4 albums • 45 tracks total • Best work collection',
    avatar: '💿',
    type: 'Collection',
    items: [
      { 
        id: 1, 
        title: 'Nebula Platform', 
        description: 'Cloud-based collaboration suite', 
        tech: ['React', 'Node.js', 'AWS'],
        gradient: 'from-purple-600 to-pink-500',
        tracks: 12,
        link: '#',
      },
      { 
        id: 2, 
        title: 'Pulse Health', 
        description: 'AI-powered wellness tracking', 
        tech: ['React Native', 'Python', 'TensorFlow'],
        gradient: 'from-red-500 to-orange-500',
        tracks: 8,
        link: '#',
      },
      { 
        id: 3, 
        title: 'Vertex Studio', 
        description: 'Design system generator', 
        tech: ['Next.js', 'Figma API', 'PostgreSQL'],
        gradient: 'from-blue-500 to-cyan-500',
        tracks: 15,
        link: '#',
      },
      { 
        id: 4, 
        title: 'Echo Music', 
        description: 'Social music discovery', 
        tech: ['Vue.js', 'WebAudio', 'Firebase'],
        gradient: 'from-green-500 to-teal-500',
        tracks: 10,
        link: '#',
      },
    ],
  },

  // ============================================
  // CONTACT VIEW
  // ============================================
  contact: {
    title: 'Contact',
    subtitle: "Let's collaborate • Available for new projects",
    avatar: '📬',
    type: 'Connect',
    headline: "Let's Make Music Together",
    description: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your team.",
    form: {
      fields: {
        name: { label: 'Your Name', placeholder: 'John Doe' },
        email: { label: 'Email', placeholder: 'john@example.com' },
        message: { label: 'Message', placeholder: 'Tell me about your project...' },
      },
      submitText: 'Send Message',
    },
    info: [
      { icon: '📧', label: 'Email', value: 'hello@alexdev.com', href: 'mailto:hello@alexdev.com' },
      { icon: '📍', label: 'Location', value: 'San Francisco, CA', href: '#' },
      { icon: '⏰', label: 'Response Time', value: 'Within 24 hours', href: '#' },
    ],
  },

  // ============================================
  // NOW PLAYING (DEFAULT)
  // ============================================
  nowPlaying: {
    defaultTrack: {
      title: 'Building Web Apps',
      artist: 'Alex Developer',
      album: 'Full Stack Collection',
      duration: '3:42',
      progress: 45,
      isPlaying: true,
    },
  },

  // ============================================
  // SOCIAL LINKS
  // ============================================
  socials: [
    { name: 'GitHub', icon: '🔗', url: 'https://github.com' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
    { name: 'Email', icon: '📧', url: 'mailto:hello@alexdev.com' },
  ],

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'Alex Developer | Full-Stack Developer Portfolio',
    description: 'Full-stack developer crafting harmonious code compositions with React, Node.js, and TypeScript.',
    keywords: ['developer', 'portfolio', 'music player', 'spotify', 'react', 'full-stack'],
    ogImage: '/og-image.jpg',
    twitterHandle: '@alexdev',
  },
}

export default siteConfig
