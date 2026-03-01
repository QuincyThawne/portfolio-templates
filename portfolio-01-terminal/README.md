# CYPHER.DEV - Terminal Portfolio

## 🎯 Concept
A fully interactive terminal-based developer portfolio that immerses visitors in a hacker/cyberpunk aesthetic. Users navigate the portfolio by typing CLI commands, creating an engaging and memorable experience.

## 🎨 Design Philosophy
- **Interface**: Full CLI experience with authentic terminal feel
- **Aesthetic**: Matrix-inspired cyberpunk with green phosphor glow
- **Interaction**: Command-driven exploration with easter eggs
- **Feel**: Rewarding curiosity and technical exploration

## 🌟 Key Features
- 🖥️ Fully functional terminal with 20+ commands
- 🌧️ Matrix rain canvas background animation
- ⚡ Boot sequence with system initialization
- 📊 ASCII art skill visualizations
- 🔮 Glitch text effects and scanlines
- ⌨️ Keyboard navigation with history
- 💡 Tab autocomplete functionality
- 🎭 Hidden easter egg commands

## 🛠️ Tech Stack
- **Framework**: React + Vite
- **Styling**: TailwindCSS with custom terminal theme
- **Animations**: Framer Motion + CSS animations
- **Effects**: Canvas API for Matrix rain

## 📁 Folder Structure
```
portfolio-01-terminal/
├── public/
│   └── terminal.svg
├── src/
│   ├── components/
│   │   ├── BootSequence.jsx
│   │   ├── MatrixRain.jsx
│   │   ├── StatusBar.jsx
│   │   ├── Terminal.jsx
│   │   └── TypeWriter.jsx
│   ├── utils/
│   │   └── commands.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎮 Available Commands
| Command | Description |
|---------|-------------|
| `help` | Show all available commands |
| `about` | Display developer bio |
| `skills` | Show skill matrix visualization |
| `projects` | List featured projects |
| `experience` | View work history |
| `contact` | Display contact information |
| `clear` | Clear terminal screen |
| `hack` | Fun "hacking" simulation |
| `fortune` | Random programming quote |
| `neofetch` | System info display |

## 🚀 Getting Started
```bash
cd portfolio-01-terminal
npm install
npm run dev
```

## 🎨 Color Palette
- Terminal Green: `#00ff41`
- Dark Green: `#003b00`
- Background: `#0a0a0a`
- Cyan Accent: `#00d4ff`
- Amber Warning: `#ffb000`
- Red Error: `#ff3333`
- Purple Highlight: `#b967ff`

## 📝 Typography
- Primary: JetBrains Mono (monospace)
- Fallback: Fira Code, Consolas

## ✨ Interaction Model
Users type commands and receive formatted ASCII output. The terminal supports:
- Command history (↑↓ arrows)
- Tab autocomplete
- Ctrl+L to clear
- Hidden commands for exploration

## 🏆 Award-Worthy Elements
- Unique command-line navigation paradigm
- Authentic terminal aesthetics with CRT effects
- Engaging boot sequence storytelling
- Hidden easter eggs reward exploration
- Fully accessible keyboard navigation
