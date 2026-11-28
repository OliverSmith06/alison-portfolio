import type { ReactNode } from 'react'

type BrowserWindowProps = {
  children: ReactNode
}

// A browser-style frame: a metallic title bar with traffic-light dots and a
// plus button, over a content area for whatever the window shows.
function BrowserWindow({ children }: BrowserWindowProps) {
  return (
    <div className="browser-window">
      <div className="browser-window__bar">
        <div className="browser-window__dots" aria-hidden="true">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <span className="browser-window__plus" aria-hidden="true">+</span>
      </div>
      <div className="browser-window__content">{children}</div>
    </div>
  )
}

export default BrowserWindow
