import { useLayoutEffect, useRef, useState } from 'react'

export type TabId = 'work' | 'info'

type NavTabsProps = {
  active: TabId
  onChange: (tab: TabId) => void
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'info', label: 'Info' },
]

type IndicatorBox = { left: number; width: number }

function NavTabs({ active, onChange }: NavTabsProps) {
  const buttonRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({})
  const [box, setBox] = useState<IndicatorBox | null>(null)

  // Measure the active tab so the indicator can slide to it. Re-measured on
  // resize so it stays aligned if the layout changes.
  useLayoutEffect(() => {
    const measure = () => {
      const el = buttonRefs.current[active]
      if (el) setBox({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  return (
    <nav className="nav-tabs" aria-label="Primary">
      {box && (
        <span
          className="nav-tabs__indicator"
          aria-hidden="true"
          style={{ width: box.width, transform: `translateX(${box.left}px)` }}
        />
      )}
      {TABS.map((tab) => (
        <button
          key={tab.id}
          ref={(el) => {
            buttonRefs.current[tab.id] = el
          }}
          type="button"
          className={`nav-tabs__tab${active === tab.id ? ' is-active' : ''}`}
          aria-current={active === tab.id ? 'page' : undefined}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}

export default NavTabs
