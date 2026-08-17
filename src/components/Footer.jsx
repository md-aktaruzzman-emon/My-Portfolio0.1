import { motion } from 'framer-motion'
import { ArrowUp, Code2, Mail } from 'lucide-react'
import { site } from '../data/site'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

function GithubIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: DURATION.section, ease: TRANSITION_EASE }}
      className="relative border-t border-border overflow-hidden"
    >
      {/* Subtle top glow strip */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
      <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 h-24 w-64 bg-accent/5 blur-[40px] rounded-full" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.02 }}
            className="group flex items-center gap-2 text-sm font-bold tracking-tight text-text"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 text-accent transition-all duration-200 group-hover:border-accent/60 group-hover:bg-accent/20">
              <Code2 className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-6" aria-hidden />
            </div>
            <span>
              <span className="text-accent">{site.brand}</span>
              <span className="text-text/70">.dev</span>
            </span>
          </motion.a>
          <p className="text-center text-[11px] text-muted sm:text-left">
            © {year} {site.name}
          </p>
          <p className="text-center text-[10px] text-muted/60 sm:text-left max-w-xs">
            {site.footer.tagline}
          </p>
        </div>

        {/* Social links + back to top */}
        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            href={site.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-hover text-muted transition-colors hover:border-accent/40 hover:text-accent hover:shadow-sm hover:shadow-accent/10 cursor-pointer"
            aria-label="GitHub Profile"
          >
            <GithubIcon />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            href={site.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-hover text-muted transition-colors hover:border-accent/40 hover:text-accent hover:shadow-sm hover:shadow-accent/10 cursor-pointer"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            href={`mailto:${site.contact.email}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-hover text-muted transition-colors hover:border-accent/40 hover:text-accent hover:shadow-sm hover:shadow-accent/10 cursor-pointer"
            aria-label="Send Email"
          >
            <Mail className="h-4 w-4" />
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={scrollToTop}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-colors hover:border-accent/50 hover:bg-accent/20 hover:shadow-sm hover:shadow-accent/20 cursor-pointer"
            title="Back to top"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </motion.footer>
  )
}
