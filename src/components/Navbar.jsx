import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code2, Moon, Sun } from 'lucide-react'
import { navLinks, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const sectionIds = navLinks.map((l) => l.id)
  const activeId = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'recruiter' ? 'midnight' : 'recruiter'))
  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border bg-navbar backdrop-blur-md shadow-lg shadow-black/25 py-2.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-base font-bold tracking-tight text-text transition-colors"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 text-accent transition-all group-hover:border-accent/60 group-hover:bg-accent/18 group-hover:shadow-sm group-hover:shadow-accent/20">
            <Code2 className="h-4 w-4" aria-hidden />
          </div>
          <span>
            <span className="text-accent">{site.brand}</span>
            <span className="text-text/80">.dev</span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
            {navLinks.map(({ id, label }) => {
              const active = activeId === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-accent' : 'text-secondary hover:text-text'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeSectionPill"
                      className="absolute inset-0 rounded-lg bg-accent/10 ring-1 ring-accent/20"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              )
            })}
          </nav>

          {/* Theme toggle */}
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-hover/50 text-secondary transition-all hover:border-accent/40 hover:text-accent hover:bg-surface-hover shadow-sm"
            title={`Switch to ${theme === 'recruiter' ? 'Midnight' : 'Recruiter'} theme`}
            aria-label="Toggle theme"
          >
            {theme === 'recruiter' ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
          </motion.button>

          {/* Mobile hamburger */}
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-hover/50 text-text transition-all hover:border-accent/40 md:hidden shadow-sm"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden border-t border-border bg-surface/98 backdrop-blur-lg px-4 py-3 md:hidden"
            aria-label="Mobile navigation"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map(({ id, label }, i) => {
                const active = activeId === id
                return (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.045, duration: 0.2 }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={closeMenu}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-accent/12 font-semibold text-accent ring-1 ring-accent/20'
                          : 'text-secondary hover:bg-surface-hover hover:text-text'
                      }`}
                    >
                      <span>{label}</span>
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
