/**
 * Portfolio 13 - Isometric Room Configuration
 * 
 * Central configuration for the isometric room portfolio.
 * All content, object interactions, and room details are managed here.
 */

export const siteConfig = {
  // ============================================
  // IDENTITY
  // ============================================
  identity: {
    name: 'Alex Developer',
    initials: 'AD',
    role: 'Full-Stack Developer',
    email: 'hello@alexdev.com',
    location: 'New York, NY',
    experience: '8+ Years',
    availability: 'Available',
  },

  // ============================================
  // BRANDING
  // ============================================
  branding: {
    siteName: 'WORKSPACE',
    siteTagline: 'Interactive Portfolio',
    theme: 'dark',
    heroTitle: 'Welcome to My',
    heroHighlight: 'Workspace',
    heroTagline: 'Explore my virtual office! Click on objects to learn more about my skills, projects, and experience.',
    interactionHint: '👆 Click on objects to interact',
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  // ============================================
  // CTA BUTTON
  // ============================================
  cta: {
    label: 'Hire Me',
    href: '#contact',
  },

  // ============================================
  // ROOM OBJECTS
  // ============================================
  roomObjects: {
    poster: { target: 'projects', tooltip: 'View my projects' },
    bookshelf: { target: 'skills', tooltip: 'Check out my skills' },
    desk: { target: 'about', tooltip: 'Click to learn about me' },
    monitor: { target: 'experience', tooltip: 'View my experience' },
    chair: { target: 'about', tooltip: 'Learn more about me' },
    plantSmall: { target: 'hobbies', tooltip: 'Life outside work' },
    plantLarge: { target: 'contact', tooltip: 'Get in touch' },
    coffeeMug: { target: null, tooltip: 'Just a coffee mug ☕' },
  },

  // ============================================
  // ITEM CONTENT (Modal Details)
  // ============================================
  itemContent: {
    about: {
      icon: '👨‍💻',
      title: 'About Me',
      subtitle: 'The Developer Behind the Desk',
      content: `I'm Alex, a full-stack developer with 8+ years of experience building 
      web applications. I specialize in React, Node.js, and creating beautiful user 
      experiences. When I'm not coding, you'll find me exploring new technologies 
      and contributing to open source.`,
      tags: ['Full-Stack', '8+ Years', 'Remote'],
      action: { label: 'Explore More', type: 'close' },
    },
    skills: {
      icon: '📚',
      title: 'Skills & Technologies',
      subtitle: 'My Technical Toolkit',
      content: `My bookshelf of knowledge spans across the full development stack. 
      From frontend frameworks to backend systems, I've built expertise through 
      years of hands-on experience.`,
      tags: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'PostgreSQL'],
      action: { label: 'Explore More', type: 'close' },
    },
    projects: {
      icon: '🖼️',
      title: 'Featured Projects',
      subtitle: "Work I'm Proud Of",
      content: `Each project on my wall represents a unique challenge solved. 
      From enterprise SaaS platforms to creative web experiences, I bring 
      ideas to life with clean code and thoughtful design.`,
      tags: ['Nebula Platform', 'Pulse Health', 'DataViz Studio'],
      action: { label: 'Explore More', type: 'close' },
    },
    experience: {
      icon: '🖥️',
      title: 'Work Experience',
      subtitle: 'Career Journey',
      content: `From junior developer to lead engineer, my career has been a 
      journey of continuous growth. I've worked with startups, agencies, and 
      enterprise teams, bringing diverse perspective to every project.`,
      tags: ['Lead Engineer', 'Senior Dev', 'Freelance'],
      action: { label: 'Explore More', type: 'close' },
    },
    hobbies: {
      icon: '🌱',
      title: 'Beyond Code',
      subtitle: 'Life Outside Work',
      content: `Like my plants, I believe in continuous growth. When not coding, 
      I enjoy hiking, photography, and tinkering with IoT projects. I also 
      mentor aspiring developers in my spare time.`,
      tags: ['Hiking', 'Photography', 'Mentoring'],
      action: { label: 'Explore More', type: 'close' },
    },
    contact: {
      icon: '📧',
      title: 'Get In Touch',
      subtitle: "Let's Work Together",
      content: `Have a project in mind? I'd love to hear about it! Reach out 
      and let's discuss how we can create something amazing together.`,
      tags: ['hello@alexdev.com', 'GitHub', 'LinkedIn'],
      action: { label: 'Send Message', type: 'contact' },
    },
  },

  // ============================================
  // SOCIALS
  // ============================================
  socials: [
    { icon: '💻', label: 'GitHub', href: 'https://github.com' },
    { icon: '🔗', label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: '🐦', label: 'Twitter', href: 'https://twitter.com' },
    { icon: '📧', label: 'Email', href: 'mailto:hello@alexdev.com' },
  ],

  // ============================================
  // AMBIENT EFFECTS
  // ============================================
  ambientEffects: [
    { position: '-top-48 -right-48', size: 'w-96 h-96', color: 'bg-room-accent' },
    { position: 'bottom-20 -left-32', size: 'w-64 h-64', color: 'bg-room-highlight' },
  ],

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'WORKSPACE - Isometric Room Portfolio',
    description: 'An interactive isometric room portfolio showcasing skills, projects, and experience',
    keywords: ['developer', 'portfolio', 'isometric', 'interactive', '3d', 'room'],
    author: 'Alex Developer',
  },
}

export default siteConfig
