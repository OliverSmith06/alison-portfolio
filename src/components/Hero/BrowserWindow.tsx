import type { ReactNode } from 'react'
import titleBar from '../../assets/browser-titlebar.png'

type BrowserWindowProps = {
  children: ReactNode
}

// A fixed-size browser window. The title bar (dots, plus, metallic sheen) is
// the cut-out image at a fixed width; the content is positioned absolutely
// inside it. On narrow screens the frame is dropped (see Hero.css).
function BrowserWindow({ children }: BrowserWindowProps) {
  return (
    <div className="browser-window">
      <img className="browser-window__bar" src={titleBar} alt="" aria-hidden="true" />
      <div className="browser-window__content">{children}</div>
    </div>
  )
}

export default BrowserWindow
