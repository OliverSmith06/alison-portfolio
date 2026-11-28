export type TabId = 'work' | 'info'

type NavTabsProps = {
  active: TabId
  onChange: (tab: TabId) => void
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'info', label: 'Info' },
]

function NavTabs({ active, onChange }: NavTabsProps) {
  return (
    <nav className="nav-tabs" aria-label="Primary">
      {TABS.map((tab) => (
        <button
          key={tab.id}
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
