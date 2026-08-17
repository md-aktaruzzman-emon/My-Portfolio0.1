import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { site } from '../data/site'
import TiltCard from './TiltCard'

export default function PortraitCard({ className = '' }) {
  const { education } = site

  const stats = [
    { label: 'Year', value: '3rd' },
    { label: 'Languages', value: '5+' },
    { label: 'Semester', value: '1st' },
  ]

  return (
    <motion.div
      animate={{ y: [-3, 3, -3] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className={`w-full max-w-[340px] ${className}`}
    >
      <TiltCard maxTilt={4} scale={1.01}>
        <div className="relative rounded-2xl p-px bg-gradient-to-br from-accent/35 via-border to-transparent shadow-2xl shadow-accent/10 transition-shadow duration-300 hover:shadow-accent/20">
          <div className="relative overflow-hidden rounded-[calc(1rem-1px)] border border-border/50 bg-surface/95 backdrop-blur-xl">
            {/* Subtle top accent line */}
            <div className="h-0.5 w-full bg-gradient-to-r from-accent/60 via-accent to-accent/30" />

            {/* Portrait area */}
            <div className="relative flex flex-col items-center pt-8 pb-6 px-6">
              {/* Glow behind portrait */}
              <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-accent/15 blur-2xl" />

              {/* Avatar container */}
              <div className="relative z-10 mb-5 group">
                <div className="h-[128px] w-[128px] overflow-hidden rounded-2xl border-2 border-accent/40 shadow-xl shadow-accent/15 bg-surface-hover transition-transform duration-300 group-hover:scale-105">
                  <img
                    src="/emon-portrait.jpg"
                    alt="Md. Aktaruzzman Emon"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                {/* Online badge */}
                <span className="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-surface bg-success shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-success" />
                </span>
              </div>

              {/* Name & role */}
              <h3 className="text-center text-base font-bold tracking-tight text-text">
                {site.name}
              </h3>
              <p className="mt-1 text-center font-mono text-xs text-accent">{site.role}</p>

              {/* University */}
              <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-border bg-surface-hover/60 px-3 py-1.5 transition-colors hover:border-accent/30">
                <GraduationCap className="h-3.5 w-3.5 shrink-0 text-accent" />
                <span className="font-mono text-[11px] text-secondary">{education.shortName} · CSE</span>
              </div>

              {/* Location */}
              <div className="mt-2 flex items-center gap-1 text-[11px] text-muted">
                <MapPin className="h-3 w-3 text-muted" />
                <span>Dhaka, Bangladesh</span>
              </div>

              {/* Stats row */}
              <div className="mt-5 grid w-full grid-cols-3 divide-x divide-border rounded-xl border border-border bg-surface-hover/40 overflow-hidden">
                {stats.map(({ label, value }) => (
                  <div key={label} className="group/stat flex flex-col items-center py-3 transition-colors hover:bg-surface-hover/80">
                    <span className="font-mono text-sm font-bold text-accent transition-transform duration-200 group-hover/stat:scale-110">{value}</span>
                    <span className="font-mono text-[10px] text-muted mt-0.5">{label}</span>
                  </div>
                ))}
              </div>

              {/* Focus chips */}
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {['Systems', 'Security', 'DSA', 'Databases'].map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 rounded-full border border-accent/20 bg-accent/8 px-2.5 py-0.5 font-mono text-[10px] text-accent transition-colors hover:border-accent/40 hover:bg-accent/15"
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Availability footer */}
            <div className="flex items-center justify-center gap-1.5 border-t border-border/60 bg-surface-hover/50 py-2.5 font-mono text-[10px]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              <span className="text-success font-medium">Open for Internships & Projects</span>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}
