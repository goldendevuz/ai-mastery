import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Bookmark, Home, Map, Menu, Moon, Search, Sun, X } from 'lucide-react'
import Sidebar from './Sidebar'
import SearchDialog from './SearchDialog'
import Logo from './Logo'
import { toggleTheme, useTheme } from '../lib/store'
import { logout, useAuth } from '../lib/auth'

export default function Layout() {
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(false)
  const theme = useTheme()
  const { ready, user } = useAuth()
  const location = useLocation()

  useEffect(() => {
    setDrawer(false)
    setSearch(false)
    if (!location.hash) window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch((s) => !s)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="min-h-screen">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[19rem] border-r border-line bg-surface lg:block">
        <Sidebar />
      </aside>

      {/* mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 left-0 w-[19rem] max-w-[86vw] border-r border-line bg-surface shadow-2xl">
            <Sidebar />
            <button
              onClick={() => setDrawer(false)}
              aria-label="Close menu"
              className="absolute right-3 top-4 rounded-md p-1.5 text-muted hover:bg-sunken hover:text-fg"
            >
              <X size={18} />
            </button>
          </aside>
        </div>
      )}

      <div className="pb-16 lg:pb-0 lg:pl-[19rem]">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-bg/85 px-4 backdrop-blur sm:px-6">
          <button
            onClick={() => setDrawer(true)}
            aria-label="Open menu"
            className="-ml-1.5 rounded-md p-1.5 text-muted hover:bg-sunken hover:text-fg lg:hidden"
          >
            <Menu size={20} />
          </button>
          <Link to="/" className="lg:hidden">
            <Logo />
          </Link>

          <button
            onClick={() => setSearch(true)}
            className="ml-auto flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-muted transition-colors hover:border-faint hover:text-fg sm:ml-0 sm:w-72"
          >
            <Search size={15} />
            <span className="hidden sm:inline">Search the curriculum</span>
            <kbd className="ml-auto hidden rounded border border-line bg-sunken px-1.5 font-mono text-[11px] text-faint sm:inline">
              ⌘K
            </kbd>
          </button>

          <nav className="ml-auto hidden items-center gap-1 text-sm sm:flex">
            <Link to="/roadmap" className="rounded-md px-3 py-1.5 text-muted hover:bg-sunken hover:text-fg">
              Roadmap
            </Link>
            <Link to="/library" className="rounded-md px-3 py-1.5 text-muted hover:bg-sunken hover:text-fg">
              My library
            </Link>
            {user?.role === 'teacher' && (
              <Link to="/teacher" className="rounded-md px-3 py-1.5 text-muted hover:bg-sunken hover:text-fg">
                Teacher panel
              </Link>
            )}
            {ready &&
              (user ? (
                <button onClick={logout} title={user.email} className="rounded-md px-3 py-1.5 text-muted hover:bg-sunken hover:text-fg">
                  Log out ({user.name})
                </button>
              ) : (
                <Link to="/login" className="rounded-md px-3 py-1.5 font-medium text-accent hover:bg-sunken">
                  Log in
                </Link>
              ))}
          </nav>
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="rounded-lg border border-line bg-surface p-2 text-muted transition-colors hover:border-faint hover:text-fg"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </header>

        <main>
          <Outlet />
        </main>
      </div>

      {/* mobil pastki navigatsiya: asosiy bo'limlar bir tap uzoqlikda */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        {[
          { to: '/', label: 'Home', icon: Home, end: true },
          { to: '/roadmap', label: 'Roadmap', icon: Map },
          { to: '/library', label: 'Library', icon: Bookmark },
        ].map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                isActive ? 'text-accent' : 'text-muted'
              }`
            }
          >
            <Icon size={19} />
            {label}
          </NavLink>
        ))}
        <button
          onClick={() => setDrawer(true)}
          className="flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted"
        >
          <Menu size={19} />
          Menu
        </button>
      </nav>

      {search && <SearchDialog onClose={() => setSearch(false)} />}
    </div>
  )
}
