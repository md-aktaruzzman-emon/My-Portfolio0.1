import { motion } from 'framer-motion'
import { site } from '../data/site'

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] items-start gap-x-3 gap-y-0.5 sm:grid-cols-[8rem_1fr]">
      <span className="pt-0.5 font-mono text-[11px] text-muted">{label}:</span>
      <div className="font-mono text-[12px] font-medium text-text">{children}</div>
    </div>
  )
}

export default function DeveloperIdentityCard({ className = '' }) {
  const card = site.identityCard
  const { education } = site

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`w-full max-w-[480px] ${className}`}
    >
      {/* Outer glow */}
      <div className="relative rounded-2xl p-px bg-gradient-to-br from-accent/30 via-border to-transparent shadow-2xl shadow-accent/8">
        <div className="relative overflow-hidden rounded-[calc(1rem-1px)] border border-border/50 bg-surface backdrop-blur-xl">

          {/* macOS-style title bar */}
          <div className="flex items-center justify-between border-b border-border/60 bg-surface-hover/60 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56] shadow-sm shadow-red-500/40" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-sm shadow-yellow-500/40" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f] shadow-sm shadow-green-500/40" />
              <span className="ml-2 font-mono text-[11px] text-muted">
                {card.terminalUser} — identity.json
              </span>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-success/35 bg-success/8 px-2.5 py-0.5 font-mono text-[10px] font-medium text-success">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              {card.liveStatus}
            </span>
          </div>

          {/* Command prompt */}
          <div className="flex items-center gap-2 border-b border-border/50 bg-bg/70 px-4 py-2 font-mono text-[12px] sm:text-[13px]">
            <span className="text-accent font-bold">❯</span>
            <span className="text-accent-secondary font-medium">{card.command}</span>
            <span className="cursor-blink inline-block h-3.5 w-[7px] rounded-sm bg-accent-secondary/80" />
          </div>

          {/* Payload */}
          <div className="space-y-2.5 px-5 py-5 font-mono text-[12px] leading-relaxed">
            {/* Comment header */}
            <div className="mb-4 flex items-center gap-2 border-l-2 border-accent/40 pl-3">
              <span className="text-muted text-[11px]">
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
              <span className="inline-block rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 text-[11px] text-accent">
                {card.currentStatus}
              </span>
            </Field>
            <Field label="Started">{card.started}</Field>

            {/* Focus areas */}
            <div className="pt-1.5">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">Focus Areas</p>
              <div className="grid grid-cols-2 gap-1.5 pl-0.5">
                {card.focusAreas.map((area) => (
                  <div key={area} className="flex items-center gap-1.5 text-secondary text-[11px]">
                    <span className="text-accent font-bold">›</span>
                    {area}
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="pt-1">
              <Field label="Languages">
                <div className="flex flex-wrap gap-1">
                  {card.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded border border-border bg-surface-hover px-2 py-0.5 font-mono text-[10px] font-semibold text-text shadow-sm"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </Field>
            </div>

            {/* Tools */}
            <div className="pt-0.5">
              <Field label="Tools">
                <div className="flex flex-wrap gap-1">
                  {card.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-surface-hover px-2 py-0.5 font-mono text-[10px] text-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Field>
            </div>

            {/* Security */}
            <div className="pt-0.5">
              <Field label="Security">
                <div className="flex flex-wrap gap-1">
                  {card.security.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-success/25 bg-success/8 px-2 py-0.5 font-mono text-[10px] text-success"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Field>
            </div>

            {/* Goal */}
            <div className="mt-3 rounded-xl border border-accent/18 bg-accent/5 p-3.5">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                Current Goal
              </p>
              <p className="text-secondary text-[11px] leading-relaxed">{card.currentGoal}</p>
            </div>
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between border-t border-border/60 bg-surface-hover/60 px-4 py-1.5 font-mono text-[10px] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              ~/portfolio/hero
            </span>
            <span className="text-accent/70">UTF-8 · zsh</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
