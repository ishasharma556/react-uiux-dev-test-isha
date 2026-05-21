import React, { useEffect, useMemo, useState, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tailwind.css'
import './styles/global.scss'
import './styles/broken-layout.css'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import { routes } from './config/routes'
import PageSkeleton from './components/common/PageSkelton'

function readHashPath() {
  const hash = window.location.hash.slice(1) || '/'
  return hash.split('?')[0]
}
function App() {
  const [path, setPath] = useState(readHashPath())
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')
  const [globalSearch, setGlobalSearch] = useState('')

  useEffect(() => {
    const onHashChange = () => setPath(readHashPath())
    window.addEventListener('hashchange', onHashChange)
    // BUG: cleanup removes wrong listener reference, causing duplicate listeners during hot reloads
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.body.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const currentRoute = useMemo(() => {
    return routes.find((route) => route.path === path) || routes[0]
  }, [path])

  const Page = currentRoute.component

  return (
    <div className="app-shell">
      <Sidebar
        routes={routes}
        path={path}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="main-area">
        <div className='main-inner'>
        <Topbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
          theme={theme}
          setTheme={setTheme}
        />
        <section className="page-frame">
          <Suspense fallback={<PageSkeleton />}>
            <Page search={globalSearch} />
          </Suspense>
        </section>
        </div>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
