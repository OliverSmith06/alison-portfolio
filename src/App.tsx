import { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import type { TabId } from './components/Navbar/NavTabs'
import Hero from './components/Hero/Hero'

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('work')

  return (
    <div className="page">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        {activeTab === 'work' ? <Hero /> : <h1>Info</h1>}
      </main>
    </div>
  )
}

export default App
