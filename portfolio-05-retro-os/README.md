# PIXEL.OS - Retro OS Desktop Portfolio

## 🎯 Concept
A nostalgic operating system simulation that transforms the portfolio into an interactive desktop experience. Complete with draggable windows, desktop icons, a start menu, and authentic retro aesthetics.

## 🎨 Design Philosophy
- **Interface**: Classic Windows 95/98 aesthetic
- **Interaction**: Familiar OS paradigms (double-click, drag, menus)
- **Nostalgia**: Pixel-perfect retro styling
- **Fun**: Gamified portfolio exploration

## 🌟 Key Features
- 🖥️ Full desktop environment simulation
- 📁 Draggable, resizable windows
- 🪟 Start menu navigation
- 📊 Taskbar with window management
- ⏱️ Working system clock
- 🎨 Authentic OS styling (raised/sunken borders)
- ⌨️ boot sequence animation
- 📝 Working notepad application

## 🛠️ Tech Stack
- **Framework**: React + Vite
- **Styling**: TailwindCSS
- **Dragging**: react-draggable
- **Animations**: Framer Motion

## 📁 Folder Structure
```
portfolio-05-retro-os/
├── public/
│   └── pixel.svg
├── src/
│   ├── components/
│   │   ├── windows/
│   │   │   ├── AboutWindow.jsx
│   │   │   ├── ContactWindow.jsx
│   │   │   ├── NotepadWindow.jsx
│   │   │   ├── ProjectsWindow.jsx
│   │   │   └── SkillsWindow.jsx
│   │   ├── BootScreen.jsx
│   │   ├── Desktop.jsx
│   │   ├── StartMenu.jsx
│   │   ├── Taskbar.jsx
│   │   └── Window.jsx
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
- OS Teal (Desktop): `#008080`
- OS Silver: `#c0c0c0`
- OS Navy: `#000080`
- OS White: `#ffffff`
- OS Gray: `#808080`
- OS Dark Gray: `#404040`

## 📝 Typography
- Primary: VT323 (Pixel font)
- System: MS Sans Serif / Tahoma

## 🚀 Getting Started
```bash
cd portfolio-05-retro-os
npm install
npm run dev
```

## 🎮 Window Types
| Window | Content |
|--------|---------|
| About Me | Profile with avatar and info |
| My Projects | File explorer style project list |
| Skills.txt | ASCII art skill visualization |
| Contact | Contact information card |
| Notepad | Editable text area |

## ✨ OS Features
- **Boot sequence**: Animated loading with progress bar
- **Desktop icons**: Double-click to open
- **Windows**: Drag, minimize, maximize, close
- **Start menu**: Application launcher
- **Taskbar**: Window management + clock
- **Z-index management**: Click to bring to front

## 🏆 Award-Worthy Elements
- Pixel-perfect retro OS recreation
- Fully functional window management
- Immersive nostalgic experience
- Attention to authentic UI details
- Playful interaction model
