/**
 * Portfolio 14 - AI Assistant Configuration
 * 
 * Central configuration for the AI chat assistant portfolio.
 * All content, responses, and UI elements are managed here.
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
    status: 'Available',
    linkedin: 'linkedin.com/in/alexdev',
    github: 'github.com/alexdev',
    twitter: '@alexdev',
  },

  // ============================================
  // AI ASSISTANT BRANDING
  // ============================================
  assistant: {
    name: 'Atlas',
    tagline: 'Portfolio Assistant',
    avatar: '🤖',
    welcomeMessage: "Hi, I'm",
    welcomeSubtitle: "Your AI guide to Alex's portfolio. Ask me anything!",
    disclaimer: "Atlas can answer questions about Alex's portfolio and experience.",
  },

  // ============================================
  // SIDEBAR
  // ============================================
  sidebar: {
    logo: 'A',
    conversations: [
      { id: 1, title: 'Portfolio Overview', active: true },
      { id: 2, title: 'Technical Skills', active: false },
      { id: 3, title: 'Project Details', active: false },
    ],
    footer: [
      { icon: '⚙️', label: 'Settings', action: 'settings' },
      { icon: '📄', label: 'Download Resume', action: 'resume' },
    ],
  },

  // ============================================
  // WELCOME SCREEN SUGGESTIONS
  // ============================================
  suggestions: [
    { icon: '👤', text: 'Tell me about yourself', query: 'Who are you?' },
    { icon: '⚡', text: 'What are your skills?', query: 'What are your technical skills?' },
    { icon: '🚀', text: 'Show me your projects', query: 'Show me your projects' },
    { icon: '📧', text: 'How can I contact you?', query: 'How can I contact you?' },
  ],

  // ============================================
  // QUICK CHIPS
  // ============================================
  quickChips: ['Experience', 'Resume', 'GitHub', 'LinkedIn'],

  // ============================================
  // INPUT PLACEHOLDER
  // ============================================
  inputPlaceholder: 'Ask about skills, projects, experience...',

  // ============================================
  // AI RESPONSES
  // ============================================
  responses: {
    about: `I'm **Alex Developer**, a full-stack engineer with 8+ years of experience building web applications.

Here's a quick overview:
- 🎯 **Focus**: Full-stack web development
- 📍 **Location**: New York, NY
- 💼 **Status**: Available for freelance projects
- 🎓 **Background**: CS degree + continuous learning

I specialize in React, Node.js, and building scalable applications. Would you like to know about my **skills**, **projects**, or **experience**?`,

    skills: `Here are my core technical skills:

**Frontend:**
- React / Next.js (Expert)
- TypeScript (Expert)
- Tailwind CSS / CSS-in-JS
- Framer Motion / GSAP

**Backend:**
- Node.js / Express
- Python / FastAPI
- GraphQL / REST APIs
- PostgreSQL / MongoDB

**DevOps & Tools:**
- AWS / Vercel / Docker
- Git / GitHub Actions
- Testing (Jest, Cypress)

Want me to elaborate on any specific technology?`,

    projects: `Here are some of my featured projects:

**🌌 Nebula Platform**
Enterprise SaaS with real-time analytics
- Stack: React, Node.js, PostgreSQL
- Users: 50,000+
- [View Case Study →](#)

**💓 Pulse Health**
Healthcare monitoring dashboard
- Stack: Next.js, Python, D3.js
- Impact: Used by 20+ clinics
- [View Case Study →](#)

**📊 DataViz Studio**
Interactive data visualization toolkit
- Stack: React, WebGL, D3.js
- Status: Open source
- [View on GitHub →](#)

Would you like more details on any project?`,

    contact: `Great! I'd love to connect. Here's how to reach me:

📧 **Email**: hello@alexdev.com
💼 **LinkedIn**: linkedin.com/in/alexdev
💻 **GitHub**: github.com/alexdev
🐦 **Twitter**: @alexdev

**Availability**: Currently open to:
- Full-time remote positions
- Freelance/contract work
- Technical consulting
- Speaking opportunities

Response time is typically within 24 hours. Feel free to reach out!`,

    experience: `Here's my career journey:

**2022 - Present**: Freelance Developer
- Working with startups and enterprises
- Focus on React & Node.js projects
- Multiple successful product launches

**2020 - 2022**: Lead Engineer @ TechCorp
- Led team of 8 developers
- Architected microservices platform
- Improved performance by 40%

**2018 - 2020**: Senior Developer @ StartupXYZ
- Full-stack development
- Built MVP from scratch
- Scaled to 100K users

**2016 - 2018**: Junior Developer @ AgencyABC
- Learned fundamentals
- Client project delivery
- Mentored by senior devs

Any specific role you'd like to know more about?`,

    default: `That's a great question! I can help you learn about:

- 👤 **About me** - My background and story
- ⚡ **Skills** - Technologies I work with
- 🚀 **Projects** - Work I've done
- 💼 **Experience** - My career journey
- 📧 **Contact** - How to reach me

Just ask about any of these topics, or feel free to ask something specific!`,
  },

  // ============================================
  // RESPONSE KEYWORDS (for matching)
  // ============================================
  responseKeywords: {
    about: ['who', 'about', 'yourself', 'intro', 'introduction'],
    skills: ['skill', 'tech', 'stack', 'know', 'expertise', 'technologies'],
    projects: ['project', 'work', 'portfolio', 'built', 'made', 'created'],
    contact: ['contact', 'hire', 'email', 'reach', 'connect', 'message'],
    experience: ['experience', 'career', 'history', 'worked', 'job', 'employment'],
  },

  // ============================================
  // METADATA
  // ============================================
  metadata: {
    title: 'ATLAS - AI Portfolio Assistant',
    description: 'An AI-powered chat assistant for exploring developer portfolio',
    keywords: ['developer', 'portfolio', 'AI', 'chat', 'assistant', 'interactive'],
    author: 'Alex Developer',
  },
}

/**
 * Generate AI response based on user query
 */
export const generateResponse = (query, responses = siteConfig.responses, keywords = siteConfig.responseKeywords) => {
  const q = query.toLowerCase()

  // Check each keyword category
  for (const [category, words] of Object.entries(keywords)) {
    if (words.some(word => q.includes(word))) {
      return responses[category]
    }
  }

  // Default response if no match
  return responses.default
}

export default siteConfig
