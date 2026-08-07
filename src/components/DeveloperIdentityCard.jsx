import { motion } from 'framer-motion'
import { site } from '../data/site'

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-0.5 sm:grid-cols-[8.5rem_1fr]">
      <span className="text-muted">{label}:</span>
      <span className="text-text">{children}</span>
    </div>
  )
}

export default function DeveloperIdentityCard({ className = '' }) {
  const card = site.identityCard
  const { education } = site

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`w-full max-w-md ${className}`}
    >
      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-accent/10 shadow-black/40 ring-1 ring-accent/15">
        <div className="flex items-center justify-between border-b border-border bg-navbar px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]" />
            <span className="h-2.5 w-2.5 rounded-full bg-success" />
            <span className="ml-2 font-mono text-[10px] text-muted sm:text-xs">
              {card.terminalUser} ~ identity
            </span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] font-medium text-success">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            {card.liveStatus}
          </span>
        </div>

        {/* Command prompt */}
        <div className="border-b border-border bg-bg/60 px-4 py-2.5 font-mono text-xs sm:text-sm">
          <span className="text-accent-secondary">&gt;</span>{' '}
          <span className="text-accent">{card.command}</span>
          <span className="cursor-blink ml-0.5 inline-block h-4 w-2 align-middle bg-accent-secondary" />
        </div>

        {/* Identity output */}
        <div className="space-y-3 px-4 py-5 font-mono text-xs leading-relaxed sm:text-[13px] sm:leading-relaxed">
          <div className="mb-4 border-l-2 border-accent/40 pl-3 text-muted">
            <span className="text-accent-secondary">//</span> parsed OK · v1.0
          </div>

          <Field label="Name">{site.name}</Field>
          <Field label="Role">{site.role}</Field>
          <Field label="Education">{education.university}</Field>
          <Field label="Current Status">{card.currentStatus}</Field>
          <Field label="Started">{card.started}</Field>

          <div className="pt-1">
            <p className="mb-2 text-muted">Focus Areas:</p>
            <ul className="space-y-1 pl-1">
              {card.focusAreas.map((area) => (
                <li key={area} className="flex gap-2 text-secondary">
                  <span className="text-accent-secondary">•</span>
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <Field label="Languages">
            <span className="text-accent-secondary">
              {card.languages.join(' • ')}
            </span>
          </Field>

          <div className="pt-1">
            <p className="mb-1 text-muted">Current Goal:</p>
            <p className="text-secondary">{card.currentGoal}</p>
          </div>

          <div className="mt-2 rounded-lg border border-border bg-bg/80 px-3 py-2">
            <Field label="Status">
              <span className="text-success">Currently Learning & Building</span>
            </Field>
          </div>
        </div>

        {/* Footer bar */}
        <div className="flex items-center justify-between border-t border-border bg-navbar px-4 py-2 font-mono text-[10px] text-muted">
          <span>~/portfolio/hero</span>
          <span className="text-accent-secondary">UTF-8 · zsh</span>
        </div>
      </div>
    </motion.div>
  )
}
