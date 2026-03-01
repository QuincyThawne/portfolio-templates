# MOSAIC.DEV - Bento Grid Portfolio

## 🎯 Concept
A modern, Apple-inspired bento grid portfolio layout where content is organized into beautifully animated tiles of varying sizes. Each card reveals different aspects of the developer's profile through interactive, hover-responsive elements.

## 🎨 Design Philosophy
- **Layout**: Asymmetric grid with purposeful hierarchy
- **Aesthetic**: Clean, minimal, sophisticated
- **Interaction**: Subtle hover states and micro-animations
- **Adaptability**: Seamless light/dark theme switching

## 🌟 Key Features
- 📦 Dynamic bento grid layout
- 🎭 Staggered entrance animations
- 🌓 Light/dark theme toggle
- 📊 Animated skill progress bars
- 🎨 Gradient accent cards
- ✨ Hover scale and shadow effects
- 📱 Fully responsive design
- 🖱️ Interactive card components

## 🛠️ Tech Stack
- **Framework**: React + Vite
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Emoji-based (lightweight)

## 📁 Folder Structure
```
portfolio-03-bento-grid/
├── public/
│   └── mosaic.svg
├── src/
│   ├── components/
│   │   ├── cards/
│   │   │   ├── AboutCard.jsx
│   │   │   ├── AvailabilityCard.jsx
│   │   │   ├── ContactCard.jsx
│   │   │   ├── ExperienceCard.jsx
│   │   │   ├── HeroCard.jsx
│   │   │   ├── LocationCard.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   ├── QuoteCard.jsx
│   │   │   ├── SkillsCard.jsx
│   │   │   ├── SocialCard.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   └── TechStackCard.jsx
│   │   ├── BentoGrid.jsx
│   │   ├── Footer.jsx
│   │   └── Header.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎨 Color Palette
### Light Mode
- Background: `#fafafa`
- Card: `#ffffff`
- Text: `#1a1a1a`

### Dark Mode
- Background: `#0a0a0a`
- Card: `#1a1a1a`
- Text: `#fafafa`

### Accents
- Blue: `#0066ff`
- Purple: `#8b5cf6`
- Pink: `#ec4899`
- Orange: `#f97316`
- Green: `#22c55e`
- Cyan: `#06b6d4`

## 📝 Typography
- Display: SF Pro Display / Inter
- Body: SF Pro Text / Inter

## 🚀 Getting Started
```bash
cd portfolio-03-bento-grid
npm install
npm run dev
```

## 🎮 Card Types
| Card | Size | Content |
|------|------|---------|
| HeroCard | 2x2 | Name, title, CTA buttons |
| StatsCard | 1x1 | Animated statistics |
| AboutCard | 2x1 | Brief bio |
| ProjectCard | 1x2 | Featured project |
| SkillsCard | 2x2 | Progress bar skills |
| ContactCard | 2x1 | Email with icon |
| SocialCard | 1x1 | Social links |
| QuoteCard | 1x1 | Inspirational quote |
| ExperienceCard | 2x1 | Work history |
| TechStackCard | 2x1 | Tech badges |
| LocationCard | 1x1 | Geographic info |
| AvailabilityCard | 1x1 | Status indicator |

## 🏆 Award-Worthy Elements
- Perfect grid balance and visual hierarchy
- Sophisticated staggered animations
- Seamless theme transitions
- Apple-quality design polish
- Micro-interactions on every element
