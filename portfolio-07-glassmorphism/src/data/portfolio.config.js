/**
 * PORTFOLIO CONFIGURATION - GLASSMORPHISM
 * =========================================
 * Single source of truth for all portfolio content.
 * Edit this file to transform the portfolio into your own.
 */

export const siteConfig = {
  // ============================================
  // IDENTITY
  // ============================================
  identity: {
    name: 'Aurora',
    tagline: 'Full-stack Developer & UI Designer',
    email: 'hello@aurora.dev',
    location: 'San Francisco, CA',
    availability: 'Available for new projects',
    responseTime: 'Within 24 hours',
    resumeUrl: '/resume.pdf',
  },

  // ============================================
  // BRANDING
  // ============================================
  branding: {
    logo: 'AURORA',
    copyright: '© 2024 AURORA. Crafted with ✨ and React.',
    footerLinks: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Sitemap', href: '#' },
    ],
  },

  // ============================================
  // THEME TOKENS
  // ============================================
  theme: {
    colors: {
      pink: '#ff6b9d',
      purple: '#c44cff',
      blue: '#4cc9ff',
      cyan: '#00d4aa',
      dark: '#0f0f1a',
      light: '#ffffff',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #ff6b9d, #c44cff, #4cc9ff)',
      pinkPurple: 'linear-gradient(90deg, #ff6b9d, #c44cff)',
      cyanBlue: 'linear-gradient(90deg, #00d4aa, #4cc9ff)',
      purplePink: 'linear-gradient(90deg, #c44cff, #ff6b9d)',
      blueCyan: 'linear-gradient(90deg, #4cc9ff, #00d4aa)',
    },
    fonts: {
      sans: "'Plus Jakarta Sans', sans-serif",
    },
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: {
    items: ['About', 'Skills', 'Projects', 'Contact'],
    cta: {
      text: "Let's Talk",
      href: '#contact',
    },
  },

  // ============================================
  // HERO SECTION
  // ============================================
  hero: {
    badge: {
      text: 'Available for new projects',
      icon: '●',
    },
    headline: {
      lines: ['Creating', 'Ethereal', 'Experiences'],
      highlighted: 'Ethereal',
    },
    subtitle: 'Full-stack developer crafting beautiful, performant web applications with a touch of magic.',
    cta: {
      primary: {
        text: 'View Projects',
        href: '#projects',
      },
      secondary: {
        text: 'Get In Touch',
        href: '#contact',
      },
    },
  },

  // ============================================
  // ABOUT SECTION
  // ============================================
  about: {
    sectionLabel: 'About Me',
    headline: {
      line1: 'Crafting Digital',
      line2: 'Masterpieces',
    },
    description: [
      "I'm a passionate full-stack developer with a keen eye for design and a love for creating seamless user experiences. With over 7 years of experience, I've helped startups and enterprises bring their digital visions to life.",
      "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee while sketching UI concepts.",
    ],
    avatar: '👨‍💻',
    stats: [
      { value: '7+', label: 'Years Experience' },
      { value: '50+', label: 'Projects Completed' },
      { value: '30+', label: 'Happy Clients' },
      { value: '∞', label: 'Lines of Code' },
    ],
  },

  // ============================================
  // SKILLS SECTION
  // ============================================
  skills: {
    sectionLabel: 'Skills',
    headline: {
      prefix: 'My',
      highlight: 'Expertise',
    },
    technical: [
      { name: 'React', level: 95, color: 'blue' },
      { name: 'TypeScript', level: 90, color: 'blue' },
      { name: 'Node.js', level: 88, color: 'cyan' },
      { name: 'Next.js', level: 92, color: 'purple' },
      { name: 'TailwindCSS', level: 95, color: 'pink' },
      { name: 'PostgreSQL', level: 80, color: 'blue' },
      { name: 'Three.js', level: 75, color: 'purple' },
      { name: 'Python', level: 82, color: 'cyan' },
    ],
    tools: [
      { name: 'Figma', icon: '🎨' },
      { name: 'VS Code', icon: '💻' },
      { name: 'Git', icon: '🔧' },
      { name: 'Docker', icon: '🐳' },
      { name: 'AWS', icon: '☁️' },
      { name: 'Vercel', icon: '▲' },
    ],
    learning: {
      title: 'Always Learning',
      description: 'Currently exploring AI/ML integration in web applications and diving deeper into WebGL for immersive experiences.',
    },
  },

  // ============================================
  // PROJECTS SECTION
  // ============================================
  projects: {
    sectionLabel: 'Portfolio',
    headline: {
      prefix: 'Featured',
      highlight: 'Projects',
    },
    items: [
      {
        id: 1,
        title: 'Nebula Platform',
        category: 'Web App',
        description: 'A cloud-based platform for creating collaborative digital experiences.',
        tech: ['React', 'Node.js', 'Three.js'],
        color: 'pink',
        gradient: 'from-aurora-pink to-aurora-purple',
        link: '#',
        image: '/projects/nebula.jpg',
      },
      {
        id: 2,
        title: 'Pulse Health',
        category: 'Mobile App',
        description: 'AI-powered health tracking with personalized insights.',
        tech: ['React Native', 'Python', 'TensorFlow'],
        color: 'cyan',
        gradient: 'from-aurora-cyan to-aurora-blue',
        link: '#',
        image: '/projects/pulse.jpg',
      },
      {
        id: 3,
        title: 'Vertex Studio',
        category: 'Creative Tool',
        description: 'Design system and brand identity platform for agencies.',
        tech: ['Next.js', 'Figma API', 'PostgreSQL'],
        color: 'purple',
        gradient: 'from-aurora-purple to-aurora-pink',
        link: '#',
        image: '/projects/vertex.jpg',
      },
      {
        id: 4,
        title: 'Echo Music',
        category: 'Web App',
        description: 'Social music discovery platform with real-time collaboration.',
        tech: ['Vue.js', 'WebAudio', 'Firebase'],
        color: 'blue',
        gradient: 'from-aurora-blue to-aurora-cyan',
        link: '#',
        image: '/projects/echo.jpg',
      },
    ],
    viewAllText: 'View All Projects',
  },

  // ============================================
  // CONTACT SECTION
  // ============================================
  contact: {
    sectionLabel: 'Contact',
    headline: {
      prefix: "Let's Create",
      highlight: 'Together',
    },
    subtitle: "Have a project in mind? I'd love to hear about it. Let's discuss how we can work together.",
    form: {
      fields: {
        name: { label: 'Your Name', placeholder: 'John Doe' },
        email: { label: 'Email Address', placeholder: 'john@example.com' },
        message: { label: 'Your Message', placeholder: 'Tell me about your project...' },
      },
      submitText: 'Send Message',
    },
    info: {
      title: 'Get In Touch',
      description: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
      details: [
        { icon: '📍', label: 'Location', value: 'San Francisco, CA' },
        { icon: '📧', label: 'Email', value: 'hello@aurora.dev' },
        { icon: '🕐', label: 'Response Time', value: 'Within 24 hours' },
      ],
    },
  },

  // ============================================
  // SOCIAL LINKS
  // ============================================
  socials: [
    { name: 'GitHub', icon: '🔗', url: 'https://github.com' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
    { name: 'Email', icon: '📧', url: 'mailto:hello@aurora.dev' },
  ],

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'Aurora | Full-stack Developer & UI Designer',
    description: 'Creating ethereal digital experiences with beautiful, performant web applications.',
    keywords: ['developer', 'portfolio', 'glassmorphism', 'frontend', 'react', 'design'],
    ogImage: '/og-image.jpg',
    twitterHandle: '@aurora',
  },
}

export default siteConfig
