import { useState } from 'react'

const NotepadWindow = () => {
  const [content, setContent] = useState(
`Welcome to PIXEL.OS Notepad!
============================

Thank you for visiting my portfolio.
Feel free to explore the desktop icons
or use the Start menu to navigate.

Double-click any icon to open it!

Tips:
- Drag windows by their title bar
- Click a window to bring it to front
- Use maximize button to fullscreen

Enjoy your stay! 🎉
`
  )

  return (
    <div className="h-full flex flex-col">
      {/* Menu bar */}
      <div className="menu-bar">
        <span className="menu-item">File</span>
        <span className="menu-item">Edit</span>
        <span className="menu-item">Format</span>
        <span className="menu-item">View</span>
        <span className="menu-item">Help</span>
      </div>

      {/* Text area */}
      <textarea
        className="flex-1 m-1 p-2 sunken resize-none outline-none font-pixel text-sm"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </div>
  )
}

export default NotepadWindow
