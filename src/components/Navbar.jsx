import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code2, Moon, Sun, Mail } from 'lucide-react'
import { navLinks, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { TRANSITION_EASE, SPRING } from '../utils/motion'

export default function Navbar() {
  const sectionIds = navLinks.map((l) => l.id)
  const activeId = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_theme')
      if (saved === 'light' || saved === 'dark') {
        return saved
      }
    }
    return 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio_theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  const closeMenu = () => setOpen(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: TRANSITION_EASE }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border bg-navbar backdrop-blur-md shadow-lg shadow-black/25 py-2 sm:py-2.5'
          : 'bg-transparent py-3 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group flex items-center gap-2 sm:gap-2.5 text-base font-bold tracking-tight text-text transition-colors min-h-[40px]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 text-accent transition-all duration-200 group-hover:border-accent/60 group-hover:bg-accent/20 group-hover:shadow-sm group-hover:shadow-accent/25">
            <Code2 className="h-4 w-4 transition-transform duration-200 group-hover:rotate-6" aria-hidden />
          </div>
          <span>
            <span className="text-accent">{site.brand}</span>
            <span className="text-text/80">.dev</span>
          </span>
        </motion.a>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
            {navLinks.map(({ id, label }) => {
              const active = activeId === id
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    active ? 'text-accent font-semibold' : 'text-secondary hover:text-text'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeSectionPill"
                      className="absolute inset-0 rounded-lg bg-accent/10 ring-1 ring-accent/25"
                      transition={SPRING.gentle}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              )
            })}
          </nav>

          {/* Theme toggle */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING.snappy}
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-hover/50 text-secondary transition-all hover:border-accent/40 hover:text-accent hover:bg-surface-hover shadow-sm cursor-pointer"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} theme`}
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-4 w-4 text-accent" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Mobile hamburger */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING.snappy}
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-hover/50 text-text transition-all hover:border-accent/40 md:hidden shadow-sm cursor-pointer"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X className="h-4.5 w-4.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu className="h-4.5 w-4.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: TRANSITION_EASE }}
            className="overflow-hidden border-t border-border bg-surface/98 backdrop-blur-xl px-4 py-3 md:hidden shadow-2xl"
            aria-label="Mobile navigation"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map(({ id, label }, i) => {
                const active = activeId === id
                return (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.035, duration: 0.2, ease: TRANSITION_EASE }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={closeMenu}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-accent/12 font-semibold text-accent ring-1 ring-accent/25'
                          : 'text-secondary hover:bg-surface-hover hover:text-text'
                      }`}
                    >
                      <span>{label}</span>
                      {active && <span className="h-2 w-2 rounded-full bg-accent shadow-sm" />}
                    </a>
                  </motion.li>
                )
              })}
            </ul>

            {/* Quick action in drawer */}
            <div className="mt-3 pt-2.5 border-t border-border/60">
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-bold text-[#0d1117] shadow-md shadow-accent/20 transition-all hover:bg-accent-hover"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Get In Touch</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
