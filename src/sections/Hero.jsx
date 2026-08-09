import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, Sparkles, Terminal, Mail, FolderGit2, User } from 'lucide-react'
import DeveloperIdentityCard from '../components/DeveloperIdentityCard'
import PortraitCard from '../components/PortraitCard'
import Button from '../components/Button'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

const heroBadges = ['C / C++', 'Java', 'Python', 'Systems', 'Security']

export default function Hero() {
  const [cardMode, setCardMode] = useState('portrait') // 'terminal' | 'portrait'

  return (
    <SectionShell id="home" animate={false} hasDivider={false} className="pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="relative flex flex-col-reverse items-center gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-16">

        {/* Ambient glow blobs */}
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-accent/10 blur-[140px]" aria-hidden />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/6 blur-[160px]" aria-hidden />

        {/* ── Left column ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative z-10 flex-1 text-center lg:text-left"
        >
          {/* University badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/8 px-4 py-1.5 text-xs font-medium text-accent shadow-sm backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden />
            <span>3rd Year CSE Student</span>
            <span className="h-1 w-1 rounded-full bg-accent/60" />
            <span className="text-accent/80">University of Asia Pacific</span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl font-extrabold tracking-tight text-text sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]"
          >
            Hi, I&apos;m{' '}
            <span className="relative">
              <span className="bg-gradient-to-r from-accent via-accent-secondary to-accent/70 bg-clip-text text-transparent">
                {site.name}
              </span>
            </span>
          </motion.h1>

          {/* Role */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-3 font-mono text-sm font-semibold tracking-wide text-accent sm:text-[15px]"
          >
            {site.role}
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg lg:mx-0"
          >
            {site.heroTagline}
          </motion.p>

          {/* Tag chips */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            {heroBadges.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.06, duration: 0.3 }}
                className="rounded-lg border border-border bg-surface-hover/50 px-3 py-1 font-mono text-xs text-secondary"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <Button href="#projects" variant="primary" className="!px-6 !py-3 !text-sm">
              <FolderGit2 className="h-4 w-4" aria-hidden />
              View Projects
            </Button>
            <Button href="#contact" variant="secondary" className="!px-6 !py-3 !text-sm">
              <Mail className="h-4 w-4" aria-hidden />
              Contact Me
            </Button>
          </motion.div>

          {/* Terminal hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.58 }}
            className="mt-6 flex items-center justify-center gap-1.5 font-mono text-[11px] text-muted lg:justify-start"
          >
            <Terminal className="h-3.5 w-3.5 text-accent/60" aria-hidden />
            <span>Developer snapshot on the right →</span>
          </motion.p>
        </motion.div>

        {/* ── Right column — Card ──────────── */}
        <div className="relative flex w-full flex-col items-center gap-4 lg:w-auto lg:items-end">

          {/* Card mode toggle */}
          <div className="flex items-center gap-1 rounded-xl border border-border bg-surface-hover/60 p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setCardMode('terminal')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                cardMode === 'terminal'
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/20'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              Terminal
            </button>
            <button
              type="button"
              onClick={() => setCardMode('portrait')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                cardMode === 'portrait'
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/20'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Portrait
            </button>
          </div>

          {/* Animated card swap */}
          <div className="relative w-full flex justify-center lg:justify-end">
            <AnimatePresence mode="wait">
              {cardMode === 'terminal' ? (
                <motion.div
                  key="terminal"
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                  <DeveloperIdentityCard />
                </motion.div>
              ) : (
                <motion.div
                  key="portrait"
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="flex justify-center lg:justify-end"
                >
                  <PortraitCard />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Scroll down CTA */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-16 flex flex-col items-center justify-center gap-1.5 text-xs font-mono text-muted transition-colors hover:text-accent"
        aria-label="Scroll to about section"
      >
        <span>Explore</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-accent/60" />
      </motion.a>
    </SectionShell>
  )
}
