import { useEffect, useState } from 'react'
import { Menu, Palette, X } from 'lucide-react'
import { navLinks } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const sectionIds = navLinks.map((l) => l.id)
  const activeId = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio_theme') || 'recruiter'
    }
    return 'recruiter'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'recruiter' ? 'midnight' : 'recruiter'))
  }

  const closeMenu = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-navbar/95 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="text-lg font-bold tracking-tight text-text transition-colors hover:text-accent-secondary"
        >
          <span className="text-accent">Em</span>On
        </a>

        <div className="flex items-center gap-2 sm:gap-4">
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {navLinks.map(({ id, label }) => {
              const active = activeId === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'bg-accent/15 font-medium text-accent-secondary'
                      : 'text-secondary hover:text-text'
                  }`}
                >
                  {label}
                </a>
              )
            })}
          </nav>

          {/* Theme switcher pill button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary transition-all hover:border-accent/40 hover:text-text"
            title={`Current theme: ${theme === 'recruiter' ? 'Recruiter Dark (#0B1220)' : 'Midnight Premium (#060B14)'}`}
          >
            <Palette className="h-3.5 w-3.5 text-accent-secondary" />
            <span className="hidden sm:inline">
              {theme === 'recruiter' ? 'Recruiter Dark' : 'Midnight Premium'}
            </span>
            <span className="sm:hidden">
              {theme === 'recruiter' ? 'Dark' : 'Premium'}
            </span>
          </button>

          <button
            type="button"
            className="rounded-lg p-2 text-text md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-navbar px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={closeMenu}
                  className={`block rounded-lg px-3 py-2.5 text-sm ${
                    activeId === id
                      ? 'bg-accent/15 font-medium text-accent-secondary'
                      : 'text-secondary'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

