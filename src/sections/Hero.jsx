import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, Sparkles, Terminal, Mail, FolderGit2, User, FileText } from 'lucide-react'
import DeveloperIdentityCard from '../components/DeveloperIdentityCard'
import PortraitCard from '../components/PortraitCard'
import Button from '../components/Button'
import SectionShell from '../components/SectionShell'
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

const heroBadges = ['C / C++', 'Java', 'Python', 'SQL & DBMS', 'Systems & Security']

export default function Hero() {
  const [cardMode, setCardMode] = useState('portrait') // 'terminal' | 'portrait'

  return (
    <SectionShell id="home" animate={false} hasDivider={false} className="pt-6 pb-16 sm:pt-10 sm:pb-20 md:pt-16 md:pb-28">
      <div className="relative flex flex-col-reverse items-center gap-10 sm:gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-16">

        {/* Ambient glow blobs */}
        <div
          className="pointer-events-none absolute -left-32 top-0 h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-accent/10 blur-[120px] sm:blur-[140px] animate-pulse"
          style={{ animationDuration: '8s' }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-accent/6 blur-[140px] sm:blur-[160px] animate-pulse"
          style={{ animationDuration: '10s', animationDelay: '2s' }}
          aria-hidden
        />

        {/* ── Left column ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: TRANSITION_EASE }}
          className="relative z-10 flex-1 text-center lg:text-left w-full"
        >
          {/* University badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: TRANSITION_EASE }}
            className="mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/8 px-3.5 py-1.5 text-[11px] sm:text-xs font-medium text-accent shadow-sm backdrop-blur-sm transition-colors hover:border-accent/40 hover:bg-accent/12 cursor-default max-w-full truncate"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent shrink-0 animate-spin-slow" aria-hidden />
            <span>3rd Year CSE Undergraduate</span>
            <span className="h-1 w-1 rounded-full bg-accent/60 shrink-0" />
            <span className="text-accent/80 truncate">University of Asia Pacific</span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: TRANSITION_EASE }}
            className="text-3xl font-extrabold tracking-tight text-text sm:text-5xl lg:text-[3.3rem] lg:leading-[1.1]"
          >
            Hi, I&apos;m{' '}
            <span className="relative">
              <span className="bg-gradient-to-r from-accent via-accent-secondary to-accent/80 bg-clip-text text-transparent">
                {site.name}
              </span>
            </span>
          </motion.h1>

          {/* Role */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: TRANSITION_EASE }}
            className="mt-2.5 sm:mt-3 font-mono text-sm font-semibold tracking-wide text-accent sm:text-[15px]"
          >
            {site.role}
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: TRANSITION_EASE }}
            className="mx-auto mt-4 sm:mt-5 max-w-xl text-sm leading-relaxed text-secondary sm:text-lg lg:mx-0"
          >
            {site.heroTagline}
          </motion.p>

          {/* Tag chips */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: TRANSITION_EASE }}
            className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 lg:justify-start"
          >
            {heroBadges.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.42 + i * 0.05, duration: 0.3, ease: TRANSITION_EASE }}
                whileHover={{ scale: 1.05, y: -1 }}
                className="rounded-lg border border-border bg-surface-hover/50 px-2.5 py-1 font-mono text-[11px] sm:text-xs text-secondary transition-colors hover:border-accent/40 hover:text-text hover:bg-surface-hover cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48, ease: TRANSITION_EASE }}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 lg:justify-start"
          >
            <Button
              href="#projects"
              variant="primary"
              magnetic
              className="!px-6 !py-3 !text-sm w-full sm:w-auto"
            >
              <FolderGit2 className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden />
              <span>View Projects</span>
            </Button>
            <Button
              href="#contact"
              variant="secondary"
              className="!px-6 !py-3 !text-sm w-full sm:w-auto"
            >
              <FileText className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden />
              <span>Resume / CV</span>
            </Button>
          </motion.div>

          {/* Social Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.56, ease: TRANSITION_EASE }}
            className="mt-6 flex items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href={site.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-hover/50 text-muted transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="GitHub profile"
            >
              <GithubIcon />
            </a>
            <a
              href={site.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-hover/50 text-muted transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-hover/50 text-muted transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="Send email"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <span className="font-mono text-[11px] text-muted ml-1">
              • Interactive CLI snapshot on the right →
            </span>
          </motion.div>
        </motion.div>

        {/* ── Right column — Card ──────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: DURATION.hero, delay: 0.25, ease: TRANSITION_EASE }}
          className="relative flex w-full flex-col items-center gap-3.5 sm:gap-4 lg:w-auto lg:items-end"
        >

          {/* Card mode toggle */}
          <div className="flex items-center gap-1 rounded-xl border border-border bg-surface-hover/60 p-1 backdrop-blur-sm shadow-sm">
            <button
              type="button"
              onClick={() => setCardMode('portrait')}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-all cursor-pointer ${
                cardMode === 'portrait'
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/25 shadow-sm'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Portrait
            </button>
            <button
              type="button"
              onClick={() => setCardMode('terminal')}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-all cursor-pointer ${
                cardMode === 'terminal'
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/25 shadow-sm'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              Terminal
            </button>
          </div>

          {/* Animated card swap */}
          <div className="relative w-full flex justify-center lg:justify-end">
            <AnimatePresence mode="wait">
              {cardMode === 'terminal' ? (
                <motion.div
                  key="terminal"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: TRANSITION_EASE }}
                  className="w-full flex justify-center lg:justify-end"
                >
                  <DeveloperIdentityCard />
                </motion.div>
              ) : (
                <motion.div
                  key="portrait"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: TRANSITION_EASE }}
                  className="w-full flex justify-center lg:justify-end"
                >
                  <PortraitCard />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Scroll down CTA */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        className="mt-12 sm:mt-16 flex flex-col items-center justify-center gap-1.5 text-xs font-mono text-muted transition-colors hover:text-accent cursor-pointer"
        aria-label="Scroll to about section"
      >
        <span>Explore</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-accent/70" />
      </motion.a>
    </SectionShell>
  )
}
