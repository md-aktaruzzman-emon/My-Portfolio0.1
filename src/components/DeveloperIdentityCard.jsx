import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal as TerminalIcon, Sparkles, CornerDownLeft } from 'lucide-react'
import { site } from '../data/site'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import TiltCard from './TiltCard'
import SpotlightCard from './SpotlightCard'

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] sm:grid-cols-[8rem_1fr] items-start gap-x-2.5 sm:gap-x-3 gap-y-0.5 transition-colors hover:text-accent-secondary">
      <span className="pt-0.5 font-mono text-[11px] text-muted">{label}:</span>
      <div className="font-mono text-[11px] sm:text-[12px] font-medium text-text">{children}</div>
    </div>
  )
}

export default function DeveloperIdentityCard({ className = '' }) {
  const card = site.identityCard
  const { education } = site
  const [inputVal, setInputVal] = useState('')
  const [history, setHistory] = useState([])
  const inputRef = useRef(null)
  const terminalEndRef = useRef(null)

  const handleCommand = (cmdStr) => {
    const cmd = cmdStr.trim().toLowerCase()
    if (!cmd) return

    let output = null

    if (cmd === 'help') {
      output = (
        <div className="space-y-1 text-[11px] text-secondary">
          <p className="text-accent font-semibold">Available commands:</p>
          <p><span className="text-text font-bold">about</span> — View education & bio</p>
          <p><span className="text-text font-bold">skills</span> — List technical skills</p>
          <p><span className="text-text font-bold">projects</span> — List featured repositories</p>
          <p><span className="text-text font-bold">contact</span> — Get contact info</p>
          <p><span className="text-text font-bold">theme</span> — Toggle website theme</p>
          <p><span className="text-text font-bold">sudo hire</span> — Unlock candidate badge</p>
          <p><span className="text-text font-bold">clear</span> — Reset terminal output</p>
        </div>
      )
    } else if (cmd === 'about') {
      output = (
        <div className="space-y-1 text-[11px] text-secondary">
          <p className="text-text font-semibold">{site.name} · {site.role}</p>
          <p>{education.university} ({education.degree})</p>
          <p className="text-accent">Status: 3rd Year · {education.status}</p>
        </div>
      )
    } else if (cmd === 'skills') {
      output = (
        <div className="space-y-1.5 text-[11px]">
          {skillGroups.map((g) => (
            <p key={g.title} className="text-secondary">
              <span className="text-accent font-semibold">{g.title}:</span>{' '}
              {g.skills.map((s) => (typeof s === 'string' ? s : s.name)).join(', ')}
            </p>
          ))}
        </div>
      )
    } else if (cmd === 'projects') {
      output = (
        <div className="space-y-1.5 text-[11px]">
          {projects.map((p) => (
            <div key={p.slug} className="text-secondary">
              <span className="text-text font-bold">› {p.title}</span> ({p.status}):{' '}
              <span className="text-accent">{p.impact}</span>
            </div>
          ))}
        </div>
      )
    } else if (cmd === 'contact') {
      output = (
        <div className="space-y-1 text-[11px] text-secondary">
          <p>Email: <a href={`mailto:${site.contact.email}`} className="text-accent underline">{site.contact.email}</a></p>
          <p>GitHub: <a href={site.contact.github} target="_blank" rel="noreferrer" className="text-accent underline">{site.contact.githubHandle}</a></p>
          <p>LinkedIn: <a href={site.contact.linkedin} target="_blank" rel="noreferrer" className="text-accent underline">{site.contact.linkedinHandle}</a></p>
        </div>
      )
    } else if (cmd === 'theme') {
      const current = document.documentElement.getAttribute('data-theme') || 'recruiter'
      const next = current === 'recruiter' ? 'midnight' : 'recruiter'
      document.documentElement.setAttribute('data-theme', next)
      localStorage.setItem('portfolio_theme', next)
      output = <p className="text-accent text-[11px]">Switched theme to <span className="font-bold uppercase">{next}</span> mode.</p>
    } else if (cmd === 'sudo hire' || cmd === 'hire') {
      output = (
        <div className="rounded-lg border border-success/40 bg-success/10 p-2.5 text-[11px] text-success space-y-1">
          <div className="flex items-center gap-1.5 font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Candidate Status: Verified & Recommended for Interview!</span>
          </div>
          <p className="text-secondary text-[10px]">Email notification prepared. Let&apos;s build something great together!</p>
        </div>
      )
    } else if (cmd === 'clear') {
      setHistory([])
      setInputVal('')
      return
    } else {
      output = (
        <p className="text-red-400 text-[11px]">
          zsh: command not found: {cmd}. Type <span className="text-accent font-bold">help</span> for commands.
        </p>
      )
    }

    setHistory((prev) => [...prev, { command: cmdStr, output }])
    setInputVal('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleCommand(inputVal)
  }

  useEffect(() => {
    if (history.length > 0 && terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history])

  return (
    <motion.div
      animate={{ y: [-3, 3, -3] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className={`w-full max-w-[480px] ${className}`}
    >
      <TiltCard maxTilt={3} scale={1.01}>
        <SpotlightCard>
          {/* Outer glow wrapper */}
          <div className="relative rounded-2xl p-px bg-gradient-to-br from-accent/35 via-border to-transparent shadow-2xl shadow-accent/10 transition-shadow duration-300 hover:shadow-accent/20">
            <div className="relative overflow-hidden rounded-[calc(1rem-1px)] border border-border/50 bg-surface/95 backdrop-blur-xl">

              {/* macOS-style title bar */}
              <div className="flex items-center justify-between border-b border-border/60 bg-surface-hover/60 px-3.5 py-2 sm:px-4 sm:py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#ff5f56] shadow-sm shadow-red-500/40" />
                  <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#ffbd2e] shadow-sm shadow-yellow-500/40" />
                  <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#27c93f] shadow-sm shadow-green-500/40" />
                  <span className="ml-1.5 sm:ml-2 font-mono text-[10px] sm:text-[11px] text-muted truncate">
                    {card.terminalUser} — interactive
                  </span>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-success/35 bg-success/8 px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-medium text-success shrink-0">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                  </span>
                  {card.liveStatus}
                </span>
              </div>

              {/* Interactive Command Input line */}
              <form
                onSubmit={handleSubmit}
                onClick={() => inputRef.current?.focus()}
                className="flex items-center gap-2 border-b border-border/50 bg-bg/75 px-3.5 py-2 sm:px-4 font-mono text-[12px] sm:text-[13px] cursor-text"
              >
                <span className="text-accent font-bold">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="type 'help', 'projects', 'sudo hire'..."
                  className="flex-1 bg-transparent text-accent-secondary font-medium placeholder:text-muted/40 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  aria-label="Run command"
                  className="text-muted/60 hover:text-accent transition-colors p-1"
                >
                  <CornerDownLeft className="h-3 w-3" />
                </button>
              </form>

              {/* Quick suggestion pills with no-scrollbar */}
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-border/40 bg-surface-hover/30 px-3.5 py-1.5 sm:px-4 font-mono text-[10px] text-muted">
                <span className="text-muted/60 shrink-0">Try:</span>
                {['help', 'skills', 'projects', 'sudo hire', 'clear'].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => handleCommand(cmd)}
                    className="shrink-0 rounded bg-surface px-2 py-0.5 text-accent hover:bg-accent/15 transition-colors cursor-pointer border border-border/60 min-h-[24px]"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              {/* Terminal Body */}
              <div className="max-h-[300px] sm:max-h-[340px] overflow-y-auto space-y-2.5 sm:space-y-3 px-4 py-3.5 sm:px-5 sm:py-4 font-mono text-[11px] sm:text-[12px] leading-relaxed">
                {/* Default Payload Header */}
                <div className="flex items-center gap-2 border-l-2 border-accent/40 pl-2.5 sm:pl-3">
                  <span className="text-muted text-[10px] sm:text-[11px]">
                    <span className="text-accent/70">//</span> student_profile_v2.0 · status{' '}
                    <span className="text-success">200 OK</span>
                  </span>
                </div>

                <Field label="Name">
                  <span className="font-bold tracking-tight text-text">{site.name}</span>
                </Field>
                <Field label="University">
                  <span className="text-accent font-semibold">{education.university}</span>
                </Field>
                <Field label="Degree">
                  <span className="text-secondary">{education.degree}</span>
                </Field>
                <Field label="Semester">
                  <span className="inline-block rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 text-[10px] sm:text-[11px] text-accent">
                    {card.currentStatus}
                  </span>
                </Field>

                {/* Focus areas */}
                <div className="pt-0.5">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted">Focus Areas</p>
                  <div className="grid grid-cols-2 gap-1 pl-0.5">
                    {card.focusAreas.map((area) => (
                      <div key={area} className="flex items-center gap-1.5 text-secondary text-[10px] sm:text-[11px]">
                        <span className="text-accent font-bold">›</span>
                        {area}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive command history outputs */}
                {history.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-t border-border/50 pt-2.5 space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5 text-accent text-[11px]">
                      <TerminalIcon className="h-3 w-3 text-accent/80" />
                      <span className="font-bold">❯ {item.command}</span>
                    </div>
                    <div>{item.output}</div>
                  </motion.div>
                ))}
                <div ref={terminalEndRef} />
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between border-t border-border/60 bg-surface-hover/60 px-3.5 py-1.5 sm:px-4 font-mono text-[9px] sm:text-[10px] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  ~/portfolio/interactive
                </span>
                <span className="text-accent/70">UTF-8 · zsh</span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </TiltCard>
    </motion.div>
  )
}
