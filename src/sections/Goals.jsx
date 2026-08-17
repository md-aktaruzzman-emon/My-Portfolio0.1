import { motion } from 'framer-motion'
import { Brain, Code, GitBranch, Rocket } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SectionShell from '../components/SectionShell'
import { site } from '../data/site'
import { TRANSITION_EASE, DURATION } from '../utils/motion'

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
        {/* Vertical timeline line - responsive positioning */}
        <div className="absolute left-[21px] sm:left-[23px] md:left-[31px] top-6 bottom-6 w-px bg-gradient-to-b from-accent via-accent/30 to-border" />

        <div className="space-y-5 sm:space-y-7">
          {site.goals.map((goal, index) => {
            const Icon = iconMap[goal.icon] ?? Brain
            const config = statusConfig[goal.status] ?? statusConfig['Upcoming']

            return (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: DURATION.section, delay: index * 0.09, ease: TRANSITION_EASE }}
                className="group relative flex items-start gap-3.5 sm:gap-5 md:gap-7"
              >
                {/* Step icon circle */}
                <div className="relative z-10 flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-surface text-accent shadow-lg shadow-black/20 md:h-[60px] md:w-[60px] transition-all duration-300 group-hover:border-accent/60 group-hover:shadow-accent/15">
                  <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5 md:h-6 md:w-6 transition-transform duration-300 group-hover:scale-110" aria-hidden />
                  {/* Step number badge */}
                  <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-accent font-mono text-[8px] sm:text-[9px] font-bold text-[#0d1117] shadow-sm transition-transform duration-200 group-hover:scale-110">
                    {goal.step}
                  </span>
                </div>

                {/* Content card */}
                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  className="flex-1 overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/10 transition-all duration-300 hover:border-accent/35 hover:shadow-accent/5 cursor-default"
                >
                  {/* Accent progress bar */}
                  <div className={`h-0.5 w-full ${config.bar}`} />

                  <div className="p-4 sm:p-5 md:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 sm:mb-3">
                      <h3 className="text-sm sm:text-base font-bold text-text leading-snug group-hover:text-accent transition-colors duration-200">
                        {goal.title}
                      </h3>
                      <span
                        className={`shrink-0 flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-0.5 font-mono text-[10px] sm:text-[11px] font-medium ${config.badge}`}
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
                    <p className="text-xs sm:text-sm leading-relaxed text-secondary">{goal.description}</p>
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
