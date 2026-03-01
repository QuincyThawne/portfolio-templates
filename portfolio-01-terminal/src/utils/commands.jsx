import React from 'react'
import {
  identity,
  ASCII_LOGO,
  skills,
  projects,
  experience,
  about,
  terminalConfig,
  fortuneQuotes,
} from '../data/portfolio'

// Generate skill bar visual
const generateSkillBar = (level) => {
  const filled = Math.floor(level / 5)
  const empty = 20 - filled
  return '█'.repeat(filled) + '░'.repeat(empty) + `  ${level}%`
}

// Generate skills visual from data
const generateSkillsVisual = () => {
  const categories = [
    { name: 'FRONTEND', data: skills.frontend },
    { name: 'BACKEND', data: skills.backend },
    { name: 'TOOLS & INFRASTRUCTURE', data: skills.tools },
    { name: 'CREATIVE', data: skills.creative },
  ]

  let output = `┌${'─'.repeat(65)}┐\n`
  output += `│${'SKILL MATRIX'.padStart(40).padEnd(65)}│\n`
  output += `├${'─'.repeat(65)}┤\n`
  output += `│${' '.repeat(65)}│\n`

  categories.forEach(cat => {
    output += `│  ${cat.name.padEnd(63)}│\n`
    cat.data.forEach((skill, i) => {
      const prefix = i === cat.data.length - 1 ? '└──' : '├──'
      const bar = generateSkillBar(skill.level)
      output += `│  ${prefix} ${skill.name.padEnd(18)}${bar.padEnd(42)}│\n`
    })
    output += `│${' '.repeat(65)}│\n`
  })

  output += `└${'─'.repeat(65)}┘`
  return output
}

// Generate projects visual
const generateProjectsVisual = () => {
  return projects.map((p, i) => {
    const techStr = Array.isArray(p.tech) ? p.tech.join(', ') : p.tech
    return `
┌─ PROJECT ${String(i + 1).padStart(2, '0')} ${'─'.repeat(47)}┐
│ NAME: ${p.name.padEnd(52)}│
│ DESC: ${p.description.substring(0, 52).padEnd(52)}│
│ TECH: ${techStr.substring(0, 52).padEnd(52)}│
│ STATUS: ${p.status.padEnd(50)}│
│ LINK: ${p.link.padEnd(52)}│
└${'─'.repeat(62)}┘`
  }).join('\n')
}

// Generate experience visual
const generateExperienceVisual = () => {
  let output = `┌${'─'.repeat(65)}┐\n`
  output += `│${'EXPERIENCE LOG'.padStart(42).padEnd(65)}│\n`
  output += `├${'─'.repeat(65)}┤\n`
  output += `│${' '.repeat(65)}│\n`

  experience.forEach(exp => {
    output += `│  [${exp.period}]  ${exp.role.padEnd(40)}│\n`
    output += `│  @ ${exp.company.padEnd(61)}│\n`
    exp.highlights.forEach((h, i) => {
      const prefix = i === exp.highlights.length - 1 && exp.stack ? '├──' : '├──'
      output += `│  ${prefix} ${h.substring(0, 57).padEnd(57)}│\n`
    })
    output += `│  └── Stack: ${exp.stack.join(', ').substring(0, 49).padEnd(49)}│\n`
    output += `│${' '.repeat(65)}│\n`
  })

  output += `└${'─'.repeat(65)}┘`
  return output
}

// Generate contact visual
const generateContactVisual = () => {
  let output = `┌${'─'.repeat(65)}┐\n`
  output += `│${'SECURE COMMUNICATION'.padStart(44).padEnd(65)}│\n`
  output += `├${'─'.repeat(65)}┤\n`
  output += `│${' '.repeat(65)}│\n`
  output += `│   ▶ EMAIL        ${identity.email.padEnd(46)}│\n`
  output += `│   ▶ GITHUB       ${identity.github.padEnd(46)}│\n`
  output += `│   ▶ LINKEDIN     ${identity.linkedin.padEnd(46)}│\n`
  output += `│   ▶ TWITTER      ${identity.twitter.padEnd(46)}│\n`
  output += `│   ▶ DISCORD      ${identity.discord.padEnd(46)}│\n`
  output += `│${' '.repeat(65)}│\n`
  output += `│   PGP FINGERPRINT:${''.padEnd(46)}│\n`
  output += `│   ${identity.pgpFingerprint.padEnd(62)}│\n`
  output += `│${' '.repeat(65)}│\n`
  output += `│   ${'─'.repeat(61)}│\n`
  output += `│   "In a world of open doors, I prefer to pick locks."${''.padEnd(10)}│\n`
  output += `│${' '.repeat(65)}│\n`
  output += `└${'─'.repeat(65)}┘`
  return output
}

// Generate about visual
const generateAboutVisual = () => {
  let output = `┌${'─'.repeat(65)}┐\n`
  output += `│${'WHO IS ' + identity.name + '?'.padStart(42).padEnd(65)}│\n`
  output += `├${'─'.repeat(65)}┤\n`
  output += `│${' '.repeat(65)}│\n`
  
  // Split bio into lines
  const bioLines = about.bio.split('\n')
  bioLines.forEach(line => {
    output += `│   ${line.padEnd(62)}│\n`
  })
  
  output += `│${' '.repeat(65)}│\n`
  output += `│   SPECIALIZATIONS:${''.padEnd(46)}│\n`
  about.specializations.forEach((s, i) => {
    const prefix = i === about.specializations.length - 1 ? '└──' : '├──'
    output += `│   ${prefix} ${s.padEnd(58)}│\n`
  })
  
  output += `│${' '.repeat(65)}│\n`
  output += `│   INTERESTS:${''.padEnd(52)}│\n`
  output += `│   ${about.interests.join(' • ').substring(0, 60).padEnd(62)}│\n`
  output += `│${' '.repeat(65)}│\n`
  output += `│   "${about.quote}"${''.padEnd(15)}│\n`
  output += `│${' '.repeat(65)}│\n`
  output += `└${'─'.repeat(65)}┘`
  return output
}

// Generate help text
const HELP_TEXT = `
┌${'─'.repeat(65)}┐
│${'AVAILABLE COMMANDS'.padStart(43).padEnd(65)}│
├${'─'.repeat(65)}┤
│${' '.repeat(65)}│
│   NAVIGATION${''.padEnd(52)}│
│   ├── about        Display information about me${''.padEnd(23)}│
│   ├── skills       Show skill matrix with proficiency levels${''.padEnd(11)}│
│   ├── projects     List featured projects${''.padEnd(30)}│
│   ├── experience   Show work history${''.padEnd(34)}│
│   └── contact      Display contact information${''.padEnd(25)}│
│${' '.repeat(65)}│
│   SYSTEM${''.padEnd(56)}│
│   ├── help         Show this help message${''.padEnd(30)}│
│   ├── clear        Clear the terminal${''.padEnd(33)}│
│   ├── theme        Change color theme (cyan/amber/purple)${''.padEnd(12)}│
│   ├── whoami       Display current user${''.padEnd(31)}│
│   └── date         Show current date and time${''.padEnd(25)}│
│${' '.repeat(65)}│
│   FUN${''.padEnd(59)}│
│   ├── matrix       Toggle matrix rain intensity${''.padEnd(24)}│
│   ├── hack         Simulate "hacking" sequence${''.padEnd(25)}│
│   ├── fortune      Display a random programming quote${''.padEnd(17)}│
│   └── ascii        Display ASCII art${''.padEnd(34)}│
│${' '.repeat(65)}│
│   TIP: Use TAB for autocomplete, ↑↓ for command history${''.padEnd(8)}│
│${' '.repeat(65)}│
└${'─'.repeat(65)}┘
`

const HACK_SEQUENCE = `
[*] Initializing exploit framework...
[*] Scanning target network...
[+] Found 3 open ports: 22, 80, 443
[*] Running vulnerability assessment...
[+] Detected: OpenSSH 8.4 - No known vulnerabilities
[+] Detected: nginx 1.21 - No known vulnerabilities  
[+] Detected: Custom webapp on port 443
[*] Attempting SQL injection... FAILED
[*] Attempting XSS payload... FAILED
[*] Checking for misconfigurations...
[!] SECURE SYSTEM DETECTED
[*] Aborting exploitation attempt...
[+] PLOT TWIST: This is just a portfolio, not a real hack!
[+] No systems were harmed in the making of this animation.
`

export const processCommand = (input) => {
  const trimmedInput = input.trim().toLowerCase()
  const [command, ...args] = trimmedInput.split(' ')

  switch (command) {
    case 'help':
      return { type: 'ascii', content: HELP_TEXT, color: 'text-terminal-green' }
    
    case 'about':
      return { type: 'ascii', content: generateAboutVisual(), color: 'text-terminal-cyan' }
    
    case 'skills':
      return { type: 'ascii', content: generateSkillsVisual(), color: 'text-terminal-amber' }
    
    case 'projects':
      return { type: 'ascii', content: generateProjectsVisual(), color: 'text-terminal-purple' }
    
    case 'experience':
      return { type: 'ascii', content: generateExperienceVisual(), color: 'text-terminal-green' }
    
    case 'contact':
      return { type: 'ascii', content: generateContactVisual(), color: 'text-terminal-cyan' }
    
    case 'clear':
      return { type: 'clear' }
    
    case 'whoami':
      return { type: 'text', content: `${identity.handle} - ${identity.title}`, color: 'text-terminal-green' }
    
    case 'date':
      return { type: 'text', content: new Date().toString(), color: 'text-terminal-amber' }
    
    case 'fortune':
      const quote = fortuneQuotes[Math.floor(Math.random() * fortuneQuotes.length)]
      return { type: 'text', content: `\n  ${quote}\n`, color: 'text-terminal-purple', glow: true }
    
    case 'ascii':
      return { type: 'ascii', content: ASCII_LOGO, color: 'text-terminal-green', glow: true }
    
    case 'hack':
      return { type: 'ascii', content: HACK_SEQUENCE, color: 'text-terminal-red' }
    
    case 'matrix':
      return { type: 'text', content: '[INFO] Matrix rain intensity adjusted. The Matrix has you...', color: 'text-terminal-green', glow: true }
    
    case 'theme':
      const theme = args[0] || 'green'
      return { type: 'text', content: `[OK] Theme changed to ${theme}. (This is a demo - themes would change terminal colors)`, color: 'text-terminal-cyan' }
    
    case 'sudo':
      return { type: 'text', content: '[DENIED] Nice try. Root access requires a coffee offering.', color: 'text-terminal-red' }
    
    case 'exit':
    case 'quit':
      return { type: 'text', content: 'There is no escape from this portfolio. Type "help" to explore!', color: 'text-terminal-amber' }
    
    case 'ls':
      return { type: 'text', content: 'about.txt  skills.dat  projects/  experience.log  contact.pgp', color: 'text-terminal-green' }
    
    case 'cat':
      return { type: 'text', content: 'Use specific commands like "about", "skills", "projects" instead.', color: 'text-terminal-amber' }
    
    case 'pwd':
      return { type: 'text', content: terminalConfig.homeDir, color: 'text-terminal-green' }
    
    case 'neofetch':
      return {
        type: 'ascii',
        content: `
       ████████            ${identity.handle}@portfolio
    ████░░░░░░████         ─────────────────
  ████░░████░░░░████       OS: PortfolioOS ${terminalConfig.version}
 ███░░██    ██░░░███       Host: Your Browser
 ██░░██      ██░░░██       Kernel: React 18.2
 ██░░██  ▀▀  ██░░░██       Shell: Terminal.jsx
 ██░░██      ██░░░██       Resolution: ${typeof window !== 'undefined' ? window.innerWidth : 1920}x${typeof window !== 'undefined' ? window.innerHeight : 1080}
 ███░░██    ██░░░███       Theme: Hacker Green
  ████░░████░░░████        Icons: Phosphor
    ████░░░░░░████         Terminal: Custom CLI
       ████████            CPU: Your Brain
                           Memory: Limitless Ideas
`,
        color: 'text-terminal-cyan'
      }
    
    case '':
      return { type: 'text', content: '' }
    
    default:
      return { 
        type: 'text', 
        content: `Command not found: ${command}. Type "help" for available commands.`, 
        color: 'text-terminal-red' 
      }
  }
}

export const getWelcomeMessage = () => ({
  type: 'ascii',
  content: `${ASCII_LOGO}
  Welcome to ${terminalConfig.systemName} v${terminalConfig.version}
  ────────────────────────────────────────────────────────────
  A creative developer portfolio disguised as a hacker terminal.
  
  Type "help" to see available commands, or try:
  → about    : Learn about me
  → skills   : View my technical skills
  → projects : See my featured work
  → contact  : Get in touch
  
  Pro tip: Try "hack" for a surprise ;)
  ────────────────────────────────────────────────────────────
`,
  color: 'text-terminal-green',
  glow: true
})
