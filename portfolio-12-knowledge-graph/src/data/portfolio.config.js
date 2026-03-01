/**
 * Portfolio 12 - Knowledge Graph Configuration
 * 
 * Central configuration for the knowledge graph portfolio.
 * All content, nodes, connections, and styling are managed here.
 */

export const siteConfig = {
  // ============================================
  // IDENTITY
  // ============================================
  identity: {
    name: 'Alex Developer',
    initials: 'AD',
    role: 'Full-Stack Developer',
    avatar: '👨‍💻',
    location: 'New York, NY',
    experience: '8+ Years',
    status: 'Available',
    bio: 'Full-stack developer with 8+ years of experience building scalable web applications.',
    email: 'hello@alexdev.com',
    responseTime: '< 24 hours',
  },

  // ============================================
  // BRANDING
  // ============================================
  branding: {
    siteName: 'NEXUS',
    siteTagline: 'Knowledge Graph Portfolio',
    theme: 'dark',
    accentColor: '#58a6ff',
    secondaryColor: '#a371f7',
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: [
    { label: 'Overview', href: '#overview' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  // ============================================
  // SOCIAL LINKS
  // ============================================
  socials: [
    { icon: '💻', label: 'GitHub', href: 'https://github.com' },
    { icon: '🔗', label: 'LinkedIn', href: 'https://linkedin.com' },
  ],

  // ============================================
  // LEGEND / NODE TYPES
  // ============================================
  legend: [
    { type: 'person', label: 'Person', color: '#58a6ff' },
    { type: 'skill', label: 'Skill', color: '#a371f7' },
    { type: 'tech', label: 'Technology', color: '#3fb950' },
    { type: 'project', label: 'Project', color: '#db6d28' },
    { type: 'contact', label: 'Contact', color: '#db61a2' },
  ],

  // ============================================
  // GRAPH NODES
  // ============================================
  nodes: [
    // Center node (person)
    { id: 'me', label: 'Alex Dev', type: 'person', x: 400, y: 300, size: 60, emoji: '👨‍💻' },
    
    // Skills cluster
    { id: 'frontend', label: 'Frontend', type: 'skill', x: 200, y: 150, size: 45, emoji: '🎨', parent: 'me' },
    { id: 'backend', label: 'Backend', type: 'skill', x: 600, y: 150, size: 45, emoji: '⚙️', parent: 'me' },
    { id: 'devops', label: 'DevOps', type: 'skill', x: 650, y: 350, size: 40, emoji: '🚀', parent: 'me' },
    { id: 'database', label: 'Database', type: 'skill', x: 580, y: 480, size: 40, emoji: '🗄️', parent: 'me' },
    
    // Frontend technologies
    { id: 'react', label: 'React', type: 'tech', x: 80, y: 80, size: 35, emoji: '⚛️', parent: 'frontend' },
    { id: 'typescript', label: 'TypeScript', type: 'tech', x: 200, y: 50, size: 35, emoji: '📘', parent: 'frontend' },
    { id: 'nextjs', label: 'Next.js', type: 'tech', x: 100, y: 200, size: 32, emoji: '▲', parent: 'frontend' },
    
    // Backend technologies
    { id: 'nodejs', label: 'Node.js', type: 'tech', x: 550, y: 50, size: 35, emoji: '💚', parent: 'backend' },
    { id: 'python', label: 'Python', type: 'tech', x: 700, y: 80, size: 35, emoji: '🐍', parent: 'backend' },
    { id: 'graphql', label: 'GraphQL', type: 'tech', x: 720, y: 200, size: 32, emoji: '◈', parent: 'backend' },
    
    // Projects
    { id: 'project1', label: 'Nebula', type: 'project', x: 150, y: 400, size: 40, emoji: '🌌', parent: 'me' },
    { id: 'project2', label: 'Pulse', type: 'project', x: 250, y: 480, size: 40, emoji: '💓', parent: 'me' },
    { id: 'project3', label: 'DataViz', type: 'project', x: 400, y: 520, size: 38, emoji: '📊', parent: 'me' },
    
    // Contact
    { id: 'contact', label: 'Contact', type: 'contact', x: 150, y: 300, size: 38, emoji: '📧', parent: 'me' },
  ],

  // ============================================
  // NODE DETAILS (for info panel)
  // ============================================
  nodeDetails: {
    me: {
      title: 'Alex Developer',
      description: 'Full-stack developer with 8+ years of experience building scalable web applications.',
      connections: ['Frontend', 'Backend', 'DevOps', 'Database', 'Projects', 'Contact'],
      properties: [
        { label: 'Location', value: 'New York, NY' },
        { label: 'Experience', value: '8+ Years' },
        { label: 'Status', value: 'Available' },
      ],
    },
    frontend: {
      title: 'Frontend Development',
      description: 'Building beautiful, responsive user interfaces with modern frameworks and tools.',
      connections: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
      properties: [
        { label: 'Primary', value: 'React Ecosystem' },
        { label: 'Proficiency', value: 'Expert' },
      ],
    },
    backend: {
      title: 'Backend Development',
      description: 'Designing robust APIs and server-side architectures for high-performance applications.',
      connections: ['Node.js', 'Python', 'GraphQL', 'REST APIs'],
      properties: [
        { label: 'Primary', value: 'Node.js' },
        { label: 'Proficiency', value: 'Advanced' },
      ],
    },
    devops: {
      title: 'DevOps & Cloud',
      description: 'Infrastructure automation, CI/CD pipelines, and cloud architecture.',
      connections: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions'],
      properties: [
        { label: 'Primary', value: 'AWS' },
        { label: 'Proficiency', value: 'Advanced' },
      ],
    },
    database: {
      title: 'Database Systems',
      description: 'Designing efficient database schemas and managing data at scale.',
      connections: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma'],
      properties: [
        { label: 'Primary', value: 'PostgreSQL' },
        { label: 'Proficiency', value: 'Advanced' },
      ],
    },
    react: {
      title: 'React',
      description: 'Expert-level knowledge in React including hooks, context, and advanced patterns.',
      connections: ['Next.js', 'Redux', 'Framer Motion'],
      properties: [
        { label: 'Experience', value: '6 Years' },
        { label: 'Proficiency', value: '95%' },
      ],
    },
    typescript: {
      title: 'TypeScript',
      description: 'Strong typing for JavaScript applications, improving code quality and maintainability.',
      connections: ['React', 'Node.js', 'Next.js'],
      properties: [
        { label: 'Experience', value: '4 Years' },
        { label: 'Proficiency', value: '90%' },
      ],
    },
    nextjs: {
      title: 'Next.js',
      description: 'Full-stack React framework for production-grade applications.',
      connections: ['React', 'Vercel', 'SSR/SSG'],
      properties: [
        { label: 'Experience', value: '3 Years' },
        { label: 'Proficiency', value: '88%' },
      ],
    },
    nodejs: {
      title: 'Node.js',
      description: 'Server-side JavaScript runtime for building scalable network applications.',
      connections: ['Express', 'Fastify', 'NestJS'],
      properties: [
        { label: 'Experience', value: '6 Years' },
        { label: 'Proficiency', value: '92%' },
      ],
    },
    python: {
      title: 'Python',
      description: 'Versatile language for backend, data science, and automation.',
      connections: ['FastAPI', 'Django', 'Pandas'],
      properties: [
        { label: 'Experience', value: '4 Years' },
        { label: 'Proficiency', value: '82%' },
      ],
    },
    graphql: {
      title: 'GraphQL',
      description: 'Query language for APIs providing flexible and efficient data fetching.',
      connections: ['Apollo', 'Hasura', 'Prisma'],
      properties: [
        { label: 'Experience', value: '3 Years' },
        { label: 'Proficiency', value: '78%' },
      ],
    },
    project1: {
      title: 'Nebula Platform',
      description: 'Enterprise SaaS platform with real-time collaboration and analytics.',
      connections: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
      properties: [
        { label: 'Role', value: 'Lead Developer' },
        { label: 'Status', value: 'Completed' },
        { label: 'Users', value: '50K+' },
      ],
      liveUrl: '#',
      sourceUrl: '#',
    },
    project2: {
      title: 'Pulse Health',
      description: 'Healthcare monitoring dashboard with real-time data visualization.',
      connections: ['Next.js', 'Python', 'D3.js'],
      properties: [
        { label: 'Role', value: 'Full Stack' },
        { label: 'Status', value: 'Completed' },
      ],
      liveUrl: '#',
      sourceUrl: '#',
    },
    project3: {
      title: 'DataViz Studio',
      description: 'Interactive data visualization toolkit for business intelligence.',
      connections: ['D3.js', 'React', 'WebGL'],
      properties: [
        { label: 'Role', value: 'Frontend Lead' },
        { label: 'Status', value: 'In Progress' },
      ],
      liveUrl: '#',
      sourceUrl: '#',
    },
    contact: {
      title: 'Contact Me',
      description: "Ready to collaborate on your next project? Let's connect!",
      connections: ['Email', 'LinkedIn', 'GitHub', 'Twitter'],
      properties: [
        { label: 'Email', value: 'hello@alexdev.com' },
        { label: 'Response', value: '< 24 hours' },
      ],
    },
  },

  // ============================================
  // TYPE COLORS
  // ============================================
  typeColors: {
    person: '#58a6ff',
    skill: '#a371f7',
    tech: '#3fb950',
    project: '#db6d28',
    contact: '#db61a2',
  },

  // ============================================
  // GRAPH SETTINGS
  // ============================================
  graphSettings: {
    connectionGradient: ['#58a6ff', '#a371f7'],
    connectionOpacity: 0.3,
    defaultHighlightOpacity: 0.6,
    nodeScaleOnHover: 1.15,
    animationStagger: 0.05,
  },

  // ============================================
  // CONTROLS HINT
  // ============================================
  controlsHint: 'Click nodes to explore',

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'NEXUS - Knowledge Graph Portfolio',
    description: 'Interactive knowledge graph portfolio showcasing skills, projects, and experience',
    keywords: ['developer', 'portfolio', 'knowledge graph', 'interactive', 'frontend', 'fullstack'],
    author: 'Alex Developer',
  },
}

/**
 * Utility function to get connections from node parent relationships
 */
export const getConnections = (nodes) => {
  return nodes
    .filter(node => node.parent)
    .map(node => ({
      source: node.parent,
      target: node.id,
    }))
}

/**
 * Utility to get badge color class based on node type
 */
export const getBadgeClass = (type) => {
  const typeClasses = {
    person: 'badge-blue',
    skill: 'badge-purple',
    tech: 'badge-green',
    project: 'badge-orange',
    contact: 'badge-pink',
  }
  return typeClasses[type] || 'badge-blue'
}

export default siteConfig
