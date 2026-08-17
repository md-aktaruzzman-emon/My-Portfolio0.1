import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Folder, Sparkles, CheckCircle2 } from 'lucide-react'
import Button from './Button'
import { SPRING } from '../utils/motion'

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

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (project) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={SPRING.gentle}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-border bg-surface p-5 shadow-2xl shadow-black/60 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            {/* Top mobile grab bar */}
            <div className="mx-auto -mt-2 mb-4 h-1 w-12 rounded-full bg-border sm:hidden" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 sm:right-5 sm:top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-hover text-muted transition-colors hover:border-accent/40 hover:text-accent cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 pb-3 border-b border-border/80 pr-10">
              <Folder className="h-4 w-4 text-accent" />
              <span className="font-mono text-xs text-muted truncate">{project.category || 'Featured Repository'}</span>
              <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent ml-auto shrink-0">
                {project.status}
              </span>
            </div>

            {/* Title & Impact */}
            <div className="mt-4">
              <h2 id="modal-project-title" className="text-xl sm:text-2xl font-bold tracking-tight text-text">
                {project.title}
              </h2>
              <p className="mt-2 flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>{project.impact}</span>
              </p>
            </div>

            {/* Description */}
            <div className="mt-4 sm:mt-5 space-y-3 sm:space-y-4 text-[13px] sm:text-sm leading-relaxed text-secondary border-t border-border/60 pt-4">
              <p>{project.description}</p>
              
              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-text">
                    Key Technical Highlights
                  </h4>
                  <ul className="space-y-1.5 pl-0.5">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-mono text-secondary">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Tech Stack */}
            <div className="mt-5 border-t border-border/60 pt-4">
              <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Technologies & Architecture
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-accent/20 bg-accent/8 px-2.5 py-1 font-mono text-[11px] text-accent font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 border-t border-border/80 pt-4 sm:pt-5">
              <Button
                href={project.github}
                variant="secondary"
                className="flex-1 !py-2.5"
              >
                <GithubIcon aria-hidden />
                <span>View Source Code</span>
              </Button>

              {project.liveUrl && (
                <Button
                  href={project.liveUrl}
                  variant="primary"
                  className="flex-1 !py-2.5"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
