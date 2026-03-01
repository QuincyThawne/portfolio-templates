# CHRONICLE - Horizontal Storytelling Portfolio

## 🎯 Concept
A cinematic horizontal scrolling experience that presents a developer's journey as an unfolding narrative. Each panel represents a chapter in the story, creating an immersive and memorable portfolio experience.

## 🎨 Design Philosophy
- **Layout**: Full-width horizontal panels (100vw each)
- **Narrative**: Story-driven content structure
- **Motion**: GSAP-powered smooth horizontal scroll
- **Typography**: Editorial design with display fonts

## 🌟 Key Features
- 📜 6 narrative chapters (panels)
- 🖱️ GSAP ScrollTrigger horizontal scrolling
- 📊 Multi-layer progress indicators
- 🎬 Cinematic reveal animations
- 🔗 Panel navigation with smooth transitions
- ✨ Parallax decorative elements
- 📱 Responsive design

## 🛠️ Tech Stack
- **Framework**: React + Vite
- **Styling**: TailwindCSS
- **Animations**: GSAP ScrollTrigger + Framer Motion
- **Typography**: Playfair Display + Inter

## 📁 Folder Structure
```
portfolio-06-horizontal-story/
├── public/
│   └── chronicle.svg
├── src/
│   ├── components/
│   │   ├── panels/
│   │   │   ├── IntroPanel.jsx
│   │   │   ├── OriginPanel.jsx
│   │   │   ├── SkillsPanel.jsx
│   │   │   ├── WorkPanel.jsx
│   │   │   ├── PhilosophyPanel.jsx
│   │   │   └── FuturePanel.jsx
│   │   ├── Navigation.jsx
│   │   └── ProgressIndicator.jsx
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
- Dark (Background): `#0a0a0a`
- Light (Text): `#f5f5f5`
- Accent (Orange): `#ff6b35`
- Secondary (Blue): `#004e98`
- Muted (Gray): `#6b6b6b`

## 📝 Typography
- Display: Playfair Display (serif)
- Body: Inter (sans-serif)

## 🚀 Getting Started
```bash
cd portfolio-06-horizontal-story
npm install
npm run dev
```

## 📖 Chapter Structure
| Chapter | Title | Content |
|---------|-------|---------|
| 01 | The Beginning | Hero/intro with atmospheric elements |
| 02 | Origin Story | Timeline of developer journey |
| 03 | Arsenal | Skills organized by category |
| 04 | Chapters | Featured project showcase |
| 05 | Philosophy | Beliefs and guiding principles |
| 06 | Next Chapter | Contact and call-to-action |

## ✨ Animation Features
- **Horizontal scroll**: Vertical scroll maps to horizontal movement
- **Panel reveals**: Content animates in when panel is in view
- **Progress tracking**: Top bar, side dots, bottom line
- **Staggered entries**: Elements animate sequentially
- **Hover effects**: Interactive project cards

## 🏆 Award-Worthy Elements
- Unique horizontal narrative structure
- Cinematic editorial design
- Sophisticated scroll-triggered animations
- Cohesive storytelling approach
- Memorable user experience
