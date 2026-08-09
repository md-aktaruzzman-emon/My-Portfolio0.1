import { motion } from 'framer-motion'
import { Brain, Code, GitBranch, Rocket } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'

const iconMap = {
  brain: Brain,
  code: Code,
  git: GitBranch,
  rocket: Rocket,
}

const statusConfig = {
  'Current Focus': {
    bar: 'bg-accent',
    badge: 'border-accent/35 bg-accent/12 text-accent',
    pulse: true,
  },
  'In Progress': {
    bar: 'bg-accent/60',
    badge: 'border-accent/25 bg-accent/8 text-accent/80',
    pulse: false,
  },
  Upcoming: {
    bar: 'bg-border',
    badge: 'border-border bg-surface-hover text-muted',
    pulse: false,
  },
  'Target Goal': {
    bar: 'bg-success',
    badge: 'border-success/35 bg-success/10 text-success',
    pulse: false,
  },
}

export default function Goals() {
  return (
    <SectionShell id="goals">
      <SectionHeading
        label="Career Roadmap"
        title="Learning & Engineering Progression"
        description="Clear milestones outlining active DSA practice, project development, and preparation for software engineering internships."
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Vertical timeline line */}
        <div className="absolute left-[23px] top-8 bottom-8 w-px bg-gradient-to-b from-accent via-accent/30 to-border md:left-[31px]" />

        <div className="space-y-7">
          {site.goals.map((goal, index) => {
            const Icon = iconMap[goal.icon] ?? Brain
            const config = statusConfig[goal.status] ?? statusConfig['Upcoming']

            return (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative flex items-start gap-5 md:gap-7"
              >
                {/* Step icon circle */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-surface text-accent shadow-lg shadow-black/20 md:h-[60px] md:w-[60px]">
                  <Icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden />
                  {/* Step number badge */}
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent font-mono text-[9px] font-bold text-[#0d1117] shadow-sm">
                    {goal.step}
                  </span>
                </div>

                {/* Content card */}
                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="flex-1 overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/10 transition-all hover:border-accent/30 cursor-default"
                >
                  {/* Accent progress bar */}
                  <div className={`h-0.5 w-full ${config.bar}`} />

                  <div className="p-5 md:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-base font-bold text-text leading-snug">{goal.title}</h3>
                      <span
                        className={`shrink-0 flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium ${config.badge}`}
                      >
                        {config.pulse && (
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                          </span>
                        )}
                        {goal.status}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-secondary">{goal.description}</p>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionShell>
  )
}
