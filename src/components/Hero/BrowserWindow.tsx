import type { ReactNode } from 'react'

type BrowserWindowProps = {
  children: ReactNode
}

// The window frame (title bar, dots, plus and glow) is the cut-out image in
// src/assets, drawn as a border image so its corners keep their shape while
// the window stretches to fit its content.
function BrowserWindow({ children }: BrowserWindowProps) {
  return <div className="browser-window">{children}</div>
}

export default BrowserWindow
