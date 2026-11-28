import NavBrand from './NavBrand'
import NavLinks from './NavLinks'
import NavTabs, { type TabId } from './NavTabs'
import './Navbar.css'

// Placeholder content: replace with your real name, title and links.
const BRAND = { name: 'Alison', title: 'Designer' }
const OUT_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Resume', href: '#' },
]

type NavbarProps = {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
}

function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <header className="navbar">
      <NavBrand name={BRAND.name} title={BRAND.title} />
      <NavTabs active={activeTab} onChange={onTabChange} />
      <NavLinks links={OUT_LINKS} />
    </header>
  )
}

export default Navbar
