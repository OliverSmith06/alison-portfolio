import type { ReactNode } from 'react'
import frame from '../../assets/browser-frame.png'

type BrowserWindowProps = {
  children: ReactNode
}

// A fixed-width browser window. The frame (title bar, dots, plus and the
// glow around the edges) is a transparent PNG at the window's width, so its
// height is set by its own proportions. The content is positioned absolutely
// inside it. On narrow screens the frame is dropped (see Hero.css).
function BrowserWindow({ children }: BrowserWindowProps) {
  return (
    <div className="browser-window">
      <img className="browser-window__frame" src={frame} alt="" aria-hidden="true" />
      <div className="browser-window__content">{children}</div>
    </div>
  )
}

export default BrowserWindow
