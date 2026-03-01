# VOID.SPACE - 3D Immersive Portfolio

## 🎯 Concept
An immersive 3D space exploration portfolio where visitors navigate through a cosmic void, interacting with floating geometric objects that represent different sections. Each object pulses, rotates, and reacts to user interaction.

## 🎨 Design Philosophy
- **Space**: Cosmic void with depth and dimension
- **Objects**: Floating geometric shapes as navigation
- **Movement**: Smooth parallax and orbital animations
- **Atmosphere**: Dark, mysterious, otherworldly

## 🌟 Key Features
- 🌌 Full 3D WebGL environment with Three.js
- ✨ Interactive floating geometric objects
- 🌠 Particle systems and star fields
- 💫 Orbital ring animations
- 🎯 Mouse-reactive scene rotation
- 🔮 Post-processing effects (Bloom, Chromatic Aberration)
- 📱 Responsive glass-morphism overlays
- 🖱️ Custom animated cursor

## 🛠️ Tech Stack
- **Framework**: React + Vite
- **3D Engine**: Three.js via @react-three/fiber
- **3D Helpers**: @react-three/drei
- **Post-processing**: @react-three/postprocessing
- **Animations**: Framer Motion
- **Styling**: TailwindCSS

## 📁 Folder Structure
```
portfolio-02-3d-space/
├── public/
│   └── void.svg
├── src/
│   ├── components/
│   │   ├── ContentOverlay.jsx
│   │   ├── Cursor.jsx
│   │   ├── FloatingObject.jsx
│   │   ├── Loader.jsx
│   │   ├── Navigation.jsx
│   │   └── Scene.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎮 Interaction Model
- **Mouse movement**: Gently rotates the 3D scene
- **Hover**: Objects scale up and glow
- **Click**: Opens content overlay for that section
- **Navigation**: Side menu for direct access

## 🎨 Color Palette
- Void Black: `#0a0a0f`
- Void Purple: `#7c3aed`
- Void Pink: `#ec4899`
- Void Cyan: `#06b6d4`
- Void Blue: `#3b82f6`
- Void Indigo: `#6366f1`

## 📝 Typography
- Display: Space Grotesk
- Body: Inter

## 🚀 Getting Started
```bash
cd portfolio-02-3d-space
npm install
npm run dev
```

## ✨ 3D Elements
- Central distorted sphere with inner glow
- Floating octahedrons, icosahedrons, dodecahedrons
- Orbital rings at varying angles
- Star field background
- Sparkle particle system

## 🏆 Award-Worthy Elements
- Immersive 3D navigation experience
- Smooth WebGL performance with post-processing
- Unique spatial interaction paradigm
- Beautiful cosmic aesthetic
- Seamless 2D/3D content integration
